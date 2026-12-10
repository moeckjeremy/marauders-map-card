# MODE "tex": every solid is drawn as white with its surface pattern in black, flat-lit (no shadows).
# house_post.py lays these patterns on as fine pen work: wood grain, fabric stipple, rug lattice, stone courses on walls.
import bpy

def _n(nt, t, **kw):
    n = nt.nodes.new(t)
    for k, v in kw.items(): setattr(n, k, v)
    return n

def _math(nt, op, a, b=None, clamp=False):
    m = _n(nt, "ShaderNodeMath", operation=op, use_clamp=clamp)
    for i, v in enumerate((a, b)):
        if v is None: continue
        if isinstance(v, (int, float)): m.inputs[i].default_value = v
        else: nt.links.new(v, m.inputs[i])
    return m.outputs[0]

def _line(nt, coord, period, width):
    """1 on thin stripes: frac(coord/period) < width"""
    return _math(nt, "LESS_THAN", _math(nt, "FRACT", _math(nt, "DIVIDE", coord, period)), width)

def tex_material(m, kind, lean):
    nt = m.node_tree; nt.nodes.clear()
    out = _n(nt, "ShaderNodeOutputMaterial"); em = _n(nt, "ShaderNodeEmission")
    geo = _n(nt, "ShaderNodeNewGeometry"); sep = _n(nt, "ShaderNodeSeparateXYZ"); nt.links.new(geo.outputs["Position"], sep.inputs[0])
    nsep = _n(nt, "ShaderNodeSeparateXYZ"); nt.links.new(geo.outputs["Normal"], nsep.inputs[0])
    z = sep.outputs[2]
    x = _math(nt, "SUBTRACT", sep.outputs[0], _math(nt, "MULTIPLY", z, lean[0]))   # undo the lean: patterns stay glued to the object
    y = _math(nt, "SUBTRACT", sep.outputs[1], _math(nt, "MULTIPLY", z, lean[1]))
    top = _math(nt, "GREATER_THAN", nsep.outputs[2], .5)
    ink = None
    if kind == "wall":
        hatch = _line(nt, _math(nt, "ADD", x, y), 2.6, .22)                           # cap: diagonal hatch, like the drawn map's wall caps
        course = _line(nt, z, 2.5, .1)                                                  # faces: stone courses
        ink = _math(nt, "ADD", _math(nt, "MULTIPLY", hatch, top), _math(nt, "MULTIPLY", course, _math(nt, "SUBTRACT", 1, top)))
    elif kind == "wood":
        cv = _n(nt, "ShaderNodeCombineXYZ"); nt.links.new(x, cv.inputs[0]); nt.links.new(y, cv.inputs[1]); nt.links.new(z, cv.inputs[2])
        w = _n(nt, "ShaderNodeTexWave", wave_type="BANDS", bands_direction="X"); w.inputs["Scale"].default_value = .32
        w.inputs["Distortion"].default_value = 5; w.inputs["Detail"].default_value = 3; w.inputs["Detail Scale"].default_value = .6
        nt.links.new(cv.outputs[0], w.inputs["Vector"])
        ink = _math(nt, "GREATER_THAN", w.outputs["Fac"], .9)
    elif kind == "rug":
        a = _line(nt, _math(nt, "ADD", x, y), 5, .09); b = _line(nt, _math(nt, "SUBTRACT", x, y), 5, .09)
        ink = _math(nt, "MULTIPLY", _math(nt, "MAXIMUM", a, b), top)
    elif kind == "fabric":
        cv = _n(nt, "ShaderNodeCombineXYZ"); nt.links.new(x, cv.inputs[0]); nt.links.new(y, cv.inputs[1]); nt.links.new(z, cv.inputs[2])
        nz = _n(nt, "ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 1.6; nz.inputs["Detail"].default_value = 0
        nt.links.new(cv.outputs[0], nz.inputs["Vector"])
        ink = _math(nt, "GREATER_THAN", nz.outputs["Fac"], .7)
    elif kind == "stone":
        cv = _n(nt, "ShaderNodeCombineXYZ"); nt.links.new(x, cv.inputs[0]); nt.links.new(y, cv.inputs[1]); nt.links.new(z, cv.inputs[2])
        nz = _n(nt, "ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 3.2; nz.inputs["Detail"].default_value = 2
        nt.links.new(cv.outputs[0], nz.inputs["Vector"])
        ink = _math(nt, "MULTIPLY", _math(nt, "GREATER_THAN", nz.outputs["Fac"], .66), top)
    elif kind == "tile":
        ink = _math(nt, "MULTIPLY", _math(nt, "MAXIMUM", _line(nt, x, 4, .1), _line(nt, y, 4, .1)), top)
    v = _math(nt, "SUBTRACT", 1, ink, clamp=True) if ink is not None else 1.0
    if isinstance(v, float): em.inputs["Color"].default_value = (1, 1, 1, 1)
    else:
        c = _n(nt, "ShaderNodeCombineColor"); [nt.links.new(v, c.inputs[i]) for i in range(3)]; nt.links.new(c.outputs[0], em.inputs["Color"])
    nt.links.new(em.outputs[0], out.inputs["Surface"])
