// Checks packs/ko/hangul.js: every word uses only letters taught in its lesson or before, every
// letter has its jamo entry, and the romanization matches the pronunciation (Revised Romanization).
//   node tools/check_hangul.js
const path = require('path');
global.window = {};
require(path.resolve(__dirname, '../packs/ko/hangul.js'));
const H = window.HANGUL;
const I = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'.split('');
const V = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'.split('');
const F = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
const SPLIT = { 'ㄳ': 'ㄱㅅ', 'ㄵ': 'ㄴㅈ', 'ㄶ': 'ㄴㅎ', 'ㄺ': 'ㄹㄱ', 'ㄻ': 'ㄹㅁ', 'ㄼ': 'ㄹㅂ', 'ㄽ': 'ㄹㅅ', 'ㄾ': 'ㄹㅌ', 'ㄿ': 'ㄹㅍ', 'ㅀ': 'ㄹㅎ', 'ㅄ': 'ㅂㅅ' };
const syl = ch => { const c = ch.codePointAt(0) - 0xAC00; if (c < 0 || c > 11171) return null; return { i: I[Math.floor(c / 588)], v: V[Math.floor(c % 588 / 28)], f: F[c % 28] }; };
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
let bad = 0;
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
    const want = rr(w.say || w.th, w.th);
    if (want !== w.rom.replace(/[\s-]/g, '')) { console.log(`${w.th}${w.say ? ' [' + w.say + ']' : ''}: rom ${w.rom}, expected ${want}`); bad++; }
  }
});
const words = H.lessons.reduce((n, L) => n + L.words.length, 0);
console.log(`${H.lessons.length} lessons, ${known.size} letters, ${words} words. ${bad ? bad + ' problems' : 'OK'}`);
process.exit(bad ? 1 : 0);
