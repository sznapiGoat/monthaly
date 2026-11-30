"""Hero video MontHaly: hala podle realizace Lhotka nad Bečvou (15 × 30 × 6 m) se postaví a kamera ji obletí.

Spuštění (Blender 5.3, bez okna):
  blender -b -P render/hala.py -- --mode draft --frames 1,60,120,180,216,400 --out <složka>
  blender -b -P render/hala.py -- --mode final --out <složka>          # PNG sekvence, Cycles

Klip A (snímky 1–216, 9 s): základy → rámy → vaznice → opláštění → štíty a vrata.
Klip B (snímky 217–590, 15,6 s): druhá kamera obletí hotovou halu o 360° stálou rychlostí, smyčka bez švu.
Navazuje polohou i rychlostí na kameru klipu A, takže A plynule přejde v B.
"""

import math
import sys
import argparse
import bpy
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
ap = argparse.ArgumentParser()
ap.add_argument("--mode", default="draft", choices=["draft", "final"])
ap.add_argument("--frames", default="1,60,120,180,216,400")
ap.add_argument("--out", required=True)
ap.add_argument("--start", type=int, default=1)
ap.add_argument("--end", type=int, default=696)
ap.add_argument("--samples", type=int, default=24)
ap.add_argument("--threshold", type=float, default=0.03, help="práh adaptivního vzorkování (snímky 1–152 stavby jely s 0.01 a 48 vzorky)")
ap.add_argument("--persistent", action="store_true", help="scéna zůstane v paměti mezi snímky: rychlejší, ale Blender postupně nabírá RAM")
ap.add_argument("--assets", default="", help="složka s CC0 podklady z Poly Haven (HDRI, asfalt, tráva)")
ap.add_argument("--hdri", default="kloppenheim_06_4k.hdr", help="obloha ze složky --assets")
ap.add_argument("--sun-az", type=float, default=38.6, help="azimut slunce v HDRI (°): (x / šířka - 0,5) * 360 nejjasnějšího bodu")
ap.add_argument("--sun-el", type=float, default=7.9, help="výška slunce v HDRI (°)")
ap.add_argument("--sun-energy", type=float, default=3.0, help="lampa slunce; 0, když je slunce v HDRI zapečené naplno")
args = ap.parse_args(argv)

FPS = 24
A_END = 216
B_LEN = 374  # snímků na celé kolečko obletu (rychlost, kterou kamera přijíždí ze stavby)
TOTAL = A_END + B_LEN

# Rozměry haly (m)
W, L, H = 15.0, 30.0, 6.0
PITCH = math.radians(15)
HR = H + (W / 2) * math.tan(PITCH)
BAY = 5.0
FRAMES_Y = [-L / 2 + i * BAY for i in range(int(L / BAY) + 1)]

# ---------------------------------------------------------------- scéna
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.fps = FPS
scene.frame_start = 1
scene.frame_end = TOTAL
prefs = bpy.context.preferences.edit


def interp(kind):
    prefs.keyframe_new_interpolation_type = kind


# ---------------------------------------------------------------- materiály
def material(name, color, rough=0.5, metal=0.0, bump=None, noise=None):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*color, 1)
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    coord = nt.nodes.new("ShaderNodeTexCoord")
    if noise:
        # Barevná nerovnoměrnost (asfalt, tráva, beton).
        nz = nt.nodes.new("ShaderNodeTexNoise")
        nz.inputs["Scale"].default_value = noise[0]
        nz.inputs["Detail"].default_value = 8
        ramp = nt.nodes.new("ShaderNodeValToRGB")
        ramp.color_ramp.elements[0].color = (*noise[1], 1)
        ramp.color_ramp.elements[1].color = (*noise[2], 1)
        nt.links.new(coord.outputs["Object"], nz.inputs["Vector"])
        nt.links.new(nz.outputs["Fac"], ramp.inputs["Fac"])
        nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
    if bump:
        # Trapézové vlny plechu: vodorovné pásy po `bump` m.
        wave = nt.nodes.new("ShaderNodeTexWave")
        wave.wave_type = "BANDS"
        wave.bands_direction = "Z"
        wave.wave_profile = "SAW"
        wave.inputs["Scale"].default_value = 1 / bump
        wave.inputs["Distortion"].default_value = 0
        b = nt.nodes.new("ShaderNodeBump")
        b.inputs["Strength"].default_value = 1.0
        b.inputs["Distance"].default_value = 0.04
        nt.links.new(coord.outputs["Object"], wave.inputs["Vector"])
        nt.links.new(wave.outputs["Fac"], b.inputs["Height"])
        nt.links.new(b.outputs["Normal"], bsdf.inputs["Normal"])
    return m


M_STEEL = material("ocel", (0.62, 0.64, 0.66), rough=0.35, metal=1.0)
M_WALL = material("plech", (0.075, 0.088, 0.13), rough=0.38, metal=0.55, bump=0.25)
M_ROOF = material("pvc", (0.86, 0.87, 0.88), rough=0.45)
M_TRIM = material("lemovani", (0.9, 0.9, 0.9), rough=0.3, metal=0.4)
M_DARK = material("vnitrek", (0.01, 0.01, 0.012), rough=0.9)
M_DOOR = material("dvere", (0.07, 0.08, 0.11), rough=0.35, metal=0.6)
M_CONC = material("beton", (0.3, 0.3, 0.29), rough=0.9, noise=(4, (0.24, 0.24, 0.23), (0.36, 0.35, 0.34)))
M_ASPH = material("asfalt", (0.1, 0.1, 0.1), rough=0.78, noise=(0.6, (0.07, 0.07, 0.075), (0.15, 0.15, 0.15)))
M_GRASS = material("trava", (0.1, 0.16, 0.05), rough=0.95, noise=(0.15, (0.08, 0.12, 0.03), (0.2, 0.22, 0.08)))


def textured(name, prefix, tile, tint=(1, 1, 1)):
    """Materiál z textur Poly Haven (diff, rough, nor_gl), opakování po `tile` m."""
    import os

    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    coord = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (1 / tile, 1 / tile, 1 / tile)
    nt.links.new(coord.outputs["Object"], mp.inputs["Vector"])

    def img(suffix, color):
        n = nt.nodes.new("ShaderNodeTexImage")
        n.image = bpy.data.images.load(os.path.join(args.assets, f"{prefix}_{suffix}_2k.jpg"))
        if not color:
            n.image.colorspace_settings.name = "Non-Color"
        nt.links.new(mp.outputs["Vector"], n.inputs["Vector"])
        return n

    diff = img("diff", True)
    mix = nt.nodes.new("ShaderNodeMixRGB")
    mix.blend_type = "MULTIPLY"
    mix.inputs["Fac"].default_value = 1
    mix.inputs["Color2"].default_value = (*tint, 1)
    nt.links.new(diff.outputs["Color"], mix.inputs["Color1"])
    nt.links.new(mix.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(img("rough", False).outputs["Color"], bsdf.inputs["Roughness"])
    nm = nt.nodes.new("ShaderNodeNormalMap")
    nt.links.new(img("nor_gl", False).outputs["Color"], nm.inputs["Color"])
    nt.links.new(nm.outputs["Normal"], bsdf.inputs["Normal"])
    return m


if args.assets:
    M_ASPH = textured("asfalt_tex", "asphalt_01", 4.0, (0.7, 0.7, 0.72))
    M_GRASS = textured("trava_tex", "aerial_grass_rock", 11.0, (0.85, 0.95, 0.75))

# ---------------------------------------------------------------- geometrie
def box(name, dims, loc, rot=(0, 0, 0), mat=None, origin="center", parent=None):
    """Kvádr z vlastní sítě. origin: center / bottom (z=0 dole) / ystart (y=0 na začátku)."""
    dx, dy, dz = (d / 2 for d in dims)
    ox = oy = oz = 0.0
    if origin == "bottom":
        oz = dz
    elif origin == "ystart":
        oy = dy
    v = [(sx * dx + ox, sy * dy + oy, sz * dz + oz) for sx in (-1, 1) for sy in (-1, 1) for sz in (-1, 1)]
    f = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    me = bpy.data.meshes.new(name)
    me.from_pydata(v, [], f)
    me.update()
    ob = bpy.data.objects.new(name, me)
    ob.location = loc
    ob.rotation_euler = rot
    if mat:
        me.materials.append(mat)
    if parent:
        ob.parent = parent
    scene.collection.objects.link(ob)
    return ob


def ribbed(name, length, height, loc, rot_z=0.0, mat=None, origin="bottom", period=0.25, depth=0.035):
    """Trapézový plech jako geometrie: vodorovné vlny po `period` m, hloubka `depth` m.
    Lokálně: x podél délky (střed), z výška od 0, y hloubka vln."""
    prof = []
    n = max(1, int(round(height / period)))
    per = height / n
    for k in range(n):
        z0 = k * per
        prof += [(z0, 0.0), (z0 + per * 0.15, depth), (z0 + per * 0.5, depth), (z0 + per * 0.65, 0.0)]
    prof.append((height, 0.0))
    hx = length / 2
    v, f = [], []
    for i, (z, y) in enumerate(prof):
        v += [(-hx, y, z), (hx, y, z)]
        if i:
            a = 2 * (i - 1)
            f.append((a, a + 1, a + 3, a + 2))
    me = bpy.data.meshes.new(name)
    me.from_pydata(v, [], f)
    me.update()
    ob = bpy.data.objects.new(name, me)
    ob.location = loc
    ob.rotation_euler = (0, 0, rot_z)
    if mat:
        me.materials.append(mat)
    scene.collection.objects.link(ob)
    return ob


def poly(name, verts, mat, parent=None):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], [list(range(len(verts)))])
    me.update()
    ob = bpy.data.objects.new(name, me)
    me.materials.append(mat)
    if parent:
        ob.parent = parent
    scene.collection.objects.link(ob)
    return ob


def empty(name, loc=(0, 0, 0)):
    e = bpy.data.objects.new(name, None)
    e.location = loc
    scene.collection.objects.link(e)
    return e


def key(ob, path, frame, value, kind="BEZIER"):
    interp(kind)
    setattr(ob, path, value)
    ob.keyframe_insert(path, frame=frame)


def appear(ob, frame):
    """Do snímku `frame` prvek v renderu není (jinak by byl vidět jako tenká čára)."""
    key(ob, "hide_render", max(frame - 1, 0), True, "CONSTANT")
    key(ob, "hide_render", frame, False, "CONSTANT")


def grow(ob, frame, dur, axis=2):
    """Prvek vyroste z nuly podél osy (původ musí být na začátku)."""
    appear(ob, frame)
    s = list(ob.scale)
    s[axis] = 0.001
    key(ob, "scale", frame, tuple(s))
    s[axis] = 1
    key(ob, "scale", frame + dur, tuple(s))


# Terén
box("travnik", (600, 600, 0.1), (0, 0, -0.06), mat=M_GRASS)
box("asfalt", (46, 70, 0.04), (2, -6, -0.02), mat=M_ASPH)

# 1) Základové patky (snímky 1–30)
for i, y in enumerate(FRAMES_Y):
    for x in (-W / 2, W / 2):
        p = box(f"patka_{i}_{x}", (0.6, 0.6, 0.12), (x, y, 0), mat=M_CONC, origin="bottom")
        grow(p, 2 + i * 3, 10)

# 2) Rámy spuštěné jeřábem shora (snímky 24–100)
raft_len = math.hypot(W / 2, HR - H) + 0.2
theta = math.atan2(HR - H, W / 2)
for i, y in enumerate(FRAMES_Y):
    fr = empty(f"ram_{i}", (0, y, 0))
    for sx in (-1, 1):
        box(f"sloup_{i}_{sx}", (0.3, 0.22, H), (sx * W / 2, 0, 0), mat=M_STEEL, origin="bottom", parent=fr)
        box(f"vaznik_{i}_{sx}", (raft_len, 0.22, 0.34), (sx * W / 4, 0, (H + HR) / 2), rot=(0, sx * theta, 0), mat=M_STEEL, parent=fr)
    start = 24 + i * 9
    for ch in fr.children:
        appear(ch, start)
    key(fr, "location", start, (0, y, 14))
    key(fr, "location", start + 22, (0, y, 0))

# 3) Vaznice a paždíky podélně (snímky 96–136)
purlins = []
for sx in (-1, 1):
    for t in (0.0, 0.33, 0.66, 1.0):
        x = sx * (W / 2) * (1 - t)
        z = H + (HR - H) * t + 0.2
        purlins.append((x, z))
    for z in (2.0, 4.0):
        purlins.append((sx * (W / 2 + 0.02), z))  # paždíky za plechem, ne skrz vlny
for j, (x, z) in enumerate(purlins):
    pu = box(f"vaznice_{j}", (0.14, L, 0.14), (x, -L / 2, z), mat=M_STEEL, origin="ystart")
    grow(pu, 96 + j * 2, 22, axis=1)

# 4) Opláštění stěn po polích, zespodu nahoru (snímky 132–176)
for i in range(len(FRAMES_Y) - 1):
    yc = FRAMES_Y[i] + BAY / 2
    for sx in (-1, 1):
        wpan = ribbed(f"stena_{i}_{sx}", BAY + 0.02, H, (sx * (W / 2 + 0.22), yc, 0), rot_z=sx * math.pi / 2, mat=M_WALL)
        grow(wpan, 132 + i * 5 + (0 if sx < 0 else 2), 18)

# 5) Střešní membrána po polích (snímky 150–190)
roof_len = math.hypot(W / 2 + 0.4, HR - H + 0.1)
for i in range(len(FRAMES_Y) - 1):
    for sx in (-1, 1):
        rp = box(
            f"strecha_{i}_{sx}",
            (roof_len, BAY + 0.02, 0.04),
            (sx * (W / 4 + 0.1), FRAMES_Y[i], (H + HR) / 2 + 0.36),
            rot=(0, sx * theta, 0),
            mat=M_ROOF,
            origin="ystart",
        )
        grow(rp, 150 + i * 5, 16, axis=1)

# Lemování okapů
for sx in (-1, 1):
    tr = box(f"okap_{sx}", (0.2, L + 0.4, 0.18), (sx * (W / 2 + 0.3), -L / 2 - 0.2, H + 0.05), mat=M_TRIM, origin="ystart")
    grow(tr, 176, 14, axis=1)

# 6) Štíty: stěna s vraty vpředu, celá vzadu, bílé trojúhelníky (snímky 176–212)
yF, yB = -L / 2 - 0.22, L / 2 + 0.22
gab = []
# přední stěna kolem vrat (vrata 5 × 5,3 m, posunutá doprava jako v Lhotce)
gab.append(ribbed("predni_l", 6.5, H, (-W / 2 + 3.25, yF, 0), rot_z=math.pi, mat=M_WALL))
gab.append(ribbed("predni_p", 3.5, H, (W / 2 - 1.75, yF, 0), rot_z=math.pi, mat=M_WALL))
gab.append(ribbed("predni_nad", 5.0, H - 5.3, (1.5, yF, 5.3), rot_z=math.pi, mat=M_WALL))
gab.append(ribbed("zadni", W, H, (0, yB, 0), mat=M_WALL))
for k, g in enumerate(gab):
    grow(g, 176 + k * 3, 16)
inside = box("otvor_vrat", (5.0, 0.04, 5.3), (1.5, yF + 0.3, 0), mat=M_DARK, origin="bottom")
grow(inside, 176, 1)
door = box("dvere", (1.0, 0.08, 2.1), (-2.5, yF - 0.03, 0), mat=M_DOOR, origin="bottom")
grow(door, 196, 10)
for nm, y in (("stit_predni", yF - 0.01), ("stit_zadni", yB + 0.01)):
    tri = poly(nm, [(-W / 2 - 0.25, 0, H), (W / 2 + 0.25, 0, H), (0, 0, HR + 0.4)], M_ROOF)
    tri.location = (0, y, 0)
    grow(tri, 192, 18, axis=0)

# ---------------------------------------------------------------- světlo
world = bpy.data.worlds.new("svet")
scene.world = world
world.use_nodes = True
wn = world.node_tree
bg = wn.nodes["Background"]
if args.assets:
    # Obloha z HDRI (Poly Haven, CC0). Poloha slunce zjištěná z nejjasnějšího bodu HDRI.
    import os

    env = wn.nodes.new("ShaderNodeTexEnvironment")
    env.image = bpy.data.images.load(os.path.join(args.assets, args.hdri))
    wn.links.new(env.outputs["Color"], bg.inputs["Color"])
    bg.inputs["Strength"].default_value = 1.0
    SUN_AZ, SUN_EL = math.radians(args.sun_az), math.radians(args.sun_el)
    sun_dir = Vector((-math.cos(SUN_AZ) * math.cos(SUN_EL), math.sin(SUN_AZ) * math.cos(SUN_EL), math.sin(SUN_EL)))
else:
    sky = wn.nodes.new("ShaderNodeTexSky")
    for t in ("MULTIPLE_SCATTERING", "NISHITA", "SINGLE_SCATTERING", "HOSEK_WILKIE"):
        try:
            sky.sky_type = t
            break
        except TypeError:
            continue
    SUN_EL, SUN_ROT = math.radians(4.5), math.radians(215)
    for attr, val in (("sun_elevation", SUN_EL), ("sun_rotation", SUN_ROT), ("altitude", 300), ("air_density", 1.4), ("dust_density", 3.0)):
        if hasattr(sky, attr):
            setattr(sky, attr, val)
    bg.inputs["Strength"].default_value = 0.35
    wn.links.new(sky.outputs["Color"], bg.inputs["Color"])
    sun_dir = Vector((math.cos(SUN_ROT) * math.cos(SUN_EL), math.sin(SUN_ROT) * math.cos(SUN_EL), math.sin(SUN_EL)))

sun_data = bpy.data.lights.new("slunce", "SUN")
sun_data.energy = args.sun_energy if args.assets else 3.0
sun_data.color = (1.0, 0.76, 0.55)
sun_data.angle = math.radians(2.0)
sun = bpy.data.objects.new("slunce", sun_data)
# Světlo míří od slunce ke scéně: osa -Z lampy = -sun_dir.
sun.rotation_euler = (-sun_dir).to_track_quat("-Z", "Y").to_euler()
scene.collection.objects.link(sun)

# ---------------------------------------------------------------- kamera
target = empty("cil", (0, 0, 3.2))
pivot = empty("pivot")
cam_data = bpy.data.cameras.new("kamera")
cam_data.lens = 30
cam_data.shift_x = -0.15  # hala vpravo, vlevo místo pro text
cam_data.clip_end = 2000
cam = bpy.data.objects.new("kamera", cam_data)
cam.location = (0, -50, 5.0)
cam.parent = pivot
scene.collection.objects.link(cam)
tt = cam.constraints.new("TRACK_TO")
tt.target = target
tt.track_axis = "TRACK_NEGATIVE_Z"
tt.up_axis = "UP_Y"
scene.camera = cam

# Klip A: Blender 5.3 při keyframe_insert ignoruje typ interpolace z předvoleb, kamera stavby proto jede
# po Bézierově křivce (pomalý rozjezd). Snímky 1–216 jsou tak už vyrendrované, křivka musí zůstat přesně takhle.
A0 = math.radians(-40)
key(pivot, "rotation_euler", 1, (0, 0, A0))
key(pivot, "rotation_euler", 697, (0, 0, A0 + math.radians(0.75 * 696)))


def fcurves(ob):
    act = ob.animation_data.action
    try:
        return list(act.fcurves)
    except AttributeError:  # vrstvené akce (Blender 4.4+)
        return [fc for layer in act.layers for strip in layer.strips for cb in strip.channelbags for fc in cb.fcurves]


# Klip B: druhá kamera, stálá rychlost, přesně 360° za B_LEN snímků. Začíná tam, kde je kamera A ve snímku 217.
rot_a = next(fc for fc in fcurves(pivot) if fc.data_path == "rotation_euler" and fc.array_index == 2)
B0 = rot_a.evaluate(A_END + 1)
pivot_b = empty("pivot_oblet")
cam_b = bpy.data.objects.new("kamera_oblet", cam_data)
cam_b.location = cam.location
cam_b.parent = pivot_b
scene.collection.objects.link(cam_b)
tt_b = cam_b.constraints.new("TRACK_TO")
tt_b.target = target
tt_b.track_axis = "TRACK_NEGATIVE_Z"
tt_b.up_axis = "UP_Y"
key(pivot_b, "rotation_euler", A_END + 1, (0, 0, B0))
key(pivot_b, "rotation_euler", A_END + 1 + B_LEN, (0, 0, B0 + 2 * math.pi))
for fc in fcurves(pivot_b):
    for kp in fc.keyframe_points:
        kp.interpolation = "LINEAR"
scene.timeline_markers.new("stavba", frame=1).camera = cam
scene.timeline_markers.new("oblet", frame=A_END + 1).camera = cam_b

# ---------------------------------------------------------------- render
r = scene.render
r.resolution_x, r.resolution_y = 1920, 1080
r.resolution_percentage = 100 if args.mode == "final" else 50
r.image_settings.file_format = "PNG"
try:
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"
except TypeError:
    pass

if args.mode == "final":
    r.engine = "CYCLES"
    cp = bpy.context.preferences.addons["cycles"].preferences
    for dev in ("OPTIX", "CUDA"):
        try:
            cp.compute_device_type = dev
            break
        except TypeError:
            continue
    cp.get_devices()
    for d in cp.devices:
        d.use = d.type != "CPU"
    scene.cycles.device = "GPU"
    scene.cycles.samples = args.samples
    scene.cycles.use_denoising = True
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = args.threshold
    r.use_persistent_data = args.persistent
    scene.frame_start, scene.frame_end = args.start, args.end
    r.filepath = args.out.rstrip("/\\") + "/f_####"
    r.use_overwrite = False  # přerušený render jde navázat
    bpy.ops.render.render(animation=True)
else:
    for eng in ("BLENDER_EEVEE", "BLENDER_EEVEE_NEXT"):
        try:
            r.engine = eng
            break
        except TypeError:
            continue
    for f in [int(x) for x in args.frames.split(",")]:
        scene.frame_set(f)
        r.filepath = f"{args.out.rstrip('/')}/draft_{f:04d}.png"
        bpy.ops.render.render(write_still=True)
print("HOTOVO")
