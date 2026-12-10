# Blender (headless): the whole house — walls with real door openings and furniture built from the card's own shapes —
# rendered as one ink-and-wash illustration. The floor plane is left exactly where the card draws it (oblique shear),
# so everything live on the map (candles, footprints, doors, people) still lines up.
# blender -b -P house3d.py -- OUTDIR [samples]  -> house3d.png (transparent; covers the map viewBox 20 10 880 835)
import bpy, bmesh, sys, os, json, math, re
from mathutils import Vector, Matrix
argv = sys.argv[sys.argv.index("--") + 1:]
out = argv[0]; SAMPLES = int(argv[1]) if len(argv) > 1 else 48; MODE = argv[2] if len(argv) > 2 else "shade"
plan = json.load(open(os.path.join(out, "plan.json")))
VX, VY, VW, VH = 20, 10, 880, 835
S = 3.0
WALL_T, WALL_H = 7.5, 14.0
LEAN = (-0.34, 0.74)           # per unit of height, how far things lean (blender x, y): up and slightly left on the map
P = lambda x, y: (x, -y)        # map -> blender plane

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
col_walls = bpy.data.collections.new("walls"); sc.collection.children.link(col_walls)

def box(name, x0, y0, x1, y1, z0, z1, coll=None, ang=0.0, cx=None, cy=None):
    me = bpy.data.meshes.new(name); bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts:
        v.co.x = x0 + (v.co.x + .5) * (x1 - x0); v.co.y = y0 + (v.co.y + .5) * (y1 - y0); v.co.z = z0 + (v.co.z + .5) * (z1 - z0)
    bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me); (coll or sc.collection).objects.link(ob); return ob

def seg_box(name, a, b, t, z0, z1, coll):
    (ax, ay), (bx, by) = a, b
    d = Vector((bx - ax, by - ay, 0)); L = d.length; u = d / L; n = Vector((-u.y, u.x, 0)) * t / 2
    me = bpy.data.meshes.new(name); bm = bmesh.new()
    A = Vector((ax, ay, 0)) - u * t / 2; B = Vector((bx, by, 0)) + u * t / 2      # overlap the corners
    vs = [bm.verts.new((p.x, p.y, z)) for z in (z0, z1) for p in (A - n, B - n, B + n, A + n)]
    for f in ((0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)): bm.faces.new([vs[i] for i in f])
    bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me); coll.objects.link(ob); return ob

# ---------- walls: every indoor room edge once, with the doorways cut out ----------
# leftover wall posts to leave out (Alex's markup): the stub by the kitchen back door, between the two kitchen/living openings
DROP_STUBS = [(219, 192)]
segs = {}
for rid, r in plan["rooms"].items():
    if r["outdoor"]: continue
    p = r["poly"]
    for i in range(len(p)):
        a, b = tuple(p[i]), tuple(p[(i + 1) % len(p)])
        segs[tuple(sorted((a, b)))] = 1
doors = [d for d in plan["doors"] if not (plan["rooms"][d[0]]["outdoor"] and plan["rooms"][d[1]]["outdoor"])]
k = 0
for (a, b) in segs:
    ax, ay = a; bx, by = b; L = math.hypot(bx - ax, by - ay); ux, uy = (bx - ax) / L, (by - ay) / L
    cuts = []
    for d in doors:
        x, y = d[2], d[3]; h = (d[5] if len(d) > 5 and d[5] else 26) / 2
        t = (x - ax) * ux + (y - ay) * uy; dist = abs(-(x - ax) * uy + (y - ay) * ux)
        if dist < 4.5 and -h < t < L + h: cuts.append((t - h, t + h))
    pieces, s = [], 0.0
    for c0, c1 in sorted(cuts):
        if c0 > s: pieces.append((s, c0))
        s = max(s, c1)
    if s < L: pieces.append((s, L))
    for s0, s1 in pieces:
        if s1 - s0 < 1: continue
        pa = (ax + ux * s0, ay + uy * s0); pb = (ax + ux * s1, ay + uy * s1)
        mx, my = (pa[0] + pb[0]) / 2, (pa[1] + pb[1]) / 2
        if s1 - s0 < 5 and any(math.hypot(mx - sx, my - sy) < 3 for sx, sy in DROP_STUBS): continue
        seg_box(f"w{k}", P(*pa), P(*pb), WALL_T, 0, WALL_H, col_walls); k += 1
# one solid: union all wall pieces so corners have no seams
base = box("walls", -1, -1, -0.5, -0.5, 0, 0.01)
mod = base.modifiers.new("u", "BOOLEAN"); mod.operation = "UNION"; mod.operand_type = "COLLECTION"; mod.collection = col_walls; mod.solver = "EXACT"
bpy.context.view_layer.objects.active = base; base.select_set(True)
bpy.ops.object.modifier_apply(modifier="u")
for o in list(col_walls.objects): bpy.data.objects.remove(o)   # the pieces are no longer needed once unioned
bpy.data.collections.remove(col_walls)
print("walls:", k, "pieces")

# ---------- furniture & appliances, modelled piece by piece (furnish.py) ----------
exec(open(os.path.join(out, "furnish.py")).read())
furn = build_furniture()
print("furniture:", len(furn))

# ---------- the lean: shear every solid so its top shifts up-left; the floor (z=0) stays put ----------
shear = Matrix(((1, 0, LEAN[0], 0), (0, 1, LEAN[1], 0), (0, 0, 1, 0), (0, 0, 0, 1)))
for ob in [base] + furn:
    ob.data.transform(shear); ob.data.update()

# ---------- look: warm paper-coloured solids, a low sun from the top-left, shadows caught on a clear floor ----------
def mat(name, rgb):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Roughness"].default_value = 1; return m
mw = mat("wall", (.8, .8, .8)); mf = mat("furn", (.8, .8, .8))
TONES = {  # darker base colour -> deeper ink wash in house_post.py
  "dark": ((.28, .28, .28), ("screen", "tv", "monitor", "burner", "window", "firebox", "wheel", "keyboard", "book", "tier", "leaf", "bush", "drain", "remote")),
  "wood": ((.5, .5, .5), ("dresser", "ns", "tabletop", "ctop", "leg", "headboard", "bedframe", "console", "desktop", "plank", "back", "side", "chest", "bench", "mantle", "shelf", "upright", "pegboard", "cab", "drawers", "chairback", "seat", "trunk", "pot")),
  "rug": ((.62, .62, .62), ("rug", "border")),
  "fabric": ((.72, .72, .72), ("blanket", "fold", "beanbag", "tent", "cushion", "backcushion", "sofabase", "sofaback", "arm", "chaise", "chaiseback", "pouf", "throw", "towel", "pillow", "duvet")),
  "stone": ((.78, .78, .78), ("counter", "backsplash", "hearth")),
  "tile": ((.85, .85, .85), ("tray",)),
}
mats = {k: mat(k, c) for k, (c, _) in TONES.items()}
def tone_of(name):
    n = name.split(".")[0]
    for k, (_, keys) in TONES.items():
        if n in keys: return mats[k]
    return mf
if MODE == "tex":
    exec(open(os.path.join(out, "textures.py")).read())
    tex_material(mw, "wall", LEAN)
    for k, m in mats.items(): tex_material(m, k, LEAN)
    tex_material(mf, "plain", LEAN)
if MODE == "lines":   # solids cut a hole (so hidden lines stay hidden) but draw nothing: only the ink is left
    for m in (mw, mf, *mats.values()):
        nt = m.node_tree; nt.nodes.clear(); o = nt.nodes.new("ShaderNodeOutputMaterial"); h = nt.nodes.new("ShaderNodeHoldout"); nt.links.new(h.outputs[0], o.inputs["Surface"])
base.data.materials.clear(); base.data.materials.append(mw)
for p in base.data.polygons: p.material_index = 0   # union faces keep the operands' indexes otherwise
for ob in furn:
    ob.data.materials.clear(); ob.data.materials.append(tone_of(ob.name))
    for p in ob.data.polygons: p.material_index = 0
floor = box("floor", VX - 50, -(VY + VH + 50), VX + VW + 50, -(VY - 50), -0.2, 0)
floor.is_shadow_catcher = True
if MODE in ("lines", "tex"): floor.hide_render = True
sc.render.engine = "CYCLES"; sc.cycles.samples = SAMPLES; sc.cycles.use_denoising = MODE == "shade"
sc.render.film_transparent = True
sc.render.resolution_x, sc.render.resolution_y = int(VW * S), int(VH * S)
sc.view_settings.view_transform = "Standard"
d = Vector((3, -4, 0)).normalized(); d.z = -math.tan(math.radians(42)); d.normalize()
bpy.ops.object.light_add(type="SUN"); sun = bpy.context.object
sun.rotation_euler = (-d).to_track_quat("Z", "Y").to_euler(); sun.data.energy = 3.2; sun.data.angle = math.radians(12)
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
w.node_tree.nodes["Background"].inputs["Color"].default_value = (1, .97, .9, 1); w.node_tree.nodes["Background"].inputs["Strength"].default_value = .9
bpy.ops.object.camera_add(location=(VX + VW / 2, -(VY + VH / 2), 200)); cam = bpy.context.object
cam.data.type = "ORTHO"; cam.data.ortho_scale = VW; cam.data.clip_end = 500; sc.camera = cam
# ink: Freestyle outlines, slightly wavering like a pen
sc.render.use_freestyle = MODE == "lines"; sc.render.line_thickness_mode = "ABSOLUTE"; sc.render.line_thickness = 1.6
vl = sc.view_layers[0]; vl.use_freestyle = True
ls = vl.freestyle_settings.linesets[0] if vl.freestyle_settings.linesets else vl.freestyle_settings.linesets.new("ink")
ls.select_by_visibility = True; ls.select_by_edge_types = True
ls.select_silhouette = ls.select_border = ls.select_crease = True; ls.select_external_contour = True
lst = ls.linestyle or bpy.data.linestyles.new("ink"); ls.linestyle = lst; lst.color = (.16, .09, .035); lst.thickness = 2.7
nz = lst.geometry_modifiers.new("wobble", "PERLIN_NOISE_1D"); nz.frequency = 10; nz.amplitude = 1.2
th = lst.thickness_modifiers.new("taper", "ALONG_STROKE"); th.blend = "MULTIPLY"
sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"
sc.render.filepath = os.path.join(out, f"house3d_{MODE}.png")
bpy.ops.render.render(write_still=True)
print("DONE")
