#!/bin/zsh
# full house re-render: shade, ink lines, textures -> house.png -> house.webp
D="${0:A:h}"; B=/Applications/Blender.app/Contents/MacOS/Blender
for p in "32 shade" "1 lines" "4 tex"; do
  a=(${=p}); $B -b -P "$D/house3d.py" -- "$D" $a[1] $a[2] 2>&1 | grep -E "FURN FAIL|Error|DONE|furniture:"
done
$B -b -P "$D/house_post.py" -- "$D" 2>&1 | grep -E "Error|POST DONE"
$B -b --python-expr "import bpy; im=bpy.data.images.load('$D/house.png'); s=bpy.context.scene; s.render.image_settings.file_format='WEBP'; s.render.image_settings.quality=82; s.render.image_settings.color_mode='RGBA'; im.save_render('$D/house.webp', scene=s); print('WEBP DONE')" 2>&1 | grep -E "Error|WEBP DONE"
