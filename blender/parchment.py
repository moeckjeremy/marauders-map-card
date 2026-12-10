# Blender (headless) parchment for the Marauder's Map card.
# blender -b -P parchment.py -- OUTDIR
# Height + albedo are generated with numpy; Blender lights the sheet (low raking sun) and renders it top-down.
import bpy, sys, os, math
import numpy as np
out = sys.argv[sys.argv.index("--") + 1]
rng = np.random.default_rng(1977)
W, H = 4.0, 3.0                      # sheet in Blender units (4:3)
NX, NY = 640, 480                    # mesh resolution
TX, TY = 2048, 1536                  # albedo texture resolution

def field(nx, ny, lo, hi, seed):
    """Band-limited noise: random spectrum kept between spatial frequencies lo..hi (cycles across the sheet)."""
    r = np.random.default_rng(seed)
    f = np.fft.fft2(r.standard_normal((ny, nx)))
    fy = np.fft.fftfreq(ny)[:, None] * ny; fx = np.fft.fftfreq(nx)[None, :] * nx
    k = np.sqrt(fx**2 + (fy * W / H)**2)
    m = np.exp(-((np.log(k + 1e-6) - np.log((lo * hi) ** .5)) ** 2) / (2 * (np.log(hi / lo) / 2.2) ** 2))
    g = np.real(np.fft.ifft2(f * m)); g -= g.mean(); g /= g.std() + 1e-9
    return g

# ---------------- height field ----------------
xs = np.linspace(-W / 2, W / 2, NX); ys = np.linspace(-H / 2, H / 2, NY)
X, Y = np.meshgrid(xs, ys)
h = np.zeros_like(X)
# the sheet was folded in thirds (two vertical creases) and in half (one horizontal) — one valley, one mountain
for x0, sgn in ((-W / 6, -1), (W / 6, 1)):
    d = np.abs(X - x0); h += sgn * (0.010 * np.exp(-d / 0.03) + 0.006 * np.exp(-d / 0.18))
d = np.abs(Y); h += -0.008 * np.exp(-d / 0.025) - 0.004 * np.exp(-d / 0.15)
# each panel bows a little where it was pressed flat
for cx in (-W / 3, 0, W / 3):
    h += 0.010 * np.cos(np.clip((X - cx) / (W / 3) * math.pi, -math.pi / 2, math.pi / 2)) * np.cos(Y / H * math.pi) * 0.6
h += 0.0030 * field(NX, NY, 2, 6, 11)        # soft undulation
h += 0.0006 * field(NX, NY, 10, 40, 12)      # crumples
h += 0.00012 * field(NX, NY, 60, 160, 13)    # fine wrinkle
# edges curl up and the corners more so
de = np.minimum(np.minimum(X + W / 2, W / 2 - X), np.minimum(Y + H / 2, H / 2 - Y))
h += 0.018 * np.exp(-de / 0.05) * (1 + 0.5 * field(NX, NY, 3, 12, 14))

# ---------------- albedo ----------------
u = np.linspace(-W / 2, W / 2, TX); v = np.linspace(-H / 2, H / 2, TY)
U, V = np.meshgrid(u, v)
base = np.array([0.93, 0.86, 0.71])           # linear-ish parchment
lum = (0.06 * field(TX, TY, 2, 8, 21) + 0.035 * field(TX, TY, 12, 50, 22) + 0.02 * field(TX, TY, 80, 300, 23))
# fibres: long thin streaks, mostly along the sheet
fib = field(TX, TY * 1, 200, 600, 24)
fib = np.roll(np.repeat(fib[::12, :], 12, axis=0)[:TY], 0, axis=0)            # stretch vertically -> horizontal streaks
fib2 = field(TX, TY, 150, 500, 25)
fib2 = np.repeat(fib2[:, ::10], 10, axis=1)[:, :TX]                            # and some across
fibres = np.clip(np.maximum(fib, fib2) - 1.6, 0, None) * 0.12
# tea stains: soft blot with a darker tide-line ring
stain = np.zeros_like(U)
for (sx, sy, sr, sa) in ((-1.45, 0.75, 0.32, 1.0), (1.15, -0.85, 0.42, 0.8), (0.55, 1.05, 0.18, 0.9), (-0.35, -0.95, 0.12, 0.7), (1.7, 0.3, 0.22, 0.6)):
    wob = 1 + 0.12 * field(TX, TY, 3, 10, int(sx * 100 + sy * 10) & 0xffff)
    dd = np.hypot(U - sx, (V - sy) * 1.1) / (sr * wob)
    stain += sa * (0.10 * np.exp(-dd ** 2 * 1.4) + 0.16 * np.exp(-((dd - 1) / 0.05) ** 2))
# foxing: tiny rust specks
fox = np.zeros_like(U)
for _ in range(70):
    fx, fy, fr = rng.uniform(-W / 2, W / 2), rng.uniform(-H / 2, H / 2), rng.uniform(0.004, 0.02)
    fox += 0.5 * np.exp(-((U - fx) ** 2 + (V - fy) ** 2) / (fr ** 2))
fox = np.clip(fox, 0, 1)
# browning and wear toward the edges
dt = np.minimum(np.minimum(U + W / 2, W / 2 - U), np.minimum(V + H / 2, H / 2 - V))
edge = np.exp(-dt / 0.12) * (0.8 + 0.4 * field(TX, TY, 4, 30, 26))
burn = np.clip(np.exp(-dt / 0.025) * 1.2, 0, 1)
# grime along the creases (handled many times)
crease = sum(np.exp(-np.abs(U - x0) / 0.05) for x0 in (-W / 6, W / 6)) + np.exp(-np.abs(V) / 0.05)
dark = np.clip(lum * -1 + fibres + stain * 1.0 + fox * 0.35 + edge * 0.28 + crease * 0.07, -0.2, 1.2)
brown = np.array([0.55, 0.36, 0.17])
alb = base[None, None, :] * (1 - dark[..., None] * (1 - brown[None, None, :]))
alb = alb * (1 - burn[..., None] * 0.5 * np.array([0.6, 0.75, 0.9]))
alb = np.clip(alb, 0, 1)

# ---------------- Blender scene ----------------
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = "CYCLES"; sc.cycles.samples = 48; sc.cycles.use_denoising = True
sc.render.resolution_x, sc.render.resolution_y = 1600, 1200
sc.view_settings.view_transform = "Standard"
bpy.ops.mesh.primitive_grid_add(x_subdivisions=NX - 1, y_subdivisions=NY - 1, size=1)
ob = bpy.context.object; me = ob.data
co = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3)
gx = np.clip(np.rint((co[:, 0] + .5) * (NX - 1)).astype(int), 0, NX - 1)
gy = np.clip(np.rint((co[:, 1] + .5) * (NY - 1)).astype(int), 0, NY - 1)
co[:, 0] *= W; co[:, 1] *= H; co[:, 2] = h[gy, gx]
me.vertices.foreach_set("co", co.ravel()); me.update()
for p in me.polygons: p.use_smooth = True
# uv = planar
uvl = me.uv_layers.new(); uvs = np.zeros(len(me.loops) * 2)
li = np.zeros(len(me.loops), dtype=int); me.loops.foreach_get("vertex_index", li)
uvs = np.stack([co[li, 0] / W + .5, co[li, 1] / H + .5], 1).ravel(); uvl.data.foreach_set("uv", uvs)
img = bpy.data.images.new("alb", TX, TY, float_buffer=True)
rgba = np.concatenate([alb[::-1][::-1], np.ones((TY, TX, 1))], 2).astype(np.float32)   # row 0 = bottom (v=-H/2) already
img.pixels.foreach_set(rgba.ravel()); img.update(); img.pack(); print('ALB', float(np.mean(rgba[...,:3])), img.pixels[0], img.size[:])
mat = bpy.data.materials.new("paper"); mat.use_nodes = True; nt = mat.node_tree
bs = nt.nodes["Principled BSDF"]; tex = nt.nodes.new("ShaderNodeTexImage"); tex.image = img
nt.links.new(tex.outputs["Color"], bs.inputs["Base Color"])
bs.inputs["Roughness"].default_value = 0.85
if "Subsurface Weight" in bs.inputs: bs.inputs["Subsurface Weight"].default_value = 0.05
ob.data.materials.append(mat)
# lights: low raking sun from the top-left + soft sky
bpy.ops.object.light_add(type="SUN", rotation=(math.radians(58), 0, math.radians(-135)))
sun = bpy.context.object.data; sun.energy = 3.3; sun.angle = math.radians(6)
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
w.node_tree.nodes["Background"].inputs["Color"].default_value = (1, 0.97, 0.9, 1); w.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.45
bpy.ops.object.camera_add(location=(0, 0, 5), rotation=(0, 0, 0))
cam = bpy.context.object; cam.data.type = "ORTHO"; cam.data.ortho_scale = W; sc.camera = cam
sc.render.filepath = os.path.join(out, "parchment_render.png")
bpy.ops.render.render(write_still=True)
print("DONE", sc.render.filepath)
