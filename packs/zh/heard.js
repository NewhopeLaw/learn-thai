// Chinese: judging a spoken reading in Levels (reading.heard, called by app/levels.js).
//
// Speech recognition writes what it heard as characters, not as sounds: say tā and it answers 他, 她 or 它.
// So a guess is right if it can be read the way we want. readings.js says how characters are read.
(() => {
  'use strict';
  const { items, reading } = window.LEVELS;
  const READ = new Map();
  for (const group of window.HANZI_READINGS.split(' ')) {
    const [, letters, tone, chars] = group.match(/^([a-zü]+)(\d)(.+)$/);
    for (const c of chars) READ.set(c, [...(READ.get(c) || []), [letters, tone]]);
  }
  // These change their tone before other syllables, and 儿 may be only an r at the end of one.
  READ.set('一', [['yi', '1'], ['yi', '2'], ['yi', '4']]);
  READ.set('不', [['bu', '4'], ['bu', '2']]);
  READ.set('儿', [...READ.get('儿'), ['r', '0']]);
  const TAUGHT = new Map(items.filter(i => i.read).map(i => [i.th, i.read]));

  // "13" is 十三, "26" 二十六, "2026" 二零二六.
  const DIGITS = [...'零一二三四五六七八九'];
  function number(d) {
    const n = +d;
    if (d.length > 3 && n % 1000) return [...d].map(x => DIGITS[x]).join('');
    if (n < 10) return DIGITS[n];
    if (n < 100) return (n < 20 ? '' : DIGITS[Math.floor(n / 10)]) + '十' + (n % 10 ? DIGITS[n % 10] : '');
    for (const [size, unit] of [[10000, '万'], [1000, '千'], [100, '百']]) {
      if (n >= size) return number(String(Math.floor(n / size))) + unit + (n % size ? (n % size < size / 10 ? '零' : '') + number(String(n % size)) : '');
    }
  }
  const tidy = s => s.normalize('NFKC').replace(/[\s、。，,.!?！？“”"]/g, '');
  const written = t => tidy(t).replace(/\d{1,8}/g, number);

  // Pinyin as a list of [letter, tone of the vowel it is on, or 0]: hǎo is h0 a3 o0.
  const MARKS = ['āēīōūǖ', 'áéíóúǘ', 'ǎěǐǒǔǚ', 'àèìòùǜ'];
  const spell = rom => {
    const s = rom.toLowerCase().normalize('NFC').replace(/u:/g, 'ü');
    const out = [];
    for (const c of s) {
      const tone = MARKS.findIndex(m => m.includes(c)) + 1, letter = tone ? 'aeiouü'[MARKS[tone - 1].indexOf(c)] : c;
      if (/[a-zü]/.test(letter)) out.push([letter === 'ü' && /[jqxy]/.test(out.at(-1)?.[0] || '') ? 'u' : letter, tone]);
    }
    return out;
  };
  // Can `text` be read as `want`? 2: yes; 1: yes but for the tones; 0: no.
  function fits(text, want) {
    if (!text) return want.length ? 0 : 2;
    let best = 0;
    for (const [letters, tone] of READ.get(text[0]) || []) {
      const syllable = want.slice(0, letters.length);
      if (syllable.map(x => x[0]).join('') !== letters) continue;
      const tones = syllable.filter(x => x[1]).map(x => x[1]), rest = fits(text.slice(1), want.slice(letters.length));
      // A light syllable has no tone of its own, so recognition may write any. Before a third tone a third
      // tone is said as a second: nǐ hǎo sounds like ní hǎo.
      const ok = !tones.length || +tone === tones[0] || (tones[0] === 3 && tone === '2' && want.slice(letters.length).find(x => x[1])?.[1] === 3);
      best = Math.max(best, ok ? rest : Math.min(rest, 1));
    }
    return best;
  }
  const same = (a, b) => reading.normalize(a) === reading.normalize(b);
  const size = s => [...s.replace(/(.)儿/g, '$1')].length;
  function reads(text, rom, th) {
    if (size(text) !== size(th)) return 0; // 西安 is not 先, though both are x-i-a-n
    if (/.儿$/.test(th) && !text.endsWith('儿')) rom = rom.replace(/r$/, ''); // 哪 for 哪儿
    // A word we teach is read the way we teach it, not every way its characters can be.
    const taught = text.length > 1 && TAUGHT.get(text);
    return taught && taught.some(r => same(r, rom)) ? 2 : taught ? Math.min(1, fits(text, spell(rom))) : fits(text, spell(rom));
  }

  const GIVE_UP = /^(我?不知道|我?不记得了?|我?忘了|跳过)$/;
  reading.heard = (list, item) => {
    const said = list.map(written).filter(Boolean);
    if (said.includes(item.th)) return 'right';
    const best = Math.max(0, ...said.flatMap(t => item.read.map(r => reads(t, r, item.th))));
    if (best === 2) return 'right';
    if (said.some(t => GIVE_UP.test(t))) return 'show';
    if ((item.alsoRead || []).some(r => said.some(t => reads(t, r, item.th) === 2))) return 'That is a reading too, in other words. Here we want the more common one.';
    if (best === 1) return `Heard “${said[0]}”. The sounds are right, but not the tone${[...item.th].length > 1 ? 's' : ''}. Try once more.`;
    return 'wrong';
  };
})();
