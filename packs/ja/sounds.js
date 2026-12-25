// Japanese for Listen › Tricky sounds: pairs of words that differ in one thing an English ear misses.
// Same shape as Thai's TONES.SOUNDS (app/tones.js):  words: [Japanese, romaji, meaning]
window.SOUND_KINDS = { length: 'Short or long', double: 'Small tsu', combined: 'Small ya, yu, yo', pitch: 'Pitch', start: 'First sound', n: 'The n beat' };
window.SOUNDS = [
  { key: 'oba', kind: 'length', title: 'short or long vowel', words: [['おばさん', 'obasan', 'aunt; a middle-aged woman'], ['おばあさん', 'obāsan', 'grandmother; an old woman']] },
  { key: 'oji', kind: 'length', title: 'short or long vowel', words: [['おじさん', 'ojisan', 'uncle; a middle-aged man'], ['おじいさん', 'ojīsan', 'grandfather; an old man']] },
  { key: 'biru', kind: 'length', title: 'short or long vowel', words: [['ビル', 'biru', 'a building'], ['ビール', 'bīru', 'beer']] },
  { key: 'koko', kind: 'length', title: 'short or long vowel', words: [['ここ', 'koko', 'here'], ['こうこう', 'kōkō', 'high school']] },
  { key: 'tori', kind: 'length', title: 'short or long vowel', words: [['とり', 'tori', 'bird'], ['とおり', 'tōri', 'street']] },
  { key: 'yuki', kind: 'length', title: 'short or long vowel', words: [['ゆき', 'yuki', 'snow'], ['ゆうき', 'yūki', 'courage']] },
  { key: 'shujin', kind: 'length', title: 'short or long vowel', words: [['しゅじん', 'shujin', 'husband'], ['しゅうじん', 'shūjin', 'prisoner']] },
  { key: 'kite', kind: 'double', title: 'with or without a small tsu', words: [['きて', 'kite', 'come (please come)'], ['きって', 'kitte', 'a stamp']] },
  { key: 'ita', kind: 'double', title: 'with or without a small tsu', words: [['いた', 'ita', 'was there'], ['いった', 'itta', 'went']] },
  { key: 'saka', kind: 'double', title: 'with or without a small tsu', words: [['さか', 'saka', 'a slope'], ['さっか', 'sakka', 'a writer']] },
  { key: 'oto', kind: 'double', title: 'with or without a small tsu', words: [['おと', 'oto', 'a sound'], ['おっと', 'otto', 'husband']] },
  { key: 'kako', kind: 'double', title: 'with or without a small tsu', words: [['かこ', 'kako', 'the past'], ['かっこ', 'kakko', 'brackets; cool']] },
  { key: 'byoin', kind: 'combined', title: 'small yo, or a full yo', words: [['びょういん', 'byōin', 'hospital'], ['びよういん', 'biyōin', 'hair salon']] },
  { key: 'kyo', kind: 'combined', title: 'small yo, or a full yo', words: [['きょう', 'kyō', 'today'], ['きよう', 'kiyō', 'good with your hands']] },
  { key: 'ame', kind: 'pitch', title: 'high-low or low-high', words: [['雨', 'ame (high-low)', 'rain'], ['飴', 'ame (low-high)', 'candy']] },
  { key: 'hashi', kind: 'pitch', title: 'high-low or low-high', words: [['箸', 'hashi (high-low)', 'chopsticks'], ['橋', 'hashi (low-high)', 'bridge']] },
  { key: 'kami', kind: 'pitch', title: 'high-low or low-high', words: [['神', 'kami (high-low)', 'God, a god'], ['紙', 'kami (low-high)', 'paper']] },
  { key: 'tsu-su', kind: 'start', title: 'tsu or su', words: [['つき', 'tsuki', 'the moon'], ['すき', 'suki', 'to like']] },
  { key: 'ra-da', kind: 'start', title: 'r or d', words: [['ろうか', 'rōka', 'a corridor'], ['どうか', 'dōka', 'please, somehow']] },
  { key: 'kinen', kind: 'n', title: 'with or without the n beat', words: [['きねん', 'kinen', 'an anniversary'], ['きんえん', "kin'en", 'no smoking']] },
  { key: 'tanin', kind: 'n', title: 'with or without the n beat', words: [['たにん', 'tanin', 'a stranger'], ['たんにん', 'tannin', 'a homeroom teacher']] },
  { key: 'koya', kind: 'n', title: 'with or without the n beat', words: [['こや', 'koya', 'a hut'], ['こんや', "kon'ya", 'tonight']] },
];
