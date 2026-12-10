# Furniture & appliances for house3d.py, modelled in Blender from the card's own furniture shapes.
# Each entry: (kind, x, y, w, h, face) in map units; face = side the front looks toward (n/e/s/w on the map; n = up).
# Heights are compressed (walls are 15) so the cut-away house reads clearly from above.
import bpy, bmesh, math
from mathutils import Vector

CATALOG = [
  # ---- kitchen ----
  ("table", 112, 58, 36, 68, "s"), ("chair", 99, 66, 10, 12, "e"), ("chair", 99, 102, 10, 12, "e"), ("chair", 124, 129, 12, 9, "n"), ("chair", 124, 47, 12, 9, "s"),
  ("bench", 151, 64, 8, 56, "w"), ("bowl", 123, 75, 14, 14, "s"),
  ("highchair", 203, 80, 14, 14, "s"), ("bin", 66, 112, 12, 14, "s"), ("bin", 59, 45, 14, 16, "s"),
  ("dock", 183, 45, 22, 20, "s", {"hgt": 11, "deep": 12}),  # Rocky's charging dock (auto-empty tower + ramp)
  ("wall_oven", 55, 170, 24, 30, "e"), ("fridge", 55, 202, 28, 44, "e"), ("counter", 55, 248, 24, 74, "e"),
  ("counter", 55, 322, 57, 25, "n"), ("range", 112, 322, 32, 25, "n"), ("counter", 144, 322, 52, 25, "n"),
  ("counter_sink", 196, 236, 23, 111, "w"),
  ("stool", 224, 256, 12, 12, "s"), ("stool", 224, 279, 12, 12, "s"), ("stool", 224, 302, 12, 12, "s"), ("stool", 224, 325, 12, 12, "s"),
  ("plant", 60, 224, 12, 12, "s"),
  # ---- living ----
  ("sofa", 272, 205, 26, 115, "e", {"arm0": True, "arm1": False}), ("sofa", 272, 320, 92, 44, "n", {"arm0": False, "arm1": True, "corner": "l"}),
  ("rug", 318, 225, 130, 120, "s"), ("fireplace", 479, 206.5, 50, 15, "s", {"rot": 45, "c": (504, 214)}), ("chase", 0, 0, 0, 0, "s", {"pts": [(491.6, 191), (527, 191), (527, 226.4)]}),
  ("tv_console", 511, 281, 16, 64, "w"), ("tree", 444, 198, 28, 30, "s"),
  ("game_table", 348, 262, 34, 24, "s"), ("chair", 336, 269, 10, 10, "e"), ("chair", 384, 269, 10, 10, "w"),
  ("floor_lamp", 484, 384, 16, 16, "s"), ("plant", 230, 406, 20, 20, "s"),
  # ---- foyer ----
  ("bench", 412, 535, 42, 10, "n"), ("console", 383, 440, 12, 30, "e"),
  # ---- master bedroom ----
  ("bed", 652, 262, 102, 78, "w", {"pillows": 2}), ("nightstand", 730, 236, 24, 22, "w"), ("nightstand", 730, 345, 24, 22, "w"),
  ("dresser", 726, 374, 28, 44, "w"), ("pouf", 706, 386, 16, 16, "s"), ("dresser", 612, 191, 80, 22, "s"),
  ("tv_console", 527, 281, 16, 64, "e", {"books": True}), ("bench", 626, 415, 34, 20, "n"), ("hamper", 551, 401, 18, 18, "s"),
  # ---- master bath ----
  ("tub", 602, 42, 82, 44, "s"), ("shower", 529, 140, 42, 49, "e"), ("vanity", 603, 167, 105, 22, "n", {"sinks": 2}),
  ("toilet", 725, 158, 18, 31, "n"), ("cabinet", 575, 150, 12, 30, "e"), ("rug", 622, 92, 40, 13, "s"),
  # ---- closets: shelves along the walls ----
  ("shelf", 531, 44, 67, 7, "s"), ("shelf", 528, 51, 7, 64, "e"), ("shelf", 688, 44, 61, 7, "s"), ("shelf", 745, 51, 7, 64, "w"),
  # ---- laundry ----
  ("washer", 724, 447, 28, 30, "w"), ("dryer", 724, 481, 28, 30, "w"), ("basket", 682, 488, 22, 18, "s"),
  # ---- office ----
  ("desk", 176, 368, 40, 68, "w", {"monitors": 2}), ("office_chair", 151, 391, 22, 22, "e"), ("bookshelf", 57, 390, 40, 66, "e"),
  ("rug", 138, 389, 44, 30, "s"),
  # ---- Riley ----
  ("bed", 55, 700, 86, 51, "e", {"pillows": 1}), ("dresser", 56, 566, 24, 70, "e"), ("tent", 98, 560, 24, 26, "s"),
  ("desk", 172, 684, 45, 66, "w", {"monitors": 0, "lamp": True}), ("office_chair", 148, 706, 20, 20, "e"), ("beanbag", 107, 577, 26, 26, "s"),
  ("rug", 104, 630, 72, 40, "s"),
  # ---- Jordan ----
  ("side_table_round", 228, 598, 20, 20, "s"), ("sofa", 226, 628, 32, 74, "e"), ("cube_shelf", 226, 734, 38, 18, "n"), ("open_nightstand", 362, 684, 16, 16, "w"), ("bed", 280, 702, 98, 50, "w", {"pillows": 1}), ("dresser", 350, 584, 28, 58, "w"),
  ("tent", 348, 556, 24, 26, "s"), ("blocks", 276, 632, 20, 24, "s"), ("rug", 286, 650, 68, 36, "s"),
  # ---- guest bath ----
  ("vanity", 266, 437, 76, 24, "s"), ("toilet", 352, 437, 20, 33, "s"), ("shower", 266, 520, 50, 28, "n"), ("tub", 320, 520, 58, 28, "n"),
  ("rug", 334, 500, 30, 13, "s"),
  # ---- garage ----
  ("garage_shelves", 500, 560, 16, 160, "e"), ("workbench", 560, 726, 130, 24, "n"),
 
  # ---- outside ----
  ("patio_table", 360, 92, 40, 40, "s"), ("chair", 343, 105, 14, 14, "e"), ("chair", 403, 105, 14, 14, "w"), ("chair", 373, 75, 14, 14, "s"), ("chair", 373, 135, 14, 14, "n"),
  ("grill", 466, 56, 36, 18, "s"), ("plant", 229, 49, 14, 14, "s"), ("plant", 503, 169, 14, 14, "s"),
  ("bush", 98, 762, 48, 34, "s"), ("bush", 323, 776, 36, 28, "s"), ("bush", 64, 758, 20, 16, "s"), ("bush", 194, 758, 20, 16, "s"),
  ("bush", 254, 758, 20, 16, "s"), ("bush", 514, 758, 20, 16, "s"), ("bush", 654, 758, 20, 16, "s"), ("mailbox", 868, 806, 12, 8, "s"),
]

P2 = lambda x, y: (x, -y)
OBJS = []

def frame(x, y, w, h, face):
    """local (u along the back, v from back toward the front) -> map"""
    if face == "s": return w, h, lambda u, v: (x + u, y + v)
    if face == "n": return w, h, lambda u, v: (x + w - u, y + h - v)
    if face == "e": return h, w, lambda u, v: (x + v, y + h - u)
    return h, w, lambda u, v: (x + w - v, y + u)

def _link(me, name, bevel=0.0):
    ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob)
    if bevel:
        m = ob.modifiers.new("b", "BEVEL"); m.width = bevel; m.segments = 3; m.limit_method = "ANGLE"
    OBJS.append(ob); return ob

def mbox(x0, y0, x1, y1, z0, z1, name="b", bevel=0.0):
    x0, x1 = sorted((x0, x1)); y0, y1 = sorted((y0, y1))
    me = bpy.data.meshes.new(name); bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts:
        mx = x0 + (v.co.x + .5) * (x1 - x0); my = y0 + (v.co.y + .5) * (y1 - y0)
        bx, by = P2(mx, my); v.co.x, v.co.y = bx, by; v.co.z = z0 + (v.co.z + .5) * (z1 - z0)
    bm.normal_update(); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    return _link(me, name, bevel)

def lbox(F, u0, v0, u1, v1, z0, z1, name="b", bevel=0.0):
    a = F(u0, v0); b = F(u1, v1); return mbox(a[0], a[1], b[0], b[1], z0, z1, name, bevel)

def mcyl(cx, cy, rx, ry, z0, z1, name="c", verts=24, bevel=0.0, cone_top=None):
    me = bpy.data.meshes.new(name); bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=verts, radius1=1, radius2=1 if cone_top is None else cone_top, depth=1)
    bx, by = P2(cx, cy)
    for v in bm.verts:
        v.co.x = bx + v.co.x * rx; v.co.y = by + v.co.y * ry; v.co.z = z0 + (v.co.z + .5) * (z1 - z0)
    bm.to_mesh(me); bm.free(); return _link(me, name, bevel)

def msphere(cx, cy, rx, ry, rz, z, name="s"):
    me = bpy.data.meshes.new(name); bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=20, v_segments=12, radius=1)
    bx, by = P2(cx, cy)
    for v in bm.verts: v.co.x = bx + v.co.x * rx; v.co.y = by + v.co.y * ry; v.co.z = z + v.co.z * rz
    bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = True
    return _link(me, name)

def carve(target, cutter):
    """real hollows (tub, sinks): subtract one solid from another"""
    m = target.modifiers.new("cut", "BOOLEAN"); m.operation = "DIFFERENCE"; m.object = cutter; m.solver = "EXACT"
    bpy.context.view_layer.objects.active = target
    for mod in list(target.modifiers):
        if mod.name == "cut": bpy.ops.object.modifier_apply(modifier="cut")
    OBJS.remove(cutter); bpy.data.objects.remove(cutter)

def lc(F, u, v): return F(u, v)

# ---------------- the pieces ----------------
def bed(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    lbox(F, 0, 0, L, D, 0, 2.5, "bedframe")
    lbox(F, .8, 2.5, L - .8, D - .8, 2.5, 5.2, "mattress", .9)
    lbox(F, 0, 0, L, 2.2, 0, 9.5, "headboard", .5)
    n = o.get("pillows", 2); pw = (L - 4) / n
    for i in range(n): lbox(F, 2 + i * pw + .6, 3.2, 2 + (i + 1) * pw - .6, 3.2 + min(12, D * .22), 5.0, 7.0, "pillow", 1.0)
    v0 = D * .42
    lbox(F, .3, v0, L - .3, D - .3, 4.9, 5.9, "blanket", .5)
    lbox(F, .3, v0, L - .3, v0 + D * .08, 5.8, 6.4, "fold", .4)

def nightstand(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    lbox(F, 0, 0, L, D, 0, 6, "ns", .3); lbox(F, 2, D - .1, L - 2, D + .3, 3.2, 5.2, "drawer")
    c = F(L / 2, D * .45); mcyl(c[0], c[1], 2.6, 2.6, 6, 6.8, "lampbase"); mcyl(c[0], c[1], .5, .5, 6.8, 9.5, "lampstem", 10)
    mcyl(c[0], c[1], 4.5, 4.5, 9.5, 12.5, "shade", 24, cone_top=.6)

def dresser(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    lbox(F, 0, 0, L, D, 0, 9.5, "dresser", .3); lbox(F, -.4, -.4, L + .4, D + .4, 9.5, 10.2, "top", .2)
    cols = 2 if L > 34 else 1; rows = 3
    for c in range(cols):
        for r in range(rows):
            u0 = 1.2 + c * (L - 2.4) / cols; u1 = 1.2 + (c + 1) * (L - 2.4) / cols - .8
            z0 = 1 + r * 2.8; lbox(F, u0, D - .1, u1, D + .35, z0, z0 + 2.2, "drawer")
            k = F((u0 + u1) / 2, D + .6); mcyl(k[0], k[1], .5, .5, z0 + .9, z0 + 1.3, "knob", 8)

def counter(x, y, w, h, face, o, sink=False):
    L, D, F = frame(x, y, w, h, face)
    lbox(F, 0, 0, L, D - 1.2, 0, 8.4, "base")
    top = lbox(F, 0, 0, L, D, 8.4, 9.4, "counter", .15)
    n = max(1, int(L // 13))
    for i in range(n):
        u0 = .8 + i * (L - 1.6) / n; u1 = .8 + (i + 1) * (L - 1.6) / n - .7
        lbox(F, u0, D - 1.3, u1, D - .9, .8, 7.6, "door")
    lbox(F, 0, 0, L, 1.2, 9.4, 13, "backsplash")
    if sink:
        for (a, b) in ((.31, .45), (.47, .61)):
            cut = lbox(F, L * a, D * .25, L * b, D * .8, 6, 10, "basin")
            carve(top, cut)
        f = F(L * .46, D * .14); mcyl(f[0], f[1], .9, .9, 9.4, 13.5, "faucet", 10)
        g = F(L * .46, D * .34); mbox(f[0] - .6, f[1] - .6, g[0] + .6, g[1] + .6, 12.7, 13.5, "spout")

def range_(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    lbox(F, 0, 0, L, D, 0, 9.6, "range", .2)
    for (a, b) in ((.27, .38), (.73, .38), (.27, .75), (.73, .75)):
        c = F(L * a, D * b); mcyl(c[0], c[1], 4, 4, 9.6, 9.9, "burner", 20); mcyl(c[0], c[1], 1.8, 1.8, 9.9, 10.3, "cap", 14)
    lbox(F, 0, 0, L, 2.4, 9.6, 14, "panel", .2)
    for i in range(5):
        k = F(4 + i * (L - 8) / 4, 2.6); mcyl(k[0], k[1], .8, .8, 11.5, 12.6, "knob", 10)
    lbox(F, 2, D - .1, L - 2, D + .4, 1.5, 7.5, "ovendoor")

def fridge(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    lbox(F, 0, 0, L, D - 1, 0, 15.5, "fridge", .4)
    lbox(F, .4, D - 1, L / 2 - .25, D, 6, 15.2, "doorL", .2); lbox(F, L / 2 + .25, D - 1, L - .4, D, 6, 15.2, "doorR", .2)
    lbox(F, .4, D - 1, L - .4, D, .5, 5.6, "freezer", .2)
    for u in (L / 2 - 1.6, L / 2 + 1.6):
        a = F(u, D + .2); b = F(u, D + 1.2); mbox(a[0] - .4, a[1] - .4, b[0] + .4, b[1] + .4, 8, 13.5, "handle")

def wall_oven(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    lbox(F, 0, 0, L, D, 0, 15.5, "tower", .3)
    for z0 in (3, 9): lbox(F, 2, D - .1, L - 2, D + .4, z0, z0 + 5, "ovendoor")

def island(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    lbox(F, 1, 1, L - 1, D - 1, 0, 8.4, "island"); lbox(F, 0, 0, L, D, 8.4, 9.4, "top", .15)

def table(x, y, w, h, face, o, z=7.0, legs=True):
    L, D, F = frame(x, y, w, h, face)
    lbox(F, 0, 0, L, D, z - 1, z, "tabletop", .3)
    if legs:
        for (u, v) in ((2, 2), (L - 2, 2), (2, D - 2), (L - 2, D - 2)):
            c = F(u, v); mcyl(c[0], c[1], .8, .8, 0, z - 1, "leg", 8)

def chair(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)   # back of the chair is the 'back' side, it faces 'face'
    lbox(F, .5, .5, L - .5, D - .5, 3.6, 4.6, "seat", .3)
    lbox(F, .5, 0, L - .5, 1.4, 3.6, 9, "chairback", .3)
    for (u, v) in ((1.2, 1.2), (L - 1.2, 1.2), (1.2, D - 1.2), (L - 1.2, D - 1.2)):
        c = F(u, v); mcyl(c[0], c[1], .45, .45, 0, 3.6, "leg", 6)

def highchair(x, y, w, h, face, o):
    c = (x + w / 2, y + h / 2); mcyl(c[0], c[1], 6, 6, 0, .6, "foot"); mcyl(c[0], c[1], .8, .8, .6, 8, "post", 8)
    chair(x + 3, y + 3, w - 6, h - 6, face, o)
    for ob in OBJS[-6:]: ob.location.z += 6

def bench(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    lbox(F, 0, 0, L, D, 3.4, 4.8, "bench", .4)
    for u in (1.5, L - 1.5): lbox(F, u - .8, .8, u + .8, D - .8, 0, 3.4, "leg")

def stool(x, y, w, h, face, o):
    c = (x + w / 2, y + h / 2); mcyl(c[0], c[1], w / 2, h / 2, 6.6, 7.6, "stool", 20, .3)
    mcyl(c[0], c[1], .6, .6, 0, 6.6, "post", 8); mcyl(c[0], c[1], w / 2 - 1.5, h / 2 - 1.5, 2.5, 2.9, "ring", 16)

def sofa(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    a0, a1 = o.get("arm0", True), o.get("arm1", True); aw = 4.5
    u0 = aw if a0 else 0; u1 = L - aw if a1 else L
    lbox(F, 0, 0, L, D, 0, 2.8, "sofabase", .4)
    lbox(F, 0, 0, L, 6, 2.8, 8.5, "sofaback", 1.2)
    if a0: lbox(F, 0, 0, aw, D, 2.8, 6.4, "arm", 1.2)
    if a1: lbox(F, L - aw, 0, L, D, 2.8, 6.4, "arm", 1.2)
    n = max(1, round((u1 - u0) / 26)); cw = (u1 - u0) / n
    for i in range(n): lbox(F, u0 + i * cw + .25, 6, u0 + (i + 1) * cw - .25, D - .3, 2.8, 4.6, "cushion", 1.0)
    for i in range(n): lbox(F, u0 + i * cw + 1.5, 6.3, u0 + (i + 1) * cw - 1.5, 9, 4.6, 8.2, "backcushion", 1.2)

def chaise(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    lbox(F, 0, 0, L, D, 0, 4.2, "chaise", 1.2); lbox(F, 0, 0, L, 7, 4.2, 8.5, "chaiseback", 1.4)
    lbox(F, 0, 0, 4, D, 4.2, 6, "arm", 1); lbox(F, L * .3, 8, L * .7, 13, 4.2, 6.2, "pillow", 1.2)

def coffee_table(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    lbox(F, 0, 0, L, D, 4.2, 5.4, "ctop", .4); lbox(F, 2, 2, L - 2, D - 2, 1.2, 1.8, "shelf")
    for (u, v) in ((1.5, 1.5), (L - 1.5, 1.5), (1.5, D - 1.5), (L - 1.5, D - 1.5)): c = F(u, v); mbox(c[0] - .8, c[1] - .8, c[0] + .8, c[1] + .8, 0, 4.2, "leg")
    lbox(F, L * .55, D * .3, L * .8, D * .6, 5.4, 5.9, "book"); c = F(L * .3, D * .5); mcyl(c[0], c[1], 3, 3, 5.4, 6.4, "bowl", 18, cone_top=1.3)
    lbox(F, L * .4, D * .72, L * .55, D * .8, 5.4, 5.8, "remote")

def tv_console(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    if o.get("books"):   # a low open bookshelf under the TV: cubbies of books instead of doors
        import random; random.seed(int(x * 7 + y))
        lbox(F, 0, 0, L, 1, 0, 5.5, "back"); lbox(F, 0, 0, 1, D, 0, 5.5, "side"); lbox(F, L - 1, 0, L, D, 0, 5.5, "side")
        lbox(F, 0, 0, L, D, 5.5, 6.2, "top", .2); lbox(F, 1, 1, L - 1, D, 0, .5, "plank"); lbox(F, 1, 1, L - 1, D, 2.8, 3.3, "plank")
        for i in (1, 2): u = i * L / 3; lbox(F, u - .4, 1, u + .4, D, 0, 5.5, "side")
        for z in (.5, 3.3):
            u = 1.4
            while u < L - 2:
                t = random.uniform(.7, 1.3); hh = random.uniform(1.5, 2.2)
                if abs(u - L / 3) > .9 and abs(u - 2 * L / 3) > .9: lbox(F, u, 1.6, u + t, D - 1.2, z, z + hh, "book")
                u += t + random.uniform(.05, .35)
    else:
        lbox(F, 0, 0, L, D, 0, 5.5, "console", .3)
        for i in range(3): lbox(F, 1 + i * (L - 2) / 3 + .3, D - .1, 1 + (i + 1) * (L - 2) / 3 - .3, D + .3, 1, 4.5, "door")
    lbox(F, L * .08, D * .3, L * .92, D * .3 + .9, 5.5, 15.5, "tv", .1)
    lbox(F, L * .1, D * .3 + .9, L * .9, D * .3 + 1.1, 6, 15, "screen")
    lbox(F, L * .4, D * .2, L * .6, D * .7, 5.5, 6, "tvfoot")

def fireplace(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    lbox(F, -2, 0, L + 2, D, 0, 12, "mantle", .2); lbox(F, -3, 0, L + 3, D + 1, 12, 13, "shelf", .2)
    lbox(F, L * .2, D - .6, L * .8, D + .1, 0, 7.5, "firebox")
    lbox(F, -3, D, L + 3, D + 7, 0, .7, "hearth", .2)
    c = F(L * .35, D * .4); mcyl(c[0], c[1], 1.2, 1.2, 13, 16, "candle", 10)

def tree(x, y, w, h, face, o):
    cx, cy = x + w / 2, y + h * .6
    mcyl(cx, cy, 3.5, 3.5, 0, 2.5, "pot", 16)
    for i, (r, z0, z1) in enumerate(((13, 2.5, 9), (10, 7, 13), (7, 11, 16.5), (4, 14.5, 19.5))):
        mcyl(cx, cy, r, r, z0, z1, "tier", 18, cone_top=.05)
    msphere(cx, cy, 1.4, 1.4, 1.4, 20.3, "star")

def floor_lamp(x, y, w, h, face, o):
    c = (x + w / 2, y + h / 2); mcyl(c[0], c[1], 3.5, 3.5, 0, .7, "base", 18); mcyl(c[0], c[1], .45, .45, .7, 15, "pole", 8)
    mcyl(c[0], c[1], 6, 6, 15, 19, "shade", 24, cone_top=.62)

def plant(x, y, w, h, face, o):
    c = (x + w / 2, y + h / 2); r = min(w, h) / 2
    mcyl(c[0], c[1], r * .5, r * .5, 0, r * .7, "pot", 16, cone_top=1.25)
    for (dx, dy, s) in ((0, 0, 1), (-r * .35, r * .2, .7), (r * .35, -r * .15, .75), (r * .1, r * .35, .6)):
        msphere(c[0] + dx, c[1] + dy, r * .55 * s, r * .55 * s, r * .5 * s, r * (.95 + .2 * s), "leaf")

def pouf(x, y, w, h, face, o):
    c = (x + w / 2, y + h / 2); mcyl(c[0], c[1], w / 2, h / 2, 0, 4.5, "pouf", 24, 1.0)

def game_table(x, y, w, h, face, o): table(x, y, w, h, face, o, z=6.5)

def console(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face); table(x, y, w, h, face, o, z=8)
    c = F(L * .3, D * .5); mcyl(c[0], c[1], 2, 2, 8, 11, "vase", 14, cone_top=.6)
    lbox(F, L * .55, D * .25, L * .85, D * .75, 8, 8.5, "tray")

def hamper(x, y, w, h, face, o):
    c = (x + w / 2, y + h / 2); mcyl(c[0], c[1], w / 2, h / 2, 0, 7, "hamper", 20, cone_top=1.1); mcyl(c[0], c[1], w / 2 * 1.12, h / 2 * 1.12, 7, 7.8, "lid", 20)

def tub(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    t = lbox(F, 0, 0, L, D, 0, 6.5, "tub", 1.0)
    cut = lbox(F, 4, 3.5, L - 4, D - 3.5, 2, 8, "inside", 2.5)
    for m in cut.modifiers: cut.modifiers.remove(m)
    carve(t, cut)
    c = F(4.5, D / 2); mcyl(c[0], c[1], 1, 1, 6.5, 9.5, "faucet", 10)

def shower(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    lbox(F, 0, 0, L, D, 0, .8, "tray"); lbox(F, 0, D - .6, L, D, .8, 2, "curb")
    for (u, v) in ((0, D), (L, D)): c = F(u, v); mbox(c[0] - .4, c[1] - .4, c[0] + .4, c[1] + .4, 0, 15, "post")
    lbox(F, 0, D - .3, L, D, 14.6, 15, "rail")
    c = F(L / 2, D / 2); mcyl(c[0], c[1], 1.2, 1.2, .8, .9, "drain", 12)
    c = F(L / 2, 1.5); mcyl(c[0], c[1], 2.2, 2.2, 13.5, 14, "head", 16)

def vanity(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    lbox(F, 0, 0, L, D - .8, 0, 8, "cab"); top = lbox(F, 0, 0, L, D, 8, 9, "top", .15)
    ns = o.get("sinks", 1)
    for k in range(ns):
        u = L * (2 * k + 1) / (2 * ns)
        c = F(u, D * .55); basin = mcyl(c[0], c[1], min(L / ns * .3, 9), D * .28, 5.5, 10, "basin", 24)
        carve(top, basin)
        f = F(u, 2); mcyl(f[0], f[1], .8, .8, 9, 12, "faucet", 10)
    for i in range(2): lbox(F, 1 + i * (L - 2) / 2 + .4, D - .9, 1 + (i + 1) * (L - 2) / 2 - .4, D - .5, 1, 7, "door")
    lbox(F, L * .1, 0, L * .9, .6, 10, 17, "mirror", .1)

def toilet(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    lbox(F, 0, 0, L, D * .32, 0, 8.5, "tank", .6); lbox(F, -.3, -.3, L + .3, D * .32 + .3, 8.5, 9.2, "tanklid", .3)
    c = F(L / 2, D * .62); mcyl(c[0], c[1], L * .42, D * .36, 0, 4.4, "bowl", 24, cone_top=1.15)
    mcyl(c[0], c[1], L * .46, D * .4, 4.4, 5, "seat", 24)

def shelf(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    for z in (6, 12): lbox(F, 0, 0, L, D, z, z + .6, "shelf")
    a = F(0, D * .6); b = F(L, D * .6); mbox(a[0] - .2, a[1] - .2, b[0] + .2, b[1] + .2, 10, 10.5, "rod")
    import random; random.seed(int(x * 7 + y))
    u = 1.0
    while u < L - 3:
        wd = random.uniform(1.2, 2.8); lbox(F, u, .4, u + wd, D - .4, 12.6, 12.6 + random.uniform(1.2, 2.6), "folded", .2); u += wd + .5

def washer(x, y, w, h, face, o, dry=False):
    L, D, F = frame(x, y, w, h, face)
    lbox(F, 0, 0, L, D, 0, 10, "washer", .6); lbox(F, 0, 0, L, 4, 10, 12.5, "controls", .3)
    c = F(L / 2, D * .6); mcyl(c[0], c[1], D * .3, D * .3, 10, 10.4, "lid", 28); mcyl(c[0], c[1], D * .22, D * .22, 10.4, 10.6, "window", 28)
    for i in range(3 if not dry else 2): k = F(3 + i * 4, 2); mcyl(k[0], k[1], .9, .9, 12.5, 13, "dial", 12)

def dryer(*a): washer(*a, dry=True)

def basket(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    b = lbox(F, 0, 0, L, D, 0, 5.5, "basket", .8); cut = lbox(F, 1.2, 1.2, L - 1.2, D - 1.2, 1.5, 7, "in"); carve(b, cut)
    lbox(F, 2, 2, L - 2, D - 2, 1.5, 4.2, "clothes", 1.0)

def desk(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    lbox(F, 0, 0, L, D, 6.8, 7.8, "desktop", .2)
    lbox(F, 0, 0, 1.2, D, 0, 6.8, "side"); lbox(F, L - 12, 0, L, D, 0, 6.8, "drawers", .2)
    for z in (1, 3.2, 5.2): lbox(F, L - 11.2, D - .1, L - .8, D + .3, z, z + 1.5, "drawer")
    m = o.get("monitors", 1)
    for i in range(m):
        uc = L * (i + 1) / (m + 1); lbox(F, uc - 8.5, 2, uc + 8.5, 3, 9, 16, "monitor", .1)
        lbox(F, uc - 1, 2.2, uc + 1, 3.5, 7.8, 9, "neck"); lbox(F, uc - 3, 1.5, uc + 3, 5, 7.8, 8.2, "foot")
    if m: lbox(F, L * .3, D * .45, L * .7, D * .62, 7.8, 8.3, "keyboard", .1)
    if o.get("lamp"):
        c = F(L * .85, 4); mcyl(c[0], c[1], 1.8, 1.8, 7.8, 8.3, "lampbase"); mcyl(c[0], c[1], .4, .4, 8.3, 12, "arm", 8); mcyl(c[0], c[1], 2.6, 2.6, 12, 14, "shade", 18, cone_top=.5)
    lbox(F, L * .05, D * .3, L * .25, D * .6, 7.8, 8.6, "books", .1)

def office_chair(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face); c = F(L / 2, D / 2)
    for k in range(5):
        a = k * 2 * math.pi / 5; mbox(c[0] + math.cos(a) * 8 - .5, c[1] + math.sin(a) * 8 - .5, c[0] + math.cos(a) * 8 + .5, c[1] + math.sin(a) * 8 + .5, 0, .9, "caster")
    mcyl(c[0], c[1], .7, .7, .5, 4, "gas", 8)
    mcyl(c[0], c[1], L * .42, D * .42, 4, 5.4, "seat", 24, 1.0)
    lbox(F, L * .15, 0, L * .85, 2.2, 5.4, 12.5, "back", 1.0)

def bookshelf(x, y, w, h, face, o):
    import random; random.seed(int(x * 13 + y))
    L, D, F = frame(x, y, w, h, face)
    lbox(F, 0, 0, L, 1, 0, 15, "back"); lbox(F, 0, 0, 1, D, 0, 15, "sideA"); lbox(F, L - 1, 0, L, D, 0, 15, "sideB")
    lbox(F, 0, 0, L, D, 15, 16, "top", .2)
    for z in (0, 4.8, 9.8): lbox(F, 1, 1, L - 1, D, z, z + .8, "plank")
    for z in (.8, 5.6, 10.6):
        u = 1.3
        while u < L - 2:
            t = random.uniform(1.1, 2.4); hh = random.uniform(2.6, 3.9)
            lbox(F, u, 1.3, u + t, D - random.uniform(.6, 2), z, z + hh, "book"); u += t + random.uniform(0, .5)

def tent(x, y, w, h, face, o):
    c = (x + w / 2, y + h / 2); mcyl(c[0], c[1], w / 2, h / 2, 0, 16, "tent", 4, cone_top=.0)
    for k in range(4):
        a = k * math.pi / 2 + math.pi / 4; mcyl(c[0] + math.cos(a) * 1.5, c[1] + math.sin(a) * 1.5, .3, .3, 14, 19, "pole", 6)

def beanbag(x, y, w, h, face, o):
    c = (x + w / 2, y + h / 2); msphere(c[0], c[1], w / 2, h / 2, 3.2, 2.6, "beanbag"); msphere(c[0] - 2, c[1] - 2, w / 3, h / 3, 2.6, 4.5, "dent")

def toy_chest(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face); lbox(F, 0, 0, L, D, 0, 6, "chest", .4); lbox(F, -.3, -.3, L + .3, D + .3, 6, 7, "lid", .4)
    c = F(L / 2, D + .5); mcyl(c[0], c[1], .7, .7, 4.2, 5, "latch", 8)

def blocks(x, y, w, h, face, o):
    import random; random.seed(7)
    for k in range(7):
        bx, by = x + random.uniform(0, w - 4), y + random.uniform(0, h - 4); s = random.uniform(2.2, 3.4)
        mbox(bx, by, bx + s, by + s, 0, s, "block"); 
    mbox(x + 6, y + 8, x + 9, y + 11, 3, 6, "block")

def rug(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face); lbox(F, 0, 0, L, D, 0, .35, "rug"); lbox(F, 2, 2, L - 2, D - 2, .35, .45, "border")

def garage_shelves(x, y, w, h, face, o):
    import random; random.seed(3)
    L, D, F = frame(x, y, w, h, face)
    for u in (0, L / 2, L): c = F(u, 0); d = F(u, D); mbox(min(c[0], d[0]) - .5, min(c[1], d[1]) - .5, max(c[0], d[0]) + .5, max(c[1], d[1]) + .5, 0, 15, "upright")
    for z in (1.5, 6, 10.5, 14.5): lbox(F, 0, 0, L, D, z, z + .6, "shelf")
    for z in (2.1, 6.6, 11.1):
        u = 2
        while u < L - 8:
            bw = random.uniform(8, 18); lbox(F, u, 1, u + bw, D - 1, z, z + random.uniform(2.5, 3.8), "box", .2); u += bw + random.uniform(1, 4)

def workbench(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    lbox(F, 0, 0, L, D, 7.5, 8.6, "bench", .2); lbox(F, 0, 0, L, 1, 8.6, 17, "pegboard")
    for u in (2, L - 2): lbox(F, u - 1, 2, u + 1, D - 2, 0, 7.5, "leg")
    lbox(F, 2, 2, L - 2, D - 2, 1.5, 2.2, "lower")
    c = F(L * .2, D * .5); lbox(F, L * .15, D * .3, L * .27, D * .75, 8.6, 11, "vise", .2)
    lbox(F, L * .5, D * .35, L * .62, D * .7, 8.6, 10.5, "toolbox", .3)

def car(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)    # 'face' = direction the nose points; L across, D along
    lbox(F, 4, 0, L - 4, D, 2.2, 7, "body", 2.2)
    lbox(F, 9, D * .22, L - 9, D * .68, 7, 12.5, "cabin", 2.5)
    lbox(F, 11, D * .6, L - 11, D * .66, 7.5, 12, "windshield")
    for v in (D * .16, D * .82):
        for u in (2.2, L - 2.2):
            c = F(u, v); mcyl(c[0], c[1], 3.4, 7, 0, 5.4, "wheel", 20)
    for u in (8, L - 8):
        c = F(u, D - .2); mcyl(c[0], c[1], 3.2, .6, 4.4, 6.2, "headlight", 14)

def bin_round(x, y, w, h, face, o):
    c = (x + w / 2, y + h / 2); mcyl(c[0], c[1], w / 2, h / 2, 0, 9, "can", 20, cone_top=1.08); mcyl(c[0], c[1], w / 2 * 1.15, h / 2 * 1.15, 9, 9.8, "lid", 20)
    mbox(c[0] - 2, c[1] - .4, c[0] + 2, c[1] + .4, 9.8, 10.6, "handle")

def bin(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face); lbox(F, 0, 0, L, D, 0, 8, "bin", .6); lbox(F, -.2, -.2, L + .2, D + .2, 8, 8.8, "lid", .4)

def cabinet(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face); lbox(F, 0, 0, L, D, 0, 11, "cab", .2); lbox(F, 1, D - .1, L - 1, D + .3, 1, 10, "door")

def dock(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face); lbox(F, 1, 0, L - 1, o.get("deep", 5), 0, o.get("hgt", 5), "dock", .6); lbox(F, 0, 0, L, D, 0, .4, "ramp", .3)

def bowl(x, y, w, h, face, o):
    c = (x + w / 2, y + h / 2); mcyl(c[0], c[1], 6, 6, 7, 8.6, "bowl", 20, cone_top=1.3)
    for (dx, dy) in ((-2, -1), (2, -1.5), (.5, 2)): msphere(c[0] + dx, c[1] + dy, 1.9, 1.9, 1.7, 9.2, "fruit")

def patio_table(x, y, w, h, face, o):
    c = (x + w / 2, y + h / 2); mcyl(c[0], c[1], w / 2, h / 2, 7, 7.8, "ptop", 32); mcyl(c[0], c[1], 1, 1, 0, 7, "post", 10)
    mcyl(c[0], c[1], 6, 6, 0, .6, "foot", 18); mcyl(c[0], c[1], .5, .5, 7.8, 17, "umbrella_pole", 8)

def lounger(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    lbox(F, 0, 0, L, D, 2.5, 3.8, "lounge", .6); lbox(F, 0, 0, L, D * .3, 3.8, 8, "backrest", .8)
    for v in (2, D - 2):
        for u in (2, L - 2): c = F(u, v); mcyl(c[0], c[1], .6, .6, 0, 2.5, "leg", 8)

def grill(x, y, w, h, face, o):
    # Kamado Joe: the ceramic egg with its two side shelves bolted to the band, front handle and daisy-wheel top vent
    c = (x + w / 2, y + h / 2); r = min(h / 2 - .5, w / 4)
    msphere(c[0], c[1], r, r, 6.5, 6.6, "lid")                       # the egg, sitting on the patio
    mcyl(c[0], c[1], r * 1.02, r * 1.02, 6.3, 6.9, "band", 28)          # hinge band where lid meets base
    mcyl(c[0], c[1], r * .28, r * .28, 12.6, 13.6, "firebox", 14)      # cast-iron top vent
    for sx in (-1, 1):
        x0 = c[0] + sx * (r + .4); x1 = c[0] + sx * (w / 2)
        mbox(min(x0, x1), c[1] - r * .7, max(x0, x1), c[1] + r * .7, 6.3, 6.9, "sideshelf")
    mbox(c[0] - 2.5, c[1] + r - .2, c[0] + 2.5, c[1] + r + .8, 7.2, 8, "handle")

def bush(x, y, w, h, face, o):
    import random; random.seed(int(x + y * 3))
    for k in range(6):
        cx = x + w * random.uniform(.25, .75); cy = y + h * random.uniform(.3, .7); r = min(w, h) * random.uniform(.25, .4)
        msphere(cx, cy, r, r, r * .8, r * .7, "bush")

def mailbox(x, y, w, h, face, o):
    c = (x + w / 2, y + h / 2); mbox(c[0] - .7, c[1] - .7, c[0] + .7, c[1] + .7, 0, 9, "post")
    mbox(x, y + 1, x + w, y + h - 1, 9, 13, "box", .8); mbox(x + w - 1, y + 1, x + w - .5, y + 3, 13, 16, "flag")

KINDS = dict(bed=bed, nightstand=nightstand, dresser=dresser, counter=counter, counter_sink=lambda *a: counter(*a, sink=True),
             range=range_, fridge=fridge, wall_oven=wall_oven, island=island, table=table, chair=chair, highchair=highchair, bench=bench,
             stool=stool, sofa=sofa, chaise=chaise, coffee_table=coffee_table, tv_console=tv_console, fireplace=fireplace, tree=tree,
             floor_lamp=floor_lamp, plant=plant, pouf=pouf, game_table=game_table, console=console, hamper=hamper, tub=tub, shower=shower,
             vanity=vanity, toilet=toilet, shelf=shelf, washer=washer, dryer=dryer, basket=basket, desk=desk, office_chair=office_chair,
             bookshelf=bookshelf, tent=tent, beanbag=beanbag, toy_chest=toy_chest, blocks=blocks, rug=rug, garage_shelves=garage_shelves,
             workbench=workbench, car=car, bin_round=bin_round, bin=bin, cabinet=cabinet, dock=dock, bowl=bowl, patio_table=patio_table,
             lounger=lounger, grill=grill, bush=bush, mailbox=mailbox)


# ---- smaller furnishings: things sitting on top of other things (z = the surface they sit on) ----
EXTRAS = [
  ("throw", 280, 212, 6, 11, "e", {"z": 4.6}), ("throw", 280, 298, 6, 11, "e", {"z": 4.6}), ("throw", 342, 351, 11, 6, "n", {"z": 4.6}),
  ("throw_blanket", 300, 326, 18, 22, "s", {"z": 4.6}),
  ("coffee_maker", 58, 254, 9, 9, "e", {"z": 9.4}), ("knife_block", 59, 292, 5, 6, "e", {"z": 9.4}), ("canisters", 59, 306, 6, 12, "e", {"z": 9.4}),
  ("kettle", 122, 334, 7, 7, "n", {"z": 10.3}),
  ("paper_towel", 205, 245, 5, 5, "s", {"z": 9.4}), ("dish_rack", 200, 304, 12, 14, "w", {"z": 9.4}), ("plant_small", 159, 330, 7, 7, "s", {"z": 9.4}),
  ("towel", 604, 168, 8, 5, "n", {"z": 9}), ("towel", 700, 168, 8, 5, "n", {"z": 9}), ("towel", 336, 440, 8, 5, "s", {"z": 9}),
  ("plant_small", 649, 170, 6, 6, "s", {"z": 9}), ("soap", 670, 47, 6, 4, "s", {"z": 6.5}), ("bathmat", 548, 120, 18, 12, "s", {"z": 0}),
  ("books_stack", 618, 197, 10, 7, "s", {"z": 10.2}), ("plant_small", 678, 196, 7, 7, "s", {"z": 10.2}), ("jewelry_box", 732, 380, 8, 6, "w", {"z": 10.2}),
  ("tray_small", 61, 572, 10, 8, "e", {"z": 10.2}), ("plant_small", 63, 620, 7, 7, "s", {"z": 10.2}), ("plant_small", 360, 590, 7, 7, "s", {"z": 10.2}),
  ("throw_blanket", 60, 706, 20, 40, "e", {"z": 6.2}), ("throw_blanket", 330, 707, 20, 40, "w", {"z": 6.2}),
  ("stuffed_bear", 120, 712, 7, 7, "s", {"z": 5.2}), ("stuffed_bear", 296, 715, 7, 7, "s", {"z": 5.2}),
  ("lamp_table", 185, 425, 7, 7, "s", {"z": 7.8}), ("mug", 185, 405, 3, 3, "s", {"z": 7.8}), ("plant_small", 62, 380, 9, 9, "s", {"z": 0}),
  ("books_stack", 356, 267, 8, 6, "s", {"z": 6.5}), ("candles", 503, 208.4, 8, 6, "w", {"z": 13}), ("stockings", 493.1, 197.5, 3, 32, "w", {"z": 11, "rot": -45, "c": (504, 214)}),
  ("presents", 447, 222, 22, 12, "s", {"z": 0}), ("basket_logs", 514, 238, 10, 10, "s", {"z": 0}), ("lamp_table", 736, 240, 6, 6, "s", {"z": 6}),
  ("shoe_rack", 414, 520, 26, 8, "s", {"z": 0}), ("coat_hooks", 395, 474, 4, 22, "e", {"z": 8}),
  ("detergent", 728, 450, 6, 5, "w", {"z": 12.5}), ("bikes", 520, 590, 22, 42, "e", {"z": 0}), ("toolchest", 694, 735, 20, 14, "n", {"z": 0}),
]

def _onz(z, fn):
    n0 = len(OBJS); fn()
    for ob in OBJS[n0:]:
        ob.location.z += z

def throw(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face); lbox(F, 0, 0, L, D, 0, 3.4, "throw", 1.3)
def throw_blanket(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face); lbox(F, 0, 0, L, D, 0, .7, "throw", .3); lbox(F, 0, 0, L, D * .18, .7, 1.4, "fold", .3)
def coffee_maker(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face); lbox(F, 0, 0, L, D, 0, 1, "base", .2); lbox(F, 0, 0, L, D * .45, 1, 7, "machine", .4)
    c = F(L / 2, D * .72); mcyl(c[0], c[1], 1.8, 1.8, 1, 4, "carafe", 14, cone_top=.8)
def knife_block(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face); lbox(F, 0, 0, L, D, 0, 4.5, "block", .2)
    for i in range(4): c = F(1 + i * (L - 2) / 3, D * .3); mbox(c[0] - .25, c[1] - .25, c[0] + .25, c[1] + .25, 4.5, 6, "handle")
def canisters(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    for i, hh in enumerate((5, 4, 3)): c = F(L / 2, 2 + i * 4); mcyl(c[0], c[1], 1.8, 1.8, 0, hh, "canister", 14); mcyl(c[0], c[1], 1.9, 1.9, hh, hh + .5, "lid", 14)
def kettle(x, y, w, h, face, o):
    c = (x + w / 2, y + h / 2); msphere(c[0], c[1], 3.2, 3.2, 2.6, 2.4, "kettle"); mcyl(c[0], c[1], .9, .9, 4.6, 5.4, "knob", 10)
    mbox(c[0] + 2.6, c[1] - .4, c[0] + 4.6, c[1] + .4, 2.5, 3.2, "spout")
def board(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face); lbox(F, 0, 0, L, D, 0, .6, "plank", .2)
    for (a, b) in ((.3, .3), (.5, .4), (.65, .6)): c = F(L * a, D * b); mcyl(c[0], c[1], 1, 1, .6, 1.1, "slice", 10)
def fruit(x, y, w, h, face, o): bowl(x - 3, y - 3, w + 6, h + 6, face, o); [ob.location.__setattr__("z", ob.location.z - 7) for ob in OBJS[-4:]]
def paper_towel(x, y, w, h, face, o):
    c = (x + w / 2, y + h / 2); mcyl(c[0], c[1], 2.2, 2.2, 0, .4, "base", 12); mcyl(c[0], c[1], 2, 2, .4, 6, "roll", 16)
def dish_rack(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face); lbox(F, 0, 0, L, D, 0, .6, "tray", .2)
    for i in range(4): lbox(F, 1, 2 + i * (D - 4) / 3, L - 1, 2.6 + i * (D - 4) / 3, .6, 5, "plate", .2)
def plant_small(x, y, w, h, face, o): plant(x, y, w, h, face, o)
def towel(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    for i in range(3): lbox(F, 0, 0, L, D, i * 1.1, i * 1.1 + 1, "towel", .4)
def soap(x, y, w, h, face, o):
    c = (x + 2, y + 2); mcyl(c[0], c[1], 1.4, 1.4, 0, 3, "bottle", 12); mcyl(x + w - 1.5, y + 2, 1.2, 1.2, 0, 3.6, "bottle", 12)
def bathmat(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face); lbox(F, 0, 0, L, D, 0, .5, "rug", .3)
def books_stack(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    for i in range(3): lbox(F, .3 * i, .2 * i, L - .3 * (2 - i), D - .2 * i, i * 1.1, i * 1.1 + 1, "book", .1)
def jewelry_box(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face); lbox(F, 0, 0, L, D, 0, 2.2, "chest", .3); lbox(F, -.2, -.2, L + .2, D + .2, 2.2, 2.8, "lid", .3)
def tray_small(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face); lbox(F, 0, 0, L, D, 0, .5, "tray", .2); c = F(L * .3, D * .5); mcyl(c[0], c[1], 1.3, 1.3, .5, 3.5, "candle", 10)
def stuffed_bear(x, y, w, h, face, o):
    c = (x + w / 2, y + h / 2); msphere(c[0], c[1] + .8, 2.6, 2.2, 2, 1.8, "bear"); msphere(c[0], c[1] - 1.8, 1.8, 1.6, 1.6, 4, "bearhead")
    for dx in (-1.3, 1.3): msphere(c[0] + dx, c[1] - 2.4, .7, .7, .6, 5.4, "ear")
def cube_shelf(x, y, w, h, face, o):
    # low 2x2 cube organiser: dark frame, a middle divider and shelf, fabric bins in the bottom cubes
    L, D, F = frame(x, y, w, h, face)
    lbox(F, 0, 0, L, 1, 0, 9, "tier"); lbox(F, 0, 0, 1, D, 0, 9, "tier"); lbox(F, L - 1, 0, L, D, 0, 9, "tier")
    lbox(F, L / 2 - .5, 0, L / 2 + .5, D, 0, 9, "tier"); lbox(F, 0, 0, L, D, 9, 9.8, "tier", .2)
    lbox(F, 1, 1, L - 1, D, 4.3, 5, "tier"); lbox(F, 1, 1, L - 1, D, 0, .6, "tier")
    for u0, u1 in ((1.3, L / 2 - .8), (L / 2 + .8, L - 1.3)): lbox(F, u0, 1.5, u1, D - .4, .6, 4.1, "pouf", .3)
    c = F(L * .3, D * .5); mcyl(c[0], c[1], 1.8, 1.8, 9.8, 10.4, "lampbase", 14); mcyl(c[0], c[1], .35, .35, 10.4, 14, "stem", 8)
    mcyl(c[0], c[1], 3.6, 3.6, 14, 17, "shade", 20, cone_top=.6)

def side_table_round(x, y, w, h, face, o):
    # little pedestal side table with a round top
    c = (x + w / 2, y + h / 2); r = min(w, h) / 2
    mcyl(c[0], c[1], r * .55, r * .55, 0, .6, "leg", 16); mcyl(c[0], c[1], .9, .9, .6, 7.2, "leg", 12)
    mcyl(c[0], c[1], r, r, 7.2, 8, "tabletop", 28, bevel=.2)
    mbox(c[0] - 3, c[1] - 2.5, c[0] + 3, c[1] + 2.5, 8, 10, "book", .2)

def open_nightstand(x, y, w, h, face, o):
    # two-tier open shelf beside the headboard
    L, D, F = frame(x, y, w, h, face)
    for u in (0, L - 1):
        for v in (0, D - 1): lbox(F, u, v, u + 1, v + 1, 0, 7, "upright")
    for z in (.6, 3.6, 6.4): lbox(F, 0, 0, L, D, z, z + .6, "plank", .1)
    lbox(F, 3, 3, L * .55, D - 3, 7, 8.4, "book", .2); mcyl(*F(L * .75, D * .5), 1.1, 1.1, 7, 10, "bottle", 12)

def lamp_table(x, y, w, h, face, o):
    c = (x + w / 2, y + h / 2); mcyl(c[0], c[1], 2, 2, 0, .5, "lampbase", 14); mcyl(c[0], c[1], .35, .35, .5, 4.5, "stem", 8)
    mcyl(c[0], c[1], 3.4, 3.4, 4.5, 7, "shade", 20, cone_top=.6)
def mug(x, y, w, h, face, o):
    c = (x + w / 2, y + h / 2); mcyl(c[0], c[1], 1.3, 1.3, 0, 2.2, "mug", 12); mbox(c[0] + 1.2, c[1] - .3, c[0] + 2, c[1] + .3, .6, 1.8, "handle")
def candles(x, y, w, h, face, o):
    for (dx, dy, hh) in ((1.5, 1.5, 3), (4.5, 3, 2), (6.5, 1.8, 4)): mcyl(x + dx, y + dy, 1, 1, 0, hh, "candle", 10)
def stockings(x, y, w, h, face, o):
    for i in range(4): yy = y + 3 + i * 8; mbox(x, yy, x + 2.4, yy + 3, -4, 0, "stocking", .3); mbox(x - 1.5, yy + 1.5, x + 2.4, yy + 3.2, -5.2, -3.6, "toe", .3)
def presents(x, y, w, h, face, o):
    import random; random.seed(11)
    for k in range(5):
        s = random.uniform(4, 7); px = x + random.uniform(0, w - s); py = y + random.uniform(0, h - s)
        mbox(px, py, px + s, py + s, 0, s * .7, "present", .2); mbox(px + s / 2 - .4, py, px + s / 2 + .4, py + s, s * .7, s * .7 + .25, "ribbon")
def basket_logs(x, y, w, h, face, o):
    c = (x + w / 2, y + h / 2); mcyl(c[0], c[1], w / 2, h / 2, 0, 4, "basket", 18)
    for dy in (-2, 0, 2): mbox(c[0] - 4, c[1] + dy - .8, c[0] + 4, c[1] + dy + .8, 4, 5.4, "log", .6)
def shoe_rack(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face); lbox(F, 0, 0, L, D, 0, 4, "cab", .2)
    for i in range(4): u = 2 + i * (L - 4) / 4; lbox(F, u, 1, u + 4, D - 1, 4, 5.6, "shoe", .8)
def coat_hooks(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face); lbox(F, 0, 0, L, 1, 0, 1.5, "plank")
    for i in range(3): u = 3 + i * (L - 6) / 2; lbox(F, u - 2.5, 1, u + 2.5, 4.5, -6, 0, "coat", 1.0)
def detergent(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face); lbox(F, 0, 0, L, D, 0, 4, "jug", .6); c = F(L * .3, D * .5); mcyl(c[0], c[1], .9, .9, 4, 5, "cap", 10)
def bikes(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face)
    for u in (L * .3, L * .7):
        for v in (D * .2, D * .8): c = F(u, v); mcyl(c[0], c[1], 6.5, .6, 0, 13, "wheel", 4); 
        a = F(u, D * .2); b = F(u, D * .8); mbox(min(a[0], b[0]) - .4, min(a[1], b[1]), max(a[0], b[0]) + .4, max(a[1], b[1]), 7, 8, "bikeframe")
def toolchest(x, y, w, h, face, o):
    L, D, F = frame(x, y, w, h, face); lbox(F, 0, 0, L, D, 0, 11, "toolchest", .3)
    for i in range(5): lbox(F, 1, D - .1, L - 1, D + .3, 1 + i * 2, 2.6 + i * 2, "drawer")

KINDS.update(dict(throw=throw, throw_blanket=throw_blanket, coffee_maker=coffee_maker, knife_block=knife_block, canisters=canisters, kettle=kettle,
  board=board, fruit=fruit, paper_towel=paper_towel, dish_rack=dish_rack, plant_small=plant_small, towel=towel, soap=soap, bathmat=bathmat,
  books_stack=books_stack, jewelry_box=jewelry_box, tray_small=tray_small, stuffed_bear=stuffed_bear, lamp_table=lamp_table, cube_shelf=cube_shelf, side_table_round=side_table_round, open_nightstand=open_nightstand, mug=mug,
  candles=candles, stockings=stockings, presents=presents, basket_logs=basket_logs, shoe_rack=shoe_rack, coat_hooks=coat_hooks,
  detergent=detergent, bikes=bikes, toolchest=toolchest))
CATALOG.extend(EXTRAS)

def chase(x, y, w, h, face, o):
    pts = o["pts"]; me = bpy.data.meshes.new("chase"); bm = bmesh.new()
    lo = [bm.verts.new((*P2(*p), 0)) for p in pts]; hi = [bm.verts.new((*P2(*p), WALL_H)) for p in pts]
    bm.faces.new(lo[::-1]); bm.faces.new(hi)
    for i in range(3): j = (i + 1) % 3; bm.faces.new((lo[i], lo[j], hi[j], hi[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); _link(me, "chase")
KINDS["chase"] = chase

def _rotate(objs, deg, c):
    """turn freshly built pieces about a map point (map coords, y down): for things set across a corner"""
    a = math.radians(deg); ca, sa = math.cos(a), math.sin(a)
    for ob in objs:
        for v in ob.data.vertices:
            mx, my = v.co.x - c[0], -v.co.y - c[1]
            v.co.x = c[0] + mx * ca - my * sa; v.co.y = -(c[1] + mx * sa + my * ca)

def build_furniture():
    for e in CATALOG:
        kind, x, y, w, h, face = e[:6]; o = e[6] if len(e) > 6 else {}
        n0 = len(OBJS)
        try:
            if o.get("z"): _onz(o["z"], lambda: KINDS[kind](x, y, w, h, face, o))
            else: KINDS[kind](x, y, w, h, face, o)
        except Exception as ex: print("FURN FAIL", kind, x, y, ex)
        if o.get("rot"): _rotate(OBJS[n0:], o["rot"], o["c"])
    # bevel modifiers become real geometry, so the shear and the ink see the rounded edges
    for ob in OBJS:
        if ob.modifiers:
            bpy.context.view_layer.objects.active = ob
            for m in list(ob.modifiers): bpy.ops.object.modifier_apply(modifier=m.name)
    return OBJS
