// Checks packs/ko/hangul.js: every word uses only letters taught in its lesson or before, every
// letter has its jamo entry, and the romanization matches the pronunciation (Revised Romanization).
// Checks packs/ko/sound-changes.js too: each pronunciation (`say`), in both files, against the one
// worked out from the spelling; and packs/ko/jamo.js: typing any word's keys gives the word back.
//   node tools/check_hangul.js
const path = require('path');
global.window = {};
require(path.resolve(__dirname, '../packs/ko/hangul.js'));
const H = window.HANGUL;
require(path.resolve(__dirname, '../packs/ko/jamo.js'));
require(path.resolve(__dirname, '../packs/ko/sound-changes.js'));
const { SPLIT, syl, make, keysOf, compose } = window.JAMO;
const RI = { ㄱ: 'g', ㄲ: 'kk', ㄴ: 'n', ㄷ: 'd', ㄸ: 'tt', ㄹ: 'r', ㅁ: 'm', ㅂ: 'b', ㅃ: 'pp', ㅅ: 's', ㅆ: 'ss', ㅇ: '', ㅈ: 'j', ㅉ: 'jj', ㅊ: 'ch', ㅋ: 'k', ㅌ: 't', ㅍ: 'p', ㅎ: 'h' };
const RV = { ㅏ: 'a', ㅐ: 'ae', ㅑ: 'ya', ㅒ: 'yae', ㅓ: 'eo', ㅔ: 'e', ㅕ: 'yeo', ㅖ: 'ye', ㅗ: 'o', ㅘ: 'wa', ㅙ: 'wae', ㅚ: 'oe', ㅛ: 'yo', ㅜ: 'u', ㅝ: 'wo', ㅞ: 'we', ㅟ: 'wi', ㅠ: 'yu', ㅡ: 'eu', ㅢ: 'ui', ㅣ: 'i' };
const RF = { '': '', ㄱ: 'k', ㄴ: 'n', ㄷ: 't', ㄹ: 'l', ㅁ: 'm', ㅂ: 'p', ㅇ: 'ng' };
// Romanizes a pronounced form. Tense consonants made by the sound rules (학꾜) are written plain,
// as Revised Romanization does (hakgyo), so a doubled initial after a final k/t/p is undone.
// ㅢ keeps its spelling (회의 hoeui) even where it is said ㅣ.
function rr(said, spelled) {
  const ss = [...said].map(syl), sp = [...spelled].map(syl);
  let out = '';
  ss.forEach((s, n) => {
    const prev = ss[n - 1];
    let i = RI[s.i];
    const o = sp.length === ss.length && sp[n];
    const moved = o && o.i === 'ㅇ' && sp[n - 1] && (SPLIT[sp[n - 1].f] || sp[n - 1].f).includes(s.i[0] === 'ㅆ' ? 'ㅅ' : '');
    if (o && o.i !== s.i && (RI[o.i] || moved) && /^(kk|tt|pp|ss|jj)$/.test(i)) i = i[0] === 'k' ? 'g' : i[0] === 't' ? 'd' : i[0] === 'p' ? 'b' : i[0] === 's' ? 's' : 'j';
    if (prev && prev.f === 'ㄹ' && s.i === 'ㄹ') i = 'l';
    out += i + RV[o && o.v === 'ㅢ' ? 'ㅢ' : s.v] + (RF[s.f] ?? '?' + s.f);
  });
  return out;
}
// The standard pronunciation of one word, from its spelling.
const STOP = { ㄱ: 'ㄱ', ㄲ: 'ㄱ', ㅋ: 'ㄱ', ㄳ: 'ㄱ', ㄺ: 'ㄱ', ㄷ: 'ㄷ', ㅅ: 'ㄷ', ㅆ: 'ㄷ', ㅈ: 'ㄷ', ㅊ: 'ㄷ', ㅌ: 'ㄷ', ㅎ: 'ㄷ', ㅂ: 'ㅂ', ㅍ: 'ㅂ', ㅄ: 'ㅂ', ㄿ: 'ㅂ',
  ㄵ: 'ㄴ', ㄶ: 'ㄴ', ㄼ: 'ㄹ', ㄽ: 'ㄹ', ㄾ: 'ㄹ', ㅀ: 'ㄹ', ㄻ: 'ㅁ' };
const TENSE = { ㄱ: 'ㄲ', ㄷ: 'ㄸ', ㅂ: 'ㅃ', ㅅ: 'ㅆ', ㅈ: 'ㅉ' }, PUFF = { ㄱ: 'ㅋ', ㄷ: 'ㅌ', ㅂ: 'ㅍ', ㅈ: 'ㅊ' }, NASAL = { ㄱ: 'ㅇ', ㄷ: 'ㄴ', ㅂ: 'ㅁ' };
function pronounce(word) {
  const s = [...word].map(syl);
  s.forEach((a, n) => {
    const b = s[n + 1];
    if (n && a.v === 'ㅢ') a.v = 'ㅣ';
    if (!b) { a.f = STOP[a.f] || a.f; return; }
    const parts = [...(SPLIT[a.f] || a.f)], last = parts[parts.length - 1], rest = parts.length > 1 ? parts[0] : '';
    if (last === 'ㅎ') {
      if (b.i === 'ㅇ') { a.f = ''; if (rest) b.i = rest; return; }
      if (PUFF[b.i] && b.i !== 'ㅂ') { a.f = rest; b.i = PUFF[b.i]; return; }
      if (b.i === 'ㅅ') { a.f = rest; b.i = 'ㅆ'; return; }
    }
    if (b.i === 'ㅎ' && !'ㄴㅁㅇㄹ'.includes(last || 'ㅇ')) {
      b.i = last === 'ㅈ' ? 'ㅊ' : PUFF[STOP[last] || last]; a.f = rest; return;
    }
    if (b.i === 'ㅇ' && last && last !== 'ㅇ') {
      b.i = b.v === 'ㅣ' && last === 'ㄷ' ? 'ㅈ' : b.v === 'ㅣ' && last === 'ㅌ' ? 'ㅊ' : rest && last === 'ㅅ' ? 'ㅆ' : last;
      a.f = rest; return;
    }
    const tense = 'ㄵㄼㄾ'.includes(a.f || '-');
    a.f = STOP[a.f] || a.f;
    if (NASAL[a.f]) {
      if ('ㄴㅁ'.includes(b.i)) a.f = NASAL[a.f];
      else if (b.i === 'ㄹ') { a.f = NASAL[a.f]; b.i = 'ㄴ'; } else b.i = TENSE[b.i] || b.i;
    } else if (tense) b.i = TENSE[b.i] || b.i;
    else if ((a.f === 'ㄴ' && b.i === 'ㄹ') || (a.f === 'ㄹ' && b.i === 'ㄴ')) { a.f = 'ㄹ'; b.i = 'ㄹ'; }
    else if ('ㅁㅇ'.includes(a.f || '-') && b.i === 'ㄹ') b.i = 'ㄴ';
  });
  return s.map(x => make(x.i, x.v, x.f)).join('');
}
let bad = 0;
const checkSaid = w => {
  if ([...w.th].some(ch => !syl(ch))) return;
  const p = pronounce(w.th);
  if (p !== (w.say || w.th)) { console.log(`${w.th}: said ${w.say || w.th}, expected ${p}`); bad++; }
  if (compose(keysOf(w.th)) !== w.th) { console.log(`${w.th}: its keys type ${compose(keysOf(w.th))}`); bad++; }
};
const known = new Set();
const seen = new Map();
for (const [k, j] of Object.entries(H.jamo)) for (const f of ['name', 'rom', 'sound', 'shape']) if (!j[f]) { console.log(`jamo ${k}: no ${f}`); bad++; }
H.lessons.forEach((L, n) => {
  for (const l of L.letters) { if (!H.jamo[l]) { console.log(`lesson ${n + 1}: ${l} has no jamo entry`); bad++; } known.add(l); }
  for (const w of L.words) {
    if (seen.has(w.th)) { console.log(`${w.th}: in lessons ${seen.get(w.th)} and ${n + 1}`); bad++; }
    seen.set(w.th, n + 1);
    for (const ch of w.th) {
      const s = syl(ch);
      if (!s) { if (ch !== ' ') { console.log(`${w.th}: not Hangul: ${ch}`); bad++; } continue; }
      const need = [s.v, ...(s.i === 'ㅇ' ? ['ㅇ'] : [s.i]), ...[...(SPLIT[s.f] || s.f)]];
      const miss = need.filter(j => j && !known.has(j));
      if (miss.length) { console.log(`lesson ${n + 1} ${w.th}: uses ${miss.join(' ')} before it is taught`); bad++; }
      if (!L.endings && s.f && !['ㄱ', 'ㄴ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅇ'].includes(s.f)) { console.log(`lesson ${n + 1} ${w.th}: final ${s.f} before the endings lesson`); bad++; }
    }
    checkSaid(w);
    const want = rr(w.say || w.th, w.th);
    if (want !== w.rom.replace(/[\s-]/g, '')) { console.log(`${w.th}${w.say ? ' [' + w.say + ']' : ''}: rom ${w.rom}, expected ${want}`); bad++; }
  }
});
let changes = 0;
for (const R of window.SOUND_CHANGES) for (const w of R.words) {
  changes++;
  checkSaid(w);
  const want = rr(w.say, w.th);
  if (want !== w.rom) { console.log(`${w.th} [${w.say}]: rom ${w.rom}, expected ${want}`); bad++; }
  const no = [].concat(w.no);
  if (no.includes(R.ends ? w.rom : w.say) || no.includes(w.th)) { console.log(`${w.th}: a wrong answer is right`); bad++; }
}
const words = H.lessons.reduce((n, L) => n + L.words.length, 0);
console.log(`${H.lessons.length} lessons, ${known.size} letters, ${words} words, ${changes} words with sound changes. ${bad ? bad + ' problems' : 'OK'}`);
process.exit(bad ? 1 : 0);
