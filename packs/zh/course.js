// Mandarin (simplified characters): spoken flashcards. Same shape as app/course.js:
//   en – the meaning, th – the Chinese text, rom – pinyin.
// This first unit is only a starter that shows the pack working; the character-reading course for
// people who already speak Chinese is built on top of it.
window.COURSE = {
  units: [
    {
      key: 'starter', level: 'Starter', title: 'Unit 1 · Everyday words',
      items: [
        { id: 'zh-hello', en: 'hello', th: '你好', rom: 'nǐ hǎo' },
        { id: 'zh-thanks', en: 'thank you', th: '谢谢', rom: 'xièxie' },
        { id: 'zh-sorry', en: 'sorry', th: '对不起', rom: 'duìbuqǐ' },
        { id: 'zh-no-problem', en: "it's all right; never mind", th: '没关系', rom: 'méi guānxi' },
        { id: 'zh-please', en: 'please', th: '请', rom: 'qǐng' },
        { id: 'zh-goodbye', en: 'goodbye', th: '再见', rom: 'zàijiàn' },
        { id: 'zh-good-morning', en: 'good morning', th: '早上好', rom: 'zǎoshang hǎo' },
        { id: 'zh-good-night', en: 'good night', th: '晚安', rom: "wǎn'ān" },
      ],
    },
  ],
};
