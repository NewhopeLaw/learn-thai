// Short texts to read (Letters › Read › Short texts): signs, menus, messages and stories.
//   { key, level, title, kind, lines: [[Thai, romanization, English], …],
//     questions: [[question, right answer, wrong, wrong], …] }
// The answers are shuffled when shown. {P} {Pq} {I} are filled in as in app/course.js. A text's key holds
// the learner's result: never change one. Any language can have texts: set window.TEXTS in its pack.
window.TEXTS = [
  { key: 'signs', level: 'A1', title: 'Signs on the street', kind: 'Signs', lines: [
    ['ห้องน้ำ', 'hɔ̂ng-náam', 'Toilet'],
    ['ทางออก', 'thaang ɔ̀ɔk', 'Exit'],
    ['ห้ามเข้า', 'hâam khâo', 'No entry'],
    ['ห้ามสูบบุหรี่', 'hâam sùup bù-rìi', 'No smoking'],
    ['เปิด ๙.๐๐ น. ปิด ๑๗.๐๐ น.', 'pòet kâao moong cháao, pìt hâa moong yen', 'Open 9:00, close 17:00 (in Thai numerals)'],
  ], questions: [
    ['Which sign shows the way out?', 'ทางออก', 'ห้ามเข้า', 'ห้องน้ำ'],
    ['What does ห้าม tell you?', "You must not do it", 'You may do it', 'You have to pay'],
    ['When does the place close?', 'Five in the afternoon', 'Seven in the evening', 'Nine in the morning'],
  ] },
  { key: 'menu', level: 'A1', title: 'A lunch menu', kind: 'A menu', lines: [
    ['ข้าวผัดไก่ ๕๐ บาท', 'khâao phàt kài, hâa-sìp bàat', 'Chicken fried rice, 50 baht'],
    ['ผัดกะเพราหมู ๕๐ บาท', 'phàt ka-phrao mǔu, hâa-sìp bàat', 'Stir-fried basil pork, 50 baht'],
    ['ใส่ไข่ดาว เพิ่ม ๑๐ บาท', 'sài khài-daao, phôem sìp bàat', 'With a fried egg, 10 baht more'],
    ['ส้มตำ ๔๐ บาท', 'sôm-tam, sìi-sìp bàat', 'Papaya salad, 40 baht'],
    ['น้ำเปล่า ๑๐ บาท', 'náam plàao, sìp bàat', 'Water, 10 baht'],
    ['ชาเย็น ๒๕ บาท', 'chaa yen, yîi-sìp-hâa bàat', 'Iced tea, 25 baht'],
  ], questions: [
    ['How much is basil pork with a fried egg?', '60 baht', '50 baht', '40 baht'],
    ['What costs 40 baht?', 'Papaya salad', 'Chicken fried rice', 'Iced tea'],
    ['You have 50 baht. What can you buy together?', 'Papaya salad and water', 'Fried rice and water', 'Papaya salad and iced tea'],
  ] },
  { key: 'hello-note', level: 'A1', title: 'Nid introduces herself', kind: 'An introduction', lines: [
    ['สวัสดีค่ะ ฉันชื่อนิด', 'sa-wàt-dii khâ, chǎn chûue nít', 'Hello, my name is Nid.'],
    ['ฉันเป็นคนไทย อยู่เชียงใหม่', 'chǎn pen khon thai, yùu chiang-mài', "I'm Thai and I live in Chiang Mai."],
    ['ฉันมีน้องชายหนึ่งคน', 'chǎn mii nɔ́ɔng-chaai nùeng khon', 'I have one younger brother.'],
    ['ฉันทำงานที่โรงแรม', 'chǎn tham-ngaan thîi roong-rɛɛm', 'I work at a hotel.'],
    ['ฉันชอบอาหารไทย แต่ไม่ชอบเผ็ด', 'chǎn chɔ̂ɔp aa-hǎan thai, tɛ̀ɛ mâi chɔ̂ɔp phèt', "I like Thai food, but I don't like it spicy."],
  ], questions: [
    ['Where does Nid live?', 'Chiang Mai', 'Bangkok', 'At a hotel'],
    ['Who is in her family?', 'A younger brother', 'An older brother', 'A younger sister'],
    ['What does she say about food?', "She doesn't like spicy food", "She doesn't like Thai food", 'She cooks at a hotel'],
  ] },
  { key: 'chat-late', level: 'A1', title: 'Where are you?', kind: 'Chat messages', lines: [
    ['ถึงหรือยัง', 'thǔeng rǔe yang', 'Are you there yet?'],
    ['ยัง รถติดมาก', 'yang, rót tìt mâak', 'Not yet. The traffic is terrible.'],
    ['รออยู่ที่ร้านกาแฟนะ', 'rɔɔ yùu thîi ráan kaa-fɛɛ ná', "I'm waiting at the coffee shop."],
    ['โอเค อีกสิบนาที', 'oo-khee, ìik sìp naa-thii', 'OK. Ten more minutes.'],
    ['สั่งกาแฟเย็นให้ด้วย', 'sàng kaa-fɛɛ yen hâi dûai', 'Order me an iced coffee too.'],
    ['ได้เลย ไม่ต้องรีบ', 'dâi loei, mâi tɔ̂ng rîip', 'Sure. No need to hurry.'],
  ], questions: [
    ['Why is one of them late?', 'The traffic', 'The rain', 'Work'],
    ['Where will they meet?', 'At a coffee shop', 'At the station', 'At a restaurant'],
    ['What is the friend asked to do?', 'Order an iced coffee', 'Come in ten minutes', 'Buy a ticket'],
  ] },
  { key: 'room-for-rent', level: 'A2', title: 'Room for rent', kind: 'An advertisement', lines: [
    ['ห้องให้เช่า ใกล้รถไฟฟ้า', 'hɔ̂ng hâi châo, klâi rót-fai-fáa', 'Room for rent, near the Skytrain'],
    ['ห้องนอนหนึ่งห้อง ห้องน้ำหนึ่งห้อง', 'hɔ̂ng-nɔɔn nùeng hɔ̂ng, hɔ̂ng-náam nùeng hɔ̂ng', 'One bedroom, one bathroom'],
    ['มีแอร์ ตู้เย็น และเตียง', 'mii ɛɛ, tûu-yen lɛ́ tiang', 'Air-con, fridge and bed included'],
    ['เดือนละ ๘,๐๐๐ บาท ไม่รวมค่าน้ำค่าไฟ', 'duean lá pɛ̀ɛt phan bàat, mâi ruam khâa náam khâa fai', '8,000 baht a month, water and electricity not included'],
    ['สัญญาอย่างน้อยหนึ่งปี', 'sǎn-yaa yàang nɔ́ɔi nùeng pii', 'Contract of at least one year'],
    ['ห้ามเลี้ยงสัตว์', 'hâam líang sàt', 'No pets'],
    ['สนใจโทรหาคุณสมชาย หลังหกโมงเย็น', 'sǒn-jai thoo hǎa khun sǒm-chaai, lǎng hòk moong yen', 'If interested, call Khun Somchai after six in the evening'],
  ], questions: [
    ['What do you pay on top of the rent?', 'Water and electricity', 'Air-con and a bed', 'Nothing'],
    ['Who could not live here?', 'Someone with a cat', 'Someone who takes the Skytrain', 'Someone staying two years'],
    ['When should you call?', 'After 6 p.m.', 'Before 6 p.m.', 'At 8 a.m.'],
    ['What is the shortest stay?', 'One year', 'One month', 'Eight months'],
  ] },
  { key: 'medicine', level: 'A2', title: 'A medicine label', kind: 'A label', lines: [
    ['ยาแก้ปวด ลดไข้', 'yaa kɛ̂ɛ pùat, lót khâi', 'Painkiller, brings down a fever'],
    ['กินครั้งละหนึ่งเม็ด วันละสามครั้ง', 'kin khráng lá nùeng mét, wan lá sǎam khráng', 'Take one tablet at a time, three times a day'],
    ['หลังอาหาร เช้า กลางวัน เย็น', 'lǎng aa-hǎan, cháao, klaang-wan, yen', 'After meals: morning, midday, evening'],
    ['ห้ามกินเกินวันละสี่เม็ด', 'hâam kin koen wan lá sìi mét', 'Do not take more than four tablets a day'],
    ['ถ้าไม่ดีขึ้นภายในสามวัน ควรไปหาหมอ', 'thâa mâi dii khûen phaai-nai sǎam wan, khuan pai hǎa mɔ̌ɔ', 'If you are not better within three days, you should see a doctor'],
  ], questions: [
    ['When do you take it?', 'After eating', 'Before eating', 'Before bed'],
    ['How many tablets a day is normal?', 'Three', 'One', 'Four'],
    ['You still have a fever after three days. What should you do?', 'See a doctor', 'Take four tablets', 'Stop eating'],
  ] },
  { key: 'holiday-message', level: 'A2', title: 'A message from the island', kind: 'A message', lines: [
    ['ตอนนี้เราอยู่ที่เกาะช้าง', 'tɔɔn-níi rao yùu thîi kɔ̀ cháang', "We're on Ko Chang now."],
    ['มาถึงเมื่อวานตอนเย็น', 'maa thǔeng mûea-waan tɔɔn yen', 'We arrived yesterday evening.'],
    ['วันแรกฝนตกหนัก ก็เลยอยู่แต่ในโรงแรม', 'wan rɛ̂ɛk fǒn tòk nàk, kɔ̂ɔ loei yùu tɛ̀ɛ nai roong-rɛɛm', 'It rained hard the first day, so we just stayed in the hotel.'],
    ['วันนี้แดดออกแล้ว ทะเลสวยมาก', 'wan-níi dɛ̀ɛt ɔ̀ɔk lɛ́ɛo, tha-lee sǔai mâak', 'Today the sun is out and the sea is beautiful.'],
    ['พรุ่งนี้จะไปดำน้ำกับเพื่อนใหม่', 'phrûng-níi jà pai dam-náam kàp phûean mài', "Tomorrow we're going snorkeling with some new friends."],
    ['จะกลับวันอาทิตย์ แล้วเจอกันนะ', 'jà klàp wan aa-thít, lɛ́ɛo joe kan ná', "We'll be back on Sunday. See you then!"],
  ], questions: [
    ['What did they do on the first day?', 'Stayed in the hotel', 'Went snorkeling', 'Went to the beach'],
    ['What is the weather like today?', 'Sunny', 'Raining hard', 'Windy'],
    ['What happens on Sunday?', 'They come home', 'They go snorkeling', 'They arrive on the island'],
  ] },
  { key: 'bad-morning', level: 'A2', title: 'A bad morning', kind: 'A story', lines: [
    ['เมื่อเช้าสมชายตื่นสาย เพราะนาฬิกาเสีย', 'mûea-cháao sǒm-chaai tùuen sǎai, phrɔ́ naa-li-kaa sǐa', 'This morning Somchai woke up late, because his clock was broken.'],
    ['เขารีบแต่งตัว แล้วก็วิ่งไปที่สถานี', 'khǎo rîip tɛ̀ng-tua, lɛ́ɛo kɔ̂ɔ wîng pai thîi sa-thǎa-nii', 'He got dressed in a hurry and ran to the station.'],
    ['แต่เขาลืมกระเป๋าเงินไว้ที่บ้าน', 'tɛ̀ɛ khǎo luuem kra-pǎo ngoen wái thîi bâan', 'But he had left his wallet at home.'],
    ['เขาเลยต้องกลับไปเอา', 'khǎo loei tɔ̂ng klàp pai ao', 'So he had to go back and get it.'],
    ['พอถึงที่ทำงาน ก็ไม่มีใครอยู่', 'phɔɔ thǔeng thîi-tham-ngaan, kɔ̂ɔ mâi mii khrai yùu', 'When he got to work, nobody was there.'],
    ['วันนี้เป็นวันหยุด', 'wan-níi pen wan yùt', 'Today was a holiday.'],
  ], questions: [
    ['Why did Somchai wake up late?', 'His clock was broken', 'He went to bed late', 'It was a holiday'],
    ['Why did he go back home?', 'To get his wallet', 'To get dressed', 'To sleep'],
    ['Why was nobody at work?', 'It was a holiday', 'They were all late', 'It was too early'],
  ] },
];
