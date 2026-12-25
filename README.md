# Learn Thai by Ear

A free, audio-first Thai course for English speakers. It works like Pimsleur and Anki combined: **you learn by listening and speaking, with no reading required at the start.**

**Start learning:** https://newhopelaw.github.io/learn-thai/

## The method

The app has two modes, side by side:

- **Words** is audio flashcards with spaced repetition (like Anki). Every phrase has two cards: *What does this mean?* (Thai → English, trains the ear) and *How do you say…?* (English → Thai, trains the mouth). New words come one unit at a time; due cards come back just before you'd forget them. Rate each one Again / Good / Easy, or turn on Auto to listen hands-free.
- **Talk** is a Pimsleur-style lesson for each unit (about 20–30 minutes, no buttons needed), built around a conversation between Niwat and Premwadee ([app/dialogues.js](app/dialogues.js)):
  1. Opening conversation at natural speed.
  2. Breakdown and reverse building: each line explained, then repeated from its last piece backwards.
  3. Anticipation: say the line (or its meaning) in the pause before the answer.
  4. Graduated interval recall: lines come back at growing intervals, and a few from the previous lesson open the next.
  5. Closing conversation at natural speed.

- **Letters** is the same kind of flashcards for the Thai script ([app/letters.js](app/letters.js)): all 44 consonants, 28 vowels and the 4 tone marks, in small groups (by consonant class, then vowel pairs). Each one pops up big on screen while a Thai voice says its name and the narrator gives its sound, key word and class. Two cards each: *What is this letter?* (see it, say its name: reading) and *Which letter is this?* (hear the name, picture it: writing). Auto mode keeps going hands-free, so the phone can sit on the desk showing each letter as it is named.

- **Song** learns lyrics line by line ([app/songs.js](app/songs.js)): key words first (they also join Words as a unit), then each line built from the end, "what comes next?" chaining, run-throughs from the top, and finally the whole song spoken, before singing it with the recording. A song can also be words only (no lyrics in the app): the lesson teaches its vocabulary, and the lyrics are read at the source, as with Way Maker. Lyrics belong to their writers; add only songs you have the right to use.

- **Listen** is practice the app marks for you; nothing is self-rated.
  - *Hear the tone:* one word plays, in either voice. Name its tone, or pick which of two or three look-alike words it was (มา / ม้า / หมา). The answer shows the spelling that gives that tone.
  - *Tricky sounds:* pairs that differ in one sound only (p / ph, short / long vowel, n / ng, the cut-off k / t / p at the end).
  - *New sentences:* sentences that are not taught anywhere in the course, built from words already learned ([app/drills.js](app/drills.js)). Listen, pick the meaning. A set opens when its unit's words are learned; every unit of the course has one.

- **Letters › Sounds** is flashcards for the sound each letter makes, where Learn asks for its name. A consonant or vowel comes up; say its sound, tap the card to turn it over, and the voice says it the way Thai children learn it (ก = กอ). A consonant's card also shows what it becomes at the end of a syllable (ส: s at the start, t at the end); a vowel's card has an example word. The part that makes the sound stands out (a vowel without the อ it is written around, the same vowel inside its example word, a consonant in its key word) and lights up while it is said; tap the letter or the word to hear it again. Rate yourself Again / Got it: a missed card comes back before the round ends and more often afterwards. Each round brings six new letters. Under the Start button every sound is listed group by group, like the letter list under Learn: tap a row to hear it, or press Practise to go through one group in full.

- **Letters › Tones** shows how the spelling gives the tone ([app/tones.js](app/tones.js)). In every example the first consonant is coloured by its class, the tone mark has its own colour and a dead ending is underlined, with the sum underneath: *low class + mái èek = falling tone*. It has the tone chart as tappable words, sets of words that differ in one written part (ไก่ / ไข่ / ไม่), and a quiz: see a word, say which tone its spelling gives. The same breakdown appears on a letter's card (the tones that letter gives) and when a one-syllable word is tapped in the follow-along text.

- **Letters › Read** is reading practice on phrases already learned by ear: the phrase appears in Thai script only, you read it aloud and pick its meaning, then the recording plays with the text lit word by word. Shortest phrases first; reviews on the same spaced schedule as Words.

  Below it, **Short texts** ([app/texts.js](app/texts.js)): signs, menus, messages and stories to read on your own, each with questions the app checks, then every line with its romanization and meaning. Any language can have them by setting `window.TEXTS`.

### Inside a phrase drill

Optional extras:
- **Microphone check:** speech recognition confirms whether your answer sounded right (Chrome/Edge).
- **Hands-free mode:** no rating buttons, for walking or driving.
- **Follow along:** while Thai plays, the Thai text and its romanization are shown with the word being spoken lit up (on by default, in Settings). It stays hidden whenever seeing it would give away the answer. Tap any word in it to hear just that word, from its own recording (tap it again for slow) (in a lesson this pauses it; press ▶ to carry on). A card pops up with the word's meaning; words with a dotted underline also show where they come from, e.g. แม่น้ำ (river) = แม่ "mother, the main one" + น้ำ "water" (`app/etymology.js`; the pieces are only the origin, the meaning to learn is the whole word). Tap the big letter on a letter card, or in a Letters lesson once its name has been said, to hear the name again.
- **Gendered politeness:** the course teaches ครับ/ค่ะ and ผม/ฉัน to match you.

**Screens:** *Words* (Learn: start button, reviews due, new today, every phrase · Progress: practice chart, totals, each unit), *Talk* (lessons in a tab per level, A1 to B2, shown once a language has lessons at that level; it opens on the level of your next lesson), *Listen* (the three checked drills, each with its score so far), *Song*, *Letters* (Learn · Tones · Read · Progress) and *More* (Settings · Offline & sync · Help). The tab row stays at the top while you scroll; tapping the bottom tab you're already on goes back to its first tab.

**Tracking progress:** *Words › Progress* shows the last 14 days of practice, totals, and each unit's phrases as learning / known / mastered; *Letters › Progress* does the same for each group of letters. Progress is saved in your browser and syncs through your personal link; *More › Offline & sync* also has a backup file.

Course: 120 units, A1 to B2, 1,900+ phrases, with a Talk lesson and a set of new sentences for every unit, plus songs and 16 short texts.

- A1 (45 units) is travel-shaped: greetings and basics, numbers and money, phone, getting around, hotel and food, people, home, clothes, jobs, feelings, time and dates, weather, health, culture and faith.
- A2 (45 units) builds on it with grammar patterns (already, will, -ing, ever, can, should, that and which, when, give and let, reported speech, particles) and everyday topics (opinions, routine, work, study, the post office and bank, forms, long trips, cooking, celebrations, renting, telling a story).
- B1 (16 units) connects ideas (reasons, although, supposing, guessing) and covers work, health, relationships, customs, the environment, money, problems on a trip and discussion.
- B2 (14 units) covers formal and written Thai, argument, regrets, idioms, the economy, society, law, technology, education, the mind, the news, negotiating, fine shades of feeling and natural hedging.

Press **Learn** next to any unit in the Words tab to study it now (**Replay** drills a finished unit again as practice); replay any lesson from the Talk tab. A suggested month-long schedule is in [30-DAY-PLAN.md](30-DAY-PLAN.md).

Once you're comfortable speaking, **[Stage 2: Reading](lessons/)** teaches the Thai script, vowels and tone rules.

## Project layout

```
index.html        audio app (the home page)
app/course.js     course content: units and phrases  ← add material here
app/more*.js      units added later, A1 to B2, each with its Talk and new sentences in one compact block (format in more.js)
app/letters.js    the script: consonants, vowels, tone marks (Letters tab)
app/tones.js      tone from spelling: the rules, the chart, tone and sound contrasts
app/drills.js     new sentences for the listening drill  ← add sets here
app/app.js        player, scheduling, speech, drills
app/trace.js      the tracing pad, for any script: draws strokes and checks them (tools/check_trace.js)
app/levels.js     the Levels course, for any script: parts, characters, words, typed reviews (tools/check_levels.js)
app/style.css
hangul/           Hangul through words: the Korean alphabet in 12 lessons (data: packs/ko/hangul.js,
                  checked by tools/check_hangul.js)
lessons/          Stage 2 reading lessons (Markdown, built by Jekyll / Just the Docs)
packs/zh/         Chinese (Mandarin): course.js (125 units, A1–B2), dialogues.js (Talk), drills.js (new
                  sentences), tones.js (Mandarin tones and tricky sounds), characters.js (HSK 1–5), texts.js (16 short texts),
                  write.js (characters traced part by part, then written from memory) and strokes.js
                  (their strokes, made by tools/build_zh_strokes.py);
                  checked by tools/check_zh.js. Levels: levels.js (what is in each level, pinyin
                  checking), stories.js (memory stories, written for this site), parts.js (made with strokes.js)
```

GitHub Pages serves everything from `main`, so pushing a change publishes it.

### Adding phrases

New units go in the `app/more-*.js` file of their level, in the format explained at the top of `app/more.js`. After any change to the Thai content run `node tools/check_course.js` and `node tools/check_tones.js`. Never rename a unit's key or an item's id: saved progress uses them.

To add an item to an existing unit in `app/course.js`:

```js
{ id: 'good-morning', en: 'good morning', th: 'อรุณสวัสดิ์{P}', rom: 'a-run sa-wàt {P}',
  parts: [{ th: 'สวัสดิ์', rom: 'sa-wàt' }] },
```

`{P}`, `{Pq}` and `{I}` are replaced with the learner's polite ending and pronoun.

### Adding new sentences and tone examples

A set in `app/drills.js` belongs to one unit and holds at least four sentences that are close to each other, because the wrong answers offered for one are the meanings of the others. Use only that unit's words plus the basics of Units 1 to 8, and do not repeat a phrase the course already teaches.

Tone examples and sound pairs are in `app/tones.js`. After changing either file, or the course, run `node tools/check_tones.js`: it works out the tone of every one-syllable word from its spelling and compares it with the romanization. A word that disagrees is either irregular (the app then shows no breakdown for it) or has a typo.

### Audio

Speech currently uses the browser's built-in text-to-speech. Voice quality depends on the device. **Microsoft Edge** has very natural Thai voices. A planned improvement is native-speaker recordings.

## License

Content is licensed under [CC BY-SA 4.0](LICENSE).

### Thai voices

Thai audio is pre-recorded with two neural voices, **Niwat (male)** and **Premwadee (female)**, stored in `audio/male/` and `audio/female/`. Learners can pick one or alternate both (button in the session, or `V`). After adding or changing phrases, regenerate the missing files:

```
pip install edge-tts pythainlp python-crfsuite
python tools/generate_audio.py
```

The same run saves word timings for every recording in `app/audio-timing.js` (when each word starts, plus its syllable count), which the follow-along text uses to stay in time with the voice.

The English narrator uses the browser's built-in voice.

### Install and offline use

The site is an installable web app. In Chrome or Edge (PC or Android), press **Install app** on the home screen, or use the browser menu → *Install app* / *Add to Home screen*. Press **Download for offline** once to save all the audio (about 90 MB) on the device; after that, lessons work with no internet. `sw.js` handles caching (app files network-first, audio cache-first).
