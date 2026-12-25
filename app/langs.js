// The languages this site teaches. Each one is a "pack": its content files, its voices and the parts of
// the app it uses. app/boot.js picks one (or shows the picker) and then loads its files and app/app.js,
// which reads everything language-specific from window.LANG.
//
//   name / native  – shown on the picker and in labels ("Thai speaking speed")
//   glyph          – one character of the script, for the picker and the Letters tab
//   speech         – the code the browser's voice and speech recognition use (th-TH)
//   store          – prefix of this language's saved progress in the browser. Thai keeps the names it
//                    always had, so nobody's progress moves.
//   files          – content scripts, loaded in this order before app/app.js
//   audio          – folder of recordings (<audio>male/<id>.mp3, <audio>female/<id>.mp3), made by
//                    tools/generate_pack_audio.py; anything without one is said by the browser's own voice
//   voices         – the two recorded speakers' names
//   ownWords       – optional: how to tell a line that only that speaker would say, for when a recording of
//                    theirs is missing (app.js: recordedBy)
//   tabs           – which tabs the pack has content for
//   letterPanes    – which parts of the Letters tab it uses
//   letterWords    – what the Letters tab's things are called, when they aren't letters (Japanese: characters),
//                    and `tab`, the tab's name when the plural is too long for it
//   flags          – switches page elements on and off: <p data-if="gendered">, <p data-unless="gendered">
//   strip          – what speech recognition ignores when comparing an answer (punctuation, polite endings)
//   sample         – what "Test voice" says
//
// Content files use the same shape in every language (see app/course.js): `th` is the text in the
// language being learned, `rom` its romanization, `en` the meaning. The names are Thai's for history's sake.
window.LANGS = {
  th: {
    code: 'th', name: 'Thai', native: 'ไทย', glyph: 'ก', speech: 'th-TH',
    title: 'Learn Thai by Ear',
    tagline: 'Listen. Recall out loud. Repeat. No reading needed.',
    about: 'A full audio course: words, conversations, songs, listening drills and the script.',
    store: 'learn-thai',
    files: ['app/course.js', 'app/dialogues.js', 'app/songs.js', 'app/letters.js', 'app/audio-manifest.js',
      'app/audio-timing.js', 'app/etymology.js', 'app/lexicon.js', 'app/tones.js', 'app/drills.js',
      'app/syllables.js', 'app/trace.js', 'app/thai-strokes.js', 'app/thai-lookalikes.js', 'app/thai-practice.js',
      'app/more.js', 'app/more-a1.js', 'app/more-a2.js', 'app/more-b1.js', 'app/more-b2.js',
      'app/texts.js'],
    audio: 'audio/',
    voices: { male: 'Niwat', female: 'Premwadee' },
    ownWords: { male: /ครับ|ผม/, female: /ค่ะ|คะ(?![\u0E00-\u0E7F])|ฉัน/ }, // words only that speaker says of themselves
    voiceForms: { male: 'male forms: khráp, phǒm', female: 'female forms: khâ, chǎn' },
    tabs: ['words', 'talk', 'ear', 'song', 'letters', 'more'],
    letterPanes: ['learn', 'sounds', 'syllables', 'tones', 'read', 'progress'],
    flags: ['th', 'gendered', 'tones'],
    strip: /[\s.,!?ๆ]/g, stripEnd: /(ครับ|ค่ะ|คะ|ค่า|คับ)$/,
    wordChars: /[^\u0E00-\u0E7F]/g,
    sample: 'สวัสดี{P}',
    usersFolder: true,
  },
  zh: {
    code: 'zh', name: 'Chinese', native: '中文', glyph: '中', speech: 'zh-CN',
    title: 'Learn Chinese by Ear',
    tagline: 'Mandarin. Listen. Recall out loud. Repeat. No reading needed.',
    about: 'A full audio course in Mandarin, A1 to B2 (HSK 1–5): 125 units of words, conversations, tone and listening drills, 16 short texts to read, and 3,005 characters.',
    store: 'learn-zh',
    files: ['packs/zh/course.js', 'packs/zh/dialogues.js', 'packs/zh/drills.js', 'packs/zh/tones.js',
      'packs/zh/characters.js', 'packs/zh/audio-manifest.js',
      'app/trace.js', 'packs/zh/write.js',
      'packs/zh/parts.js', 'packs/zh/stories.js', 'packs/zh/levels.js', 'packs/zh/readings.js', 'packs/zh/heard.js', 'app/levels.js',
      'packs/zh/texts.js'],
    audio: 'packs/zh/audio/',
    voices: { male: 'Yunxi', female: 'Xiaoxiao' },
    tabs: ['words', 'talk', 'ear', 'letters', 'more'],
    letterPanes: ['learn', 'levels', 'read', 'progress'],
    letterWords: { one: 'character', many: 'characters', meaning: true, sayIt: 'Say how it is read',
      intro: 'This character is read:', ask: 'How is this character read, and what does it mean?' },
    flags: ['zh', 'tones'],
    strip: /[\s.,!?。，！？、]/g,
    wordChars: /[^\u3400-\u9FFF]/g,
    sample: '你好',
  },
  ko: {
    code: 'ko', name: 'Korean', native: '한국어', glyph: '한', speech: 'ko-KR',
    title: 'Learn Korean',
    tagline: 'Hangul through words, then a full course by ear.',
    about: 'Hangul in twelve lessons, spelling practice, 94 units of everyday Korean (A1 to B2), a spoken conversation for each, short texts to read, and listening practice.',
    store: 'learn-ko',
    files: ['packs/ko/course.js', 'packs/ko/dialogues.js', 'packs/ko/drills.js', 'packs/ko/sounds.js', 'packs/ko/letters.js',
      'packs/ko/jamo.js', 'packs/ko/hangul.js', 'packs/ko/sound-changes.js', 'packs/ko/spell.js', 'packs/ko/texts.js', 'packs/ko/audio-manifest.js'],
    audio: 'packs/ko/audio/',
    voices: { male: 'InJoon', female: 'SunHi' },
    tabs: ['words', 'talk', 'ear', 'letters', 'more'],
    letterPanes: ['learn', 'spell', 'read', 'progress'],
    flags: ['ko', 'script'],
    strip: /[\s.,!?]/g,
    wordChars: /[^\u1100-\u11FF\u3130-\u318F\uAC00-\uD7AF]/g,
    sample: '안녕하세요',
  },
  ja: {
    code: 'ja', name: 'Japanese', native: '日本語', glyph: 'あ', speech: 'ja-JP',
    title: 'Learn Japanese',
    tagline: 'Listen. Recall out loud. Repeat. Then read it.',
    about: 'A full audio course: words, conversations and listening drills, then hiragana, katakana and kanji, traced and written by hand, and a kanji course in levels.',
    store: 'learn-ja',
    files: ['packs/ja/course.js', 'packs/ja/units-a1.js', 'packs/ja/units-a2.js', 'packs/ja/units-b1.js', 'packs/ja/units-b2.js',
      'packs/ja/sounds.js',
      'packs/ja/kana.js', 'packs/ja/kanji.js', 'packs/ja/parts.js', 'packs/ja/readings.js', 'packs/ja/lookalikes.js',
      'app/trace.js', 'packs/ja/levels.js', 'packs/ja/heard.js', 'app/levels.js', 'packs/ja/write.js', 'packs/ja/texts.js', 'packs/ja/audio-manifest.js'],
    audio: 'packs/ja/audio/',
    voices: { male: 'Keita', female: 'Nanami' },
    tabs: ['words', 'talk', 'ear', 'letters', 'more'],
    letterPanes: ['learn', 'levels', 'alike', 'read', 'progress'],
    letterWords: { one: 'character', many: 'characters', tab: 'Script', sayIt: 'Say how it is read',
      intro: 'This {kind} is read:', ask: 'How is this {kind} read?' },
    flags: ['ja'],
    strip: /[\s.,!?。、！？]/g,
    wordChars: /[^\u3040-\u30FF\u3400-\u9FFF]/g,
    sample: 'こんにちは',
  },
};
