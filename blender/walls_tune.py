# blender -b -P walls_tune.py -- OUTDIR STRENGTH : re-grade walls_shade.npy into walls.png (transparent: ink-brown with alpha = darkness)
import bpy, sys, os, numpy as np
out, k = sys.argv[sys.argv.index("--") + 1], float(sys.argv[sys.argv.index("--") + 2])
sh = np.load(os.path.join(out, "walls_shade.npy"))
d = np.clip((1 - sh) * k, 0, 1)                      # darkness
d = np.round(d * 48) / 48; d[d < .04] = 0                # fewer levels and clean open floor: a much smaller file
ink = np.array([.16, .085, .03])                      # dark ink-brown, laid over the paper with alpha = darkness
H, W = sh.shape
img = bpy.data.images.new("w", W, H, alpha=True)
rgba = np.dstack([np.broadcast_to(ink, (H, W, 3)), d]); img.alpha_mode = "STRAIGHT"
img.pixels.foreach_set(rgba[::-1].astype(np.float32).ravel())
img.filepath_raw = os.path.join(out, "walls.png"); img.file_format = "PNG"; img.save(); print("TUNED", k)
