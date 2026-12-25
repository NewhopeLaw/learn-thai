"""Generate the recordings for a language pack (packs/<code>/), in a male and a female neural voice.

Run after changing a pack's content:   pip install edge-tts
                                       python tools/generate_pack_audio.py ko
Existing files are kept, so only new texts are generated. Writes:
  packs/<code>/audio/male/<id>.mp3, packs/<code>/audio/female/<id>.mp3   (id = first 10 hex chars of sha1 of the text)
  packs/<code>/audio-manifest.js     (text -> id, and the total bytes the offline download fetches)

Thai has its own generator (tools/generate_audio.py), which also saves word timings.
"""
import asyncio
import hashlib
import json
import pathlib
import subprocess
import sys

import edge_tts

ROOT = pathlib.Path(__file__).resolve().parent.parent
VOICES = {
    'ko': {'male': 'ko-KR-InJoonNeural', 'female': 'ko-KR-SunHiNeural'},
    'zh': {'male': 'zh-CN-YunxiNeural', 'female': 'zh-CN-XiaoxiaoNeural'},
    'ja': {'male': 'ja-JP-KeitaNeural', 'female': 'ja-JP-NanamiNeural'},
}
RATE = '-15%'  # the app compensates with playbackRate, see THAI_BASE_RATE in app.js

# What to say for a text the voices can't read: the rare form 塡 comes back silent, or is skipped inside a word.
SAY = {'塡': 'てん', '補塡': 'ほてん', '装塡': 'そうてん'}

# Every text the app can speak in this pack: phrases, their parts and notes, letter names, example words,
# Talk conversations (and the pieces reverse building plays), Listen's sentences and sound pairs, songs.
LIST_TEXTS = r"""
const fs = require('fs'), path = require('path');
global.window = global; // as in a browser, so that a file can name another's globals bare
global.document = {}; // some files look at it when they load; none needs it to list its texts
const [dir, root, code] = process.argv.slice(1);
// The pack's files in the order the app loads them (app/langs.js): a later file can build on an earlier one.
require(path.resolve(root, 'app/langs.js'));
const files = (window.LANGS[code] || {}).files || fs.readdirSync(dir).filter(f => f.endsWith('.js')).map(f => path.join('packs', code, f));
for (const f of files) if (!f.endsWith('audio-manifest.js')) require(path.resolve(root, f));
// Pages of their own that the app doesn't load (Korean: hangul/, from packs/ko/hangul.js).
if (fs.existsSync(path.join(dir, 'hangul.js'))) require(path.resolve(dir, 'hangul.js'));
const texts = new Set();
for (const u of (window.COURSE || { units: [] }).units) for (const it of u.items) {
  texts.add(it.th);
  for (const p of it.parts || []) texts.add(p.th);
  for (const n of it.note || []) if (n.th) texts.add(n.th);
}
for (const g of (window.LETTERS || { groups: [] }).groups) for (const it of g.items) {
  texts.add(it.name);
  if (it.example) texts.add(it.example.th);
}
for (const L of (window.HANGUL || { lessons: [] }).lessons) for (const w of L.words) texts.add(w.th);
for (const r of window.SOUND_CHANGES || []) for (const w of r.words) texts.add(w.th); // Korean: Letters > Spell
for (const j of Object.values((window.HANGUL || { jamo: {} }).jamo)) texts.add(j.name);
for (const d of Object.values(window.DIALOGUES || {})) for (const l of d.lines) {
  texts.add(l.th);
  // Talk's reverse building plays a line from its last piece backwards: pieces split at spaces, or
  // after Chinese punctuation (joined back without a space), as in app/app.js.
  const ps = l.th.split(/\s+|(?<=[，。？！；：])/).filter(Boolean);
  const join = xs => xs.reduce((a, p) => (a ? a + (/[，。？！；：]$/.test(a) ? '' : ' ') + p : p), '');
  for (let i = 1; i < ps.length; i++) texts.add(join(ps.slice(i)));
}
for (const set of window.SENTENCES || []) for (const [th] of set.items) texts.add(th);
for (const t of window.TEXTS || []) for (const [th] of t.lines) texts.add(th); // short texts (Letters > Read)
for (const set of window.SOUNDS || []) for (const [th] of set.words) texts.add(th);
for (const i of (window.LEVELS || { items: [] }).items) if (i.read) texts.add(i.say || i.th); // Levels (app/levels.js)
// A pack's own tones (packs/zh/tones.js): the same-sound sets and sound pairs of Listen.
if (window.TONES) for (const set of [...(window.TONES.CONTRASTS || []), ...(window.TONES.SOUNDS || [])]) for (const [th] of set.words) texts.add(th);
for (const song of window.SONGS || []) {
  for (const sec of song.sections || []) for (const l of sec.lines) {
    texts.add(l.th);
    const ps = l.th.split(' ').filter(Boolean);
    for (let i = 1; i < ps.length; i++) texts.add(ps.slice(i).join(' '));
  }
  for (const w of [...(song.words || []), ...(song.more || [])]) texts.add(w.th);
}
process.stdout.write(JSON.stringify([...texts]));
"""


def key(text):
    return hashlib.sha1(text.encode('utf-8')).hexdigest()[:10]


async def generate(sem, voice, out, text, failures):
    if out.exists() and out.stat().st_size > 0:
        return
    out.parent.mkdir(parents=True, exist_ok=True)
    async with sem:
        for attempt in range(4):
            try:
                audio = bytearray()
                # A few single words come back silent; a full stop after them fixes it.
                say = SAY.get(text, text) + ('.' if attempt >= 2 else '')
                async for chunk in edge_tts.Communicate(say, voice, rate=RATE).stream():
                    if chunk['type'] == 'audio':
                        audio += chunk['data']
                if not audio:
                    raise RuntimeError('no audio came back')
                out.write_bytes(bytes(audio))
                print(f'{out.parent.name:6} {text}')
                return
            except Exception as e:  # network hiccups: retry with backoff
                if attempt == 3:
                    failures.append((out.parent.name, text, repr(e)))
                await asyncio.sleep(2 * (attempt + 1))


async def main(code):
    pack = ROOT / 'packs' / code
    voices = VOICES[code]
    texts = json.loads(subprocess.check_output(['node', '-e', LIST_TEXTS, str(pack), str(ROOT), code], encoding='utf-8'))
    sem = asyncio.Semaphore(8)
    failures = []
    await asyncio.gather(*(generate(sem, v, pack / 'audio' / f / f'{key(t)}.mp3', t, failures) for f, v in voices.items() for t in texts))
    manifest = {t: key(t) for t in sorted(texts)}
    files = [pack / 'audio' / f / f'{i}.mp3' for i in sorted(set(manifest.values())) for f in voices]
    total_bytes = sum(f.stat().st_size for f in files if f.exists())
    (pack / 'audio-manifest.js').write_text(
        '// Generated by tools/generate_pack_audio.py: text -> audio file id.\n'
        'window.AUDIO = ' + json.dumps(manifest, ensure_ascii=False, indent=1) + ';\n'
        '// Every file the offline download fetches, both voices, in bytes.\n'
        f'window.AUDIO_BYTES = {total_bytes};\n',
        encoding='utf-8', newline='\n')
    print(f'{len(texts)} texts x {len(voices)} voices; {len(failures)} failed')
    for f in failures:
        print('FAILED', *f)
    sys.exit(1 if failures else 0)


if len(sys.argv) != 2 or sys.argv[1] not in VOICES:
    sys.exit(f'usage: python tools/generate_pack_audio.py <{" | ".join(VOICES)}>')
asyncio.run(main(sys.argv[1]))
