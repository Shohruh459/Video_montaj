#!/usr/bin/env python3
"""Original (o'zimiz sintez qilgan) fon musiqasi va ovoz effektlari — litsenziya muammosi yo'q (mualliflik huquqi bizda).

  python3 scripts/synth_bed.py music out.wav --dur 45 --bpm 112
  python3 scripts/synth_bed.py sfx out.wav --dur 45 --whoosh 3.2,7.8 --pop 1.0,2.0 --boom 20.5

make_video.py build: "music": "synth" va/yoki "sfx": true shu modulni chaqiradi."""
import argparse
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 48000
rng = np.random.default_rng(7)  # deterministik


def _lp(x, fc, order=2):
    return signal.sosfilt(signal.butter(order, fc, "low", fs=SR, output="sos"), x)


def _hp(x, fc, order=2):
    return signal.sosfilt(signal.butter(order, fc, "high", fs=SR, output="sos"), x)


def _bp(x, lo, hi):
    return signal.sosfilt(signal.butter(2, [lo, hi], "band", fs=SR, output="sos"), x)


def _put(buf, x, t, pan=0.0, gain=1.0):
    i = int(t * SR)
    if i >= buf.shape[0] or i < 0:
        return
    n = min(len(x), buf.shape[0] - i)
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    buf[i:i + n, 0] += x[:n] * gain * l * 1.414
    buf[i:i + n, 1] += x[:n] * gain * r * 1.414


def _midi(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def _env(n, a, d):
    t = np.arange(n) / SR
    return np.minimum(t / max(a, 1e-4), 1) * np.exp(-t / d)


def music(dur, bpm=112):
    N = int((dur + 2) * SR)
    buf = np.zeros((N, 2))
    beat = 60.0 / bpm
    bar = 4 * beat
    # C – G – Am – F
    chords = [[60, 64, 67], [59, 62, 67], [57, 60, 64], [60, 65, 69]]
    roots = [36, 43, 33, 41]
    kick_t = []
    nb = int((dur + 2) / bar) + 1
    # pad
    pad = np.zeros((N, 2))
    for b in range(nb):
        ch = chords[b % 4]
        n = int(bar * SR)
        t = np.arange(n) / SR
        x = np.zeros(n)
        for note in ch:
            for det in (-0.12, 0.0, 0.12):
                f = _midi(note) * 2 ** (det / 12)
                x += signal.sawtooth(2 * np.pi * f * t) * 0.12
        x = _lp(x, 1800)
        e = np.minimum(t / 0.25, 1) * np.minimum((bar - t) / 0.35, 1)
        _put(pad, x * e, b * bar, 0, 0.5)
    # bass
    bass = np.zeros((N, 2))
    for b in range(nb):
        for k, off in enumerate([0, 1.5, 2.5, 3.25]):
            n = int(0.42 * beat * SR * (1.4 if k == 0 else 1))
            t = np.arange(n) / SR
            f = _midi(roots[b % 4] + (12 if k == 3 else 0))
            x = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t)
            x = np.tanh(x * 1.6) * _env(n, 0.004, 0.22)
            _put(bass, x, b * bar + off * beat, 0, 0.55)
    # pluck arpeggio (8-lik, ping-pong)
    pl = np.zeros((N, 2))
    for b in range(nb):
        ch = chords[b % 4]
        seq = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 12, ch[0] + 24, ch[2] + 12, ch[1] + 12, ch[2] + 12]
        for k, note in enumerate(seq):
            n = int(0.5 * SR)
            t = np.arange(n) / SR
            f = _midi(note)
            x = signal.sawtooth(2 * np.pi * f * t, 0.5) * 0.5 + np.sin(2 * np.pi * f * t) * 0.5
            x = _lp(x, 3200) * _env(n, 0.003, 0.11)
            _put(pl, x, b * bar + k * beat / 2, -0.5 if k % 2 else 0.5, 0.33)
    d = int(beat * 0.75 * SR)  # eko
    echo = np.zeros_like(pl)
    echo[d:] = pl[:-d] * 0.35
    echo = echo[:, ::-1]
    pl = pl + echo
    # drums
    dr = np.zeros((N, 2))
    sidech = np.ones(N)
    for b in range(nb):
        for k in range(4):
            tt = b * bar + k * beat
            if tt < 2 * beat * 2 and b == 0:  # birinchi taktda kick yo'q (kirish)
                pass
            else:
                n = int(0.28 * SR)
                t = np.arange(n) / SR
                f = 48 + 90 * np.exp(-t * 28)
                ph = 2 * np.pi * np.cumsum(f) / SR
                x = np.sin(ph) * np.exp(-t * 9)
                _put(dr, x, tt, 0, 0.95)
                i = int(tt * SR)
                m = min(int(0.22 * SR), N - i)
                if m > 0:
                    sidech[i:i + m] *= 1 - 0.55 * np.exp(-np.arange(m) / SR * 11)
            if k in (1, 3) and b >= 1:  # clap
                n = int(0.2 * SR)
                x = _bp(rng.standard_normal(n), 1200, 5500) * _env(n, 0.001, 0.07)
                _put(dr, x, tt, 0.1, 0.55)
        for k in range(8):
            if b >= 0:
                n = int(0.06 * SR)
                x = _hp(rng.standard_normal(n), 7500) * _env(n, 0.0005, 0.018)
                _put(dr, x, b * bar + k * beat / 2 + (beat / 2 if False else 0), 0.3 if k % 2 else -0.3, 0.16 if k % 2 == 0 else 0.26)
    mixd = (pad + bass) * sidech[:, None] + pl + dr
    mixd = mixd[: int(dur * SR)]
    mixd = np.tanh(mixd * 0.9)
    mixd /= max(1e-6, np.abs(mixd).max()) / 0.7
    return mixd


def sfx(dur, whoosh=(), pop=(), boom=(), tick=()):
    N = int(dur * SR)
    buf = np.zeros((N, 2))
    for t in whoosh:  # t = kesish vaqti; whoosh undan oldin boshlanib, kesishda tugaydi
        n = int(0.5 * SR)
        tt = np.arange(n) / SR
        nz = rng.standard_normal(n)
        lo = _lp(nz, 900) * np.exp(-((tt - 0.28) / 0.14) ** 2)
        hi = _hp(nz, 2500) * np.exp(-((tt - 0.38) / 0.09) ** 2)
        x = (lo * 0.9 + hi * 0.8)
        _put(buf, x, max(0, t - 0.38), 0, 0.55)
    for t in pop:
        n = int(0.16 * SR)
        tt = np.arange(n) / SR
        f = 900 * np.exp(-tt * 14) + 300
        x = np.sin(2 * np.pi * np.cumsum(f) / SR) * _env(n, 0.001, 0.045)
        _put(buf, x, t, 0, 0.5)
    for t in boom:
        n = int(0.9 * SR)
        tt = np.arange(n) / SR
        f = 70 * np.exp(-tt * 3) + 35
        x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 4.5)
        x += _lp(rng.standard_normal(n), 400) * np.exp(-tt * 12) * 0.5
        _put(buf, x, t, 0, 0.9)
    for t in tick:
        n = int(0.05 * SR)
        x = _bp(rng.standard_normal(n), 2500, 6500) * _env(n, 0.0005, 0.012)
        _put(buf, x, t, 0, 0.6)
    pk = np.abs(buf).max()
    if pk > 0:
        buf /= pk / 0.8
    return buf


def save(path, buf):
    wavfile.write(path, SR, (np.clip(buf, -1, 1) * 32767).astype(np.int16))


def parse(s):
    return [float(x) for x in s.split(",") if x.strip()] if s else []


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("kind", choices=["music", "sfx"])
    ap.add_argument("out")
    ap.add_argument("--dur", type=float, required=True)
    ap.add_argument("--bpm", type=float, default=112)
    ap.add_argument("--whoosh", default="")
    ap.add_argument("--pop", default="")
    ap.add_argument("--boom", default="")
    ap.add_argument("--tick", default="")
    a = ap.parse_args()
    save(a.out, music(a.dur, a.bpm) if a.kind == "music" else sfx(a.dur, parse(a.whoosh), parse(a.pop), parse(a.boom), parse(a.tick)))
    print("OK", a.out)
