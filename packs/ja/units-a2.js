// Japanese A2: grammar patterns and everyday topics, building on A1. Format: see packs/ja/course.js.
(() => {
  const U = window.JA.unit;

  U('past', 'A2', 'Did, didn\'t', `
I went | 行きました | ikimashita | | Change masu to mashita for the past: ikimasu, ikimashita.
I didn't go | 行きませんでした | ikimasen deshita
I ate | 食べました | tabemashita
did you eat? | 食べましたか | tabemashita ka
I bought it | 買いました | kaimashita
I saw it | 見ました | mimashita
it was fun | 楽しかったです | tanoshikatta desu | | An i adjective changes i to katta for the past: tanoshii, tanoshikatta.
it was delicious | おいしかったです | oishikatta desu
it was good | よかったです | yokatta desu
it was quiet | 静かでした | shizuka deshita
what did you do yesterday? | 昨日、何をしましたか | kinō, nani o shimashita ka | 何をしましたか=nani o shimashita ka
`, { scene: 'Monday morning, a colleague asks about your weekend.', you: 'the colleague', lines: `
B: 週末は何をしましたか。 | Shūmatsu wa nani o shimashita ka? | What did you do at the weekend?
A: 京都に行きました。 | Kyōto ni ikimashita. | I went to Kyoto.
B: いいですね。どうでしたか。 | Ii desu ne. Dō deshita ka? | Nice. How was it?
A: とても楽しかったです。 | Totemo tanoshikatta desu. | It was a lot of fun.
B: 何を食べましたか。 | Nani o tabemashita ka? | What did you eat?
A: 湯豆腐を食べました。おいしかったです。 | Yudōfu o tabemashita. Oishikatta desu. | I ate hot tofu. It was delicious.
B: お寺も見ましたか。 | Otera mo mimashita ka? | Did you see the temples too?
A: はい、でも、金閣寺は行きませんでした。 | Hai, demo, Kinkakuji wa ikimasen deshita. | Yes, but I didn't go to the Golden Pavilion.
` }, `
昨日は教会に行きました。 | Kinō wa kyōkai ni ikimashita. | I went to church yesterday.
朝ごはんを食べませんでした。 | Asagohan o tabemasen deshita. | I didn't eat breakfast.
映画はよかったです。 | Eiga wa yokatta desu. | The film was good.
何を買いましたか。 | Nani o kaimashita ka? | What did you buy?
ホテルは静かでした。 | Hoteru wa shizuka deshita. | The hotel was quiet.
`);

  U('already', 'A2', 'Already, not yet', `
already | もう | mō
not yet | まだです | mada desu
have you eaten yet? | もう食べましたか | mō tabemashita ka | 食べましたか=tabemashita ka
I've already eaten | もう食べました | mō tabemashita
I haven't eaten yet | まだ食べていません | mada tabete imasen | 食べていません=tabete imasen | Not yet takes te imasen: mada tabete imasen.
I've already bought it | もう買いました | mō kaimashita
has the train left already? | 電車はもう出ましたか | densha wa mō demashita ka | 出ましたか=demashita ka ; もう出ましたか=mō demashita ka
still | まだ | mada
it's still early | まだ早いです | mada hayai desu
I've finished | 終わりました | owarimashita
`, { scene: 'A friend calls about lunch.', you: 'the friend', lines: `
B: もう昼ごはんを食べましたか。 | Mō hirugohan o tabemashita ka? | Have you had lunch yet?
A: いいえ、まだです。 | Iie, mada desu. | No, not yet.
B: 一緒に食べませんか。 | Issho ni tabemasen ka? | Shall we eat together?
A: いいですね。でも、仕事がまだ終わっていません。 | Ii desu ne. Demo, shigoto ga mada owatte imasen. | Sounds good. But my work isn't done yet.
B: 何時に終わりますか。 | Nanji ni owarimasu ka? | When will you finish?
A: 一時に終わります。 | Ichiji ni owarimasu. | At one.
B: じゃあ、一時に会いましょう。 | Jā, ichiji ni aimashō. | Then let's meet at one.
` }, `
もう寝ましたか。 | Mō nemashita ka? | Have you gone to bed already?
まだ起きています。 | Mada okite imasu. | I'm still up.
切符はもう買いました。 | Kippu wa mō kaimashita. | I've already bought the ticket.
宿題はまだ終わっていません。 | Shukudai wa mada owatte imasen. | My homework isn't finished yet.
`);

  U('future', 'A2', 'Plans', `
tomorrow I will go | 明日行きます | ashita ikimasu | | Masu is also the future. Only the time word tells you when.
I'm planning to … | …つもりです | … tsumori desu
I plan to go to Osaka | 大阪に行くつもりです | ōsaka ni iku tsumori desu | つもりです=tsumori desu ; 行くつもりです=iku tsumori desu
do you have any plans? | 予定はありますか | yotei wa arimasu ka | ありますか=arimasu ka
I have plans | 予定があります | yotei ga arimasu
I have no plans | 予定はありません | yotei wa arimasen
next month | 来月 | raigetsu
next year | 来年 | rainen
I'm going to see a friend | 友だちに会います | tomodachi ni aimasu | 会います=aimasu
I'll do it later | 後でします | ato de shimasu
maybe; probably | たぶん | tabun
`, { scene: 'Talking about the summer holidays.', you: 'the friend', lines: `
B: 夏休みの予定はありますか。 | Natsuyasumi no yotei wa arimasu ka? | Do you have plans for the summer break?
A: はい、北海道に行くつもりです。 | Hai, Hokkaidō ni iku tsumori desu. | Yes, I'm planning to go to Hokkaido.
B: いいですね。だれと行きますか。 | Ii desu ne. Dare to ikimasu ka? | Nice. Who are you going with?
A: 家族と行きます。 | Kazoku to ikimasu. | With my family.
B: どのくらい行きますか。 | Dono kurai ikimasu ka? | For how long?
A: たぶん一週間です。 | Tabun isshūkan desu. | Probably a week.
` }, `
来年、日本に住むつもりです。 | Rainen, Nihon ni sumu tsumori desu. | I'm planning to live in Japan next year.
明日は予定がありません。 | Ashita wa yotei ga arimasen. | I have no plans tomorrow.
来月、母に会います。 | Raigetsu, haha ni aimasu. | I'll see my mother next month.
たぶん後で行きます。 | Tabun ato de ikimasu. | I'll probably go later.
`);

  U('thinking-of', 'A2', 'I\'m thinking of', `
I'm thinking of going | 行こうと思っています | ikō to omotte imasu | 思っています=omotte imasu | Change masu to ō, or yō, for let's: ikimasu, ikō. With to omotte imasu, it means I'm thinking of.
I'm thinking of buying a car | 車を買おうと思っています | kuruma o kaō to omotte imasu | 買おうと思っています=kaō to omotte imasu
let's eat (casual) | 食べよう | tabeyō
I've decided to go | 行くことにしました | iku koto ni shimashita | しました=shimashita ; ことにしました=koto ni shimashita
it has been decided that I'll move | 引っ越すことになりました | hikkosu koto ni narimashita | なりました=narimashita ; ことになりました=koto ni narimashita
I try to walk every day | 毎日歩くようにしています | mainichi aruku yō ni shite imasu | しています=shite imasu ; 歩くようにしています=aruku yō ni shite imasu
I've become able to read kanji | 漢字が読めるようになりました | kanji ga yomeru yō ni narimashita | なりました=narimashita ; 読めるようになりました=yomeru yō ni narimashita
I'm going to quit | やめることにしました | yameru koto ni shimashita
`, { scene: 'Telling a friend about a big decision.', you: 'the friend', lines: `
A: 実は、来年、日本に住むことにしました。 | Jitsu wa, rainen, Nihon ni sumu koto ni shimashita. | Actually, I've decided to live in Japan next year.
B: 本当ですか。どこに住もうと思っていますか。 | Hontō desu ka? Doko ni sumō to omotte imasu ka? | Really? Where are you thinking of living?
A: 大阪に住もうと思っています。 | Ōsaka ni sumō to omotte imasu. | I'm thinking of Osaka.
B: 仕事は？ | Shigoto wa? | What about work?
A: 大阪の会社で働くことになりました。 | Ōsaka no kaisha de hataraku koto ni narimashita. | It's been settled that I'll work at a company in Osaka.
B: すごいですね。日本語も上手になりましたね。 | Sugoi desu ne. Nihongo mo jōzu ni narimashita ne. | That's amazing. Your Japanese has got good too.
A: 毎日勉強するようにしています。 | Mainichi benkyō suru yō ni shite imasu. | I try to study every day.
` }, `
来年、結婚しようと思っています。 | Rainen, kekkon shiyō to omotte imasu. | I'm thinking of getting married next year.
日曜日は教会に行くことにしました。 | Nichiyōbi wa kyōkai ni iku koto ni shimashita. | I've decided to go to church on Sunday.
東京に引っ越すことになりました。 | Tōkyō ni hikkosu koto ni narimashita. | It's been decided that I'm moving to Tokyo.
日本語が話せるようになりました。 | Nihongo ga hanaseru yō ni narimashita. | I've become able to speak Japanese.
`);

  U('in-progress', 'A2', 'Doing it now', `
what are you doing? | 何をしていますか | nani o shite imasu ka | していますか=shite imasu ka
I'm eating | 食べています | tabete imasu | | Te imasu is ing: tabete imasu, I'm eating.
I'm waiting | 待っています | matte imasu
I'm studying Japanese | 日本語を勉強しています | nihongo o benkyō shite imasu | しています=shite imasu ; 勉強しています=benkyō shite imasu
I'm on my way | 今、向かっています | ima, mukatte imasu
I'm working | 働いています | hataraite imasu
it's raining | 雨が降っています | ame ga futte imasu
I know | 知っています | shitte imasu | | Knowing is also te imasu: shitte imasu. I don't know is shirimasen.
I don't know | 知りません | shirimasen
I'm married | 結婚しています | kekkon shite imasu
`, { scene: 'A friend phones while you are out.', you: 'the friend', lines: `
B: もしもし、今、何をしていますか。 | Moshi moshi, ima, nani o shite imasu ka? | Hello, what are you doing now?
A: 駅で友だちを待っています。 | Eki de tomodachi o matte imasu. | I'm waiting for a friend at the station.
B: そうですか。明日の約束、知っていますか。 | Sō desu ka. Ashita no yakusoku, shitte imasu ka? | I see. Do you know about tomorrow's plan?
A: いいえ、知りません。 | Iie, shirimasen. | No, I don't.
B: 十時に教会で会います。 | Jūji ni kyōkai de aimasu. | We're meeting at church at ten.
A: わかりました。ありがとうございます。 | Wakarimashita. Arigatō gozaimasu. | Got it. Thank you.
` }, `
今、テレビを見ています。 | Ima, terebi o mite imasu. | I'm watching TV now.
姉は銀行で働いています。 | Ane wa ginkō de hataraite imasu. | My older sister works at a bank.
雪が降っています。 | Yuki ga futte imasu. | It's snowing.
田中さんを知っていますか。 | Tanaka-san o shitte imasu ka? | Do you know Tanaka-san?
`);

  U('done-prepared', 'A2', 'Done, by accident, ready', `
I forgot it (and that's a pity) | 忘れてしまいました | wasurete shimaimashita | しまいました=shimaimashita | Te shimaimashita says it's done, often with regret: I went and forgot it.
I ate it all | 全部食べてしまいました | zenbu tabete shimaimashita | 食べてしまいました=tabete shimaimashita
I lost it (casual) | なくしちゃった | nakushichatta | | Friends shorten te shimatta to chatta.
I'll book it in advance | 予約しておきます | yoyaku shite okimasu | しておきます=shite okimasu | Te okimasu means doing it now, ready for later.
I'll buy it beforehand | 買っておきます | katte okimasu
it's written here | ここに書いてあります | koko ni kaite arimasu | 書いてあります=kaite arimasu | Te arimasu says something was done and stays that way.
the window is open | 窓が開いています | mado ga aite imasu | 開いています=aite imasu
the door is locked | ドアに鍵がかかっています | doa ni kagi ga kakatte imasu | かかっています=kakatte imasu
the light is on | 電気がついています | denki ga tsuite imasu
I missed the train | 電車に乗り遅れてしまいました | densha ni noriokurete shimaimashita | しまいました=shimaimashita ; 乗り遅れてしまいました=noriokurete shimaimashita
`, { scene: 'Getting ready for guests at home.', you: 'the host', lines: `
B: 飲み物は買ってありますか。 | Nomimono wa katte arimasu ka? | Have the drinks been bought?
A: はい、昨日買っておきました。 | Hai, kinō katte okimashita. | Yes, I bought them yesterday.
B: ケーキは？ | Kēki wa? | And the cake?
A: あっ、子どもが全部食べてしまいました。 | A', kodomo ga zenbu tabete shimaimashita. | Oh, the kids ate it all.
B: えっ。じゃあ、私が買っておきます。 | E'. Jā, watashi ga katte okimasu. | What? Then I'll go and buy one.
A: すみません。お金はテーブルの上に置いてあります。 | Sumimasen. Okane wa tēburu no ue ni oite arimasu. | Sorry. The money is on the table.
` }, `
傘を忘れてしまいました。 | Kasa o wasurete shimaimashita. | I left my umbrella behind.
ホテルを予約しておきました。 | Hoteru o yoyaku shite okimashita. | I booked the hotel in advance.
名前が書いてあります。 | Namae ga kaite arimasu. | The name is written on it.
エアコンがついています。 | Eakon ga tsuite imasu. | The air conditioner is on.
`);

  U('experience', 'A2', 'Have you ever', `
have you ever …? | …たことがありますか | … ta koto ga arimasu ka
have you ever been to Japan? | 日本に行ったことがありますか | nihon ni itta koto ga arimasu ka | ありますか=arimasu ka ; 行ったことがありますか=itta koto ga arimasu ka
I've been there once | 一度あります | ichido arimasu
I've never been | 行ったことがありません | itta koto ga arimasen | ありません=arimasen ; ことがありません=koto ga arimasen
have you ever eaten natto? | 納豆を食べたことがありますか | nattō o tabeta koto ga arimasu ka | ことがありますか=koto ga arimasu ka
I've eaten it | 食べたことがあります | tabeta koto ga arimasu
many times | 何回も | nankai mo
for the first time | 初めて | hajimete
I climbed Mount Fuji | 富士山に登りました | fujisan ni noborimashita | 登りました=noborimashita
`, { scene: 'Comparing travels with a new friend.', you: 'the friend', lines: `
B: 富士山に登ったことがありますか。 | Fujisan ni nobotta koto ga arimasu ka? | Have you ever climbed Mount Fuji?
A: いいえ、ありません。あなたは？ | Iie, arimasen. Anata wa? | No, I haven't. You?
B: 二回あります。 | Nikai arimasu. | Twice.
A: すごいですね。大変でしたか。 | Sugoi desu ne. Taihen deshita ka? | Amazing. Was it hard?
B: はい、とても。でも、きれいでした。 | Hai, totemo. Demo, kirei deshita. | Yes, very. But it was beautiful.
B: 納豆を食べたことがありますか。 | Nattō o tabeta koto ga arimasu ka? | Have you ever eaten natto?
A: はい、一度あります。でも、あまり好きじゃないです。 | Hai, ichido arimasu. Demo, amari suki ja nai desu. | Yes, once. But I don't really like it.
` }, `
温泉に入ったことがありますか。 | Onsen ni haitta koto ga arimasu ka? | Have you ever been in a hot spring?
新幹線に乗ったことがあります。 | Shinkansen ni notta koto ga arimasu. | I've ridden the bullet train.
すしを食べたことがありません。 | Sushi o tabeta koto ga arimasen. | I've never eaten sushi.
京都に何回も行きました。 | Kyōto ni nankai mo ikimashita. | I've been to Kyoto many times.
`);

  U('ability', 'A2', 'Can, can\'t', `
can you …? | …ことができますか | … koto ga dekimasu ka
I can swim | 泳げます | oyogemasu | | Many verbs have a short can form: oyogimasu, oyogemasu.
I can't swim | 泳げません | oyogemasen
can you speak Japanese? | 日本語が話せますか | nihongo ga hanasemasu ka | 話せますか=hanasemasu ka
I can read hiragana | ひらがなが読めます | hiragana ga yomemasu | 読めます=yomemasu
I can't read kanji | 漢字が読めません | kanji ga yomemasen | 読めません=yomemasen
can you eat raw fish? | 生の魚が食べられますか | nama no sakana ga taberaremasu ka | 食べられますか=taberaremasu ka
I can come | 来られます | koraremasu
I can't make it | 行けません | ikemasen
I can do it | できます | dekimasu
I'm good at it | 得意です | tokui desu
I'm not good at it | 苦手です | nigate desu
`, { scene: 'A Japanese friend asks about your skills.', you: 'the friend', lines: `
B: ひらがなが読めますか。 | Hiragana ga yomemasu ka? | Can you read hiragana?
A: はい、読めます。でも、漢字は読めません。 | Hai, yomemasu. Demo, kanji wa yomemasen. | Yes, I can. But I can't read kanji.
B: 大丈夫ですよ。漢字は難しいです。 | Daijōbu desu yo. Kanji wa muzukashii desu. | That's okay. Kanji is hard.
B: 料理ができますか。 | Ryōri ga dekimasu ka? | Can you cook?
A: 少しできます。カレーが得意です。 | Sukoshi dekimasu. Karē ga tokui desu. | A little. I'm good at curry.
B: 今度、作ってください。 | Kondo, tsukutte kudasai. | Please make it next time.
A: いいですよ。 | Ii desu yo. | Sure.
` }, `
漢字が少し読めます。 | Kanji ga sukoshi yomemasu. | I can read a little kanji.
明日は来られません。 | Ashita wa koraremasen. | I can't come tomorrow.
英語が話せません。 | Eigo ga hanasemasen. | I can't speak English.
私は泳ぐのが苦手です。 | Watashi wa oyogu no ga nigate desu. | I'm not good at swimming.
`);

  U('must-should', 'A2', 'Must, should', `
I have to go | 行かなければなりません | ikanakereba narimasen | なりません=narimasen ; 行かなければなりません=ikanakereba narimasen
I have to go (casual) | 行かなきゃ | ikanakya
you don't have to | しなくてもいいです | shinakute mo ii desu | いいです=ii desu
you'd better rest | 休んだほうがいいです | yasunda hō ga ii desu | ほうがいいです=hō ga ii desu | Ta form plus hō ga ii desu is advice: you'd better.
you'd better not | しないほうがいいです | shinai hō ga ii desu | ほうがいいです=hō ga ii desu
please don't … | …ないでください | … naide kudasai
please don't worry | 心配しないでください | shinpai shinaide kudasai | しないでください=shinaide kudasai
you mustn't … | …てはいけません | … te wa ikemasen
you mustn't smoke here | ここでたばこを吸ってはいけません | koko de tabako o sutte wa ikemasen | いけません=ikemasen ; 吸ってはいけません=sutte wa ikemasen
it's against the rules | ルール違反です | rūru ihan desu
`, { scene: 'A friend is feeling unwell before a trip.', you: 'the friend', lines: `
B: 明日、早く起きなければなりません。 | Ashita, hayaku okinakereba narimasen. | I have to get up early tomorrow.
A: どうしてですか。 | Dōshite desu ka? | Why?
B: 大阪に行きます。でも、ちょっと熱があります。 | Ōsaka ni ikimasu. Demo, chotto netsu ga arimasu. | I'm going to Osaka. But I have a slight fever.
A: 今日は早く寝たほうがいいですよ。 | Kyō wa hayaku neta hō ga ii desu yo. | You'd better go to bed early today.
B: そうですね。 | Sō desu ne. | You're right.
A: 無理しないでください。 | Muri shinaide kudasai. | Don't push yourself.
` }, `
薬を飲んだほうがいいです。 | Kusuri o nonda hō ga ii desu. | You'd better take some medicine.
明日は来なくてもいいです。 | Ashita wa konakute mo ii desu. | You don't have to come tomorrow.
ここで写真を撮ってはいけません。 | Koko de shashin o totte wa ikemasen. | You mustn't take photos here.
今日は働かなければなりません。 | Kyō wa hatarakanakereba narimasen. | I have to work today.
`);

  U('wants', 'A2', 'Wants and wishes', `
I want to go to Japan | 日本に行きたいです | nihon ni ikitai desu | 行きたいです=ikitai desu
I don't want to go | 行きたくないです | ikitaku nai desu
what do you want to do? | 何をしたいですか | nani o shitai desu ka | したいですか=shitai desu ka
I want a new phone | 新しい電話が欲しいです | atarashii denwa ga hoshii desu | 欲しいです=hoshii desu ; 電話が欲しいです=denwa ga hoshii desu
I'd like to … (politely) | …たいんですが | … tain desu ga
I'd like to change money | 両替したいんですが | ryōgae shitain desu ga | | The ga at the end leaves the request open, which sounds softer.
I want to try it | やってみたいです | yatte mitai desu
I want to see it | 見てみたいです | mite mitai desu
I'd like you to come | 来てほしいです | kite hoshii desu
my dream | 夢 | yume
`, { scene: 'At a bank counter.', you: 'the customer', lines: `
B: いらっしゃいませ。 | Irasshaimase. | Welcome.
A: すみません、両替したいんですが。 | Sumimasen, ryōgae shitain desu ga. | Excuse me, I'd like to change money.
B: はい、何ドルですか。 | Hai, nan doru desu ka? | Certainly. How many dollars?
A: 二百ドルです。 | Nihyaku doru desu. | Two hundred.
B: パスポートをお願いします。 | Pasupōto o onegai shimasu. | Your passport, please.
A: はい。それから、千円札も欲しいです。 | Hai. Sore kara, sen'en satsu mo hoshii desu. | Here. And I'd like some thousand-yen notes too.
B: かしこまりました。 | Kashikomarimashita. | Certainly.
` }, `
温泉に行ってみたいです。 | Onsen ni itte mitai desu. | I want to try a hot spring.
今日は何もしたくないです。 | Kyō wa nani mo shitaku nai desu. | I don't want to do anything today.
新しい靴が欲しいです。 | Atarashii kutsu ga hoshii desu. | I want new shoes.
一緒に来てほしいです。 | Issho ni kite hoshii desu. | I'd like you to come with me.
`);

  U('counters', 'A2', 'Counting things', `
one thing | 一つ | hitotsu | | Things without a counter of their own: hitotsu, futatsu, mittsu, yottsu, itsutsu.
two things | 二つ | futatsu
three things | 三つ | mittsu
one person | 一人 | hitori
two people | 二人 | futari
three people | 三人 | sannin
two flat things (tickets, sheets) | 二枚 | nimai
two long things (bottles, pens) | 二本 | nihon
one long thing | 一本 | ippon
two small animals | 二匹 | nihiki
how many people? | 何人ですか | nannin desu ka
two tickets, please | 切符を二枚ください | kippu o nimai kudasai | ください=kudasai ; 二枚ください=nimai kudasai
`, { scene: 'Buying tickets and drinks at a festival.', you: 'the visitor', lines: `
B: 何名様ですか。 | Nanmei-sama desu ka? | How many people?
A: 大人二人と子ども一人です。 | Otona futari to kodomo hitori desu. | Two adults and one child.
B: 三千円です。 | Sanzen en desu. | 3,000 yen.
A: 切符を三枚ください。 | Kippu o sanmai kudasai. | Three tickets, please.
A: それから、お茶を二本ください。 | Sore kara, ocha o nihon kudasai. | And two bottles of tea, please.
B: はい、どうぞ。 | Hai, dōzo. | Here you are.
` }, `
ビールを三本ください。 | Bīru o sanbon kudasai. | Three bottles of beer, please.
猫が二匹います。 | Neko ga nihiki imasu. | I have two cats.
りんごを四つください。 | Ringo o yottsu kudasai. | Four apples, please.
家族は五人です。 | Kazoku wa gonin desu. | There are five people in my family.
紙を一枚ください。 | Kami o ichimai kudasai. | One sheet of paper, please.
`);

  U('connectors', 'A2', 'But, because, and then', `
but | でも | demo
and then; after that | それから | sore kara
so; that's why | だから | dakara
because it's expensive | 高いから | takai kara | | Kara after a reason means because: takai kara, because it's expensive.
I'm not going, because I'm tired | 疲れたから、行きません | tsukareta kara, ikimasen
it's expensive, but it's good | 高いですが、いいです | takai desu ga, ii desu
when I was a child | 子どものとき | kodomo no toki
when I go to Japan | 日本に行くとき | nihon ni iku toki
I ate, and then went home | 食べて、帰りました | tabete, kaerimashita | | The te form joins actions in order: ate and then went home.
and (between nouns) | と | to
or | か | ka
`, { scene: 'Explaining why you are late.', you: 'the latecomer', lines: `
B: 遅かったですね。 | Osokatta desu ne. | You're late.
A: すみません。電車が遅れましたから。 | Sumimasen. Densha ga okuremashita kara. | Sorry. Because the train was late.
B: 大丈夫ですよ。 | Daijōbu desu yo. | That's all right.
A: それから、道に迷いました。 | Sore kara, michi ni mayoimashita. | And then I got lost.
B: この辺は難しいですから。 | Kono hen wa muzukashii desu kara. | Because this area is confusing.
A: でも、着きました。 | Demo, tsukimashita. | But I made it.
` }, `
雨だから、行きません。 | Ame da kara, ikimasen. | It's raining, so I'm not going.
安いですが、おいしいです。 | Yasui desu ga, oishii desu. | It's cheap, but delicious.
子どものとき、東京に住んでいました。 | Kodomo no toki, Tōkyō ni sunde imashita. | When I was a child, I lived in Tokyo.
起きて、コーヒーを飲みました。 | Okite, kōhī o nomimashita. | I got up and drank coffee.
`);

  U('before-after', 'A2', 'Before, after, while', `
before I eat | 食べる前に | taberu mae ni
please wash your hands before eating | 食べる前に手を洗ってください | taberu mae ni te o aratte kudasai | 洗ってください=aratte kudasai ; 手を洗ってください=te o aratte kudasai
after I eat | 食べた後で | tabeta ato de
after work | 仕事の後で | shigoto no ato de
after I arrive | 着いてから | tsuite kara | | Te kara means after doing that, then.
I'll call after I get home | 家に帰ってから電話します | ie ni kaette kara denwa shimasu | 電話します=denwa shimasu ; 帰ってから電話します=kaette kara denwa shimasu
while listening to music | 音楽を聞きながら | ongaku o kikinagara | | Nagara joins two things at once: kikinagara, while listening.
I study while drinking coffee | コーヒーを飲みながら勉強します | kōhī o nominagara benkyō shimasu | 勉強します=benkyō shimasu ; 飲みながら勉強します=nominagara benkyō shimasu
I did things like shopping and watching films | 買い物をしたり、映画を見たりしました | kaimono o shitari, eiga o mitari shimashita | 映画を見たりしました=eiga o mitari shimashita | Tari … tari … shimasu lists some of the things you did.
while I was in Japan | 日本にいる間に | nihon ni iru aida ni
`, { scene: 'Talking about how you spend a Sunday.', you: 'the friend', lines: `
B: 日曜日はいつも何をしていますか。 | Nichiyōbi wa itsumo nani o shite imasu ka? | What do you usually do on Sundays?
A: 朝ごはんを食べる前に、聖書を読みます。 | Asagohan o taberu mae ni, seisho o yomimasu. | Before breakfast, I read the Bible.
A: 教会に行ってから、友だちと昼ごはんを食べます。 | Kyōkai ni itte kara, tomodachi to hirugohan o tabemasu. | After church, I have lunch with friends.
B: 午後は？ | Gogo wa? | And the afternoon?
A: 散歩したり、本を読んだりします。 | Sanpo shitari, hon o yondari shimasu. | I go for walks, read books, that kind of thing.
B: いいですね。私は音楽を聞きながら掃除します。 | Ii desu ne. Watashi wa ongaku o kikinagara sōji shimasu. | Nice. I clean while listening to music.
` }, `
寝る前に歯を磨きます。 | Neru mae ni ha o migakimasu. | I brush my teeth before bed.
仕事の後で飲みに行きませんか。 | Shigoto no ato de nomi ni ikimasen ka? | Shall we go for a drink after work?
シャワーを浴びてから寝ます。 | Shawā o abite kara nemasu. | I take a shower and then go to bed.
テレビを見ながら食べます。 | Terebi o minagara tabemasu. | I eat while watching TV.
週末は掃除したり、洗濯したりします。 | Shūmatsu wa sōji shitari, sentaku shitari shimasu. | At the weekend I do things like cleaning and laundry.
`);

  U('so-that', 'A2', 'Because, so that, even if', `
because it's raining (polite reason) | 雨なので | ame na node | | Node gives a reason more softly than kara. It's good for explaining yourself.
because I was sick, I was absent | 病気だったので、休みました | byōki datta node, yasumimashita
I'm saving money to go to Japan | 日本に行くために、お金をためています | nihon ni iku tame ni, okane o tamete imasu | | Tame ni means for, in order to.
for my health | 健康のために | kenkō no tame ni
so that I don't forget | 忘れないように | wasurenai yō ni | | Yō ni means so that, for things you can't do on purpose.
I'll write it down so I don't forget | 忘れないように書きます | wasurenai yō ni kakimasu | 書きます=kakimasu
even if it rains, I'll go | 雨が降っても行きます | ame ga futte mo ikimasu | 行きます=ikimasu | Te mo means even if.
even if it's expensive | 高くても | takakute mo
although I studied, I failed | 勉強したのに、落ちました | benkyō shita noni, ochimashita | | Noni means although, with surprise or regret.
even so | それでも | sore demo
`, { scene: 'A friend asks why you missed Bible study.', you: 'the friend', lines: `
B: 昨日の聖書の勉強会、来ませんでしたね。 | Kinō no seisho no benkyōkai, kimasen deshita ne. | You didn't come to Bible study yesterday.
A: すみません。熱があったので、休みました。 | Sumimasen. Netsu ga atta node, yasumimashita. | Sorry. I had a fever, so I stayed home.
B: 大丈夫ですか。 | Daijōbu desu ka? | Are you all right?
A: はい。早く治るように、たくさん寝ました。 | Hai. Hayaku naoru yō ni, takusan nemashita. | Yes. I slept a lot so I'd get better fast.
B: 来週は来られますか。 | Raishū wa koraremasu ka? | Can you come next week?
A: はい、雨が降っても行きます。 | Hai, ame ga futte mo ikimasu. | Yes, I'll come even if it rains.
` }, `
電車が遅れたので、遅刻しました。 | Densha ga okureta node, chikoku shimashita. | The train was late, so I was late.
家族のために働いています。 | Kazoku no tame ni hataraite imasu. | I work for my family.
寝坊しないように、早く寝ます。 | Nebō shinai yō ni, hayaku nemasu. | I go to bed early so I don't oversleep.
疲れていても、行きます。 | Tsukarete ite mo, ikimasu. | Even if I'm tired, I'll go.
約束したのに、来ませんでした。 | Yakusoku shita noni, kimasen deshita. | Although they promised, they didn't come.
`);

  U('opinions', 'A2', 'Opinions', `
I think so | そう思います | sō omoimasu
I don't think so | そう思いません | sō omoimasen
what do you think? | どう思いますか | dō omoimasu ka | 思いますか=omoimasu ka
I think it's good | いいと思います | ii to omoimasu | 思います=omoimasu
I think it will rain | 雨が降ると思います | ame ga furu to omoimasu | 思います=omoimasu ; 降ると思います=furu to omoimasu
in my opinion | 私は…と思います | watashi wa … to omoimasu
I agree | 賛成です | sansei desu
I disagree | 反対です | hantai desu
it depends | 場合によります | baai ni yorimasu
that's interesting | 面白いですね | omoshiroi desu ne
it's difficult | 難しいです | muzukashii desu
it's easy | 簡単です | kantan desu
`, { scene: 'Talking about learning Japanese.', you: 'the learner', lines: `
B: 日本語の勉強はどうですか。 | Nihongo no benkyō wa dō desu ka? | How is studying Japanese going?
A: 面白いです。でも、難しいです。 | Omoshiroi desu. Demo, muzukashii desu. | It's interesting. But it's hard.
B: 何が一番難しいと思いますか。 | Nani ga ichiban muzukashii to omoimasu ka? | What do you think is hardest?
A: 漢字が一番難しいと思います。 | Kanji ga ichiban muzukashii to omoimasu. | I think kanji is the hardest.
B: 私もそう思います。 | Watashi mo sō omoimasu. | I think so too.
A: でも、話すのは楽しいです。 | Demo, hanasu no wa tanoshii desu. | But speaking is fun.
` }, `
明日は晴れると思います。 | Ashita wa hareru to omoimasu. | I think it will be sunny tomorrow.
この映画は面白いと思います。 | Kono eiga wa omoshiroi to omoimasu. | I think this film is interesting.
それは簡単だと思いません。 | Sore wa kantan da to omoimasen. | I don't think that's easy.
日本の料理をどう思いますか。 | Nihon no ryōri o dō omoimasu ka? | What do you think of Japanese food?
`);

  U('maybe', 'A2', 'Maybe, probably, it seems', `
it might rain | 雨が降るかもしれません | ame ga furu kamo shiremasen | しれません=shiremasen ; かもしれません=kamo shiremasen
maybe; it might be so | そうかもしれません | sō kamo shiremasen
it will probably be fine tomorrow | 明日は晴れるでしょう | ashita wa hareru deshō | でしょう=deshō ; 晴れるでしょう=hareru deshō
it looks delicious | おいしそうです | oishisō desu | | Sō desu on the stem of an adjective means it looks: oishisō, looks delicious.
it looks like it's going to rain | 雨が降りそうです | ame ga furisō desu | 降りそうです=furisō desu
I hear it's going to snow | 雪が降るそうです | yuki ga furu sō desu | 降るそうです=furu sō desu | After a full verb, sō desu means I hear that.
it seems he isn't coming | 来ないみたいです | konai mitai desu
he should be there by now | もう着いているはずです | mō tsuite iru hazu desu | はずです=hazu desu ; 着いているはずです=tsuite iru hazu desu
I'm not sure | よくわかりません | yoku wakarimasen
surely; definitely | きっと | kitto
`, { scene: 'Waiting for a friend who is late.', you: 'the friend', lines: `
B: 田中さん、遅いですね。 | Tanaka-san, osoi desu ne. | Tanaka-san is late.
A: 電車が遅れているかもしれません。 | Densha ga okurete iru kamo shiremasen. | Maybe the train is delayed.
B: そうですね。でも、もう着いているはずです。 | Sō desu ne. Demo, mō tsuite iru hazu desu. | Maybe. But they should be here by now.
A: あっ、メッセージが来ました。道に迷ったみたいです。 | A', messēji ga kimashita. Michi ni mayotta mitai desu. | Oh, a message came. It seems they got lost.
B: 雨も降りそうですね。 | Ame mo furisō desu ne. | It looks like rain, too.
A: 天気予報によると、夜は雪が降るそうです。 | Tenki yohō ni yoru to, yoru wa yuki ga furu sō desu. | The forecast says it'll snow tonight.
B: きっと寒くなるでしょう。 | Kitto samuku naru deshō. | It'll surely get cold.
` }, `
このケーキはおいしそうですね。 | Kono kēki wa oishisō desu ne. | This cake looks delicious.
明日は休みかもしれません。 | Ashita wa yasumi kamo shiremasen. | Tomorrow might be a day off.
田中さんは結婚するそうです。 | Tanaka-san wa kekkon suru sō desu. | I hear Tanaka-san is getting married.
この店は閉まっているみたいです。 | Kono mise wa shimatte iru mitai desu. | It seems this shop is closed.
会議は三時に終わるはずです。 | Kaigi wa sanji ni owaru hazu desu. | The meeting should end at three.
`);

  U('requests', 'A2', 'Asking for help', `
could you …? | …てくれませんか | … te kuremasen ka
could you take a photo for us? | 写真を撮ってくれませんか | shashin o totte kuremasen ka | くれませんか=kuremasen ka ; 撮ってくれませんか=totte kuremasen ka
could you write it down? | 書いてもらえますか | kaite moraemasu ka | もらえますか=moraemasu ka
could you lend me a pen? | ペンを貸してくれませんか | pen o kashite kuremasen ka | 貸してくれませんか=kashite kuremasen ka
please show me | 見せてください | misete kudasai
please teach me | 教えてください | oshiete kudasai
please wait | 待ってください | matte kudasai
please come in | どうぞ入ってください | dōzo haitte kudasai
could you help me? | 手伝ってもらえますか | tetsudatte moraemasu ka | もらえますか=moraemasu ka
of course | もちろん | mochiron
sure, go ahead | どうぞ | dōzo
`, { scene: 'Asking a passer-by to take your photo.', you: 'the tourist', lines: `
A: すみません、写真を撮ってくれませんか。 | Sumimasen, shashin o totte kuremasen ka? | Excuse me, could you take our photo?
B: いいですよ。 | Ii desu yo. | Sure.
A: このボタンを押してください。 | Kono botan o oshite kudasai. | Please press this button.
B: はい、チーズ。 | Hai, chīzu. | Okay, say cheese.
B: もう一枚撮りましょうか。 | Mō ichimai torimashō ka? | Shall I take one more?
A: はい、お願いします。 | Hai, onegai shimasu. | Yes, please.
A: どうもありがとうございました。 | Dōmo arigatō gozaimashita. | Thank you very much.
` }, `
道を教えてもらえますか。 | Michi o oshiete moraemasu ka? | Could you tell me the way?
メニューを見せてください。 | Menyū o misete kudasai. | Please show me the menu.
傘を貸してくれませんか。 | Kasa o kashite kuremasen ka? | Could you lend me an umbrella?
ここに名前を書いてください。 | Koko ni namae o kaite kudasai. | Please write your name here.
`);

  U('casual', 'A2', 'Talking with friends', `
are you going? (casual) | 行く？ | iku | | With friends, the dictionary form is the casual present: iku, taberu, suru.
yeah, I'm going | うん、行く | un, iku | | Un is a casual yes, uun a casual no.
no, I'm not going | ううん、行かない | uun, ikanai | | Nai is the casual not: ikanai, tabenai, shinai.
did you eat? (casual) | 食べた？ | tabeta | | Ta is the casual past: tabeta, itta, shita.
what are you doing? (casual) | 何してる？ | nani shiteru
it's fine, it's okay (casual) | 大丈夫だよ | daijōbu da yo
that's right (casual) | そうだね | sō da ne
sorry (casual) | ごめん | gomen
thanks (casual) | ありがとう | arigatō
really? (casual) | 本当？ | hontō
no way; that can't be! | うそ | uso
let's go! (casual) | 行こう | ikō
`, { scene: 'Texting a close friend about the evening.', you: 'the friend', lines: `
B: 今、何してる？ | Ima, nani shiteru? | What are you up to?
A: 家でテレビ見てる。 | Ie de terebi miteru. | Watching TV at home.
B: 晩ごはん、もう食べた？ | Bangohan, mō tabeta? | Have you had dinner yet?
A: ううん、まだ。 | Uun, mada. | No, not yet.
B: じゃあ、一緒にラーメン食べに行こう。 | Jā, issho ni rāmen tabe ni ikō. | Then let's go get ramen together.
A: いいね。どこで会う？ | Ii ne. Doko de au? | Sounds good. Where shall we meet?
B: 駅の前で、七時はどう？ | Eki no mae de, shichiji wa dō? | In front of the station, at seven?
A: うん、大丈夫。ありがとう。 | Un, daijōbu. Arigatō. | Yeah, that works. Thanks.
` }, `
明日、学校に行く？ | Ashita, gakkō ni iku? | Are you going to school tomorrow?
ううん、行かない。 | Uun, ikanai. | No, I'm not going.
昨日、何した？ | Kinō, nani shita? | What did you do yesterday?
それ、本当においしいね。 | Sore, hontō ni oishii ne. | That's really good.
ごめん、ちょっと遅れる。 | Gomen, chotto okureru. | Sorry, I'll be a bit late.
`);

  U('reported', 'A2', 'What people said', `
he said he's coming | 来ると言っていました | kuru to itte imashita | 言っていました=itte imashita
the teacher said so | 先生がそう言いました | sensei ga sō iimashita
I heard that … | …と聞きました | … to kikimashita
she said she's busy (casual) | 忙しいって | isogashii tte | | Friends say tte for to iimashita: he said.
do you know where it is? | どこにあるか知っていますか | doko ni aru ka shitte imasu ka | 知っていますか=shitte imasu ka ; あるか知っていますか=aru ka shitte imasu ka | A question inside a sentence ends in ka: doko ni aru ka, where it is.
I don't know whether it's open | 開いているかどうかわかりません | aite iru ka dō ka wakarimasen | わかりません=wakarimasen ; かどうかわかりません=ka dō ka wakarimasen
please ask what time it starts | 何時に始まるか聞いてください | nanji ni hajimaru ka kiite kudasai | 聞いてください=kiite kudasai
what did he say? | 何と言いましたか | nan to iimashita ka
he told me to wait | 待ってくださいと言われました | matte kudasai to iwaremashita | 言われました=iwaremashita
please tell her I said hello | よろしく伝えてください | yoroshiku tsutaete kudasai | 伝えてください=tsutaete kudasai
`, { scene: 'Passing on a message from your pastor.', you: 'the friend', lines: `
B: 牧師は何と言っていましたか。 | Bokushi wa nan to itte imashita ka? | What did the pastor say?
A: 来週の礼拝は十時からだと言っていました。 | Raishū no reihai wa jūji kara da to itte imashita. | He said next week's service starts at ten.
B: そうですか。昼ごはんがあるかどうか知っていますか。 | Sō desu ka. Hirugohan ga aru ka dō ka shitte imasu ka? | I see. Do you know whether there's lunch?
A: わかりません。後で聞いてみます。 | Wakarimasen. Ato de kiite mimasu. | I don't know. I'll ask later.
B: お願いします。牧師によろしく伝えてください。 | Onegai shimasu. Bokushi ni yoroshiku tsutaete kudasai. | Please do. And give the pastor my regards.
` }, `
田中さんは来ないと言っていました。 | Tanaka-san wa konai to itte imashita. | Tanaka-san said they aren't coming.
駅がどこにあるか知っていますか。 | Eki ga doko ni aru ka shitte imasu ka? | Do you know where the station is?
明日休みかどうかわかりません。 | Ashita yasumi ka dō ka wakarimasen. | I don't know whether tomorrow is a day off.
母は元気だと聞きました。 | Haha wa genki da to kikimashita. | I heard my mother is well.
`);

  U('people', 'A2', 'Describing people', `
tall (person) | 背が高いです | se ga takai desu
short (person) | 背が低いです | se ga hikui desu
kind | 優しいです | yasashii desu
interesting, funny | 面白いです | omoshiroi desu
smart | 頭がいいです | atama ga ii desu
young | 若いです | wakai desu
he; that person | あの人 | ano hito | | Japanese avoids he and she. People say ano hito, that person, or use the name.
what kind of person? | どんな人ですか | donna hito desu ka | 人ですか=hito desu ka
she has long hair | 髪が長いです | kami ga nagai desu
he wears glasses | 眼鏡をかけています | megane o kakete imasu | かけています=kakete imasu
cheerful | 明るいです | akarui desu
quiet | 静かです | shizuka desu
`, { scene: 'Asking about a new member of the church.', you: 'the friend', lines: `
A: 新しい牧師はどんな人ですか。 | Atarashii bokushi wa donna hito desu ka? | What is the new pastor like?
B: とても優しい人です。 | Totemo yasashii hito desu. | A very kind person.
A: 若いですか。 | Wakai desu ka? | Young?
B: はい、三十歳ぐらいです。背が高いです。 | Hai, sanjussai gurai desu. Se ga takai desu. | Yes, about thirty. Tall.
B: 眼鏡をかけています。 | Megane o kakete imasu. | He wears glasses.
A: 話は面白いですか。 | Hanashi wa omoshiroi desu ka? | Are his sermons interesting?
B: はい、とても面白いです。 | Hai, totemo omoshiroi desu. | Yes, very.
` }, `
兄は背が低いです。 | Ani wa se ga hikui desu. | My older brother is short.
あの人は頭がいいです。 | Ano hito wa atama ga ii desu. | That person is smart.
妹は明るい人です。 | Imōto wa akarui hito desu. | My younger sister is cheerful.
田中さんは眼鏡をかけていますか。 | Tanaka-san wa megane o kakete imasu ka? | Does Tanaka-san wear glasses?
`);

  U('describing-places', 'A2', 'Describing places', `
lively, busy (place) | にぎやかです | nigiyaka desu
quiet | 静かです | shizuka desu
crowded | 混んでいます | konde imasu
clean, pretty | きれいです | kirei desu
convenient | 便利です | benri desu
inconvenient | 不便です | fuben desu
old (things) | 古いです | furui desu
new | 新しいです | atarashii desu
the countryside | 田舎 | inaka
what's it like? | どんなところですか | donna tokoro desu ka | ところですか=tokoro desu ka
the view is beautiful | 景色がきれいです | keshiki ga kirei desu | きれいです=kirei desu
`, { scene: 'Talking about where you are staying.', you: 'the visitor', lines: `
B: どこに泊まっていますか。 | Doko ni tomatte imasu ka? | Where are you staying?
A: 浅草のホテルです。 | Asakusa no hoteru desu. | A hotel in Asakusa.
B: 浅草はどんなところですか。 | Asakusa wa donna tokoro desu ka? | What's Asakusa like?
A: にぎやかで、古いお寺があります。 | Nigiyaka de, furui otera ga arimasu. | It's lively, and there's an old temple.
B: 便利ですか。 | Benri desu ka? | Is it convenient?
A: はい、駅が近いから便利です。 | Hai, eki ga chikai kara benri desu. | Yes, the station is close, so it's convenient.
` }, `
この町は静かです。 | Kono machi wa shizuka desu. | This town is quiet.
電車はとても混んでいます。 | Densha wa totemo konde imasu. | The train is very crowded.
私の田舎は不便です。 | Watashi no inaka wa fuben desu. | My hometown in the country is inconvenient.
新しいホテルはきれいです。 | Atarashii hoteru wa kirei desu. | The new hotel is clean.
`);

  U('noun-clauses', 'A2', 'The book I bought', `
the book I bought yesterday | 昨日買った本 | kinō katta hon | | In Japanese, the description comes before the noun: yesterday bought book.
the town where I live | 私が住んでいる町 | watashi ga sunde iru machi
a person who speaks Japanese | 日本語を話す人 | nihongo o hanasu hito
the place we met | 会ったところ | atta tokoro
is there anyone who can speak English? | 英語ができる人はいますか | eigo ga dekiru hito wa imasu ka | いますか=imasu ka ; 人はいますか=hito wa imasu ka
the film I saw was interesting | 見た映画は面白かったです | mita eiga wa omoshirokatta desu | 面白かったです=omoshirokatta desu
the thing I want to eat is sushi | 食べたいのはすしです | tabetai no wa sushi desu | すしです=sushi desu
time to go | 行く時間 | iku jikan
a friend I haven't seen in a long time | 久しぶりに会った友だち | hisashiburi ni atta tomodachi
the person wearing glasses | 眼鏡をかけている人 | megane o kakete iru hito
`, { scene: 'Showing a friend photos from your trip.', you: 'the traveller', lines: `
A: これは京都で泊まった旅館です。 | Kore wa Kyōto de tomatta ryokan desu. | This is the inn I stayed at in Kyoto.
B: きれいですね。この人はだれですか。 | Kirei desu ne. Kono hito wa dare desu ka? | It's beautiful. Who is this?
A: 旅館で働いている人です。英語ができる人でした。 | Ryokan de hataraite iru hito desu. Eigo ga dekiru hito deshita. | Someone who works at the inn. They could speak English.
B: これは？ | Kore wa? | And this?
A: 毎朝食べた朝ごはんです。 | Maiasa tabeta asagohan desu. | The breakfast I ate every morning.
B: 一番よかったのは何ですか。 | Ichiban yokatta no wa nan desu ka? | What was the best part?
A: 一番よかったのは温泉です。 | Ichiban yokatta no wa onsen desu. | The best part was the hot spring.
` }, `
これは母がくれたかばんです。 | Kore wa haha ga kureta kaban desu. | This is the bag my mother gave me.
昨日会った人は医者です。 | Kinō atta hito wa isha desu. | The person I met yesterday is a doctor.
私が好きな食べ物はカレーです。 | Watashi ga suki na tabemono wa karē desu. | The food I like is curry.
日本語を教えている先生はだれですか。 | Nihongo o oshiete iru sensei wa dare desu ka? | Who is the teacher teaching Japanese?
`);

  U('routine', 'A2', 'Daily routine', `
every day | 毎日 | mainichi
every morning | 毎朝 | maiasa
I get up at six | 六時に起きます | rokuji ni okimasu | 起きます=okimasu
I take a shower | シャワーを浴びます | shawā o abimasu | 浴びます=abimasu
I take a bath | お風呂に入ります | ofuro ni hairimasu | 入ります=hairimasu
I go to work | 会社に行きます | kaisha ni ikimasu
I come home | 家に帰ります | ie ni kaerimasu
usually | たいてい | taitei
sometimes | 時々 | tokidoki
always | いつも | itsumo
I never … | 全然…ません | zenzen … masen
I read the Bible every morning | 毎朝、聖書を読みます | maiasa, seisho o yomimasu
`, { scene: 'A friend asks about your day.', you: 'the friend', lines: `
B: 毎朝、何時に起きますか。 | Maiasa, nanji ni okimasu ka? | What time do you get up every morning?
A: たいてい六時に起きます。 | Taitei rokuji ni okimasu. | Usually at six.
B: 早いですね。 | Hayai desu ne. | That's early.
A: 起きて、聖書を読んで、祈ります。 | Okite, seisho o yonde, inorimasu. | I get up, read the Bible and pray.
A: それから、朝ごはんを食べます。 | Sore kara, asagohan o tabemasu. | Then I eat breakfast.
B: 夜は何をしますか。 | Yoru wa nani o shimasu ka? | What do you do in the evening?
A: 時々、テレビを見ます。 | Tokidoki, terebi o mimasu. | Sometimes I watch TV.
` }, `
毎晩お風呂に入ります。 | Maiban ofuro ni hairimasu. | I take a bath every night.
いつも八時に会社に行きます。 | Itsumo hachiji ni kaisha ni ikimasu. | I always go to work at eight.
朝ごはんは全然食べません。 | Asagohan wa zenzen tabemasen. | I never eat breakfast.
時々、七時に家に帰ります。 | Tokidoki, shichiji ni ie ni kaerimasu. | Sometimes I come home at seven.
`);

  U('work', 'A2', 'Work', `
work, job | 仕事 | shigoto
company, office | 会社 | kaisha
I work at a company | 会社で働いています | kaisha de hataraite imasu | 働いています=hataraite imasu
a colleague | 同僚 | dōryō
a meeting | 会議 | kaigi
a business card | 名刺 | meishi | | Business cards are given and taken with both hands.
overtime | 残業 | zangyō
a day off | 休み | yasumi
thank you for your hard work | お疲れ様です | otsukaresama desu | | Colleagues say this when they meet, and when someone finishes for the day.
excuse me for leaving before you | お先に失礼します | osaki ni shitsurei shimasu | 失礼します=shitsurei shimasu
I'm self-employed | 自営業です | jieigyō desu
`, { scene: 'Meeting a client at their office.', you: 'the visitor', lines: `
B: はじめまして、山田です。 | Hajimemashite, Yamada desu. | Nice to meet you, I'm Yamada.
A: はじめまして、マットです。これは私の名刺です。 | Hajimemashite, Matto desu. Kore wa watashi no meishi desu. | Nice to meet you, I'm Matt. Here is my card.
B: ありがとうございます。どうぞ、座ってください。 | Arigatō gozaimasu. Dōzo, suwatte kudasai. | Thank you. Please, have a seat.
A: 失礼します。 | Shitsurei shimasu. | Thank you. (literally: excuse me)
B: 今日の会議は一時間ぐらいです。 | Kyō no kaigi wa ichijikan gurai desu. | Today's meeting is about an hour.
A: わかりました。よろしくお願いします。 | Wakarimashita. Yoroshiku onegai shimasu. | Understood. I look forward to working with you.
` }, `
今日は残業です。 | Kyō wa zangyō desu. | I'm working overtime today.
明日は休みです。 | Ashita wa yasumi desu. | Tomorrow is my day off.
会議は三時からです。 | Kaigi wa sanji kara desu. | The meeting is from three.
同僚と昼ごはんを食べます。 | Dōryō to hirugohan o tabemasu. | I eat lunch with my colleagues.
`);

  U('study', 'A2', 'Study', `
to study | 勉強します | benkyō shimasu
how long have you been studying Japanese? | どのくらい日本語を勉強していますか | dono kurai nihongo o benkyō shite imasu ka | していますか=shite imasu ka ; 勉強していますか=benkyō shite imasu ka
for one year | 一年です | ichinen desu
a school | 学校 | gakkō
a university | 大学 | daigaku
a class, a lesson | 授業 | jugyō
homework | 宿題 | shukudai
a test | テスト | tesuto
a dictionary | 辞書 | jisho
to remember; to learn | 覚えます | oboemasu
I forgot | 忘れました | wasuremashita
how do you read this kanji? | この漢字は何と読みますか | kono kanji wa nan to yomimasu ka | 読みますか=yomimasu ka ; 何と読みますか=nan to yomimasu ka
`, { scene: 'A language exchange in a café.', you: 'the learner', lines: `
B: どのくらい日本語を勉強していますか。 | Dono kurai nihongo o benkyō shite imasu ka? | How long have you been studying Japanese?
A: 一年ぐらいです。 | Ichinen gurai desu. | About a year.
B: 上手ですね。 | Jōzu desu ne. | You're good.
A: ありがとうございます。この漢字は何と読みますか。 | Arigatō gozaimasu. Kono kanji wa nan to yomimasu ka? | Thank you. How do you read this kanji?
B: 「きょうかい」です。 | Kyōkai desu. | It's kyōkai.
A: ああ、忘れました。 | Ā, wasuremashita. | Ah, I forgot.
B: 大丈夫ですよ。 | Daijōbu desu yo. | That's okay.
` }, `
毎晩、漢字を覚えます。 | Maiban, kanji o oboemasu. | I learn kanji every night.
明日はテストがあります。 | Ashita wa tesuto ga arimasu. | I have a test tomorrow.
宿題を忘れました。 | Shukudai o wasuremashita. | I forgot my homework.
辞書を持っていますか。 | Jisho o motte imasu ka? | Do you have a dictionary?
`);

  U('too-easy-hard', 'A2', 'Too much, easy to, hard to', `
I ate too much | 食べすぎました | tabesugimashita | | Sugimasu on a verb stem or adjective means too much: tabesugimashita, takasugimasu.
it's too expensive | 高すぎます | takasugimasu
I drank too much | 飲みすぎました | nomisugimashita
it's too difficult | 難しすぎます | muzukashisugimasu
easy to read | 読みやすいです | yomiyasui desu | | Yasui on a verb stem means easy to do; nikui means hard to do.
hard to understand | わかりにくいです | wakarinikui desu
easy to use | 使いやすいです | tsukaiyasui desu
how to use it | 使い方 | tsukaikata | | Kata on a verb stem means the way of doing: tsukaikata, how to use it.
please tell me how to read this | 読み方を教えてください | yomikata o oshiete kudasai | 教えてください=oshiete kudasai
how to get there | 行き方 | ikikata
`, { scene: 'Buying a new phone.', you: 'the customer', lines: `
A: この携帯は使いやすいですか。 | Kono keitai wa tsukaiyasui desu ka? | Is this phone easy to use?
B: はい、とても使いやすいです。 | Hai, totemo tsukaiyasui desu. | Yes, very easy.
A: でも、ちょっと高すぎます。 | Demo, chotto takasugimasu. | But it's a bit too expensive.
B: こちらは安いですよ。 | Kochira wa yasui desu yo. | This one is cheaper.
A: 字が小さすぎて、読みにくいです。 | Ji ga chiisasugite, yominikui desu. | The writing is too small, it's hard to read.
B: 大きくできますよ。使い方を教えましょうか。 | Ōkiku dekimasu yo. Tsukaikata o oshiemashō ka? | You can make it bigger. Shall I show you how?
A: お願いします。 | Onegai shimasu. | Please.
` }, `
昨日は飲みすぎました。 | Kinō wa nomisugimashita. | I drank too much yesterday.
この本は読みやすいです。 | Kono hon wa yomiyasui desu. | This book is easy to read.
この漢字の読み方がわかりません。 | Kono kanji no yomikata ga wakarimasen. | I don't know how to read this kanji.
この靴は歩きにくいです。 | Kono kutsu wa arukinikui desu. | These shoes are hard to walk in.
`);

  U('weekend', 'A2', 'Free time', `
the weekend | 週末 | shūmatsu
what will you do at the weekend? | 週末は何をしますか | shūmatsu wa nani o shimasu ka | しますか=shimasu ka
to go shopping | 買い物に行きます | kaimono ni ikimasu
to see a film | 映画を見ます | eiga o mimasu
to go for a walk | 散歩します | sanpo shimasu
to rest at home | 家で休みます | ie de yasumimasu
music | 音楽 | ongaku
to listen to music | 音楽を聞きます | ongaku o kikimasu
sport | スポーツ | supōtsu
to play tennis | テニスをします | tenisu o shimasu
to read a book | 本を読みます | hon o yomimasu
`, { scene: 'Making weekend plans with a friend.', you: 'the friend', lines: `
B: 週末は何をしますか。 | Shūmatsu wa nani o shimasu ka? | What are you doing at the weekend?
A: 土曜日は買い物に行きます。 | Doyōbi wa kaimono ni ikimasu. | On Saturday I'm going shopping.
B: 日曜日は？ | Nichiyōbi wa? | And Sunday?
A: 午前は教会に行きます。午後は暇です。 | Gozen wa kyōkai ni ikimasu. Gogo wa hima desu. | In the morning I go to church. The afternoon is free.
B: 一緒に映画を見ませんか。 | Issho ni eiga o mimasen ka? | Shall we see a film together?
A: いいですね。何時にしますか。 | Ii desu ne. Nanji ni shimasu ka? | Good idea. What time?
B: 三時はどうですか。 | Sanji wa dō desu ka? | How about three?
` }, `
週末は家で本を読みます。 | Shūmatsu wa ie de hon o yomimasu. | At the weekend I read books at home.
日曜日に公園を散歩します。 | Nichiyōbi ni kōen o sanpo shimasu. | I take a walk in the park on Sunday.
友だちとテニスをします。 | Tomodachi to tenisu o shimasu. | I play tennis with a friend.
映画を見に行きませんか。 | Eiga o mi ni ikimasen ka? | Shall we go see a film?
`);

  U('onsen', 'A2', 'Hot springs and travel', `
a hot spring | 温泉 | onsen
a Japanese inn | 旅館 | ryokan
the bath | お風呂 | ofuro
please wash before you get in | 入る前に体を洗ってください | hairu mae ni karada o aratte kudasai | 洗ってください=aratte kudasai ; 体を洗ってください=karada o aratte kudasai
are tattoos all right? | タトゥーは大丈夫ですか | tatū wa daijōbu desu ka
a yukata (light robe) | 浴衣 | yukata
dinner is in the room | 夕食はお部屋です | yūshoku wa oheya desu
the view is beautiful | 景色がきれいですね | keshiki ga kirei desu ne
it's relaxing | ゆっくりできます | yukkuri dekimasu
a trip | 旅行 | ryokō
the sea | 海 | umi
a mountain | 山 | yama
`, { scene: 'Arriving at a ryokan in the mountains.', you: 'the guest', lines: `
B: いらっしゃいませ。遠いところ、ありがとうございます。 | Irasshaimase. Tōi tokoro, arigatō gozaimasu. | Welcome. Thank you for coming so far.
A: よろしくお願いします。景色がきれいですね。 | Yoroshiku onegai shimasu. Keshiki ga kirei desu ne. | Thank you for having me. The view is beautiful.
B: 夕食は七時にお部屋です。 | Yūshoku wa shichiji ni oheya desu. | Dinner is at seven, in your room.
A: 温泉は何時までですか。 | Onsen wa nanji made desu ka? | Until what time is the hot spring open?
B: 夜十一時までです。浴衣をどうぞ。 | Yoru jūichiji made desu. Yukata o dōzo. | Until eleven at night. Here is a yukata.
A: ありがとうございます。ゆっくりできますね。 | Arigatō gozaimasu. Yukkuri dekimasu ne. | Thank you. We can really relax.
` }, `
旅館に泊まりたいです。 | Ryokan ni tomaritai desu. | I want to stay at a ryokan.
海の景色がきれいです。 | Umi no keshiki ga kirei desu. | The sea view is beautiful.
温泉は朝も入れますか。 | Onsen wa asa mo hairemasu ka? | Can I use the hot spring in the morning too?
山に旅行に行きます。 | Yama ni ryokō ni ikimasu. | I'm going on a trip to the mountains.
`);

  U('body', 'A2', 'The body', `
head | 頭 | atama
face | 顔 | kao
eye | 目 | me
ear | 耳 | mimi
mouth | 口 | kuchi
teeth, tooth | 歯 | ha
throat | のど | nodo
hand, arm | 手 | te
leg, foot | 足 | ashi
back | 背中 | senaka
my throat hurts | のどが痛いです | nodo ga itai desu
I hurt my leg | 足をけがしました | ashi o kega shimashita | けがしました=kega shimashita
`, { scene: 'At a clinic.', you: 'the patient', lines: `
B: どうしましたか。 | Dō shimashita ka? | What seems to be the problem?
A: 昨日から、のどが痛いです。 | Kinō kara, nodo ga itai desu. | My throat has hurt since yesterday.
B: 熱はありますか。 | Netsu wa arimasu ka? | Do you have a fever?
A: いいえ、ありません。でも、頭も少し痛いです。 | Iie, arimasen. Demo, atama mo sukoshi itai desu. | No. But my head hurts a little too.
B: 口を開けてください。 | Kuchi o akete kudasai. | Please open your mouth.
B: 風邪ですね。薬を出します。 | Kaze desu ne. Kusuri o dashimasu. | It's a cold. I'll give you medicine.
` }, `
目が痛いです。 | Me ga itai desu. | My eyes hurt.
背中が痛いです。 | Senaka ga itai desu. | My back hurts.
手をけがしました。 | Te o kega shimashita. | I hurt my hand.
歯が痛いです。 | Ha ga itai desu. | I have a toothache.
`);

  U('housing', 'A2', 'Where you live', `
a house, home | 家 | ie
an apartment | アパート | apāto
a room | 部屋 | heya
the rent | 家賃 | yachin
how much is the rent? | 家賃はいくらですか | yachin wa ikura desu ka | いくらですか=ikura desu ka
how many minutes from the station? | 駅から何分ですか | eki kara nanpun desu ka | 何分ですか=nanpun desu ka
the kitchen | 台所 | daidokoro
the bathroom (bath) | お風呂 | ofuro
the neighbours | 近所の人 | kinjo no hito
please put out the rubbish on Tuesdays | ごみは火曜日に出してください | gomi wa kayōbi ni dashite kudasai | 出してください=dashite kudasai | Rubbish is sorted in Japan, and each kind goes out on its own day.
I'd like to move | 引っ越したいです | hikkoshitai desu
`, { scene: 'Looking at an apartment with an agent.', you: 'the renter', lines: `
B: こちらがお部屋です。 | Kochira ga oheya desu. | This is the room.
A: 明るいですね。家賃はいくらですか。 | Akarui desu ne. Yachin wa ikura desu ka? | It's bright. How much is the rent?
B: 八万円です。 | Hachiman en desu. | 80,000 yen.
A: 駅から何分ですか。 | Eki kara nanpun desu ka? | How many minutes from the station?
B: 歩いて七分です。 | Aruite nanafun desu. | Seven minutes on foot.
A: ごみは何曜日ですか。 | Gomi wa nan'yōbi desu ka? | Which days is the rubbish collected?
B: 火曜日と金曜日です。 | Kayōbi to kin'yōbi desu. | Tuesdays and Fridays.
` }, `
私のアパートは駅から五分です。 | Watashi no apāto wa eki kara gofun desu. | My apartment is five minutes from the station.
家賃が高いです。 | Yachin ga takai desu. | The rent is expensive.
台所が小さいです。 | Daidokoro ga chiisai desu. | The kitchen is small.
近所の人は優しいです。 | Kinjo no hito wa yasashii desu. | The neighbours are kind.
`);

  U('invitations', 'A2', 'Invitations', `
would you like to …? shall we …? | …ませんか | … masen ka | | Masen ka invites someone; mashō says let's.
would you like to eat together? | 一緒に食べませんか | issho ni tabemasen ka | 食べませんか=tabemasen ka
would you like to come to church? | 教会に来ませんか | kyōkai ni kimasen ka | 来ませんか=kimasen ka
let's go | 行きましょう | ikimashō
shall I …? | …ましょうか | … mashō ka
I'd love to | ぜひ | zehi
that day is a little … | その日はちょっと… | sono hi wa chotto … | | The polite way to say no: leave the sentence unfinished. Everyone understands.
maybe next time | また今度 | mata kondo
when is good for you? | いつがいいですか | itsu ga ii desu ka
where shall we meet? | どこで会いましょうか | doko de aimashō ka | 会いましょうか=aimashō ka
thank you for inviting me | 誘ってくれてありがとう | sasotte kurete arigatō
`, { scene: 'Inviting a friend to a Christmas service.', you: 'the friend', lines: `
A: 来週の日曜日、教会でクリスマス会があります。 | Raishū no nichiyōbi, kyōkai de kurisumasu kai ga arimasu. | Next Sunday there's a Christmas party at church.
A: 一緒に行きませんか。 | Issho ni ikimasen ka? | Would you like to come with me?
B: いいですね。ぜひ。 | Ii desu ne. Zehi. | Sounds great. I'd love to.
B: 何時からですか。 | Nanji kara desu ka? | What time does it start?
A: 十時半からです。駅で会いましょうか。 | Jūji han kara desu. Eki de aimashō ka? | From half past ten. Shall we meet at the station?
B: はい。誘ってくれてありがとう。 | Hai. Sasotte kurete arigatō. | Yes. Thanks for inviting me.
` }, `
一緒に映画を見ませんか。 | Issho ni eiga o mimasen ka? | Would you like to see a film together?
明日はちょっと…。 | Ashita wa chotto… | Tomorrow is a little…
駅で待ちましょうか。 | Eki de machimashō ka? | Shall I wait at the station?
また今度行きましょう。 | Mata kondo ikimashō. | Let's go another time.
`);

  U('giving', 'A2', 'Giving and receiving', `
to give (to someone else) | あげます | agemasu
to receive, to get | もらいます | moraimasu
someone gives me | くれます | kuremasu | | Kuremasu is used when someone gives to you or your family.
a present | プレゼント | purezento
I gave my friend a present | 友だちにプレゼントをあげました | tomodachi ni purezento o agemashita | あげました=agemashita ; プレゼントをあげました=purezento o agemashita
I got this from my mother | 母にもらいました | haha ni moraimashita | もらいました=moraimashita
my friend gave me this | 友だちがくれました | tomodachi ga kuremashita
here you are (a gift) | どうぞ | dōzo
thank you, I'll gladly accept | ありがとうございます、いただきます | arigatō gozaimasu, itadakimasu
it's nothing much | たいしたものじゃないです | taishita mono ja nai desu
`, { scene: 'Handing out souvenirs to colleagues.', you: 'the colleague', lines: `
A: 旅行のお土産です。どうぞ。 | Ryokō no omiyage desu. Dōzo. | A souvenir from my trip. Here.
B: わあ、ありがとうございます。 | Wā, arigatō gozaimasu. | Oh, thank you.
A: たいしたものじゃないですが。 | Taishita mono ja nai desu ga. | It's nothing much.
B: いいえ、うれしいです。いただきます。 | Iie, ureshii desu. Itadakimasu. | Not at all, I'm happy. I'll gladly accept.
B: そのかばん、新しいですね。 | Sono kaban, atarashii desu ne. | That bag is new, isn't it?
A: はい、妻がくれました。 | Hai, tsuma ga kuremashita. | Yes, my wife gave it to me.
` }, `
誕生日に本をもらいました。 | Tanjōbi ni hon o moraimashita. | I got a book for my birthday.
母に花をあげました。 | Haha ni hana o agemashita. | I gave my mother flowers.
友だちがケーキをくれました。 | Tomodachi ga kēki o kuremashita. | A friend gave me a cake.
先生にお土産をあげます。 | Sensei ni omiyage o agemasu. | I'll give the teacher a souvenir.
`);

  U('doing-for', 'A2', 'Doing things for people', `
I'll carry it for you | 持ってあげます | motte agemasu | | Te agemasu: I do it for you. Use it with care; it can sound like a favour.
shall I carry it? (more polite) | お持ちしましょうか | omochi shimashō ka
my friend taught me | 友だちが教えてくれました | tomodachi ga oshiete kuremashita | 教えてくれました=oshiete kuremashita | Te kuremasu: someone does it for me.
I had a friend help me | 友だちに手伝ってもらいました | tomodachi ni tetsudatte moraimashita | 手伝ってもらいました=tetsudatte moraimashita | Te moraimasu: I get someone to do it.
thank you for coming | 来てくれてありがとう | kite kurete arigatō
thank you for teaching me | 教えてくれてありがとうございます | oshiete kurete arigatō gozaimasu | ありがとうございます=arigatō gozaimasu
I'll take a photo for you | 写真を撮ってあげます | shashin o totte agemasu
my mother made it for me | 母が作ってくれました | haha ga tsukutte kuremashita
could you check it for me? | 見てもらえますか | mite moraemasu ka
`, { scene: 'Moving house with friends from church.', you: 'the one moving', lines: `
A: 今日は来てくれてありがとう。 | Kyō wa kite kurete arigatō. | Thanks for coming today.
B: いいえ。この箱、持ってあげますよ。 | Iie. Kono hako, motte agemasu yo. | Not at all. I'll carry this box for you.
A: ありがとう。重いから、気をつけて。 | Arigatō. Omoi kara, ki o tsukete. | Thanks. It's heavy, so be careful.
B: この机はどうしますか。 | Kono tsukue wa dō shimasu ka? | What about this desk?
A: 後で、田中さんに運んでもらいます。 | Ato de, Tanaka-san ni hakonde moraimasu. | Tanaka-san will move it for me later.
B: お昼は？ | Ohiru wa? | And lunch?
A: 妻がお弁当を作ってくれました。 | Tsuma ga obentō o tsukutte kuremashita. | My wife made us packed lunches.
` }, `
先生が漢字を教えてくれました。 | Sensei ga kanji o oshiete kuremashita. | The teacher taught me kanji.
兄に車を貸してもらいました。 | Ani ni kuruma o kashite moraimashita. | My older brother lent me his car.
妹にケーキを作ってあげました。 | Imōto ni kēki o tsukutte agemashita. | I made a cake for my younger sister.
手伝ってくれてありがとう。 | Tetsudatte kurete arigatō. | Thanks for helping me.
`);

  U('if-when', 'A2', 'If and when', `
if it rains | 雨が降ったら | ame ga futtara | | Tara after a verb means if, or when it has happened.
if it rains, I won't go | 雨が降ったら、行きません | ame ga futtara, ikimasen
when I arrive, I'll call you | 着いたら、電話します | tsuitara, denwa shimasu
if it's cheap, I'll buy it | 安かったら、買います | yasukattara, kaimasu
if you have time | 時間があったら | jikan ga attara
if it's all right with you | よかったら | yokattara
if possible | できたら | dekitara
what should I do? | どうしたらいいですか | dō shitara ii desu ka | いいですか=ii desu ka ; どうしたらいいですか=dō shitara ii desu ka
when I was young | 若いとき | wakai toki
`, { scene: 'Planning a picnic that depends on the weather.', you: 'the friend', lines: `
B: 土曜日、公園に行きませんか。 | Doyōbi, kōen ni ikimasen ka? | Would you like to go to the park on Saturday?
A: いいですね。でも、雨が降ったら、どうしますか。 | Ii desu ne. Demo, ame ga futtara, dō shimasu ka? | Good idea. But if it rains, what will we do?
B: 雨が降ったら、映画を見ましょう。 | Ame ga futtara, eiga o mimashō. | If it rains, let's see a film.
A: わかりました。よかったら、お弁当を作ります。 | Wakarimashita. Yokattara, obentō o tsukurimasu. | Okay. If you like, I'll make a packed lunch.
B: ありがとう。着いたら、電話します。 | Arigatō. Tsuitara, denwa shimasu. | Thanks. I'll call when I get there.
` }, `
時間があったら、手伝ってください。 | Jikan ga attara, tetsudatte kudasai. | If you have time, please help.
高かったら、買いません。 | Takakattara, kaimasen. | If it's expensive, I won't buy it.
家に帰ったら、寝ます。 | Ie ni kaettara, nemasu. | When I get home, I'll go to bed.
よかったら、一緒に来ませんか。 | Yokattara, issho ni kimasen ka? | If you like, would you come along?
`);

  U('if-2', 'A2', 'If: ba, to, nara', `
if you go, you'll understand | 行けばわかります | ikeba wakarimasu | わかります=wakarimasu | Ba is if, often for a condition that makes the rest happen.
if it's cheap | 安ければ | yasukereba
what should I do? | どうすればいいですか | dō sureba ii desu ka | いいですか=ii desu ka ; すればいいですか=sureba ii desu ka
if you turn right, there is a station | 右に曲がると、駅があります | migi ni magaru to, eki ga arimasu | | To after a verb is if or when, for what always follows.
when spring comes, it gets warm | 春になると、暖かくなります | haru ni naru to, atatakaku narimasu
if it's sushi, that shop is good | すしなら、あの店がいいです | sushi nara, ano mise ga ii desu | | Nara means if it's that, picking up a topic someone raised.
if you're going to Kyoto | 京都に行くなら | kyōto ni iku nara
if it's all right with you | よければ | yokereba
it would be good if … ; I hope | …といいですね | … to ii desu ne
I hope it's sunny | 晴れるといいですね | hareru to ii desu ne | いいですね=ii desu ne
`, { scene: 'Asking a local for advice on Kyoto.', you: 'the traveller', lines: `
A: 来週、京都に行きます。どこに行けばいいですか。 | Raishū, Kyōto ni ikimasu. Doko ni ikeba ii desu ka? | I'm going to Kyoto next week. Where should I go?
B: お寺なら、清水寺がいいですよ。 | Otera nara, Kiyomizudera ga ii desu yo. | For temples, Kiyomizu-dera is good.
A: 駅から遠いですか。 | Eki kara tōi desu ka? | Is it far from the station?
B: バスに乗れば、二十分ぐらいです。 | Basu ni noreba, nijuppun gurai desu. | If you take the bus, about twenty minutes.
B: 朝早く行くと、すいていますよ。 | Asa hayaku iku to, suite imasu yo. | If you go early in the morning, it's not crowded.
A: ありがとうございます。晴れるといいですね。 | Arigatō gozaimasu. Hareru to ii desu ne. | Thank you. I hope it's sunny.
` }, `
このボタンを押すと、ドアが開きます。 | Kono botan o osu to, doa ga akimasu. | If you press this button, the door opens.
時間があれば、手伝います。 | Jikan ga areba, tetsudaimasu. | If I have time, I'll help.
ラーメンなら、この店が一番です。 | Rāmen nara, kono mise ga ichiban desu. | For ramen, this shop is the best.
明日、雨が降らなければ、行きます。 | Ashita, ame ga furanakereba, ikimasu. | If it doesn't rain tomorrow, I'll go.
`);

  U('shop-talk', 'A2', 'Understanding shop staff', `
welcome (as you enter) | いらっしゃいませ | irasshaimase | | You don't answer this. A nod is enough.
please wait a moment | 少々お待ちください | shōshō omachi kudasai | お待ちください=omachi kudasai
certainly; understood | かしこまりました | kashikomarimashita
do you have a point card? | ポイントカードはお持ちですか | pointo kādo wa omochi desu ka | お持ちですか=omochi desu ka
no, I don't | いいえ、ないです | iie, nai desu
shall I heat it up? | 温めますか | atatamemasu ka
yes, please | お願いします | onegai shimasu
no, it's fine | 大丈夫です | daijōbu desu | | Daijōbu desu is the usual polite no thanks.
is it to eat here? | 店内でお召し上がりですか | tennai de omeshiagari desu ka
to take away | 持ち帰りで | mochikaeri de
I'm sorry to have kept you waiting | お待たせしました | omatase shimashita
`, { scene: 'At a convenience store counter.', you: 'the customer', lines: `
B: いらっしゃいませ。 | Irasshaimase. | Welcome.
B: お弁当、温めますか。 | Obentō, atatamemasu ka? | Shall I heat up the lunch box?
A: はい、お願いします。 | Hai, onegai shimasu. | Yes, please.
B: ポイントカードはお持ちですか。 | Pointo kādo wa omochi desu ka? | Do you have a point card?
A: いいえ、ないです。 | Iie, nai desu. | No, I don't.
B: 袋はご利用ですか。 | Fukuro wa goriyō desu ka? | Do you need a bag?
A: いいえ、大丈夫です。 | Iie, daijōbu desu. | No, I'm fine.
B: 少々お待ちください。…お待たせしました。 | Shōshō omachi kudasai. …Omatase shimashita. | One moment, please. …Thank you for waiting.
` }, `
持ち帰りでお願いします。 | Mochikaeri de onegai shimasu. | To take away, please.
店内で食べます。 | Tennai de tabemasu. | I'll eat here.
袋は大丈夫です。 | Fukuro wa daijōbu desu. | I don't need a bag.
ポイントカードはありません。 | Pointo kādo wa arimasen. | I don't have a point card.
`);

  U('keigo', 'A2', 'Polite and humble speech', `
my name is … (humble) | …と申します | … to mōshimasu | | Polite Japanese has words that raise the other person and words that lower yourself. Mōshimasu is a humble I am called.
is the manager here? (respectful) | 店長はいらっしゃいますか | tenchō wa irasshaimasu ka | いらっしゃいますか=irasshaimasu ka | Irasshaimasu is the respectful word for is here, comes and goes.
please eat (respectful) | どうぞ召し上がってください | dōzo meshiagatte kudasai | 召し上がってください=meshiagatte kudasai
what did you say? (respectful) | 何とおっしゃいましたか | nan to osshaimashita ka | おっしゃいましたか=osshaimashita ka
do you know? (respectful) | ご存じですか | gozonji desu ka
I'll go (humble) | 参ります | mairimasu
I'll do it (humble) | いたします | itashimasu
I'm at … (humble) | …におります | … ni orimasu
please wait (respectful) | お待ちください | omachi kudasai
may I see it? (humble) | 拝見してもいいですか | haiken shite mo ii desu ka | いいですか=ii desu ka ; してもいいですか=shite mo ii desu ka
I'll call you (humble) | お電話します | odenwa shimasu
`, { scene: 'Phoning a company to speak to someone.', you: 'the caller', lines: `
B: はい、山田商事でございます。 | Hai, Yamada Shōji de gozaimasu. | Hello, Yamada Trading.
A: お世話になっております。マットと申します。 | Osewa ni natte orimasu. Matto to mōshimasu. | Thank you for your continued support. My name is Matt.
A: 佐藤さんはいらっしゃいますか。 | Satō-san wa irasshaimasu ka? | Is Mr. Satō in?
B: 申し訳ございません。佐藤は今、席を外しております。 | Mōshiwake gozaimasen. Satō wa ima, seki o hazushite orimasu. | I'm very sorry. Satō is away from their desk right now.
A: そうですか。では、また後でお電話いたします。 | Sō desu ka. Dewa, mata ato de odenwa itashimasu. | I see. Then I'll call again later.
B: かしこまりました。お伝えいたします。 | Kashikomarimashita. Otsutae itashimasu. | Certainly. I'll let them know.
` }, `
田中と申します。 | Tanaka to mōshimasu. | My name is Tanaka.
先生はいらっしゃいますか。 | Sensei wa irasshaimasu ka? | Is the teacher in?
明日、会社に参ります。 | Ashita, kaisha ni mairimasu. | I'll come to your company tomorrow.
この店をご存じですか。 | Kono mise o gozonji desu ka? | Do you know this shop?
少々お待ちください。 | Shōshō omachi kudasai. | Please wait a moment.
`);

  U('passive-causative', 'A2', 'Done to me, let me, make me', `
my wallet was stolen | 財布を盗まれました | saifu o nusumaremashita | 盗まれました=nusumaremashita | The passive, reru or rareru, says something was done to you, often something unwelcome.
I got caught in the rain | 雨に降られました | ame ni furaremashita | 降られました=furaremashita
I was praised by my teacher | 先生に褒められました | sensei ni homeraremashita | 褒められました=homeraremashita
I was told off | 怒られました | okoraremashita
I was asked for directions | 道を聞かれました | michi o kikaremashita
please let me do it | 私にさせてください | watashi ni sasete kudasai | させてください=sasete kudasai | The causative, seru or saseru, means make or let someone do it. Sasete kudasai: please let me.
let me think a little | 少し考えさせてください | sukoshi kangaesasete kudasai | 考えさせてください=kangaesasete kudasai
please let me take today off | 今日は休ませてください | kyō wa yasumasete kudasai | 休ませてください=yasumasete kudasai
I make my child eat vegetables | 子どもに野菜を食べさせます | kodomo ni yasai o tabesasemasu | 食べさせます=tabesasemasu ; 野菜を食べさせます=yasai o tabesasemasu
sorry to keep you waiting | お待たせしました | omatase shimashita
`, { scene: 'Asking your boss for time off.', you: 'the employee', lines: `
A: 部長、すみません。明日、休ませてください。 | Buchō, sumimasen. Ashita, yasumasete kudasai. | Excuse me, sir. Please let me take tomorrow off.
B: どうしましたか。 | Dō shimashita ka? | What's wrong?
A: 昨日、雨に降られて、風邪をひいてしまいました。 | Kinō, ame ni furarete, kaze o hiite shimaimashita. | I got caught in the rain yesterday and caught a cold.
B: それは大変ですね。ゆっくり休んでください。 | Sore wa taihen desu ne. Yukkuri yasunde kudasai. | That's too bad. Get some good rest.
A: ありがとうございます。会議の資料は、私に作らせてください。 | Arigatō gozaimasu. Kaigi no shiryō wa, watashi ni tsukurasete kudasai. | Thank you. Please let me make the meeting papers, though.
B: 無理しないでくださいね。 | Muri shinaide kudasai ne. | Don't overdo it.
` }, `
電車で足を踏まれました。 | Densha de ashi o fumaremashita. | Someone stepped on my foot on the train.
母に怒られました。 | Haha ni okoraremashita. | I was told off by my mother.
ちょっと考えさせてください。 | Chotto kangaesasete kudasai. | Let me think about it a little.
先生は学生に本を読ませました。 | Sensei wa gakusei ni hon o yomasemashita. | The teacher had the students read a book.
`);

  U('story', 'A2', 'Telling a story', `
first | まず | mazu
next | 次に | tsugi ni
after that | その後 | sono ato
finally | 最後に | saigo ni
suddenly | 突然 | totsuzen
actually; to tell the truth | 実は | jitsu wa
the other day | この間 | kono aida
a long time ago | 昔 | mukashi
and so | それで | sore de
what happened? | どうしたんですか | dō shitan desu ka
it was a big surprise | びっくりしました | bikkuri shimashita
it was a close call | 危なかったです | abunakatta desu
`, { scene: 'Telling a friend about losing your wallet.', you: 'the storyteller', lines: `
A: 実は、この間、財布をなくしました。 | Jitsu wa, kono aida, saifu o nakushimashita. | Actually, the other day, I lost my wallet.
B: えっ、どうしたんですか。 | E', dō shitan desu ka? | What? What happened?
A: 電車の中で、突然、ないことに気づきました。 | Densha no naka de, totsuzen, nai koto ni kizukimashita. | On the train, I suddenly noticed it was gone.
A: それで、駅に電話しました。 | Sore de, eki ni denwa shimashita. | So I called the station.
A: 最後に、交番で見つかりました。 | Saigo ni, kōban de mitsukarimashita. | In the end, it turned up at the police box.
B: よかったですね。日本はすごいですね。 | Yokatta desu ne. Nihon wa sugoi desu ne. | That's great. Japan is amazing.
A: 本当にびっくりしました。 | Hontō ni bikkuri shimashita. | I was really surprised.
` }, `
まず、駅に行きました。 | Mazu, eki ni ikimashita. | First, I went to the station.
その後、友だちに会いました。 | Sono ato, tomodachi ni aimashita. | After that, I met a friend.
実は、昨日、病院に行きました。 | Jitsu wa, kinō, byōin ni ikimashita. | Actually, I went to the hospital yesterday.
突然、雨が降りました。 | Totsuzen, ame ga furimashita. | Suddenly it rained.
`);
  U('trouble', 'A2', 'Trouble and lost things', `
I lost my wallet | 財布をなくしました | saifu o nakushimashita | なくしました=nakushimashita
I dropped my phone | 携帯を落としました | keitai o otoshimashita | 落としました=otoshimashita
a police box | 交番 | kōban | | Kōban are small police posts on street corners. Lost things are often handed in there.
the police | 警察 | keisatsu
an accident | 事故 | jiko
help! | 助けて | tasukete
watch out! | 危ない | abunai
I left it on the train | 電車に忘れました | densha ni wasuremashita | 忘れました=wasuremashita
the lost and found office | 忘れ物センター | wasuremono sentā
it's broken | 壊れています | kowarete imasu
the train has stopped | 電車が止まっています | densha ga tomatte imasu | 止まっています=tomatte imasu
please call the police | 警察を呼んでください | keisatsu o yonde kudasai | 呼んでください=yonde kudasai
`, { scene: 'At a police box after losing a bag.', you: 'the visitor', lines: `
B: どうしましたか。 | Dō shimashita ka? | What happened?
A: かばんをなくしました。 | Kaban o nakushimashita. | I've lost my bag.
B: どこでなくしましたか。 | Doko de nakushimashita ka? | Where did you lose it?
A: たぶん電車の中です。山手線に乗りました。 | Tabun densha no naka desu. Yamanotesen ni norimashita. | Probably on the train. I rode the Yamanote line.
B: どんなかばんですか。 | Donna kaban desu ka? | What kind of bag?
A: 黒くて小さいかばんです。パスポートが入っています。 | Kurokute chiisai kaban desu. Pasupōto ga haitte imasu. | A small black bag. My passport is in it.
B: 駅の忘れ物センターに電話してみましょう。 | Eki no wasuremono sentā ni denwa shite mimashō. | Let's try calling the station's lost and found.
` }, `
鍵をなくしてしまいました。 | Kagi o nakushite shimaimashita. | I've gone and lost my keys.
駅で財布を落としました。 | Eki de saifu o otoshimashita. | I dropped my wallet at the station.
事故で電車が止まっています。 | Jiko de densha ga tomatte imasu. | The trains have stopped because of an accident.
エアコンが壊れています。 | Eakon ga kowarete imasu. | The air conditioner is broken.
交番はどこですか。 | Kōban wa doko desu ka? | Where is the police box?
`);

})();
