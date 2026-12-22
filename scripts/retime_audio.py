#!/usr/bin/env python3
"""Recompute cue start/end times from the stored word timings (fast, no audio re-generation).

Run from aetheria-xii:  python3 scripts/retime_audio.py
"""
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public', 'audio')
LESSONS = os.path.join(ROOT, 'scripts', 'lessons.json')

SPEAKABLE = [
    ('→', ' gives '), ('⇒', ' implies '), ('×', ' times '), ('÷', ' divided by '),
    ('≈', ' approximately '), ('±', ' plus or minus '), ('²', ' squared '),
    ('³', ' cubed '), ('√', ' square root of '), ('∞', ' infinity '), ('π', ' pi '),
    ('Δ', ' delta '), ('Σ', ' sum of '), ('−', ' minus '),
    ('“', '"'), ('”', '"'), ('‘', "'"), ('’', "'"),
]


def speakable(text: str) -> str:
    for a, b in SPEAKABLE:
        text = text.replace(a, b)
    return text


def toks(text: str):
    out = []
    for w in text.split():
        for p in re.findall(r'[A-Za-z]+|\d+', w):
            out.append(p.lower())
    return out


def main() -> None:
    with open(LESSONS) as f:
        lessons = json.load(f)
    for lesson in lessons:
        meta_path = os.path.join(OUT, lesson['id'] + '.json')
        if not os.path.exists(meta_path):
            continue
        with open(meta_path) as f:
            d = json.load(f)

        B = []
        for w in d['words']:
            for p in re.findall(r'[A-Za-z]+|\d+', str(w[2])):
                B.append((w[0], p.lower()))
        cues = [speakable(c) for c in lesson['cues']]
        E = []
        for ci, text in enumerate(cues):
            for p in toks(text):
                E.append((ci, p))

        starts = [None] * len(cues)
        bi = 0
        nb = len(B)
        for ci, tok in E:
            found = None
            for j in range(bi, min(nb, bi + 40)):
                if B[j][1] == tok:
                    found = j
                    break
            if found is not None:
                if starts[ci] is None:
                    starts[ci] = B[found][0]
                bi = found + 1

        prev = 0.0
        for ci in range(len(cues)):
            if starts[ci] is None:
                starts[ci] = prev
            starts[ci] = max(starts[ci], prev)
            prev = starts[ci]

        dur = d['duration']
        for ci in range(len(cues)):
            start = round(starts[ci], 2)
            end = round(starts[ci + 1], 2) if ci + 1 < len(cues) else round(dur, 2)
            if end <= start:
                end = round(min(dur, start + 0.5), 2)
            d['cues'][ci] = {'start': start, 'end': end, 'text': lesson['cues'][ci]}
        d['cues'][0]['start'] = 0.0

        with open(meta_path, 'w') as f:
            json.dump(d, f, separators=(',', ':'))
        print(f'[retimed] {lesson["id"]} cues={len(cues)} lastStart={starts[-1]:.1f}s dur={dur:.1f}s')


if __name__ == '__main__':
    main()
