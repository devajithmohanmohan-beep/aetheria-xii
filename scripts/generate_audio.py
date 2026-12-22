#!/usr/bin/env python3
"""Generate natural neural female narration audio for every AI lesson.

Needs: pip install --user edge-tts  (uses Microsoft Edge neural voices, no API key)
Run from the aetheria-xii folder:  python3 scripts/generate_audio.py
Outputs: public/audio/<lesson>.m4a + <lesson>.json (cue + word timings) + manifest.json
"""
import asyncio
import json
import os
import re
import subprocess
import sys
import time

import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public', 'audio')
LESSONS = os.path.join(ROOT, 'scripts', 'lessons.json')

VOICE = 'en-IN-NeerjaNeural'   # natural, warm Indian English female
RATE = '-6%'
PITCH = '-2Hz'
CONCURRENCY = 5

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


def norm(token: str) -> str:
    return re.sub(r'[^a-z0-9]', '', token.lower())


async def synth_lesson(lesson: dict, sem: asyncio.Semaphore) -> None:
    lid = lesson['id']
    m4a = os.path.join(OUT, lid + '.m4a')
    meta = os.path.join(OUT, lid + '.json')
    if os.path.exists(m4a) and os.path.exists(meta):
        print(f'[skip] {lid} already done', flush=True)
        return

    cues_text = [speakable(c) for c in lesson['cues']]
    full_text = '\n'.join(cues_text)

    async with sem:
        last_err = None
        for attempt in range(4):
            try:
                t0 = time.time()
                tmp_mp3 = os.path.join('/tmp', lid + '.mp3')
                boundaries = []
                comm = edge_tts.Communicate(
                    full_text, VOICE, rate=RATE, pitch=PITCH, boundary='WordBoundary'
                )
                with open(tmp_mp3, 'wb') as f:
                    async for chunk in comm.stream():
                        if chunk['type'] == 'audio':
                            f.write(chunk['data'])
                        elif chunk['type'] == 'WordBoundary':
                            boundaries.append({
                                'offset': chunk['offset'] / 1e7,
                                'duration': chunk['duration'] / 1e7,
                                'text': chunk['text'],
                            })
                if not boundaries:
                    raise RuntimeError('no word boundaries returned')

                # map cue starts using token alignment (splits 'section1' into 'section','1')
                def sub_tokens(text: str):
                    out = []
                    for w in text.split():
                        out.extend(p.lower() for p in re.findall(r'[A-Za-z]+|\d+', w))
                    return out

                B = []
                for b in boundaries:
                    B.extend((b['offset'], p.lower()) for p in re.findall(r'[A-Za-z]+|\d+', str(b['text'])))
                expected = []
                for ci, text in enumerate(cues_text):
                    for tok in sub_tokens(text):
                        expected.append((ci, tok))
                starts = [None] * len(cues_text)
                bi = 0
                nb = len(B)
                for ci, tok in expected:
                    limit = min(nb, bi + 40)
                    found = None
                    for j in range(bi, limit):
                        if B[j][1] == tok:
                            found = j
                            break
                    if found is not None:
                        if starts[ci] is None:
                            starts[ci] = B[found][0]
                        bi = found + 1

                # fill missing starts with a smooth fallback
                total_words = sum(max(1, len(t.split())) for t in cues_text)
                last_end = boundaries[-1]['offset'] + boundaries[-1]['duration']
                est_dur = last_end + 0.5
                prev = 0.0
                acc = 0
                for ci, text in enumerate(cues_text):
                    if starts[ci] is None:
                        starts[ci] = prev + (acc / max(1, total_words)) * est_dur if ci > 0 else 0.0
                    starts[ci] = max(starts[ci], prev)
                    prev = starts[ci]
                    acc += max(1, len(text.split()))

                cue_meta = []
                for ci, text in enumerate(cues_text):
                    start = round(starts[ci], 2)
                    end = round(starts[ci + 1], 2) if ci + 1 < len(cues_text) else round(est_dur, 2)
                    cue_meta.append({'start': start, 'end': end, 'text': lesson['cues'][ci]})

                words = [
                    [round(b['offset'], 2), round(b['duration'], 2), b['text']]
                    for b in boundaries
                ]

                # convert to compact high quality AAC
                subprocess.run(
                    ['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '32000', tmp_mp3, m4a],
                    check=True,
                    capture_output=True,
                )
                os.remove(tmp_mp3)

                data = {
                    'id': lid,
                    'voice': VOICE,
                    'duration': round(est_dur, 2),
                    'cues': cue_meta,
                    'words': words,
                    'engine': 'neural',
                }
                with open(meta, 'w') as f:
                    json.dump(data, f, separators=(',', ':'))
                dur = int(est_dur)
                print(
                    f'[done] {lid}  {dur // 60}:{dur % 60:02d}  words={len(words)}  {time.time() - t0:.0f}s',
                    flush=True,
                )
                return
            except Exception as exc:  # retry on network errors
                last_err = exc
                print(f'[retry {attempt + 1}] {lid}: {exc}', flush=True)
                await asyncio.sleep(2 + attempt * 2)
        print(f'[FAILED] {lid}: {last_err}', flush=True)


async def main() -> None:
    os.makedirs(OUT, exist_ok=True)
    with open(LESSONS) as f:
        lessons = json.load(f)
    only = sys.argv[1:] if len(sys.argv) > 1 else None
    if only:
        lessons = [l for l in lessons if l['id'] in only]
    sem = asyncio.Semaphore(CONCURRENCY)
    await asyncio.gather(*(synth_lesson(l, sem) for l in lessons))

    # rebuild manifest from whatever is on disk
    manifest = {'voice': VOICE, 'engine': 'neural', 'lessons': {}}
    with open(LESSONS) as f:
        all_lessons = json.load(f)
    for l in all_lessons:
        meta = os.path.join(OUT, l['id'] + '.json')
        if os.path.exists(meta):
            with open(meta) as f:
                d = json.load(f)
            manifest['lessons'][l['id']] = {
                'duration': d['duration'],
                'voice': d['voice'],
                'cues': len(d['cues']),
            }
    with open(os.path.join(OUT, 'manifest.json'), 'w') as f:
        json.dump(manifest, f, separators=(',', ':'))
    print('manifest lessons:', len(manifest['lessons']), flush=True)


if __name__ == '__main__':
    asyncio.run(main())
