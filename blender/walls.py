# Blender (headless): raise the floor plan's walls in 3D and render their shading for the Marauder's Map.
# blender -b -P walls.py -- OUTDIR   (reads plan.json exported from the card; output covers the map viewBox 20 10 880 835)
import bpy, sys, os, json, math
import numpy as np
from mathutils import Vector
out = sys.argv[sys.argv.index("--") + 1]
plan = json.load(open(os.path.join(out, "plan.json")))
VX, VY, VW, VH = 20, 10, 880, 835
S = 1.5                                   # pixels (and grid vertices) per map unit
NX, NY = int(VW * S), int(VH * S)
WALL_T, WALL_H = 7.5, 16.0                # wall thickness (as drawn) and height, in map units
SUN_ELEV, SHADOW_DIR = 40, (3, 4)         # the map's walls already cast shadows down-right

xs = VX + (np.arange(NX) + .5) / S; ys = VY + (np.arange(NY) + .5) / S
X, Y = np.meshgrid(xs, ys)                # row 0 = top of the map
wall = np.zeros_like(X, dtype=bool)
for r in plan["rooms"].values():
    if r["outdoor"]: continue
    P = r["poly"]
    for i in range(len(P)):
        (x1, y1), (x2, y2) = P[i], P[(i + 1) % len(P)]
        dx, dy = x2 - x1, y2 - y1; L2 = dx * dx + dy * dy
        t = np.clip(((X - x1) * dx + (Y - y1) * dy) / L2, 0, 1)
        wall |= np.hypot(X - (x1 + t * dx), Y - (y1 + t * dy)) <= WALL_T / 2
# door openings: same rectangles the card paints over the wall
def vertical(x, y):
    for r in plan["rooms"].values():
        P = r["poly"]
        for i in range(len(P)):
            (x1, y1), (x2, y2) = P[i], P[(i + 1) % len(P)]
            if x1 == x2 == x and min(y1, y2) <= y <= max(y1, y2): return True
    return False
for d in plan["doors"]:
    a, b, x, y = d[:4]; wid = d[5] if len(d) > 5 and d[5] else 26; ang = d[6] if len(d) > 6 else None
    if plan["rooms"][a]["outdoor"] and plan["rooms"][b]["outdoor"]: continue
    h = wid / 2; v = ang is None and vertical(x, y)
    th = math.radians(ang or 0); c, s = math.cos(th), math.sin(th)
    lx = (X - x) * c + (Y - y) * s; ly = -(X - x) * s + (Y - y) * c      # into the door's own frame
    hw, hh = (8, h) if v else (h, 8)
    wall &= ~((np.abs(lx) <= hw) & (np.abs(ly) <= hh))
Hf = np.where(wall, WALL_H, 0.0)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = "CYCLES"; sc.cycles.samples = 96; sc.cycles.use_denoising = True
sc.render.resolution_x, sc.render.resolution_y = NX, NY
sc.view_settings.view_transform = "Standard"
sc.render.image_settings.file_format = "OPEN_EXR"; sc.render.image_settings.color_depth = "32"
bpy.ops.mesh.primitive_grid_add(x_subdivisions=NX - 1, y_subdivisions=NY - 1, size=1)
ob = bpy.context.object; me = ob.data
co = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3)
gi = np.clip(np.rint((co[:, 0] + .5) * (NX - 1)).astype(int), 0, NX - 1)
gj = np.clip(np.rint((.5 - co[:, 1]) * (NY - 1)).astype(int), 0, NY - 1)   # blender +y = map up
co[:, 0] = VX + gi / S; co[:, 1] = -(VY + gj / S); co[:, 2] = Hf[gj, gi]
me.vertices.foreach_set("co", co.ravel()); me.update()
mat = bpy.data.materials.new("plaster"); mat.use_nodes = True
mat.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (.8, .8, .8, 1)
mat.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 1
me.materials.append(mat)
d = Vector((SHADOW_DIR[0], -SHADOW_DIR[1], 0)).normalized(); d.z = -math.tan(math.radians(SUN_ELEV)); d.normalize()
bpy.ops.object.light_add(type="SUN"); sun = bpy.context.object
sun.rotation_euler = (-d).to_track_quat("Z", "Y").to_euler(); sun.data.energy = 3.0; sun.data.angle = math.radians(14)
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
w.node_tree.nodes["Background"].inputs["Color"].default_value = (1, 1, 1, 1); w.node_tree.nodes["Background"].inputs["Strength"].default_value = 1.0
bpy.ops.object.camera_add(location=(VX + VW / 2, -(VY + VH / 2), 200)); cam = bpy.context.object
cam.data.type = "ORTHO"; cam.data.ortho_scale = VW; cam.data.clip_end = 500; sc.camera = cam
raw = os.path.join(out, "walls_raw.exr"); sc.render.filepath = raw
bpy.ops.render.render(write_still=True)

# shading = how much light each spot gets, relative to open floor; wall tops stay white (the card draws them)
im = bpy.data.images.load(raw); px = np.array(im.pixels[:], dtype=np.float32).reshape(NY, NX, 4)[::-1]
L = px[..., :3].mean(-1)
ref = np.percentile(L[~wall], 90)
sh = np.clip(L / ref, 0, 1); sh[wall] = 1
np.save(os.path.join(out, "walls_shade.npy"), sh)
srgb = np.where(sh <= .0031308, sh * 12.92, 1.055 * np.power(sh, 1 / 2.4) - .055)
img = bpy.data.images.new("shade", NX, NY)
img.pixels.foreach_set(np.dstack([srgb, srgb, srgb, np.ones_like(srgb)])[::-1].astype(np.float32).ravel())
img.filepath_raw = os.path.join(out, "walls_shade.png"); img.file_format = "PNG"; img.save()
print("DONE", NX, NY, float(sh.min()), float(np.mean(sh)))
