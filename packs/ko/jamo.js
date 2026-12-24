// Taking Hangul apart and putting it together: syllable blocks, the keys that type them, and what a
// Korean keyboard makes of a run of keys. Used by packs/ko/spell.js and tools/check_hangul.js.
(() => {
  const I = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'];
  const V = [...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'];
  const F = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
  // Letters typed as two: a pair of final consonants, a combined vowel.
  const SPLIT = { 'ㄳ': 'ㄱㅅ', 'ㄵ': 'ㄴㅈ', 'ㄶ': 'ㄴㅎ', 'ㄺ': 'ㄹㄱ', 'ㄻ': 'ㄹㅁ', 'ㄼ': 'ㄹㅂ', 'ㄽ': 'ㄹㅅ', 'ㄾ': 'ㄹㅌ', 'ㄿ': 'ㄹㅍ', 'ㅀ': 'ㄹㅎ', 'ㅄ': 'ㅂㅅ' };
  const VSPLIT = { 'ㅘ': 'ㅗㅏ', 'ㅙ': 'ㅗㅐ', 'ㅚ': 'ㅗㅣ', 'ㅝ': 'ㅜㅓ', 'ㅞ': 'ㅜㅔ', 'ㅟ': 'ㅜㅣ', 'ㅢ': 'ㅡㅣ' };
  const flip = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [v, k]));
  const JOIN = flip(SPLIT), VJOIN = flip(VSPLIT);

  const isVowel = j => V.includes(j);
  const syl = ch => {
    const c = ch.codePointAt(0) - 0xAC00;
    return c < 0 || c > 11171 ? null : { i: I[Math.floor(c / 588)], v: V[Math.floor(c % 588 / 28)], f: F[c % 28] };
  };
  const make = (i, v, f = '') => String.fromCharCode(0xAC00 + (I.indexOf(i) * 21 + V.indexOf(v)) * 28 + F.indexOf(f));
  // The pieces a block is built from, in writing order: 없 is ㅇ ㅓ ㅂ ㅅ.
  const pieces = ch => { const s = syl(ch); return s ? [s.i, s.v, ...(SPLIT[s.f] || s.f)] : []; };
  // The keys that type a text on a Korean keyboard: 왜 is ㅇ ㅗ ㅐ.
  const keysOf = text => [...text].flatMap(pieces).flatMap(j => [...(VSPLIT[j] || j)]);
  // Where the vowel goes: to the right of the first consonant, under it, or both.
  const vowelPlace = v => ('ㅏㅐㅑㅒㅓㅔㅕㅖㅣ'.includes(v) ? 'right' : 'ㅗㅛㅜㅠㅡ'.includes(v) ? 'under' : 'around');

  // What the keys give, the way every Korean keyboard does it: a consonant closes the block it follows
  // if it can, and moves over to the next block when a vowel comes after it (한 + ㅏ = 하나).
  function compose(keys) {
    const out = [];
    let cur = {};
    const push = () => {
      if (cur.i && cur.v) out.push(make(cur.i, cur.v, cur.f || ''));
      else if (cur.i || cur.v) out.push(cur.i || cur.v);
      cur = {};
    };
    for (const k of keys) {
      if (!isVowel(k)) {
        if (cur.i && cur.v && !cur.f && F.includes(k)) cur.f = k;
        else if (cur.f && JOIN[cur.f + k]) cur.f = JOIN[cur.f + k];
        else { push(); cur = { i: k }; }
      } else if (cur.f) {
        const two = SPLIT[cur.f];
        const moved = two ? two[1] : cur.f;
        cur.f = two ? two[0] : '';
        push();
        cur = { i: moved, v: k };
      } else if (cur.v) {
        if (VJOIN[cur.v + k]) cur.v = VJOIN[cur.v + k];
        else { push(); cur = { v: k }; }
      } else cur.v = k;
    }
    push();
    return out.join('');
  }

  window.JAMO = { I, V, F, SPLIT, VSPLIT, isVowel, syl, make, pieces, keysOf, vowelPlace, compose };
})();
