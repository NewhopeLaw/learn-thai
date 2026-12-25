// Chinese for the Levels course (app/levels.js): what is taught, in which level, and how pinyin is checked.
//
// Everything is put together from files that already exist:
//   characters.js  the characters in their order, 16 to a level, and the words written with them
//   parts.js       the named parts of each character; a part that is taught as a character earlier or in the
//                  same level counts as that character, any other becomes a part of its own
//   stories.js     the memory stories and the accepted meanings
// So a character added at the end of characters.js, with its story, joins the course by itself.
(() => {
  'use strict';
  const PER_LEVEL = 16;
  const lines = text => text.trim().split('\n').map(l => l.split('|'));
  const STORY = new Map(lines(window.STORIES).map(([c, ...rest]) => [c, rest]));
  // A character without a story isn't in the course yet.
  const groups = window.LETTERS.groups.map(g => ({ title: g.title, items: g.items.filter(c => STORY.has(c.th)) }));
  const chars = groups.flatMap(g => g.items);
  const PART_STORY = new Map(lines(window.PART_STORIES));
  const levelOf = new Map(chars.map((c, i) => [c.th, Math.floor(i / PER_LEVEL) + 1]));
  const LAST = Math.max(...levelOf.values());
  // "can (know how to), will; able": commas and semicolons part the meanings, but not inside brackets.
  const meanings = s => s.split(/[,;]\s*(?![^(]*\))/).map(x => x.trim().replace(/^\(([^)]*)\)$/, '$1')).filter(Boolean);
  const DIGITS = { one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10', hundred: '100', thousand: '1000' };
  const accepted = s => { const m = meanings(s); return m[0] in DIGITS ? [...m, DIGITS[m[0]]] : m; };

  // Words of the course that are worth reading early and are on no character's line.
  const MORE_WORDS = `
家人|jiārén|family
儿子|érzi|son
下车|xià chē|to get off, get off the bus, get out of the car
火车站|huǒchēzhàn|train station, railway station
手机号|shǒujī hào|phone number, mobile number, cell phone number
药店|yàodiàn|pharmacy, chemist, drugstore
商场|shāngchǎng|shopping mall, mall, shopping centre, shopping center
早饭|zǎofàn|breakfast
午饭|wǔfàn|lunch
晚饭|wǎnfàn|dinner, supper, evening meal
可能|kěnéng|maybe, probably, possible, possibly
去年|qùnián|last year
后来|hòulái|later, afterwards
有时候|yǒu shíhou|sometimes
这些|zhèxiē|these
不一样|bù yíyàng|different, not the same
好主意|hǎo zhǔyi|good idea, sounds good
星期一|xīngqī yī|Monday`;

  // Other right answers for words whose one meaning on the character's line is only one way to say it.
  const ALSO = { 地铁: 'subway, underground, tube', 洗手间: 'restroom, bathroom, washroom', 冰箱: 'refrigerator', 出租车: 'cab', 阿姨: 'aunt', 裤子: 'pants', 节目: 'program',
    服务员: 'waitress, server', 附近: 'near', 数学: 'math, mathematics', 公共汽车: 'public bus', 踢足球: 'to play soccer', 足球: 'soccer', 三层: 'three floors', 爬山: 'to climb a mountain',
    草地: 'grass, meadow', 汉语: 'Mandarin', 结束: 'to finish', 帮助: 'help', 照顾: 'to take care of', 不错: 'pretty good', 终于: 'finally', 一样: 'same', 所以: 'therefore', 感冒: 'to have a cold, cold', 商店: 'store', 电影: 'movie' };

  // ---------- pinyin ----------
  const MARKS = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
  const plain = ch => Object.keys(MARKS).find(v => MARKS[v].includes(ch));
  function withTone(syl, tone) { // hao, 3 -> hǎo; 0 takes the mark off
    syl = [...syl].map(c => plain(c) || c).join('');
    if (!tone) return syl;
    const at = /[ae]/.test(syl) ? syl.search(/[ae]/) : syl.includes('ou') ? syl.indexOf('o') : Math.max(...['i', 'o', 'u', 'ü'].map(v => syl.lastIndexOf(v)));
    return at < 0 ? syl : syl.slice(0, at) + MARKS[syl[at]][tone - 1] + syl.slice(at + 1);
  }
  // The letters without tones, and the tones in order; the light tone has none. "Ni3 hao3" and "nǐhǎo" are the same.
  function split(text) {
    let letters = '', tones = '';
    for (const ch of text.toLowerCase().normalize('NFC').replace(/u:|v/g, 'ü')) {
      const v = plain(ch);
      if (v) { letters += v; tones += MARKS[v].indexOf(ch) + 1; }
      else if (/[1-4]/.test(ch)) tones += ch;
      else if (/[a-zü]/.test(ch)) letters += ch;
    }
    return { letters: letters.replace(/([jqxy])ü/g, '$1u'), tones };
  }
  const normalize = text => { const s = split(text); return s.letters + s.tones; };
  // 一 and 不 change their tone before other syllables. Their own tone is accepted there too.
  const ownTones = (th, rom) => (th.includes('一') ? rom.replace(/\by[íì](?![a-z])/g, 'yī').replace(/^y[íì]/, 'yī').replace(/y[íì](?=yàng|ge\b|qǐ|diǎn|xià)/g, 'yī') : rom).replace(/bú/g, th.includes('不') ? 'bù' : 'bú');
  function check(typed, item) {
    const t = split(typed), size = [...item.th].length;
    let near = '';
    for (const r of item.read) {
      const want = split(r);
      if (t.letters !== want.letters) { if (t.letters === want.letters.replace(/ü/g, 'u')) near = 'Nearly: that is ü, not u. Type v for ü.'; continue; }
      if (t.tones === want.tones) return 'right';
      if (!t.tones) near = `The letters are right. Add the tone${size > 1 ? 's' : ''}: 1 to 4 after the syllable, or the buttons.`;
      // A light tone given its full tone (péngyǒu for péngyou) is no mistake in a word.
      else if (want.tones && want.tones.length < t.tones.length && t.tones.length <= size && [...want.tones].reduce((at, c) => (at < 0 ? at : t.tones.indexOf(c, at) + 1 || -1), 0) > 0) return 'right';
    }
    if (near) return near;
    return (item.alsoRead || []).some(r => normalize(r) === t.letters + t.tones) ? 'That is a reading too, in other words. Here we want the more common one.' : 'wrong';
  }
  // Puts the tone on the syllable before the cursor: nihao + 3 -> nihǎo.
  const SYLLABLE = /(?:[zcs]h|[bpmfdtnlgkhjqxrzcsyw])?[aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+(?:ng|n|r)?$/i;
  function mark(el, before, tone) {
    const at = before.length, rest = el.value.slice(el.selectionStart ?? el.value.length);
    const m = before.match(SYLLABLE), done = m ? before.slice(0, at - m[0].length) + withTone(m[0].toLowerCase(), tone) : before;
    el.value = done + rest;
    el.setSelectionRange(done.length, done.length);
  }
  const caret = el => el.value.slice(0, el.selectionStart ?? el.value.length);
  function input(el) {
    el.addEventListener('input', e => {
      if (e.isComposing) return;
      const before = caret(el), last = before.at(-1);
      if (/[0-5]/.test(last)) mark(el, before.slice(0, -1), +last % 5);
      else if (/[vV]/.test(last)) { const rest = el.value.slice(before.length), done = before.slice(0, -1) + 'ü'; el.value = done + rest; el.setSelectionRange(done.length, done.length); }
    });
  }
  const NAMES = ['first tone, high', 'second tone, rising', 'third tone, low', 'fourth tone, falling'];
  const keys = ['ˉ', 'ˊ', 'ˇ', 'ˋ'].map((label, i) => ({ label, title: NAMES[i], press: el => mark(el, caret(el), i + 1) }));
  keys.push({ label: 'ü', title: 'the letter ü', press: el => { const b = caret(el), rest = el.value.slice(b.length); el.value = b + 'ü' + rest; el.setSelectionRange(b.length + 1, b.length + 1); } });

  // ---------- the items ----------
  const parts = new Map(), words = new Map();
  const charItems = chars.map(c => {
    const level = levelOf.get(c.th), [story, readStory, own] = STORY.get(c.th) || [];
    const needs = [];
    for (const [th, en] of window.HANZI_PARTS[c.th] || []) {
      const id = levelOf.get(th) <= level ? 'Z:' + th : 'P:' + th;
      if (id[0] === 'P' && !parts.has(th)) parts.set(th, { id, level, kind: 'part', th, en: meanings(en), story: PART_STORY.get(th) });
      if (!needs.includes(id)) needs.push(id);
    }
    const [other, means] = c.readings.replace(/^also /, '').split(/, (.*)/);
    return { id: 'Z:' + c.th, level, kind: 'char', th: c.th, en: accepted(own || c.en), read: [c.rom], ...(other && { alsoRead: [other] }), story, readStory, needs,
      ...(means && { note: `Read ${other}, it means: ${means}.` }) };
  });
  function addWord(th, rom, en) {
    const cs = [...th], own = ownTones(th, rom);
    if (words.has(th) || cs.length < 2 || !cs.every(c => levelOf.has(c))) return;
    words.set(th, { id: 'W:' + th, level: Math.max(...cs.map(c => levelOf.get(c))), kind: 'word', th, en: [...meanings(en), ...meanings(ALSO[th] || '')], read: own === rom ? [rom] : [rom, own],
      needs: [...new Set(cs)].map(c => 'Z:' + c), ...(own !== rom && { note: `${th.includes('一') ? '一' : '不'} changes its tone here because of the syllable after it.` }) });
  }
  for (const c of chars) for (const w of c.words) addWord(w.th, w.rom, w.en);
  for (const [th, rom, en] of lines(MORE_WORDS)) addWord(th, rom, en);
  const items = [];
  for (let n = 1; n <= LAST; n++) for (const list of [[...parts.values()], charItems, [...words.values()]]) items.push(...list.filter(i => i.level === n));

  // A level is named after the groups of characters that begin in it.
  const titles = Array.from({ length: LAST }, () => []);
  for (const g of groups) if (g.items.length) titles[levelOf.get(g.items[0].th) - 1].push(g.title.replace(/^.* · /, '').replace(/ \d+$/, '').replace(/^Part$/, g.title.split(' · ')[0])); // "More shopping 2" goes with its first part
  titles.forEach((t, n) => { if (!t.length) t.push(...titles[n - 1].slice(-1)); }); // no group begins here: it goes on

  window.LEVELS = {
    items, lang: 'zh-Hans', titles: titles.map(t => [...new Set(t)].join(' · ')),
    reading: { label: 'pinyin', hint: 'Type a number for the tone (hao3 becomes hǎo) and v for ü.', normalize, check, input, keys },
    names: { part: 'part', char: 'character', word: 'word' },
    loadStrokes: chars => window.loadHanziStrokes(chars),
    about: 'Learn the parts first, then the characters made of them, each with a story to remember it by, then the words written with those. In the sound stories, a person stands for the tone: the Singer is the first (high), the Kid the second (rising), the Frog the third (low), the Boss the fourth (falling), and the Mouse the light tone.',
  };
  // Levels has its own reviews, apart from the writing cards under Learn.
  window.PRACTICE = api => window.LEVELS_PANE(api);
})();
