// Takes a one-syllable Thai word apart into the pieces a reader puts together, and back again, for
// Letters › Build: first consonant (or pair), vowel, ending, tone mark.
//
//   SYLLABLES.split('ข้าว', 'khâao') -> { first: 'ข', cls: 'high', sound: 'kh', vowel: 'Cา', vsound: 'aa',
//                                         final: 'ว', fsound: 'w', mark: '้', level: 3, … }
//   SYLLABLES.join({ first, vowel, final, mark }) -> 'ข้าว'   (a missing piece is drawn as ◌)
//
// A vowel is named by its pattern: C is where the first consonant goes, F the ending. Only regular
// syllables come back: the pieces must rebuild the same spelling and must give the romanization
// the course uses, so nothing is ever taught from a word that breaks the rules. Needs app/tones.js.
(() => {
  const T = typeof window !== 'undefined' && window.TONES ? window.TONES : require('./tones.js');
  // pattern: [sound, short or long, how to describe it]
  const VOWELS = {
    'Cะ': ['a', 'short'], 'CัF': ['a', 'short'], 'Cา': ['aa', 'long'], 'CาF': ['aa', 'long'],
    'Cิ': ['i', 'short'], 'CิF': ['i', 'short'], 'Cี': ['ii', 'long'], 'CีF': ['ii', 'long'],
    'Cึ': ['ue', 'short'], 'CึF': ['ue', 'short'], 'Cือ': ['uue', 'long'], 'CืF': ['uue', 'long'],
    'Cุ': ['u', 'short'], 'CุF': ['u', 'short'], 'Cู': ['uu', 'long'], 'CูF': ['uu', 'long'],
    'เCะ': ['e', 'short'], 'เC็F': ['e', 'short'], 'เC': ['ee', 'long'], 'เCF': ['ee', 'long'],
    'แCะ': ['ɛ', 'short'], 'แC็F': ['ɛ', 'short'], 'แC': ['ɛɛ', 'long'], 'แCF': ['ɛɛ', 'long'],
    'โCะ': ['o', 'short'], 'CF': ['o', 'short'], 'โC': ['oo', 'long'], 'โCF': ['oo', 'long'],
    'เCาะ': ['ɔ', 'short'], 'C็อF': ['ɔ', 'short'], 'Cอ': ['ɔɔ', 'long'], 'CอF': ['ɔɔ', 'long'],
    'เCอ': ['oe', 'long'], 'เCิF': ['oe', 'long'],
    'เCีย': ['ia', 'long'], 'เCียF': ['ia', 'long'], 'เCือ': ['uea', 'long'], 'เCือF': ['uea', 'long'],
    'Cัว': ['ua', 'long'], 'CวF': ['ua', 'long'],
    'Cำ': ['am', 'short'], 'ไC': ['ai', 'short'], 'ใC': ['ai', 'short'], 'เCา': ['ao', 'short'],
  };
  const SOUNDS = {
    ก: 'k', จ: 'j', ด: 'd', ต: 't', บ: 'b', ป: 'p', อ: '', ฎ: 'd', ฏ: 't',
    ข: 'kh', ฉ: 'ch', ถ: 'th', ผ: 'ph', ฝ: 'f', ส: 's', ห: 'h', ศ: 's', ษ: 's', ฐ: 'th',
    ค: 'kh', ง: 'ng', ช: 'ch', ซ: 's', ท: 'th', น: 'n', พ: 'ph', ฟ: 'f', ม: 'm', ย: 'y', ร: 'r', ล: 'l', ว: 'w',
    ภ: 'ph', ญ: 'y', ธ: 'th', ณ: 'n', ฮ: 'h', ฆ: 'kh', ฒ: 'th', ฑ: 'th', ฌ: 'ch', ฬ: 'l',
  };
  const ENDS = { k: 'กขคฆ', t: 'จชซฎฏฐฑฒดตถทธศษส', p: 'บปพฟภ', n: 'ญณนรลฬ', ng: 'ง', m: 'ม', y: 'ย', w: 'ว' };
  const endOf = c => Object.keys(ENDS).find(k => ENDS[k].includes(c)) || '';
  const ABOVE = /[ัิ-ฺ็]/; // signs that sit on the consonant: a tone mark goes after them

  function join({ first = '', vowel = '', final = '', mark = '' }) {
    const C = first || '◌';
    let out = '';
    for (const ch of vowel || 'C') out += ch === 'C' ? C : ch === 'F' ? final || '◌' : ch;
    if (!mark) return out;
    // The mark sits on the last letter of the first sound, above any vowel sign there.
    let at = out.indexOf(C) + C.length;
    while (ABOVE.test(out[at] || '')) at++;
    return out.slice(0, at) + mark + out.slice(at);
  }

  const plain = rom => String(rom).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  // The romanization the pieces give, without its tone. y and w at the end are written i and o there.
  function romOf(sound, vsound, fsound) {
    return sound + vsound + (fsound === 'y' ? 'i' : fsound === 'w' ? (/^(i|e|ɛ)/.test(vsound) ? 'o|w' : 'o') : fsound);
  }

  function split(word, rom) {
    const a = T.check(word, rom);
    if (!a || a.word !== word || a.chars.some(c => c.role === 'silent')) return null;
    let first = '', vowel = '', final = '';
    for (const { ch, role } of a.chars) {
      if (role === 'lead' || role === 'init' || role === 'init2') { if (!first) vowel += 'C'; first += ch; }
      else if (role === 'final') { final = ch; vowel += 'F'; }
      else if (role !== 'mark') vowel += ch;
    }
    const v = VOWELS[vowel];
    if (!v) return null;
    const pair = a.chars.some(c => c.role === 'init2');
    const said = a.lead ? first.slice(1) : first;
    const sound = [...said].map(c => SOUNDS[c]).join('');
    const fsound = final ? endOf(final) : '';
    const p = { word, rom, first, cls: a.cls, lead: a.lead, pair, sound, vowel, vsound: v[0], len: v[1], final, fsound, mark: a.mark, tone: a.tone, a };
    if (join(p) !== word) return null;
    const m = plain(rom), r = romOf(sound, v[0], fsound);
    if (m !== r.replace('o|w', 'o') && m !== r.replace('o|w', 'w')) return null;
    p.level = a.lead || pair ? 4 : a.mark ? 3 : final ? 2 : 1;
    return p;
  }

  const api = { VOWELS, SOUNDS, endOf, join, split, plain, romOf };
  if (typeof window !== 'undefined') window.SYLLABLES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
