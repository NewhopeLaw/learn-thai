// Japanese: hiragana and katakana for the Script tab, before the kanji (packs/ja/kanji.js).
//
// One line per character, in the order it is learned:
//   character | romaji | what the narrator says about its sound | example word=romaji=meaning
// The voice reads the character itself; a line can end with  | say=<text the voice reads instead>
// for the two signs that have no sound of their own (small tsu and the long-vowel mark).
// Romaji is Hepburn (shi, chi, tsu, fu, ji), long vowels with a macron (kōhī).
(() => {
  const GROUPS = [
    ['hira', 'Hiragana 1 · Vowels, k', `
あ|a|A, as in father|あめ=ame=rain
い|i|Ee, as in see, but short|いぬ=inu=dog
う|u|Oo, short, with relaxed lips|うみ=umi=sea
え|e|E, as in get|えき=eki=station
お|o|O, as in go, but short and pure|おちゃ=ocha=green tea
か|ka|Ka, as in car|かさ=kasa=umbrella
き|ki|Ki, as in key|きた=kita=north
く|ku|Ku, as in cool, short|くつ=kutsu=shoes
け|ke|Ke, as in kept|けさ=kesa=this morning
こ|ko|Ko, as in coat, short|こども=kodomo=child`],
    ['hira', 'Hiragana 2 · s, t', `
さ|sa|Sa|さかな=sakana=fish
し|shi|Shi, as in she. Never si|しお=shio=salt
す|su|Su. The u is often almost silent|すし=sushi=sushi
せ|se|Se, as in set|せんせい=sensei=teacher
そ|so|So|そら=sora=sky
た|ta|Ta|たまご=tamago=egg
ち|chi|Chi, as in cheese. Never ti|ちず=chizu=map
つ|tsu|Tsu, as in cats|つき=tsuki=moon
て|te|Te, as in ten|て=te=hand
と|to|To, as in toe, short|とり=tori=bird`],
    ['hira', 'Hiragana 3 · n, h', `
な|na|Na|なつ=natsu=summer
に|ni|Ni, as in need|にく=niku=meat
ぬ|nu|Nu|ぬいぐるみ=nuigurumi=stuffed toy
ね|ne|Ne, as in net|ねこ=neko=cat
の|no|No|のみもの=nomimono=a drink
は|ha|Ha. As the topic marker it is said wa|はな=hana=flower
ひ|hi|Hi, as in heel|ひと=hito=person
ふ|fu|Fu, blown softly between the lips, between f and h|ふね=fune=boat
へ|he|He, as in head. As the word "to" it is said e|へや=heya=room
ほ|ho|Ho|ほん=hon=book`],
    ['hira', 'Hiragana 4 · m, y, w, n', `
ま|ma|Ma|まど=mado=window
み|mi|Mi, as in me|みず=mizu=water
む|mu|Mu|むし=mushi=insect
め|me|Me, as in met|め=me=eye
も|mo|Mo|もも=momo=peach
や|ya|Ya, as in yard|やま=yama=mountain
ゆ|yu|Yu, as in you|ゆき=yuki=snow
よ|yo|Yo, as in yoga|よる=yoru=night
わ|wa|Wa|わたし=watashi=I, me
を|o|O. Used only to mark the object of a verb|ほんをよむ=hon o yomu=to read a book
ん|n|N, held for a whole beat on its own|えん=en=yen`],
    ['hira', 'Hiragana 5 · r, small tsu', `
ら|ra|Ra, one light tap of the tongue, between r and l|らいねん=rainen=next year
り|ri|Ri, a light tap of the tongue|りんご=ringo=apple
る|ru|Ru, a light tap of the tongue|くるま=kuruma=car
れ|re|Re, a light tap of the tongue|れいぞうこ=reizōko=fridge
ろ|ro|Ro, a light tap of the tongue|ろく=roku=six
っ|small tsu|A small tsu is not said. It holds a short stop that doubles the next sound, as in kitte, stamp|ちょっと=chotto=a little|say=きって`],
    ['hira', 'Hiragana 6 · g, z (two dots)', `
が|ga|Ga. The two dots make k into g|がっこう=gakkō=school
ぎ|gi|Gi, as in geese|ぎんこう=ginkō=bank
ぐ|gu|Gu|かぐ=kagu=furniture
げ|ge|Ge, as in get|げんき=genki=well, healthy
ご|go|Go|ごはん=gohan=rice; a meal
ざ|za|Za. The two dots make s into z|ざっし=zasshi=magazine
じ|ji|Ji, as in jeep|じかん=jikan=time
ず|zu|Zu|みず=mizu=water
ぜ|ze|Ze|ぜんぶ=zenbu=all of it
ぞ|zo|Zo|ぞう=zō=elephant`],
    ['hira', 'Hiragana 7 · d, b, p', `
だ|da|Da. The two dots make t into d|だいがく=daigaku=university
ぢ|ji|Ji, the same sound as じ. Rare|はなぢ=hanaji=nosebleed
づ|zu|Zu, the same sound as ず. Rare|つづく=tsuzuku=to continue
で|de|De|でんわ=denwa=telephone
ど|do|Do|どこ=doko=where
ば|ba|Ba. The two dots make h into b|ばんごはん=bangohan=dinner
び|bi|Bi|びょういん=byōin=hospital
ぶ|bu|Bu|ぶた=buta=pig
べ|be|Be|べんきょう=benkyō=study
ぼ|bo|Bo|ぼうし=bōshi=hat
ぱ|pa|Pa. The little circle makes h into p|かんぱい=kanpai=cheers
ぴ|pi|Pi|えんぴつ=enpitsu=pencil
ぷ|pu|Pu|てんぷら=tenpura=tempura
ぺ|pe|Pe|ぺらぺら=perapera=fluent
ぽ|po|Po|さんぽ=sanpo=a walk`],
    ['hira', 'Hiragana 8 · Combined: kya, sha, cha, ja', `
きゃ|kya|Kya: ki with a small ya, said as one beat|きゃく=kyaku=guest
きゅ|kyu|Kyu, one beat|きゅうり=kyūri=cucumber
きょ|kyo|Kyo, as in Tokyo|きょう=kyō=today
しゃ|sha|Sha|しゃしん=shashin=photo
しゅ|shu|Shu|しゅくだい=shukudai=homework
しょ|sho|Sho, as in show|しょくじ=shokuji=a meal
ちゃ|cha|Cha|おちゃ=ocha=green tea
ちゅ|chu|Chu|ちゅうい=chūi=caution
ちょ|cho|Cho|ちょっと=chotto=a little
じゃ|ja|Ja|じゃあ=jā=well then
じゅ|ju|Ju|じゅぎょう=jugyō=a class, a lesson
じょ|jo|Jo|じょうず=jōzu=good at`],
    ['hira', 'Hiragana 9 · Combined: nyu, hya, ryo, gyu, byo', `
にゅ|nyu|Nyu, one beat|ぎゅうにゅう=gyūnyū=milk
ひゃ|hya|Hya|ひゃく=hyaku=hundred
ひょ|hyo|Hyo|ひょうじ=hyōji=a sign, a display
みゃ|mya|Mya|さんみゃく=sanmyaku=mountain range
りゃ|rya|Rya, a light tap of the tongue|りゃくご=ryakugo=abbreviation
りゅ|ryu|Ryu|りゅう=ryū=dragon
りょ|ryo|Ryo|りょこう=ryokō=a trip
ぎゅ|gyu|Gyu|ぎゅうにく=gyūniku=beef
ぎょ|gyo|Gyo|ぎょうざ=gyōza=dumplings
びょ|byo|Byo|びょうき=byōki=illness
ぴょ|pyo|Pyo|はっぴょう=happyō=presentation`],
    ['kata', 'Katakana 1 · Vowels, k', `
ア|a|A. Katakana writes words from other languages|アイス=aisu=ice cream
イ|i|I|イギリス=Igirisu=Britain
ウ|u|U|ウイスキー=uisukī=whisky
エ|e|E|エアコン=eakon=air conditioner
オ|o|O|オレンジ=orenji=orange
カ|ka|Ka|カメラ=kamera=camera
キ|ki|Ki|キロ=kiro=kilo
ク|ku|Ku|クラス=kurasu=class
ケ|ke|Ke|ケーキ=kēki=cake
コ|ko|Ko|コーヒー=kōhī=coffee`],
    ['kata', 'Katakana 2 · s, t', `
サ|sa|Sa|サラダ=sarada=salad
シ|shi|Shi. Its strokes lean up; ツ's lean down|ミシン=mishin=sewing machine
ス|su|Su|スプーン=supūn=spoon
セ|se|Se|セーター=sētā=sweater
ソ|so|So. Its strokes fall down; ン's go up|ソース=sōsu=sauce
タ|ta|Ta|タクシー=takushī=taxi
チ|chi|Chi|チーズ=chīzu=cheese
ツ|tsu|Tsu. Its strokes fall down; シ's go up|ツアー=tsuā=a tour
テ|te|Te|テレビ=terebi=television
ト|to|To|トマト=tomato=tomato`],
    ['kata', 'Katakana 3 · n, h', `
ナ|na|Na|バナナ=banana=banana
ニ|ni|Ni|テニス=tenisu=tennis
ヌ|nu|Nu|カヌー=kanū=canoe
ネ|ne|Ne|ネクタイ=nekutai=necktie
ノ|no|No|ノート=nōto=notebook
ハ|ha|Ha|ハンバーガー=hanbāgā=hamburger
ヒ|hi|Hi|コーヒー=kōhī=coffee
フ|fu|Fu|フランス=Furansu=France
ヘ|he|He. It looks just like hiragana へ|ヘリコプター=herikoputā=helicopter
ホ|ho|Ho|ホテル=hoteru=hotel`],
    ['kata', 'Katakana 4 · m, y, w, n', `
マ|ma|Ma|マスク=masuku=face mask
ミ|mi|Mi|ミルク=miruku=milk
ム|mu|Mu|ゲーム=gēmu=game
メ|me|Me|メニュー=menyū=menu
モ|mo|Mo|メモ=memo=a note
ヤ|ya|Ya|タイヤ=taiya=tire
ユ|yu|Yu|ユーロ=yūro=euro
ヨ|yo|Yo|ヨーグルト=yōguruto=yogurt
ワ|wa|Wa|ワイン=wain=wine
ン|n|N. Its strokes go up; ソ's fall down|パン=pan=bread`],
    ['kata', 'Katakana 5 · r, small tsu, long mark', `
ラ|ra|Ra, a light tap of the tongue|ラーメン=rāmen=ramen
リ|ri|Ri|リモコン=rimokon=remote control
ル|ru|Ru|ルール=rūru=a rule
レ|re|Re|レストラン=resutoran=restaurant
ロ|ro|Ro|ロボット=robotto=robot
ッ|small tsu|A small tsu doubles the next sound, as in beddo, bed|ロボット=robotto=robot|say=ベッド
ー|long mark|The long mark is not said on its own. It makes the vowel before it twice as long, as in kēki, cake|ラーメン=rāmen=ramen|say=ケーキ`],
    ['kata', 'Katakana 6 · g, z', `
ガ|ga|Ga|ガム=gamu=chewing gum
ギ|gi|Gi|ギター=gitā=guitar
グ|gu|Gu|グラス=gurasu=a glass
ゲ|ge|Ge|ゲスト=gesuto=guest
ゴ|go|Go|ゴルフ=gorufu=golf
ザ|za|Za|ピザ=piza=pizza
ジ|ji|Ji|ジュース=jūsu=juice
ズ|zu|Zu|サイズ=saizu=size
ゼ|ze|Ze|ゼロ=zero=zero
ゾ|zo|Zo|ゾーン=zōn=zone`],
    ['kata', 'Katakana 7 · d, b, p', `
ダ|da|Da|ダンス=dansu=dance
デ|de|De|デパート=depāto=department store
ド|do|Do|ドア=doa=door
バ|ba|Ba|バス=basu=bus
ビ|bi|Bi|ビール=bīru=beer
ブ|bu|Bu|ブーツ=būtsu=boots
ベ|be|Be|ベルト=beruto=belt
ボ|bo|Bo|ボール=bōru=ball
パ|pa|Pa|パソコン=pasokon=computer
ピ|pi|Pi|ピアノ=piano=piano
プ|pu|Pu|プール=pūru=swimming pool
ペ|pe|Pe|ペン=pen=pen
ポ|po|Po|ポスト=posuto=postbox`],
    ['kata', 'Katakana 8 · Combined and new sounds', `
シャ|sha|Sha|シャツ=shatsu=shirt
シュ|shu|Shu|シューズ=shūzu=sneakers
ショ|sho|Sho|ショッピング=shoppingu=shopping
チャ|cha|Cha|チャンス=chansu=a chance
ジャ|ja|Ja|ジャム=jamu=jam
ニュ|nyu|Nyu|ニュース=nyūsu=the news
キャ|kya|Kya|キャンプ=kyanpu=camping
チェ|che|Che: a small e makes a sound Japanese words do not have|チェック=chekku=a check
ティ|ti|Ti: te with a small i, for the English ti sound|パーティー=pātī=party
ディ|di|Di: de with a small i|ディナー=dinā=dinner
ファ|fa|Fa: fu with a small a|ファン=fan=a fan, a supporter
フィ|fi|Fi: fu with a small i|フィルム=firumu=film
ウェ|we|We: u with a small e|ウェブ=webu=the web`],
  ];

  const KIND = { hira: 'hiragana', kata: 'katakana' };
  const groups = [], count = {};
  for (const [script, title, table] of GROUPS) {
    const n = count[script] = (count[script] || 0) + 1;
    const items = table.trim().split('\n').map(line => {
      const [th, rom, say, ex, extra] = line.split('|');
      const [eth, erom, een] = ex.split('=');
      const it = { id: `${script}:${th}`, th, name: th, rom, kind: KIND[script], en: say.split('. ')[0], say,
        example: { th: eth, rom: erom, en: een } };
      // A sign with no sound of its own: the voice reads a word that shows what it does.
      if (extra?.startsWith('say=')) {
        it.name = extra.slice(4);
        it.intro = 'This sign is not read on its own. Listen:';
        it.ask = 'What does this sign do?';
      }
      return it;
    });
    groups.push({ key: `${script}-${n}`, title, items });
  }
  window.LETTERS = { groups: [...groups, ...((window.LETTERS || {}).groups || [])] };
})();
