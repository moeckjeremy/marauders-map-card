# blender -b -P house_post.py -- OUTDIR : merge house3d_shade.png + house3d_lines.png into house.png, in the map's ink-and-paper style
import bpy, sys, os, numpy as np
out = sys.argv[sys.argv.index("--") + 1]
def load(n):
    im = bpy.data.images.load(os.path.join(out, n)); w, h = im.size
    return np.array(im.pixels[:], dtype=np.float32).reshape(h, w, 4)
sh, ln, tx = load("house3d_shade.png"), load("house3d_lines.png"), load("house3d_tex.png")
H, W = sh.shape[:2]
lum = sh[..., :3].mean(-1); a = sh[..., 3]
paper = np.array([.83, .72, .50], np.float32)     # the parchment's own tone, so solids read as the same paper
ink = np.array([.17, .10, .04], np.float32)
solid = a > .98                                    # walls/furniture are opaque; the shadow-caught floor is partly clear
lit = np.clip((lum - .25) / .6, 0, 1)              # 1 = facing the light, 0 = in shade
# pen hatching on the shaded sides: diagonal strokes, denser the darker it gets
yy, xx = np.mgrid[0:H, 0:W]
hatch = (((xx + yy) % 9) < 1.9).astype(np.float32) * np.clip((.75 - lit) / .5, 0, 1)
col = paper * (.58 + .42 * lit)[..., None]
col = col * (1 - hatch[..., None] * .75) + ink * hatch[..., None] * .75
# surface patterns (wood grain, fabric, rug, stone courses), only where the solid is what we see
pat = (1 - tx[..., :3].mean(-1)) * (tx[..., 3] > .5)
col = col * (1 - pat[..., None] * .6) + ink * pat[..., None] * .6
rgb = np.where(solid[..., None], col, ink)
alpha = np.where(solid, .9, np.clip(a * .55, 0, .5))  # floor: shadows only, as soft ink
# ink lines over everything
la = ln[..., 3]
rgb = rgb * (1 - la[..., None]) + ink * la[..., None]
alpha = np.maximum(alpha, la)
img = bpy.data.images.new("house", W, H, alpha=True); img.alpha_mode = "STRAIGHT"
img.pixels.foreach_set(np.dstack([rgb, alpha]).astype(np.float32).ravel())
img.filepath_raw = os.path.join(out, "house.png"); img.file_format = "PNG"; img.save(); print("POST DONE")
