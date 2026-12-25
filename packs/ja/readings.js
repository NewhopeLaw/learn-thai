// Japanese: reading questions for kanji, asked inside a word, because the reading changes with the word:
// 今 is kon in 今週 (konshū), ima on its own, and part of ko-toshi in 今年.
//
// The wrong answers are what a learner would really guess: the word read with its kanji's other readings
// (今年 as konnen or imatoshi), then, if there are too few, with another kanji's reading in its place.
//   JA_READ.words(kanji)            every word of the course's kanji lists written with it
//   JA_READ.options(word, n, pick)  the right reading and up to n wrong ones, in romaji
(() => {
  const KANJI = new Map(window.LETTERS.groups.flatMap(g => g.items).filter(i => i.kind === 'kanji').map(i => [i.th, i]));
  const WORDS = window.COURSE.units.flatMap(u => u.items).filter(i => i.id.startsWith('jw:'));

  // Other real readings of a word, which must never be offered as wrong.
  const ALSO = {
    '一月': ['hitotsuki'], '二月': ['futatsuki'], '一度': ['hitotabi'], '日本': ['nippon'], '日本人': ['nipponjin'], '私': ['watakushi'],
    '家': ['uchi', 'ya'], '夜': ['yo'], '魚': ['uo'], '力': ['riki'], '兄弟': ['keitei'], '工場': ['kōba'], '今朝': ['konchō'],
    '夕飯': ['yūmeshi'], '今年': ['konnen'], '後で': ['nochide'],
  };

  // ---------- kana to the course's romaji (Hepburn, macrons, n' before a vowel) ----------
  const ROW = { '': 'あいうえお', k: 'かきくけこ', s: 'さしすせそ', t: 'たちつてと', n: 'なにぬねの', h: 'はひふへほ', m: 'まみむめも', r: 'らりるれろ',
    g: 'がぎぐげご', z: 'ざじずぜぞ', d: 'だぢづでど', b: 'ばびぶべぼ', p: 'ぱぴぷぺぽ' };
  const MAP = { や: 'ya', ゆ: 'yu', よ: 'yo', わ: 'wa', を: 'o', ん: 'n' };
  for (const [c, row] of Object.entries(ROW)) [...row].forEach((k, i) => { MAP[k] = c + 'aiueo'[i]; });
  Object.assign(MAP, { し: 'shi', ち: 'chi', つ: 'tsu', ふ: 'fu', じ: 'ji', ぢ: 'ji', づ: 'zu' });
  const SMALL = { ゃ: 'a', ゅ: 'u', ょ: 'o' }, LONG = { aa: 'ā', uu: 'ū', oo: 'ō', ou: 'ō', ee: 'ē' };
  const hira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
  // `|` marks where a kanji's reading ends and the kana after it begin: a long vowel does not run across it
  // (思う is omou, not omō), a doubled consonant does.
  function romaji(kana) {
    let out = '', double = false;
    const s = [...hira(kana)];
    for (let i = 0; i < s.length; i++) {
      if (s[i] === '|') { out += '|'; continue; }
      if (s[i] === 'っ') { double = true; continue; }
      let r = MAP[s[i]];
      if (!r) return null;
      if (SMALL[s[i + 1]]) { r = r.replace(/i$/, '') + (/^(sh|ch|j)/.test(r) ? '' : 'y') + SMALL[s[++i]]; }
      if (double) { r = (r.startsWith('ch') ? 't' : r[0]) + r; double = false; }
      if (s[i] !== 'ん' && /n\|?$/.test(out) && /^[aiueoy]/.test(r) && nBefore(s, i)) out += "'";
      out += r;
    }
    if (double) return null; // a small tsu with nothing after it
    return out.replace(/aa|uu|oo|ou|ee/g, v => LONG[v]).replace(/\|/g, '');
  }
  function nBefore(s, i) { let k = i - 1; if (SMALL[s[k]]) k--; while (s[k] === '|' || SMALL[s[k]]) k--; return s[k] === 'ん'; }

  // The stems a kanji can be read with: は(いる) gives は.
  const stems = k => [...new Set(KANJI.get(k).readings.split('・').map(r => hira(r.replace(/\(.*?\)/g, ''))).filter(Boolean))];
  const plain = rom => rom.toLowerCase().replace(/ /g, '');
  const right = w => plain(w.rom);

  function readAs(word, choose) {
    let kana = '';
    const s = [...word.th];
    for (let i = 0; i < s.length; i++) {
      const prev = s[i] === '々' ? s[i - 1] : s[i];
      if (KANJI.has(prev)) kana += choose(prev, i) + '|';
      else if (/[ぁ-ヶー]/.test(s[i])) kana += s[i];
      else return null; // a kanji the course does not teach
    }
    return romaji(kana);
  }

  // Sounds Japanese does not have (miggatsu, shinnchū) would give a wrong answer away.
  const sayable = r => !/([gjhdbz])\1|nn[^aiueoyāūēō]/.test(r);
  const cache = new Map();
  function guesses(word) {
    if (cache.has(word.th)) return cache.get(word.th);
    let lists = [[]];
    const ks = [...word.th].map((c, i, a) => (c === '々' ? a[i - 1] : c));
    for (const c of ks) lists = lists.flatMap(l => (KANJI.has(c) ? stems(c) : ['']).map(x => [...l, x])).slice(0, 200);
    const ok = new Set([right(word), ...(ALSO[word.th] || [])]);
    const out = [...new Set(lists.map(l => readAs(word, (_, i) => l[i])).filter(r => r && sayable(r) && !ok.has(r)))];
    cache.set(word.th, out);
    return out;
  }

  const shuffle = a => { const b = [...a]; for (let k = b.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [b[k], b[j]] = [b[j], b[k]]; } return b; };
  function options(word, n = 3) {
    const ok = new Set([right(word), ...(ALSO[word.th] || [])]);
    const wrong = shuffle(guesses(word)).slice(0, n);
    // Not enough readings of its own: borrow another kanji's for one of its places.
    const spots = [...word.th].map((c, i) => (KANJI.has(c) ? i : -1)).filter(i => i >= 0);
    for (let tries = 0; wrong.length < n && spots.length && tries < 60; tries++) {
      const at = spots[Math.floor(Math.random() * spots.length)], other = stems(rand([...KANJI.keys()]));
      const r = readAs(word, (k, i) => (i === at ? rand(other) : stems(k)[0]));
      if (r && sayable(r) && !ok.has(r) && !wrong.includes(r)) wrong.push(r);
    }
    return { right: right(word), wrong };
  }
  const rand = a => a[Math.floor(Math.random() * a.length)];

  window.JA_READ = {
    words: k => WORDS.filter(w => w.th.includes(k)),
    options, guesses, romaji, KANJI, WORDS,
  };
})();
