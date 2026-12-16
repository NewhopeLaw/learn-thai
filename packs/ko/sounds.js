// Korean for Listen › Tricky sounds: words that differ in one sound an English ear tends to merge.
// Same shape as Thai's TONES.SOUNDS (app/tones.js):  words: [Korean, romanization, meaning]
window.SOUND_KINDS = { triple: 'Plain, puffed, tense', vowel: 'Vowels', end: 'Last sound' };
window.SOUNDS = [
  { key: 'bul', kind: 'triple', title: 'plain, puffed or tense', words: [['불', 'bul', 'fire'], ['풀', 'pul', 'grass; glue'], ['뿔', 'ppul', 'horn']] },
  { key: 'dal', kind: 'triple', title: 'plain, puffed or tense', words: [['달', 'dal', 'moon; month'], ['탈', 'tal', 'mask'], ['딸', 'ttal', 'daughter']] },
  { key: 'gae', kind: 'triple', title: 'plain or tense', words: [['개', 'gae', 'dog'], ['깨', 'kkae', 'sesame']] },
  { key: 'gul', kind: 'triple', title: 'plain or tense', words: [['굴', 'gul', 'oyster; cave'], ['꿀', 'kkul', 'honey']] },
  { key: 'jada', kind: 'triple', title: 'plain, puffed or tense', words: [['자다', 'jada', 'to sleep'], ['차다', 'chada', 'to kick; to be cold'], ['짜다', 'jjada', 'to be salty']] },
  { key: 'sal', kind: 'triple', title: 'plain or tense s', words: [['살', 'sal', 'flesh; years old'], ['쌀', 'ssal', 'uncooked rice']] },
  { key: 'bang', kind: 'triple', title: 'plain or tense', words: [['방', 'bang', 'room'], ['빵', 'ppang', 'bread']] },
  { key: 'geu', kind: 'triple', title: 'plain or puffed', words: [['기', 'gi', 'energy'], ['키', 'ki', 'height; key']] },
  { key: 'eo-o', kind: 'vowel', title: 'ㅓ or ㅗ', words: [['거기', 'geogi', 'there'], ['고기', 'gogi', 'meat']] },
  { key: 'seon-son', kind: 'vowel', title: 'ㅓ or ㅗ', words: [['선', 'seon', 'line'], ['손', 'son', 'hand']] },
  { key: 'eu-u', kind: 'vowel', title: 'ㅡ or ㅜ', words: [['그', 'geu', 'that; he'], ['구', 'gu', 'nine']] },
  { key: 'deul-dul', kind: 'vowel', title: 'ㅡ or ㅜ', words: [['들', 'deul', 'a field'], ['둘', 'dul', 'two']] },
  { key: 'yeo-yo', kind: 'vowel', title: 'ㅕ or ㅛ', words: [['여기', 'yeogi', 'here'], ['요기', 'yogi', 'a quick bite to eat']] },
  { key: 'gak', kind: 'end', title: 'k, n or ng at the end', words: [['각', 'gak', 'angle'], ['간', 'gan', 'liver'], ['강', 'gang', 'river']] },
  { key: 'bam', kind: 'end', title: 'm, p or n at the end', words: [['밤', 'bam', 'night'], ['밥', 'bap', 'rice, a meal'], ['반', 'ban', 'half; class']] },
  { key: 'mul', kind: 'end', title: 'l or n at the end', words: [['물', 'mul', 'water'], ['문', 'mun', 'door']] },
];
