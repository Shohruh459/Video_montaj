"""Kadrlar + yozuv + ovoz -> video.  python compose.py FRAMES_DIR OVERLAY_DIR OUT.mp4 [--w 540] [--voice m1]"""
import argparse, pathlib, subprocess
ap = argparse.ArgumentParser(); ap.add_argument("frames"); ap.add_argument("ov"); ap.add_argument("out"); ap.add_argument("--w", type=int, default=540); ap.add_argument("--voice", default="m1"); ap.add_argument("--preset", default="slow")
a = ap.parse_args(); here = pathlib.Path(__file__).resolve().parent; W, H = a.w, a.w * 16 // 9; k = W / 540
X = 0.4
shots = [("sun", 132, .55, 14), ("earthrise", 132, .28, 9), ("ayah", 510, .24, 9), ("moon", 468, .24, 9), ("gal", 594, 0, 0), ("end", 165, .6, 12)]   # nom, kadr, bloom, radius
start = []; t = 0
for _, n, *_r in shots: start.append(t); t += n / 30 - X
total = t + X
S = dict(zip([s[0] for s in shots], start))
voice = [(0, S["sun"] + .5), (1, S["earthrise"] + .5), (2, S["ayah"] + .9), (3, S["ayah"] + 12.9), (4, S["moon"] + .5), (5, S["moon"] + 6.7), (6, S["gal"] + .5), (7, S["gal"] + 10.2), (8, S["end"] + .7)]
T = {i: s for i, s in voice}; v2 = T[2]
# yozuv: nom, boshlanish, tugash (ay1..ay4 bir-birini ustma-ust almashtiradi)
ov = [("hook", .3, S["earthrise"] - .1), ("intro", S["earthrise"] + .5, S["ayah"] - .1),
      ("ay1", v2 - .2, v2 + 5.0), ("ay2", v2 + 5.0, v2 + 8.9), ("ay3", v2 + 8.9, T[3] - .1), ("ay4", T[3] - .1, S["moon"]),
      ("oddiy", T[4] + 1.6, T[5]), ("moon", T[5] + 3.2, S["gal"]), ("note", S["moon"] + .6, S["end"] - .1),
      ("gal0", T[6] + .3, T[7] - .1), ("gal", T[7] + .3, S["end"]), ("gal2", T[7] + 5.4, S["end"]), ("end", S["end"] + .6, total + 1)]
cmd = ["ffmpeg", "-v", "error", "-y"]; f = []
for s, n, *_r in shots: cmd += ["-framerate", "30", "-i", f"{a.frames}/{s}/%04d.png"]
for n, s, e in ov: cmd += ["-loop", "1", "-framerate", "30", "-t", f"{e - s:.3f}", "-i", f"{a.ov}/{n}.png"]
for i, _ in voice: cmd += ["-i", str(here / f"voice/seg/{a.voice}_{i}.wav")]
for i, (s, n, b, r) in enumerate(shots):
    c = f"[{i}:v]scale={W}:{H},format=gbrp,setsar=1"
    f.append(c + (f",split[a{i}][b{i}];[b{i}]gblur=sigma={r * k}[c{i}];[a{i}][c{i}]blend=all_mode=screen:all_opacity={b}[v{i}]" if b else f"[v{i}]"))
cur = "v0"
for i in range(1, len(shots)): f.append(f"[{cur}][v{i}]xfade=transition=fade:duration={X}:offset={start[i]:.3f}[x{i}]"); cur = f"x{i}"
for j, (n, s, e) in enumerate(ov):
    d = e - s; q = .12 if n in ('ay2', 'ay3', 'ay4') else .5; x = .12 if n in ('ay1', 'ay2', 'ay3') else .3
    f.append(f"[{len(shots) + j}:v]scale={W}:{H}:flags=lanczos,format=rgba,fade=in:d={q}:alpha=1,fade=out:st={d - x:.3f}:d={x}:alpha=1,setpts=PTS+{s:.3f}/TB[o{j}]")
    f.append(f"[{cur}][o{j}]overlay=eof_action=pass:format=gbrp[y{j}]"); cur = f"y{j}"
f.append(f"[{cur}]fade=in:d=0.3,fade=out:st={total - .6:.3f}:d=0.6,format=yuv420p[vo]")
o = len(shots) + len(ov)
for j, (i, s) in enumerate(voice): f.append(f"[{o + j}:a]aresample=48000,afade=in:d=0.02,areverse,afade=in:d=0.03,areverse,adelay={int(s * 1000)}:all=1[w{j}]")
f.append("".join(f"[w{j}]" for j in range(len(voice))) + f"amix={len(voice)}:normalize=0,highpass=f=70,apad,atrim=0:{total:.3f},aformat=channel_layouts=stereo[vx]")
# musiqa yo'q (oyat ostida qo'yilmaydi) - faqat juda past "fazo" shovqini
f.append(f"anoisesrc=color=brown:sample_rate=48000:amplitude=0.5:seed=3:duration={total:.3f},lowpass=f=220,highpass=f=45,tremolo=f=0.12:d=0.4,volume=-24dB,afade=in:d=1.5,afade=out:st={total - 1.5:.3f}:d=1.5,aformat=channel_layouts=stereo[am]")
f.append("[vx][am]amix=2:normalize=0[ao]")
raw = str(pathlib.Path(a.out).with_suffix(".raw.mp4"))
subprocess.run(cmd + ["-filter_complex", ";".join(f), "-map", "[vo]", "-map", "[ao]", "-t", f"{total:.3f}", "-r", "30", "-c:v", "libx264", "-profile:v", "high", "-crf", "17", "-preset", a.preset, "-c:a", "aac", "-b:a", "256k", "-ar", "48000", raw], check=True)
# -14 LUFS, ikki o'tishli
import json
j = subprocess.run(["ffmpeg", "-hide_banner", "-i", raw, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(j[j.rindex("{"):j.rindex("}") + 1])
ln = f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-c:v", "copy", "-af", ln, "-c:a", "aac", "-b:a", "256k", "-ar", "48000", "-movflags", "+faststart", a.out], check=True)
pathlib.Path(raw).unlink()
print("davomiylik", round(total, 2), {k: round(v, 2) for k, v in S.items()})
