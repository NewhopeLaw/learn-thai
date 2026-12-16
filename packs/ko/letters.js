// Hangul for the Letters tab, in the order of the lessons in hangul/ (packs/ko/hangul.js): a few letters
// at a time, chosen so that each example word uses only letters already learned.
//
// Each item is one letter the learner learns to READ and WRITE.
//   th      – the letter, shown big on screen
//   name    – what the Korean voice says: a consonant's name (기역), a vowel's own sound (아)
//   rom     – that, romanized (Revised Romanization)
//   kind    – what the narrator calls it: consonant or vowel
//   en      – its sound, shown under the letter
//   say     – what the English narrator says about its sound
//   example – a word that starts with it or has it: { th, rom, en }
(() => {
  const ex = (th, rom, en) => ({ th, rom, en });
  const C = (th, name, rom, en, say, example) => ({ id: 'K:' + th, th, name, rom, kind: 'consonant', en, say, example });
  const V = (th, name, rom, en, say, example) => ({ id: 'K:' + th, th, name, rom, kind: 'vowel', en, say, example });

  window.LETTERS = {
    groups: [
      {
        key: 'h1', title: 'Lesson 1 · ㅏ ㅣ ㄴ ㅁ ㅇ',
        items: [
          V('ㅏ', '아', 'a', 'a', 'A, like in father', ex('나', 'na', 'I, me (casual)')),
          V('ㅣ', '이', 'i', 'i', 'Ee, like in see', ex('이', 'i', 'this; two')),
          C('ㄴ', '니은', 'nieun', 'n', 'N', ex('나', 'na', 'I, me (casual)')),
          C('ㅁ', '미음', 'mieum', 'm', 'M', ex('미안', 'mian', 'sorry (as in 미안해, \"sorry\")')),
          C('ㅇ', '이응', 'ieung', 'silent · ng at the end', 'Silent at the start of a syllable, where it only holds the place for a vowel. At the end of a syllable, ng, like in sing', ex('아이', 'ai', 'child')),
        ],
      },
      {
        key: 'h2', title: 'Lesson 2 · ㄱ ㅓ ㅅ',
        items: [
          C('ㄱ', '기역', 'giyeok', 'g · k at the end', 'G, close to a soft k at the start of a word. At the end of a syllable, k', ex('거', 'geo', 'thing (spoken form of 것)')),
          V('ㅓ', '어', 'eo', 'eo', 'Like the o in son, with the mouth open and the lips not rounded', ex('어머니', 'eomeoni', 'mother')),
          C('ㅅ', '시옷', 'siot', 's · t at the end', 'S. Before the vowel i it sounds like sh. At the end of a syllable, t', ex('시간', 'sigan', 'time; hour')),
        ],
      },
      {
        key: 'h3', title: 'Lesson 3 · ㅗ ㄹ ㄷ',
        items: [
          V('ㅗ', '오', 'o', 'o', 'O, with the lips rounded', ex('오이', 'oi', 'cucumber')),
          C('ㄹ', '리을', 'rieul', 'r · l at the end', 'A light r between vowels, made with one tap of the tongue. At the end of a syllable, l', ex('사람', 'saram', 'person')),
          C('ㄷ', '디귿', 'digeut', 'd · t at the end', 'D, close to a soft t at the start of a word. At the end of a syllable, t', ex('다리', 'dari', 'leg, or bridge')),
        ],
      },
      {
        key: 'h4', title: 'Lesson 4 · ㅜ ㅡ',
        items: [
          V('ㅜ', '우', 'u', 'u', 'Oo, like in moon', ex('우리', 'uri', 'we, our')),
          V('ㅡ', '으', 'eu', 'eu', 'Like oo, but with the lips spread flat, not rounded', ex('음악', 'eumak', 'music')),
        ],
      },
      {
        key: 'h5', title: 'Lesson 5 · ㅈ ㅎ',
        items: [
          C('ㅈ', '지읒', 'jieut', 'j · t at the end', 'J. At the end of a syllable, t', ex('지도', 'jido', 'map')),
          C('ㅎ', '히읗', 'hieut', 'h', 'H', ex('하나', 'hana', 'one')),
        ],
      },
      {
        key: 'h6', title: 'Lesson 6 · ㅂ',
        items: [
          C('ㅂ', '비읍', 'bieup', 'b · p at the end', 'B, close to a soft p at the start of a word. At the end of a syllable, p', ex('바다', 'bada', 'sea')),
        ],
      },
      {
        key: 'h7', title: 'Lesson 7 · ㅑ ㅕ ㅛ ㅠ',
        items: [
          V('ㅑ', '야', 'ya', 'ya', 'Ya. A second short stroke adds a y sound to the vowel', ex('야구', 'yagu', 'baseball')),
          V('ㅕ', '여', 'yeo', 'yeo', 'Yeo: the vowel eo with a y in front', ex('여자', 'yeoja', 'woman')),
          V('ㅛ', '요', 'yo', 'yo', 'Yo', ex('요리', 'yori', 'cooking')),
          V('ㅠ', '유', 'yu', 'yu', 'Yu, like the word you', ex('유리', 'yuri', 'glass')),
        ],
      },
      {
        key: 'h8', title: 'Lesson 8 · ㅊ ㅋ ㅌ ㅍ',
        items: [
          C('ㅊ', '치읓', 'chieut', 'ch', 'Ch, with a puff of air', ex('차', 'cha', 'tea, or car')),
          C('ㅋ', '키읔', 'kieuk', 'k', 'K, with a puff of air, like in king', ex('커피', 'keopi', 'coffee')),
          C('ㅌ', '티읕', 'tieut', 't', 'T, with a puff of air, like in top', ex('타다', 'tada', 'to ride, to get on')),
          C('ㅍ', '피읖', 'pieup', 'p', 'P, with a puff of air, like in pin', ex('포도', 'podo', 'grapes')),
        ],
      },
      {
        key: 'h9', title: 'Lesson 9 · ㅐ ㅔ ㅒ ㅖ',
        items: [
          V('ㅐ', '애', 'ae', 'ae', 'E, like in bed', ex('개', 'gae', 'dog')),
          V('ㅔ', '에', 'e', 'e', 'E, like in bed. Today it sounds the same as the last one; only the spelling differs', ex('네', 'ne', 'yes')),
          V('ㅒ', '얘', 'yae', 'yae', 'Ye, like in yes', ex('얘기', 'yaegi', 'a chat, a story')),
          V('ㅖ', '예', 'ye', 'ye', 'Ye, like in yes', ex('시계', 'sigye', 'clock')),
        ],
      },
      {
        key: 'h10', title: 'Lesson 10 · ㄲ ㄸ ㅃ ㅆ ㅉ',
        items: [
          C('ㄲ', '쌍기역', 'ssanggiyeok', 'kk', 'A tense k: tighten the throat, no puff of air', ex('까지', 'kkaji', 'until, up to')),
          C('ㄸ', '쌍디귿', 'ssangdigeut', 'tt', 'A tense t, with no puff of air', ex('딸', 'ttal', 'daughter')),
          C('ㅃ', '쌍비읍', 'ssangbieup', 'pp', 'A tense p, with no puff of air', ex('빵', 'ppang', 'bread')),
          C('ㅆ', '쌍시옷', 'ssangsiot', 'ss', 'A tense, strong s', ex('쌀', 'ssal', 'uncooked rice')),
          C('ㅉ', '쌍지읒', 'ssangjieut', 'jj', 'A tense j, with no puff of air', ex('짜다', 'jjada', 'to be salty')),
        ],
      },
      {
        key: 'h11', title: 'Lesson 11 · ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ',
        items: [
          V('ㅘ', '와', 'wa', 'wa', 'Wa: o and a said together', ex('과일', 'gwail', 'fruit')),
          V('ㅙ', '왜', 'wae', 'wae', 'We, like in wet', ex('왜', 'wae', 'why')),
          V('ㅚ', '외', 'oe', 'oe', 'Also we, like in wet', ex('회사', 'hoesa', 'company')),
          V('ㅝ', '워', 'wo', 'wo', 'Wo, like in wonder', ex('뭐', 'mwo', 'what')),
          V('ㅞ', '웨', 'we', 'we', 'We, like in wet', ex('웨이터', 'weiteo', 'waiter')),
          V('ㅟ', '위', 'wi', 'wi', 'Wi, like the word we', ex('귀', 'gwi', 'ear')),
          V('ㅢ', '의', 'ui', 'ui', 'Eu and i said quickly together', ex('의사', 'uisa', 'doctor')),
        ],
      },
    ],
  };
})();
