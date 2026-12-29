"""Kosmos sahnalari (Blender bpy, Cycles CPU).
python space.py SHOT OUT_DIR --frames N [--range a b] [--scale 50] [--spp 24] [--threads 4]"""
import bpy, math, argparse, pathlib, time
from mathutils import Vector
ap = argparse.ArgumentParser()
ap.add_argument("shot"); ap.add_argument("out"); ap.add_argument("--frames", type=int, default=120)
ap.add_argument("--range", type=int, nargs=2); ap.add_argument("--scale", type=int, default=50)
ap.add_argument("--spp", type=int, default=24); ap.add_argument("--threads", type=int, default=4)
a = ap.parse_args()
TEX = pathlib.Path(__file__).resolve().parent.parent / "broll/tex"
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; N = a.frames
V = Vector

class NT:
    def __init__(s, tree): s.t = tree; tree.nodes.clear()
    def n(s, kind, **inp):
        x = s.t.nodes.new(kind)
        for k, v in inp.items():
            if k.startswith("_"): setattr(x, k[1:], v)
        return x
    def l(s, o, i): s.t.links.new(o, i)
    def tex(s, name, raw=False):
        x = s.n("ShaderNodeTexImage"); x.image = bpy.data.images.load(str(TEX / name)); 
        if raw: x.image.colorspace_settings.name = "Non-Color"
        return x
    def math(s, op, p, q=None, clamp=False):
        x = s.n("ShaderNodeMath", _operation=op, _use_clamp=clamp)
        for i, v in enumerate((p, q)):
            if v is None: continue
            if isinstance(v, (int, float)): x.inputs[i].default_value = v
            else: s.l(v, x.inputs[i])
        return x.outputs[0]
    def dot(s, vec):  # normal . vec
        g = s.n("ShaderNodeNewGeometry"); d = s.n("ShaderNodeVectorMath", _operation="DOT_PRODUCT")
        s.l(g.outputs["Normal"], d.inputs[0]); d.inputs[1].default_value = V(vec).normalized(); return d.outputs["Value"], g

def newmat(n):
    m = bpy.data.materials.new(n); m.use_nodes = True; return m, NT(m.node_tree)

def sphere(name, r, loc, m, seg=192):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg // 2, radius=r, location=loc)
    o = bpy.context.object; o.name = name; bpy.ops.object.shade_smooth(); o.data.materials.append(m); return o

def earth(r, loc, sun, tilt=.41):
    m, t = newmat("earth"); out = t.n("ShaderNodeOutputMaterial"); b = t.n("ShaderNodeBsdfPrincipled")
    c = t.tex("earth-blue-marble.jpg"); w = t.tex("earth-water.png", True); h = t.tex("earth-topology.png", True); ng = t.tex("earth-night.jpg")
    t.l(c.outputs[0], b.inputs["Base Color"])
    t.l(t.math("SUBTRACT", .85, t.math("MULTIPLY", w.outputs[0], .47)), b.inputs["Roughness"])
    bu = t.n("ShaderNodeBump"); bu.inputs["Strength"].default_value = .35; bu.inputs["Distance"].default_value = .02 * r
    t.l(h.outputs[0], bu.inputs["Height"]); t.l(bu.outputs[0], b.inputs["Normal"])
    d, _ = t.dot(sun); sp = t.n("ShaderNodeSeparateColor"); t.l(ng.outputs[0], sp.inputs[0]); city = t.math("SUBTRACT", sp.outputs[0], .10, True); b.inputs["Emission Color"].default_value = (1, .62, .28, 1)
    t.l(t.math("MULTIPLY", t.math("MULTIPLY", t.math("SUBTRACT", .12, t.math("MULTIPLY", d, 1.5), True), city), 60.0), b.inputs["Emission Strength"])
    t.l(b.outputs[0], out.inputs[0])
    e = sphere("earth", r, loc, m, 256); e.rotation_euler = (tilt, 0, 0)
    objs = [e]
    if (TEX / "clouds.png").exists():
        m, t = newmat("clouds"); out = t.n("ShaderNodeOutputMaterial"); df = t.n("ShaderNodeBsdfDiffuse"); tr = t.n("ShaderNodeBsdfTransparent"); mx = t.n("ShaderNodeMixShader")
        c = t.tex("clouds.png"); df.inputs[0].default_value = (1, 1, 1, 1)
        t.l(t.math("MULTIPLY", c.outputs["Alpha"], .85), mx.inputs[0]); t.l(tr.outputs[0], mx.inputs[1]); t.l(df.outputs[0], mx.inputs[2]); t.l(mx.outputs[0], out.inputs[0])
        cl = sphere("clouds", r * 1.006, loc, m, 256); cl.rotation_euler = (tilt, 0, 0); objs.append(cl)
    m, t = newmat("atmo"); out = t.n("ShaderNodeOutputMaterial"); em = t.n("ShaderNodeEmission"); tr = t.n("ShaderNodeBsdfTransparent"); ad = t.n("ShaderNodeAddShader"); mx = t.n("ShaderNodeMixShader")
    d, g = t.dot(sun); nv = t.n("ShaderNodeVectorMath", _operation="DOT_PRODUCT"); t.l(g.outputs["Normal"], nv.inputs[0]); t.l(g.outputs["Incoming"], nv.inputs[1])
    R = 1.035; k = math.sqrt(1 - 1 / R ** 2)
    ra = t.n("ShaderNodeValToRGB"); e0 = ra.color_ramp.elements; e0[0].color = (0, 0, 0, 1); e0[1].color = (.02, .02, .02, 1)
    for p, v in ((k * .5, .22), (k, .9), (k * 1.8, .3), (.75, .06)): x = e0.new(p); x.color = (v, v, v, 1)
    t.l(nv.outputs["Value"], ra.inputs[0])
    lit = t.math("ADD", t.math("MULTIPLY", d, 1.3), .22, True)
    em.inputs[0].default_value = (.16, .42, 1, 1); t.l(t.math("MULTIPLY", t.math("MULTIPLY", ra.outputs[0], lit), 1.7), em.inputs[1])
    t.l(em.outputs[0], ad.inputs[0]); t.l(tr.outputs[0], ad.inputs[1])
    t.l(g.outputs["Backfacing"], mx.inputs[0]); t.l(ad.outputs[0], mx.inputs[1]); t.l(tr.outputs[0], mx.inputs[2]); t.l(mx.outputs[0], out.inputs[0])
    at = sphere("atmo", r * R, loc, m, 256); at.visible_shadow = False; at.visible_diffuse = False; at.visible_glossy = False
    return objs

def moon(r, loc):
    m, t = newmat("moon"); out = t.n("ShaderNodeOutputMaterial"); b = t.n("ShaderNodeBsdfDiffuse"); c = t.tex("2k_moon.jpg"); h = t.tex("2k_moon.jpg", True)
    br = t.n("ShaderNodeBrightContrast"); br.inputs[2].default_value = .12; t.l(c.outputs[0], br.inputs[0]); t.l(br.outputs[0], b.inputs[0])
    bu = t.n("ShaderNodeBump"); bu.inputs["Strength"].default_value = .45; bu.inputs["Distance"].default_value = .02 * r; t.l(h.outputs[0], bu.inputs["Height"]); t.l(bu.outputs[0], b.inputs["Normal"])
    t.l(b.outputs[0], out.inputs[0]); return sphere("moon", r, loc, m, 256)

def sun_ball(r, loc, strength=2.6):
    m, t = newmat("sun"); out = t.n("ShaderNodeOutputMaterial"); em = t.n("ShaderNodeEmission"); c = t.tex("2k_sun.jpg")
    co = t.n("ShaderNodeTexCoord"); no = t.n("ShaderNodeTexNoise"); no.noise_dimensions = "4D"; no.inputs["Scale"].default_value = 9; no.inputs["Detail"].default_value = 9; no.inputs["Distortion"].default_value = 1.2
    w = no.inputs["W"]; w.default_value = 0; w.keyframe_insert("default_value", frame=1); w.default_value = N * .0035; w.keyframe_insert("default_value", frame=N)
    t.l(co.outputs["Object"], no.inputs["Vector"])
    _, g = t.dot((0, 0, 1)); nv = t.n("ShaderNodeVectorMath", _operation="DOT_PRODUCT"); t.l(g.outputs["Normal"], nv.inputs[0]); t.l(g.outputs["Incoming"], nv.inputs[1])
    lum = t.math("MULTIPLY", t.math("POWER", t.math("ADD", no.outputs[0], .32), 3.2), t.math("ADD", t.math("MULTIPLY", nv.outputs["Value"], .75), .3))
    tn = t.n("ShaderNodeMix", _data_type="RGBA", _blend_type="MULTIPLY"); tn.inputs[0].default_value = 1; tn.inputs[7].default_value = (1, 1, 1, 1); bw = t.n("ShaderNodeRGBToBW"); t.l(c.outputs[0], bw.inputs[0]); cr = t.n("ShaderNodeValToRGB"); q = cr.color_ramp.elements; q[0].position = .12; q[0].color = (.75, .10, .004, 1); q[1].position = .75; q[1].color = (1, .85, .40, 1); z = q.new(.38); z.color = (1, .36, .03, 1); t.l(bw.outputs[0], cr.inputs[0]);
    if a.shot == "end": q[0].color, z.color, q[2].color = (1, .50, .06, 1), (1, .70, .16, 1), (1, .88, .45, 1)   # AgX qizilni pushti qiladi
    t.l(cr.outputs[0], tn.inputs[6]); t.l(tn.outputs[2], em.inputs[0]); t.l(t.math("MULTIPLY", lum, strength), em.inputs[1]); t.l(em.outputs[0], out.inputs[0])
    o = sphere("sun", r, loc, m, 256); o.visible_diffuse = False; return o

def orbit(R, c, col, w=.01, strength=1.6, rot=(0, 0, 0)):
    m, t = newmat("orb"); out = t.n("ShaderNodeOutputMaterial"); em = t.n("ShaderNodeEmission"); em.inputs[0].default_value = (*col, 1); em.inputs[1].default_value = strength; t.l(em.outputs[0], out.inputs[0])
    bpy.ops.curve.primitive_bezier_circle_add(radius=R, location=c, rotation=rot); o = bpy.context.object
    o.data.resolution_u = 128; o.data.bevel_depth = w; o.data.materials.append(m); o.visible_diffuse = False; o.visible_glossy = False; o.visible_shadow = False; return o

def sunlight(d, e=4.5):
    l = bpy.data.lights.new("s", "SUN"); l.energy = e; l.angle = .009; l.color = (1, .96, .9); o = bpy.data.objects.new("s", l)
    o.rotation_euler = V(d).to_track_quat("Z", "Y").to_euler(); sc.collection.objects.link(o)

cd = bpy.data.cameras.new("c"); cam = bpy.data.objects.new("c", cd); sc.collection.objects.link(cam); sc.camera = cam; cd.clip_end = 5000
sc.frame_start, sc.frame_end = 1, N
def look(p, t, roll=0):
    q = (V(t) - V(p)).to_track_quat("-Z", "Y"); e = q.to_matrix().to_4x4(); from mathutils import Matrix
    return (e @ Matrix.Rotation(roll, 4, "Z")).to_euler()
def lerp(p, q, s): return tuple(x + (y - x) * s for x, y in zip(p, q))
def drive(fn):   # har kadr uchun aniq qiymat (silliq, sakrashsiz)
    bpy.app.handlers.frame_change_pre.append(lambda s, d=None: fn((s.frame_current - 1) / max(1, N - 1)))

stars = .55
S = a.shot
if S == "sun":
    o = sun_ball(3, (0, 0, 0)); cd.lens = 50
    def f(s):
        p = lerp((0, -17, 1.2), (1.2, -12.5, .9), s); cam.location = p; cam.rotation_euler = look(p, lerp((0, 0, 1.0), (.3, 0, .7), s)); o.rotation_euler[2] = s * .25
    stars = .25
elif S == "earthrise":     # Yer cheti, quyosh nuri
    sd = (-.75, .35, .45); sunlight(sd); es = earth(5, (0, 0, 0), sd); cd.lens = 42
    def f(s):
        p = lerp((-1.5, -8.6, 4.4), (.2, -9.6, 5.0), s); cam.location = p; cam.rotation_euler = look(p, (.0, 0, 5.4), -.12 + .08 * s)
        for i, o in enumerate(es): o.rotation_euler[2] = 1.2 + s * (.10 + .02 * i)
elif S == "ayah":          # Yer pastda, Oy ko'tariladi; yuqori yarim matn uchun
    sd = (-.8, -.45, .35); sunlight(sd); es = earth(4.2, (0, 0, -4.9), sd); m = moon(.62, (0, 0, 0)); cd.lens = 45
    def f(s):
        ang = -.75 + s * 1.05; m.location = (math.sin(ang) * 3.4, 3.2, .1 + math.cos(ang) * 1.0); m.rotation_euler[2] = 1.6 + s * .3
        p = lerp((0, -15.5, .9), (0, -14.2, 1.0), s); cam.location = p; cam.rotation_euler = look(p, (0, 0, .5))
        for i, o in enumerate(es): o.rotation_euler[2] = 2.6 + s * (.32 + .05 * i)
elif S == "moon":          # Oy oldinda, Yer atrofida aylanadi, orbita chizig'i
    sd = (-.85, -.5, .25); sunlight(sd, 4.8); es = earth(1.7, (0, 0, 0), sd); R = 7; m = moon(.62, (R, 0, 0)); orbit(R, (0, 0, 0), (.35, .75, 1), .012, 1.4); cd.lens = 38
    def f(s):
        q = -1.75 + s * .75; m.location = (R * math.cos(q), R * math.sin(q), 0); m.rotation_euler[2] = q + 1.5
        cq = q - .16 - .10 * s; cr = 10.2 + 3.2 * s; p = (cr * math.cos(cq), cr * math.sin(cq), 1.5 + 2.4 * s); cam.location = p
        cam.rotation_euler = look(p, lerp(tuple(m.location), (0, 0, 0), .42 + .2 * s))
elif S == "end":           # Yer-Oy orbitasi yuqoridan, quyosh uzoqda
    sd = (.25, .9, .28); sunlight(sd, 5.5); es = earth(1.25, (0, 0, 0), sd); R = 3.1; m = moon(.34, (R, 0, 0)); orbit(R, (0, 0, 0), (1, .78, .4), .010, 1.5); sb = sun_ball(3.2, (5.5, 60, 9), 9); cd.lens = 40
    def f(s):
        q = -.9 + s * .7; m.location = (R * math.cos(q), R * math.sin(q), 0)
        p = lerp((0, -13, 4.2), (0, -15.5, 5.2), s); cam.location = p; cam.rotation_euler = look(p, (0, 0, 1.2)); es[0].rotation_euler[2] = 2 + s * .15
        for o in es[1:]: o.rotation_euler[2] = 2 + s * .17
drive(f)
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; t = NT(w.node_tree); out = t.n("ShaderNodeOutputWorld"); bg = t.n("ShaderNodeBackground"); e = t.n("ShaderNodeTexEnvironment")
e.image = bpy.data.images.load(str(TEX / "stars.png")); t.l(e.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = stars * 3; t.l(bg.outputs[0], out.inputs[0])
w.cycles_visibility.diffuse = False; w.cycles_visibility.glossy = False
sc.render.engine = "CYCLES"; c = sc.cycles; c.device = "CPU"; c.samples = a.spp; c.use_denoising = True; c.max_bounces = 1; c.denoising_prefilter = "NONE"; c.denoising_input_passes = "RGB"; c.caustics_reflective = c.caustics_refractive = False; c.transparent_max_bounces = 8; c.adaptive_threshold = .03
sc.render.threads_mode = "FIXED"; sc.render.threads = a.threads; sc.render.use_persistent_data = True
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = 1080, 1920, a.scale
sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"
if S == "sun": sc.view_settings.view_transform = "Standard"; sc.view_settings.look = "None"
pathlib.Path(a.out).mkdir(parents=True, exist_ok=True)
r0, r1 = a.range or (1, N)
for fr in range(r0, r1 + 1):
    fp = pathlib.Path(a.out).resolve() / f"{fr:04d}.png"
    if fp.exists(): continue
    sc.frame_set(fr); sc.render.filepath = str(fp); t0 = time.time(); bpy.ops.render.render(write_still=True); print("FRAME", S, fr, round(time.time() - t0, 1), flush=True)
