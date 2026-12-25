// Checks the Levels course: the rules in app/levels.js, and the Chinese data (packs/zh/levels.js and
// stories.js): every character and part has a story, the sound story has the person of its tone, and the
// whole course can be finished.  Run:  node tools/check_levels.js
const path = require('path'), root = path.join(__dirname, '..');
global.window = {};
for (const f of ['app/levels.js', 'packs/zh/characters.js', 'packs/zh/parts.js', 'packs/zh/stories.js', 'packs/zh/levels.js']) require(path.join(root, f));
const { GAPS, KNOWN, nextStage, openLevel, lessonsOf, meansIt, readsIt } = window.LEVEL_RULES, { items, reading } = window.LEVELS;
let bad = 0;
const is = (what, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) { bad++; console.log(what, '\n  got ', got, '\n  want', want); } };

// ---------- rules ----------
is('up one', nextStage(1, 0), 2); is('stops at the top', nextStage(9, 0), 9);
is('one miss while learning', nextStage(3, 1), 2); is('one miss when known', nextStage(6, 1), 4); is('never under 1', nextStage(1, 5), 1);
is('meanings', ['Good', 'to eat', 'goood', 'wel', 'hundrd', 'I’m fine', ''].map(t => meansIt(t, ['good', 'eat', 'hundred', "I'm fine"])), [true, true, false, false, true, true, false]);
is('digits are exact', meansIt('1000', ['10000']), false);

// ---------- pinyin ----------
const it = th => items.find(i => i.th === th && i.kind !== 'part'), ask = (th, t) => { const r = readsIt(t, it(th), reading); return r === 'right' || r === 'wrong' ? r : 'again'; };
for (const [th, typed, want] of [['好', 'hǎo', 'right'], ['好', 'hao3', 'right'], ['好', 'hao', 'again'], ['好', 'hao4', 'wrong'], ['好', 'hap3', 'wrong'],
  ['女', 'nv3', 'right'], ['女', 'nu3', 'again'], ['女', 'nü3', 'right'], ['去', 'qv4', 'right'], ['们', 'men', 'right'], ['吗', 'ma3', 'wrong'], ['还', 'huan2', 'again'],
  ['你好', 'Ni3 hao3', 'right'], ['你好', 'nǐhǎo', 'right'], ['你好', 'nihao', 'again'], ['朋友', 'peng2you3', 'right'], ['朋友', 'peng2you', 'right'], ['朋友', 'peng3you', 'wrong'],
  ['不一样', 'bu4yi1yang4', 'right'], ['不一样', 'bù yíyàng', 'right']]) is(`${th} typed ${typed}`, ask(th, typed), want);
for (const i of items) for (const r of i.read || []) is(`${i.th} read ${r}`, readsIt(r, i, reading), 'right');

// ---------- data ----------
const ids = new Map();
for (const i of items) { if (ids.has(i.id)) { bad++; console.log('twice', i.id); } ids.set(i.id, i); }
const PEOPLE = { Singer: 1, Kid: 2, Frog: 3, Boss: 4, Mouse: 0 };
for (const i of items) {
  if (!i.en.length || i.en.some(e => !meansIt(e, i.en))) { bad++; console.log('a meaning that cannot be typed', i.id, i.en); }
  for (const n of i.needs || []) if (!ids.has(n) || ids.get(n).level > i.level) { bad++; console.log(i.id, 'needs', n, 'which is not taught by then'); }
  if (i.kind !== 'word' && !i.story) { bad++; console.log('no story', i.id); }
  if (i.kind !== 'char') continue;
  const tone = +(reading.normalize(i.read[0]).match(/\d/) || [0])[0], who = Object.keys(PEOPLE).filter(p => new RegExp(`\\b${p}\\b`).test(i.readStory || ''));
  if (who.length !== 1 || PEOPLE[who[0]] !== tone) { bad++; console.log('tone and person differ', i.th, i.read[0], i.readStory); }
}
const known = new Set(items.map(i => i.th));
for (const line of (window.STORIES + window.PART_STORIES).trim().split('\n').filter(Boolean)) if (!known.has(line.split('|')[0])) { bad++; console.log('story for nothing', line.slice(0, 40)); }

// ---------- someone who never misses gets to the end ----------
const stage = new Map(), due = new Map(), stageOf = i => stage.get(i) || 0, opened = [0];
let hours = 0, most = 0, moved = true; // nothing new can open until something has moved
for (; hours < 24 * 1500 && items.some(i => stageOf(i) < KNOWN); hours += 4) {
  const lessons = moved ? lessonsOf(items, stageOf) : [];
  for (const i of lessons) { stage.set(i, 1); due.set(i, hours + GAPS[1] / 3600000); }
  let n = 0;
  for (const i of items) if (stage.get(i) && stage.get(i) < 9 && due.get(i) <= hours) { stage.set(i, nextStage(stage.get(i), 0)); due.set(i, hours + (GAPS[stage.get(i)] || 1e9) / 3600000); n++; }
  most = Math.max(most, n);
  moved = n + lessons.length > 0;
  const o = moved ? openLevel(items, stageOf) : 0; if (opened.length < o) opened.push(Math.round(hours / 24));
}
if (items.some(i => stageOf(i) < KNOWN)) { bad++; console.log('the course cannot be finished:', items.filter(i => stageOf(i) < KNOWN).slice(0, 10).map(i => i.id)); }
const count = k => items.filter(i => i.kind === k).length;
console.log(`${count('part')} parts, ${count('char')} characters, ${count('word')} words in ${Math.max(...items.map(i => i.level))} levels; at best all known in ${Math.round(hours / 24)} days` + (bad ? ` · ${bad} problems` : ' · all good'));
process.exit(bad ? 1 : 0);
