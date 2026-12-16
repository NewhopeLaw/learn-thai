// Mandarin tones and tricky sounds, for Listen › Hear the tone and Listen › Tricky sounds.
// Same name as Thai's app/tones.js so the app finds it, but much simpler: in Chinese the tone is not
// in the writing, so a word's tone comes from its pinyin, and nothing is coloured in the character.
//
// TONES.check('马', 'mǎ') -> { tone: 'third', word: '马', why }   one character, one syllable, else null.
// 一 and 不 change their tone with the next word, so they are left out; so is the light neutral tone.
(() => {
  const MARKS = {
    first: 'āēīōūǖĀĒĪŌŪ', second: 'áéíóúǘÁÉÍÓÚ', third: 'ǎěǐǒǔǚǍĚǏǑǓ', fourth: 'àèìòùǜÀÈÌÒÙ',
  };
  const WHY = {
    first: 'First tone: high and level, held like one sung note.',
    second: 'Second tone: rising from the middle, like asking "what?"',
    third: 'Third tone: low. Said alone it dips and comes back up.',
    fourth: 'Fourth tone: falling sharply from high to low, like a firm "No!"',
  };
  const LIST = ['first', 'second', 'third', 'fourth'];
  const LABEL = { first: '1st · high', second: '2nd · rising', third: '3rd · low', fourth: '4th · falling' };
  const NAME = { first: 'first tone', second: 'second tone', third: 'third tone', fourth: 'fourth tone' };
  // Tone shapes for the buttons (24 x 16): the usual pitch drawings.
  const CONTOUR = { first: 'M2 3 H22', second: 'M2 11 L22 2', third: 'M2 7 Q9 16 15 14 T22 5', fourth: 'M2 2 L22 14' };
  const toneOf = syl => LIST.find(t => [...syl].some(ch => MARKS[t].includes(ch))) || null;

  function check(th, rom) {
    const word = String(th || '').replace(/[。？！，\s]/g, '');
    const syl = String(rom || '').replace(/[.?!,…\s]/g, '').toLowerCase();
    if ([...word].length !== 1 || !/[㐀-鿿]/.test(word) || '一不'.includes(word)) return null;
    if (!/^[a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]+$/.test(syl)) return null;
    const tone = toneOf(syl);
    return tone ? { tone, word, why: WHY[tone] } : null;
  }

  // One syllable in all (or most) of its tones: a different tone is a different word.
  //   [character, pinyin, meaning]
  const CONTRASTS = [
    { key: 'ma', title: 'mā má mǎ mà', note: 'The classic four: mum, hemp, horse, scold.', words: [
      ['妈', 'mā', 'mum'], ['麻', 'má', 'hemp; numb'], ['马', 'mǎ', 'horse'], ['骂', 'mà', 'to scold']] },
    { key: 'tang', title: 'tāng táng tǎng tàng', note: 'Soup, sugar, lie down, hot to the touch.', words: [
      ['汤', 'tāng', 'soup'], ['糖', 'táng', 'sugar; sweets'], ['躺', 'tǎng', 'to lie down'], ['烫', 'tàng', 'scalding hot']] },
    { key: 'shi', title: 'shī shí shǐ shì', note: 'Poem, ten, to make someone do, to be.', words: [
      ['诗', 'shī', 'poem'], ['十', 'shí', 'ten'], ['使', 'shǐ', 'to make (someone do)'], ['是', 'shì', 'to be']] },
    { key: 'wen', title: 'wēn wén wěn wèn', note: 'Warm, to smell, to kiss, to ask.', words: [
      ['温', 'wēn', 'warm'], ['闻', 'wén', 'to smell'], ['吻', 'wěn', 'to kiss'], ['问', 'wèn', 'to ask']] },
    { key: 'yan', title: 'yān yán yǎn yàn', note: 'Smoke, salt, eye, swallow (the bird).', words: [
      ['烟', 'yān', 'smoke; cigarette'], ['盐', 'yán', 'salt'], ['眼', 'yǎn', 'eye'], ['燕', 'yàn', 'swallow (bird)']] },
    { key: 'bao', title: 'bāo báo bǎo bào', note: 'Bag, hail, full (after eating), to hug.', words: [
      ['包', 'bāo', 'bag; to wrap'], ['雹', 'báo', 'hail'], ['饱', 'bǎo', 'full (after eating)'], ['抱', 'bào', 'to hug, to hold']] },
    { key: 'shu', title: 'shū shú shǔ shù', note: 'Book, ripe, mouse, tree.', words: [
      ['书', 'shū', 'book'], ['熟', 'shú', 'ripe; cooked'], ['鼠', 'shǔ', 'mouse, rat'], ['树', 'shù', 'tree']] },
    { key: 'qing', title: 'qīng qíng qǐng qìng', note: 'Light, feeling, please, to celebrate.', words: [
      ['轻', 'qīng', 'light (not heavy)'], ['晴', 'qíng', 'sunny'], ['请', 'qǐng', 'please'], ['庆', 'qìng', 'to celebrate']] },
    { key: 'mai', title: 'mǎi mài', note: 'Buy and sell: only the tone tells them apart.', words: [
      ['买', 'mǎi', 'to buy'], ['卖', 'mài', 'to sell']] },
    { key: 'yu', title: 'yū yú yǔ yù', note: 'Silt, fish, rain, jade.', words: [
      ['淤', 'yū', 'silt'], ['鱼', 'yú', 'fish'], ['雨', 'yǔ', 'rain'], ['玉', 'yù', 'jade']] },
    { key: 'hua', title: 'huā huá huà', note: 'Flower, to slide, word or speech.', words: [
      ['花', 'huā', 'flower'], ['滑', 'huá', 'slippery; to slide'], ['话', 'huà', 'words, speech']] },
    { key: 'tang2', title: 'táng tāng', note: 'Sugar soup: two tones, one after the other.', words: [
      ['糖', 'táng', 'sugar; sweets'], ['汤', 'tāng', 'soup']] },
  ];

  // Pairs that differ in one sound.   kind: puff · start · vowel · end
  const SOUNDS = [
    { key: 'b-p', kind: 'puff', title: 'b or p', note: 'B has no puff of air. P has a strong puff: hold a hand in front of your mouth.', words: [['爸', 'bà', 'dad'], ['怕', 'pà', 'to be afraid']] },
    { key: 'd-t', kind: 'puff', title: 'd or t', note: 'D: no puff. T: a puff of air.', words: [['大', 'dà', 'big'], ['踏', 'tà', 'to step on']] },
    { key: 'g-k', kind: 'puff', title: 'g or k', note: 'G: no puff. K: a puff of air.', words: [['古', 'gǔ', 'ancient'], ['苦', 'kǔ', 'bitter']] },
    { key: 'z-c', kind: 'puff', title: 'z or c', note: 'Z sounds like the ds in reads. C like the ts in cats, with a puff.', words: [['在', 'zài', 'at; to be in'], ['菜', 'cài', 'dish; vegetables']] },
    { key: 'zh-ch', kind: 'puff', title: 'zh or ch', note: 'Both with the tongue curled back. Ch has a puff of air.', words: [['找', 'zhǎo', 'to look for'], ['吵', 'chǎo', 'noisy']] },
    { key: 'j-q', kind: 'puff', title: 'j or q', note: 'Both with the tongue flat behind the lower teeth. Q has a puff of air.', words: [['鸡', 'jī', 'chicken'], ['七', 'qī', 'seven']] },
    { key: 's-sh-x', kind: 'start', title: 's, sh or x', note: 'S: tongue at the teeth. Sh: tongue curled back. X: tongue flat, lips spread, like a soft sh.', words: [['四', 'sì', 'four'], ['是', 'shì', 'to be'], ['系', 'xì', 'department; to tie']] },
    { key: 'z-zh-j', kind: 'start', title: 'z, zh or j', note: 'The same three tongue places, without the hiss: teeth, curled back, flat.', words: [['字', 'zì', 'character, written word'], ['志', 'zhì', 'will, ambition'], ['记', 'jì', 'to remember']] },
    { key: 'c-ch-q', kind: 'start', title: 'c, ch or q', note: 'The same three places again, with a puff of air.', words: [['次', 'cì', 'time (once, twice)'], ['赤', 'chì', 'red, bare'], ['气', 'qì', 'air; angry']] },
    { key: 'r-l', kind: 'start', title: 'r or l', note: 'R is like the s in pleasure, tongue curled back. L is like English l.', words: [['让', 'ràng', 'to let'], ['浪', 'làng', 'wave']] },
    { key: 'u-ü', kind: 'vowel', title: 'u or ü', note: 'U as in food. Ü: say ee, then round your lips without moving your tongue.', words: [['路', 'lù', 'road'], ['绿', 'lǜ', 'green']] },
    { key: 'nu-nü', kind: 'vowel', title: 'nu or nü', note: 'Work hard or woman: only the vowel differs.', words: [['努', 'nǔ', 'to make an effort'], ['女', 'nǚ', 'woman']] },
    { key: 'e-u', kind: 'vowel', title: 'e or u', note: 'E is said at the back of the throat, like the u in duh. U is rounded, as in food.', words: [['喝', 'hē', 'to drink'], ['呼', 'hū', 'to breathe out']] },
    { key: 'an-ang', kind: 'end', title: 'an or ang', note: 'N ends with the tongue at the teeth. Ng at the back, as in sing.', words: [['山', 'shān', 'mountain'], ['伤', 'shāng', 'wound, hurt']] },
    { key: 'in-ing', kind: 'end', title: 'in or ing', note: 'Gold or capital: n or ng at the end.', words: [['金', 'jīn', 'gold'], ['京', 'jīng', 'capital (city)']] },
    { key: 'en-eng', kind: 'end', title: 'en or eng', note: 'Person or still: n or ng at the end.', words: [['人', 'rén', 'person'], ['仍', 'réng', 'still']] },
    { key: 'fan-fang', kind: 'end', title: 'fan or fang', note: 'Meal or to put: n or ng at the end.', words: [['饭', 'fàn', 'cooked rice, meal'], ['放', 'fàng', 'to put']] },
  ];

  window.TONES = {
    check, CONTRASTS, SOUNDS, LIST, LABEL, NAME, CONTOUR,
    SOUND_KINDS: { puff: 'Puff of air', start: 'Tongue place', vowel: 'u, ü, e', end: 'n or ng' },
    anyVoice: true, // no recordings yet: the device's Chinese voice says what has none
    CHART: { cols: [], rows: {} }, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
})();
