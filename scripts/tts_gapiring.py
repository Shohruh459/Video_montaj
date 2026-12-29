#!/usr/bin/env python3
"""Gapiring v2 (CC BY 4.0, tijoratga ruxsat; muallifni CREDITS.md da ko'rsatish shart) bilan o'zbekcha ovoz.
Ishlatish: python tts_gapiring.py lines.txt out_dir [--voice m1|f1] [--manner book|article|news|tale]
Har qator alohida WAV: out_dir/<voice>_<n>.wav.  O'rnatish: pip install gapiring "tokenizers<0.23" soundfile"""
import argparse, pathlib
from gapiring import Gapiring

ap = argparse.ArgumentParser()
ap.add_argument("lines"); ap.add_argument("out")
ap.add_argument("--voice", default="m1"); ap.add_argument("--manner", default="book")
a = ap.parse_args()
out = pathlib.Path(a.out); out.mkdir(parents=True, exist_ok=True)
tts = Gapiring()
for i, l in enumerate(x.strip() for x in open(a.lines, encoding="utf-8") if x.strip()):
    tts.save(str(out / f"{a.voice}_{i}.wav"), l, voice=a.voice, role="narrator", manner=a.manner)
    print(i, l[:50], flush=True)
