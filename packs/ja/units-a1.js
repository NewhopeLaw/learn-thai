// Japanese A1: travel-shaped basics, the same ground as Thai's A1. Format: see packs/ja/course.js.
(() => {
  const U = window.JA.unit;

  U('greetings', 'A1', 'Greetings', `
hello (during the day) | こんにちは | konnichiwa
good morning | おはようございます | ohayō gozaimasu
good evening | こんばんは | konbanwa
thank you | ありがとうございます | arigatō gozaimasu
excuse me; sorry | すみません | sumimasen | | Sumimasen gets someone's attention, says sorry, and even says thank you when someone has gone to trouble for you.
yes | はい | hai
no | いいえ | iie | | A flat no can sound abrupt. You will learn softer ways to say it.
how are you? (after some time apart) | お元気ですか | ogenki desu ka | ですか=desu ka
I'm fine | 元気です | genki desu
nice to meet you | はじめまして | hajimemashite
pleased to know you (said after introducing yourself) | よろしくお願いします | yoroshiku onegai shimasu | お願いします=onegai shimasu | It asks the other person to treat you kindly. There is no English word for it.
goodbye | さようなら | sayōnara | | Sayōnara sounds final, for a long time apart. Friends say: jā, mata.
see you | じゃあ、また | jā, mata
good night | おやすみなさい | oyasumi nasai
`, { scene: 'You meet someone new after church on Sunday.', you: 'the visitor', lines: `
B: こんにちは。 | Konnichiwa. | Hello.
A: こんにちは。 | Konnichiwa. | Hello.
B: はじめまして。田中です。 | Hajimemashite. Tanaka desu. | Nice to meet you. I'm Tanaka.
A: はじめまして。よろしくお願いします。 | Hajimemashite. Yoroshiku onegai shimasu. | Nice to meet you. Pleased to know you.
B: よろしくお願いします。日本は楽しいですか。 | Yoroshiku onegai shimasu. Nihon wa tanoshii desu ka? | Pleased to know you. Are you enjoying Japan?
A: はい、とても楽しいです。 | Hai, totemo tanoshii desu. | Yes, very much.
A: お祈りしてもいいですか。 | Oinori shite mo ii desu ka? | May I pray for you?
B: はい、ありがとうございます。 | Hai, arigatō gozaimasu. | Yes, thank you.
A: 神様の祝福がありますように。 | Kamisama no shukufuku ga arimasu yō ni. | God bless you.
B: ありがとうございます。じゃあ、また。 | Arigatō gozaimasu. Jā, mata. | Thank you. See you.
A: じゃあ、また。 | Jā, mata. | See you.
` }, `
おはようございます。お元気ですか。 | Ohayō gozaimasu. Ogenki desu ka? | Good morning. How are you?
こんばんは。はじめまして。 | Konbanwa. Hajimemashite. | Good evening. Nice to meet you.
はい、元気です。ありがとうございます。 | Hai, genki desu. Arigatō gozaimasu. | Yes, I'm fine. Thank you.
すみません。おやすみなさい。 | Sumimasen. Oyasumi nasai. | Excuse me. Good night.
いいえ、元気です。 | Iie, genki desu. | No, I'm fine.
`);

  U('getting-by', 'A1', 'Getting by', `
I don't understand | わかりません | wakarimasen
I understand; got it | わかりました | wakarimashita
one more time, please | もう一度お願いします | mō ichido onegai shimasu | お願いします=onegai shimasu ; 一度お願いします=ichido onegai shimasu
please speak slowly | ゆっくり話してください | yukkuri hanashite kudasai | ください=kudasai ; 話してください=hanashite kudasai
I understand a little Japanese | 日本語が少しわかります | nihongo ga sukoshi wakarimasu | わかります=wakarimasu ; 少しわかります=sukoshi wakarimasu
do you speak English? | 英語を話せますか | eigo o hanasemasu ka | 話せますか=hanasemasu ka
what is this? | これは何ですか | kore wa nan desu ka | 何ですか=nan desu ka
how do you say it in Japanese? | 日本語で何と言いますか | nihongo de nan to iimasu ka | 言いますか=iimasu ka ; 何と言いますか=nan to iimasu ka
it's all right; no problem | 大丈夫です | daijōbu desu
wait a moment, please | ちょっと待ってください | chotto matte kudasai | 待ってください=matte kudasai
I see | なるほど | naruhodo
please help me | 助けてください | tasukete kudasai
`, { scene: 'A shopkeeper asks you something, a little too fast.', you: 'the visitor', lines: `
B: お客さん、どちらからですか。 | Okyakusan, dochira kara desu ka? | Where are you from?
A: すみません、わかりません。 | Sumimasen, wakarimasen. | Sorry, I don't understand.
A: ゆっくり話してください。 | Yukkuri hanashite kudasai. | Please speak slowly.
B: どちら…から…ですか。 | Dochira kara desu ka? | Where… are you… from?
A: ああ、わかりました。アメリカからです。 | Ā, wakarimashita. Amerika kara desu. | Ah, I understand. From America.
B: 日本語が上手ですね。 | Nihongo ga jōzu desu ne. | Your Japanese is good.
A: いいえ、少しわかります。 | Iie, sukoshi wakarimasu. | No, I understand a little.
B: 英語を話せますか。 | Eigo o hanasemasu ka? | Do you speak English?
A: はい、話せます。 | Hai, hanasemasu. | Yes, I do.
` }, `
英語が少しわかります。 | Eigo ga sukoshi wakarimasu. | I understand a little English.
日本語がわかりません。 | Nihongo ga wakarimasen. | I don't understand Japanese.
これは英語で何と言いますか。 | Kore wa eigo de nan to iimasu ka? | How do you say this in English?
日本語を話せますか。 | Nihongo o hanasemasu ka? | Do you speak Japanese?
もう一度ゆっくりお願いします。 | Mō ichido yukkuri onegai shimasu. | Once more, slowly, please.
`);

  U('numbers', 'A1', 'Numbers', `
one | いち | ichi
two | に | ni
three | さん | san
four | よん | yon | | Four is yon, because shi sounds like death. You will still hear shi in some words.
five | ご | go
six | ろく | roku
seven | なな | nana
eight | はち | hachi
nine | きゅう | kyū
ten | じゅう | jū
eleven | じゅういち | jūichi | | Eleven is ten one: jūichi. Twelve is jūni.
twenty | にじゅう | nijū | | Twenty is two ten: nijū. Thirty is sanjū.
a hundred | ひゃく | hyaku
zero | ゼロ | zero
what number? | 何番ですか | nanban desu ka
`, { scene: 'Swapping phone numbers with a new friend.', you: 'the new friend', lines: `
B: 電話番号は何番ですか。 | Denwa bangō wa nanban desu ka? | What is your phone number?
A: ゼロ、きゅう、ゼロ… | Zero, kyū, zero… | Zero, nine, zero…
A: いち、に、さん、よん… | Ichi, ni, san, yon… | One, two, three, four…
A: ご、ろく、なな、はち。 | Go, roku, nana, hachi. | Five, six, seven, eight.
B: すみません、もう一度お願いします。 | Sumimasen, mō ichido onegai shimasu. | Sorry, once more, please.
A: ゼロ、きゅう、ゼロ、いち、に、さん、よん、ご、ろく、なな、はち。 | Zero, kyū, zero, ichi, ni, san, yon, go, roku, nana, hachi. | 090 1234 5678.
B: ありがとうございます。 | Arigatō gozaimasu. | Thank you.
` }, `
じゅうご | jūgo | fifteen
にじゅうはち | nijūhachi | twenty-eight
さんじゅうよん | sanjūyon | thirty-four
きゅうじゅうきゅう | kyūjūkyū | ninety-nine
ろくじゅうなな | rokujūnana | sixty-seven
`);

  U('money', 'A1', 'Money', `
how much is it? | いくらですか | ikura desu ka
a hundred yen | 百円 | hyaku en
a thousand yen | 千円 | sen en
ten thousand yen | 一万円 | ichiman en | | Japanese counts in ten thousands: man. A hundred thousand is jūman, ten ten-thousands.
three hundred | 三百 | sanbyaku | | Three hundred is sanbyaku, with a b. Six hundred is roppyaku and eight hundred happyaku.
expensive | 高いです | takai desu
cheap | 安いです | yasui desu
can I pay by card? | カードで払えますか | kādo de haraemasu ka | 払えますか=haraemasu ka
cash | 現金 | genkin
only cash | 現金だけです | genkin dake desu
a receipt, please | レシートをください | reshīto o kudasai
change (money back) | おつり | otsuri
it's a little expensive | ちょっと高いです | chotto takai desu
`, { scene: 'Paying at a small shop that may not take cards.', you: 'the customer', lines: `
A: すみません、これはいくらですか。 | Sumimasen, kore wa ikura desu ka? | Excuse me, how much is this?
B: 千五百円です。 | Sen gohyaku en desu. | It's 1,500 yen.
A: カードで払えますか。 | Kādo de haraemasu ka? | Can I pay by card?
B: すみません、現金だけです。 | Sumimasen, genkin dake desu. | Sorry, cash only.
A: わかりました。はい、二千円。 | Wakarimashita. Hai, nisen en. | All right. Here, 2,000 yen.
B: 五百円のおつりです。 | Gohyaku en no otsuri desu. | Here is 500 yen change.
A: レシートをください。 | Reshīto o kudasai. | A receipt, please.
B: はい、ありがとうございました。 | Hai, arigatō gozaimashita. | Here you are. Thank you.
` }, `
三千円です。 | Sanzen en desu. | It's 3,000 yen.
八百円です。 | Happyaku en desu. | It's 800 yen.
これは安いです。 | Kore wa yasui desu. | This is cheap.
カードだけです。 | Kādo dake desu. | Card only.
現金で払えますか。 | Genkin de haraemasu ka? | Can I pay in cash?
`);

  U('shopping', 'A1', 'Shopping', `
this | これ | kore
that (near you) | それ | sore
that (over there) | あれ | are
this one, please | これをください | kore o kudasai
two of these, please | これを二つください | kore o futatsu kudasai | ください=kudasai ; 二つください=futatsu kudasai
I'm looking for … | …を探しています | … o sagashite imasu
do you have …? | …はありますか | … wa arimasu ka
I'm just looking | 見ているだけです | mite iru dake desu | だけです=dake desu
can I try it on? | 試着してもいいですか | shichaku shite mo ii desu ka | いいですか=ii desu ka
I don't need a bag | 袋はいりません | fukuro wa irimasen
a bag | 袋 | fukuro
I'll take it | これにします | kore ni shimasu
`, { scene: 'At a souvenir shop.', you: 'the shopper', lines: `
B: いらっしゃいませ。 | Irasshaimase. | Welcome.
A: 見ているだけです。 | Mite iru dake desu. | I'm just looking.
A: すみません、お箸はありますか。 | Sumimasen, ohashi wa arimasu ka? | Excuse me, do you have chopsticks?
B: はい、こちらです。 | Hai, kochira desu. | Yes, over here.
A: これはいくらですか。 | Kore wa ikura desu ka? | How much is this?
B: 八百円です。 | Happyaku en desu. | 800 yen.
A: じゃあ、これを二つください。 | Jā, kore o futatsu kudasai. | Then two of these, please.
B: 袋はいりますか。 | Fukuro wa irimasu ka? | Do you need a bag?
A: いいえ、袋はいりません。 | Iie, fukuro wa irimasen. | No, I don't need a bag.
` }, `
それをください。 | Sore o kudasai. | That one, please.
あれは何ですか。 | Are wa nan desu ka? | What is that over there?
袋をください。 | Fukuro o kudasai. | A bag, please.
これを三つください。 | Kore o mittsu kudasai. | Three of these, please.
それは安いですか。 | Sore wa yasui desu ka? | Is that cheap?
`);

  U('want-have-can', 'A1', 'Want, have, can', `
there is; I have it | あります | arimasu
there isn't; I don't have it | ありません | arimasen
I want … (a thing) | …が欲しいです | … ga hoshii desu
I want to go | 行きたいです | ikitai desu | | Add tai to a verb to say you want to do it: iki, ikitai.
I want to eat | 食べたいです | tabetai desu
I can (do it) | できます | dekimasu
I can't (do it) | できません | dekimasen
may I …? is it all right to …? | …てもいいですか | … te mo ii desu ka
may I take a photo? | 写真を撮ってもいいですか | shashin o totte mo ii desu ka | いいですか=ii desu ka ; 撮ってもいいですか=totte mo ii desu ka
may I sit here? | ここに座ってもいいですか | koko ni suwatte mo ii desu ka | 座ってもいいですか=suwatte mo ii desu ka
water, please | お水をください | omizu o kudasai
I have time | 時間があります | jikan ga arimasu
`, { scene: 'In a busy café.', you: 'the customer', lines: `
A: すみません、ここに座ってもいいですか。 | Sumimasen, koko ni suwatte mo ii desu ka? | Excuse me, may I sit here?
B: はい、どうぞ。 | Hai, dōzo. | Yes, go ahead.
A: Wi-Fiはありますか。 | Waifai wa arimasu ka? | Is there Wi-Fi?
B: はい、あります。 | Hai, arimasu. | Yes, there is.
A: コーヒーが飲みたいです。 | Kōhī ga nomitai desu. | I'd like to drink a coffee.
B: はい、ホットですか、アイスですか。 | Hai, hotto desu ka, aisu desu ka? | Hot or iced?
A: ホットでお願いします。 | Hotto de onegai shimasu. | Hot, please.
A: お水もください。 | Omizu mo kudasai. | Water too, please.
` }, `
お金がありません。 | Okane ga arimasen. | I don't have money.
日本語ができます。 | Nihongo ga dekimasu. | I can speak Japanese.
ここで食べてもいいですか。 | Koko de tabete mo ii desu ka? | May I eat here?
時間がありません。 | Jikan ga arimasen. | I don't have time.
お水が欲しいです。 | Omizu ga hoshii desu. | I want some water.
`);

  U('question-words', 'A1', 'Question words', `
what | 何 | nani
where | どこ | doko
when | いつ | itsu
who | だれ | dare
which one | どれ | dore
how | どう | dō
why | どうして | dōshite
how many | いくつ | ikutsu
where is it? | どこですか | doko desu ka
what time? | 何時 | nanji
who is it? | だれですか | dare desu ka
when is it? | いつですか | itsu desu ka
which one is it? | どれですか | dore desu ka
`, { scene: 'Asking a friend about Sunday.', you: 'the friend', lines: `
A: 教会はどこですか。 | Kyōkai wa doko desu ka? | Where is the church?
B: 駅の近くです。 | Eki no chikaku desu. | Near the station.
A: 礼拝はいつですか。 | Reihai wa itsu desu ka? | When is the service?
B: 日曜日です。 | Nichiyōbi desu. | On Sunday.
A: 何時ですか。 | Nanji desu ka? | What time?
B: 十時半です。 | Jūji han desu. | Half past ten.
A: 牧師はだれですか。 | Bokushi wa dare desu ka? | Who is the pastor?
B: 鈴木先生です。 | Suzuki sensei desu. | Pastor Suzuki.
` }, `
トイレはどこですか。 | Toire wa doko desu ka? | Where is the toilet?
これは何ですか。 | Kore wa nan desu ka? | What is this?
あれはだれですか。 | Are wa dare desu ka? | Who is that?
誕生日はいつですか。 | Tanjōbi wa itsu desu ka? | When is your birthday?
日本はどうですか。 | Nihon wa dō desu ka? | How do you like Japan?
`);

  U('verbs', 'A1', 'Everyday verbs', `
to go (I go) | 行きます | ikimasu
to come | 来ます | kimasu
to go home, to go back | 帰ります | kaerimasu
to eat | 食べます | tabemasu
to drink | 飲みます | nomimasu
to see, to watch | 見ます | mimasu
to buy | 買います | kaimasu
to speak | 話します | hanashimasu
to sleep, go to bed | 寝ます | nemasu
to get up | 起きます | okimasu
to do | します | shimasu
I don't go | 行きません | ikimasen | | Change masu to masen to say no: ikimasu, ikimasen.
shall we go? | 行きましょう | ikimashō
`, { scene: 'Planning the evening with a friend.', you: 'the friend', lines: `
B: 今晩、何をしますか。 | Konban, nani o shimasu ka? | What are you doing tonight?
A: 晩ごはんを食べます。 | Bangohan o tabemasu. | I'm eating dinner.
B: どこで食べますか。 | Doko de tabemasu ka? | Where are you eating?
A: 駅の近くで食べます。 | Eki no chikaku de tabemasu. | Near the station.
B: 私も行きます。 | Watashi mo ikimasu. | I'll come too.
A: いいですね。一緒に行きましょう。 | Ii desu ne. Issho ni ikimashō. | Great. Let's go together.
B: 何時に帰りますか。 | Nanji ni kaerimasu ka? | What time are you going home?
A: 九時に帰ります。 | Kuji ni kaerimasu. | At nine.
` }, `
コーヒーを飲みます。 | Kōhī o nomimasu. | I drink coffee.
テレビを見ません。 | Terebi o mimasen. | I don't watch TV.
六時に起きます。 | Rokuji ni okimasu. | I get up at six.
十一時に寝ます。 | Jūichiji ni nemasu. | I go to bed at eleven.
パンを買います。 | Pan o kaimasu. | I buy bread.
`);

  U('airport', 'A1', 'At the airport', `
passport | パスポート | pasupōto
luggage | 荷物 | nimotsu
the exit | 出口 | deguchi
the entrance | 入口 | iriguchi
sightseeing | 観光 | kankō
for sightseeing | 観光です | kankō desu
on business | 仕事です | shigoto desu
for one week | 一週間です | isshūkan desu
I'm staying at a hotel | ホテルに泊まります | hoteru ni tomarimasu | 泊まります=tomarimasu
where do I pick up my bags? | 荷物はどこですか | nimotsu wa doko desu ka | どこですか=doko desu ka
my luggage hasn't come | 荷物が来ません | nimotsu ga kimasen
a flight | 便 | bin
the departure gate | 搭乗口 | tōjōguchi
`, { scene: 'At immigration at Narita airport.', you: 'the traveller', lines: `
B: パスポートをお願いします。 | Pasupōto o onegai shimasu. | Your passport, please.
A: はい、どうぞ。 | Hai, dōzo. | Here you are.
B: 旅行の目的は何ですか。 | Ryokō no mokuteki wa nan desu ka? | What is the purpose of your trip?
A: 観光です。 | Kankō desu. | Sightseeing.
B: どのくらい日本にいますか。 | Dono kurai Nihon ni imasu ka? | How long will you be in Japan?
A: 一週間です。 | Isshūkan desu. | One week.
B: どこに泊まりますか。 | Doko ni tomarimasu ka? | Where are you staying?
A: 東京のホテルに泊まります。 | Tōkyō no hoteru ni tomarimasu. | At a hotel in Tokyo.
B: はい、どうぞ。 | Hai, dōzo. | All right, go ahead.
` }, `
出口はどこですか。 | Deguchi wa doko desu ka? | Where is the exit?
二週間です。 | Nishūkan desu. | Two weeks.
友だちの家に泊まります。 | Tomodachi no ie ni tomarimasu. | I'm staying at a friend's house.
パスポートがありません。 | Pasupōto ga arimasen. | I don't have my passport.
荷物は二つです。 | Nimotsu wa futatsu desu. | I have two bags.
`);

  U('transport', 'A1', 'Trains and taxis', `
train | 電車 | densha
station | 駅 | eki
ticket | 切符 | kippu
bus | バス | basu
taxi | タクシー | takushī
to … please (to a driver) | …までお願いします | … made onegai shimasu
which platform? | 何番線ですか | nanbansen desu ka
does this train go to …? | この電車は…に行きますか | kono densha wa … ni ikimasu ka | 行きますか=ikimasu ka
where do I change trains? | どこで乗り換えますか | doko de norikaemasu ka | 乗り換えますか=norikaemasu ka
the next station | 次の駅 | tsugi no eki
to get on | 乗ります | norimasu
to get off | 降ります | orimasu
please stop here | ここで止めてください | koko de tomete kudasai | 止めてください=tomete kudasai
`, { scene: 'At a ticket gate, asking a station attendant.', you: 'the traveller', lines: `
A: すみません、この電車は新宿に行きますか。 | Sumimasen, kono densha wa Shinjuku ni ikimasu ka? | Excuse me, does this train go to Shinjuku?
B: いいえ、行きません。 | Iie, ikimasen. | No, it doesn't.
A: 新宿は何番線ですか。 | Shinjuku wa nanbansen desu ka? | Which platform is Shinjuku?
B: 三番線です。 | Sanbansen desu. | Platform three.
A: 乗り換えはありますか。 | Norikae wa arimasu ka? | Do I need to change?
B: いいえ、ありません。 | Iie, arimasen. | No, you don't.
A: ありがとうございます。 | Arigatō gozaimasu. | Thank you.
` }, `
次の駅で降ります。 | Tsugi no eki de orimasu. | I'm getting off at the next station.
バスに乗ります。 | Basu ni norimasu. | I take the bus.
東京駅までお願いします。 | Tōkyō eki made onegai shimasu. | To Tokyo Station, please.
このバスは駅に行きますか。 | Kono basu wa eki ni ikimasu ka? | Does this bus go to the station?
切符はどこで買いますか。 | Kippu wa doko de kaimasu ka? | Where do I buy a ticket?
`);

  U('getting-around', 'A1', 'Directions', `
right | 右 | migi
left | 左 | hidari
straight ahead | まっすぐ | massugu
turn right, please | 右に曲がってください | migi ni magatte kudasai | 曲がってください=magatte kudasai
go straight, please | まっすぐ行ってください | massugu itte kudasai | 行ってください=itte kudasai
is it near? | 近いですか | chikai desu ka
it's far | 遠いです | tōi desu
here | ここ | koko
there | そこ | soko
over there | あそこ | asoko
a map | 地図 | chizu
I'm lost | 道に迷いました | michi ni mayoimashita | 迷いました=mayoimashita
how many minutes on foot? | 歩いて何分ですか | aruite nanpun desu ka | 何分ですか=nanpun desu ka
`, { scene: 'Asking the way on a street corner.', you: 'the visitor', lines: `
A: すみません、道に迷いました。 | Sumimasen, michi ni mayoimashita. | Excuse me, I'm lost.
B: どこに行きますか。 | Doko ni ikimasu ka? | Where are you going?
A: 駅に行きたいです。近いですか。 | Eki ni ikitai desu. Chikai desu ka? | I want to go to the station. Is it near?
B: はい、近いです。まっすぐ行ってください。 | Hai, chikai desu. Massugu itte kudasai. | Yes, it's near. Go straight.
B: それから、右に曲がってください。 | Sore kara, migi ni magatte kudasai. | Then turn right.
A: 歩いて何分ですか。 | Aruite nanpun desu ka? | How many minutes on foot?
B: 五分です。 | Gofun desu. | Five minutes.
A: ありがとうございます。 | Arigatō gozaimasu. | Thank you.
` }, `
左に曲がってください。 | Hidari ni magatte kudasai. | Turn left, please.
駅は遠いですか。 | Eki wa tōi desu ka? | Is the station far?
歩いて十分です。 | Aruite juppun desu. | Ten minutes on foot.
ここはどこですか。 | Koko wa doko desu ka? | Where am I?
地図がありますか。 | Chizu ga arimasu ka? | Do you have a map?
`);

  U('places', 'A1', 'Places', `
toilet | トイレ | toire
convenience store | コンビニ | konbini
hospital | 病院 | byōin
bank | 銀行 | ginkō
church | 教会 | kyōkai
hotel | ホテル | hoteru
restaurant | レストラン | resutoran
post office | 郵便局 | yūbinkyoku
supermarket | スーパー | sūpā
pharmacy | 薬局 | yakkyoku
where is the toilet? | トイレはどこですか | toire wa doko desu ka | どこですか=doko desu ka
is there a convenience store near here? | この近くにコンビニはありますか | kono chikaku ni konbini wa arimasu ka | ありますか=arimasu ka ; コンビニはありますか=konbini wa arimasu ka
near; nearby | 近く | chikaku
`, { scene: 'Asking the front desk about the neighbourhood.', you: 'the guest', lines: `
A: すみません、この近くにコンビニはありますか。 | Sumimasen, kono chikaku ni konbini wa arimasu ka? | Excuse me, is there a convenience store near here?
B: はい、あります。駅の前です。 | Hai, arimasu. Eki no mae desu. | Yes, in front of the station.
A: 銀行もありますか。 | Ginkō mo arimasu ka? | Is there a bank too?
B: 銀行はコンビニの隣です。 | Ginkō wa konbini no tonari desu. | The bank is next to the convenience store.
A: 教会はどこですか。 | Kyōkai wa doko desu ka? | Where is the church?
B: 教会は郵便局の後ろです。 | Kyōkai wa yūbinkyoku no ushiro desu. | The church is behind the post office.
A: わかりました。ありがとうございます。 | Wakarimashita. Arigatō gozaimasu. | I see. Thank you.
` }, `
病院はどこですか。 | Byōin wa doko desu ka? | Where is the hospital?
この近くに銀行はありますか。 | Kono chikaku ni ginkō wa arimasu ka? | Is there a bank near here?
スーパーは駅の前です。 | Sūpā wa eki no mae desu. | The supermarket is in front of the station.
薬局はコンビニの隣です。 | Yakkyoku wa konbini no tonari desu. | The pharmacy is next to the convenience store.
`);

  U('where-things-are', 'A1', 'Where things are', `
on, on top of | 上 | ue
under | 下 | shita
inside | 中 | naka
beside, next to | 横 | yoko
between | 間 | aida
it's on the desk | 机の上にあります | tsukue no ue ni arimasu | あります=arimasu ; 上にあります=ue ni arimasu
the cat is under the chair | 猫はいすの下にいます | neko wa isu no shita ni imasu | います=imasu ; 下にいます=shita ni imasu | Things are arimasu, people and animals are imasu.
what is in the box? | 箱の中に何がありますか | hako no naka ni nani ga arimasu ka | 何がありますか=nani ga arimasu ka ; 中に何がありますか=naka ni nani ga arimasu ka
who is there? | だれがいますか | dare ga imasu ka
there is nobody | だれもいません | dare mo imasen
there is nothing | 何もありません | nani mo arimasen
where is my phone? | 私の携帯はどこですか | watashi no keitai wa doko desu ka | どこですか=doko desu ka ; 携帯はどこですか=keitai wa doko desu ka
`, { scene: 'Looking for your things in a friend\'s apartment.', you: 'the guest', lines: `
A: すみません、私の携帯はどこですか。 | Sumimasen, watashi no keitai wa doko desu ka? | Excuse me, where is my phone?
B: テーブルの上にありますよ。 | Tēburu no ue ni arimasu yo. | It's on the table.
A: ありませんね。 | Arimasen ne. | It isn't there.
B: じゃあ、かばんの中は？ | Jā, kaban no naka wa? | Then what about inside your bag?
A: ああ、ありました。 | Ā, arimashita. | Ah, there it is.
B: 猫がいすの下にいますね。 | Neko ga isu no shita ni imasu ne. | The cat is under the chair.
A: かわいいですね。 | Kawaii desu ne. | It's cute.
` }, `
本は机の上にあります。 | Hon wa tsukue no ue ni arimasu. | The book is on the desk.
犬はドアの横にいます。 | Inu wa doa no yoko ni imasu. | The dog is beside the door.
冷蔵庫の中に何もありません。 | Reizōko no naka ni nani mo arimasen. | There's nothing in the fridge.
部屋にだれもいません。 | Heya ni dare mo imasen. | There's nobody in the room.
駅と銀行の間にあります。 | Eki to ginkō no aida ni arimasu. | It's between the station and the bank.
`);

  U('hotel', 'A1', 'At the hotel', `
I have a reservation | 予約しています | yoyaku shite imasu
check-in, please | チェックインお願いします | chekkuin onegai shimasu
check-out | チェックアウト | chekkuauto
my name is … (at a desk) | …です | … desu
a room | 部屋 | heya
a key | 鍵 | kagi
breakfast | 朝ごはん | asagohan
what time is breakfast? | 朝ごはんは何時ですか | asagohan wa nanji desu ka | 何時ですか=nanji desu ka
what's the Wi-Fipassword? | Wi-Fiのパスワードは何ですか | waifai no pasuwādo wa nan desu ka | 何ですか=nan desu ka ; パスワードは何ですか=pasuwādo wa nan desu ka
can you keep my luggage? | 荷物を預かってもらえますか | nimotsu o azukatte moraemasu ka | もらえますか=moraemasu ka ; 預かってもらえますか=azukatte moraemasu ka
the air conditioner doesn't work | エアコンが動きません | eakon ga ugokimasen
a towel | タオル | taoru
`, { scene: 'Checking in at a business hotel.', you: 'the guest', lines: `
B: いらっしゃいませ。 | Irasshaimase. | Welcome.
A: チェックインお願いします。予約しています。 | Chekkuin onegai shimasu. Yoyaku shite imasu. | Check-in, please. I have a reservation.
B: お名前をお願いします。 | Onamae o onegai shimasu. | Your name, please.
A: スミスです。 | Sumisu desu. | It's Smith.
B: はい、三泊ですね。こちらが鍵です。 | Hai, sanpaku desu ne. Kochira ga kagi desu. | Yes, three nights. Here is your key.
A: 朝ごはんは何時ですか。 | Asagohan wa nanji desu ka? | What time is breakfast?
B: 七時から九時までです。 | Shichiji kara kuji made desu. | From seven to nine.
A: Wi-Fiのパスワードは何ですか。 | Waifai no pasuwādo wa nan desu ka? | What's the Wi-Fipassword?
B: 鍵の紙に書いてあります。 | Kagi no kami ni kaite arimasu. | It's written on the key card.
` }, `
部屋の鍵がありません。 | Heya no kagi ga arimasen. | I don't have my room key.
チェックアウトは何時ですか。 | Chekkuauto wa nanji desu ka? | What time is check-out?
タオルをください。 | Taoru o kudasai. | A towel, please.
部屋の電気が動きません。 | Heya no denki ga ugokimasen. | The light in my room doesn't work.
`);

  U('ordering-food', 'A1', 'Ordering food', `
the menu, please | メニューをお願いします | menyū o onegai shimasu
an English menu | 英語のメニュー | eigo no menyū
what do you recommend? | おすすめは何ですか | osusume wa nan desu ka | 何ですか=nan desu ka
this, please (pointing) | これをお願いします | kore o onegai shimasu
one more, please | もう一つお願いします | mō hitotsu onegai shimasu | お願いします=onegai shimasu
how many people? | 何名様ですか | nanmei-sama desu ka | | Restaurants ask this as you come in. Answer with your fingers, or: futari desu, two people.
two people | 二人です | futari desu
one person | 一人です | hitori desu
excuse me! (calling staff) | すみません | sumimasen
the bill, please | お会計お願いします | okaikei onegai shimasu
I can't eat meat | 肉が食べられません | niku ga taberaremasen | 食べられません=taberaremasen
no wasabi, please | わさび抜きでお願いします | wasabi nuki de onegai shimasu | お願いします=onegai shimasu
`, { scene: 'At a small restaurant with a friend.', you: 'the customer', lines: `
B: いらっしゃいませ。何名様ですか。 | Irasshaimase. Nanmei-sama desu ka? | Welcome. How many people?
A: 二人です。 | Futari desu. | Two.
B: こちらへどうぞ。 | Kochira e dōzo. | This way, please.
A: すみません、英語のメニューはありますか。 | Sumimasen, eigo no menyū wa arimasu ka? | Excuse me, do you have an English menu?
B: はい、どうぞ。 | Hai, dōzo. | Yes, here you are.
A: おすすめは何ですか。 | Osusume wa nan desu ka? | What do you recommend?
B: 天ぷら定食です。 | Tenpura teishoku desu. | The tempura set meal.
A: じゃあ、それを二つお願いします。 | Jā, sore o futatsu onegai shimasu. | Then two of those, please.
` }, `
ビールを一つお願いします。 | Bīru o hitotsu onegai shimasu. | One beer, please.
三人です。 | Sannin desu. | Three people.
魚が食べられません。 | Sakana ga taberaremasen. | I can't eat fish.
お水をもう一つお願いします。 | Omizu o mō hitotsu onegai shimasu. | One more water, please.
英語のメニューはありません。 | Eigo no menyū wa arimasen. | There is no English menu.
`);

  U('at-the-table', 'A1', 'At the table', `
let's eat (said before eating) | いただきます | itadakimasu | | Everyone says itadakimasu before eating, a thank you for the food.
thank you for the meal (after eating) | ごちそうさまでした | gochisōsama deshita
delicious | おいしいです | oishii desu
it's very delicious | とてもおいしいです | totemo oishii desu
spicy | 辛いです | karai desu
sweet | 甘いです | amai desu
I'm full | おなかがいっぱいです | onaka ga ippai desu | いっぱいです=ippai desu
I'm hungry | おなかがすきました | onaka ga sukimashita | すきました=sukimashita
I'm thirsty | のどがかわきました | nodo ga kawakimashita
chopsticks | お箸 | ohashi
a spoon | スプーン | supūn
cheers! | 乾杯 | kanpai
`, { scene: 'Dinner at a Japanese friend\'s home.', you: 'the guest', lines: `
B: どうぞ、食べてください。 | Dōzo, tabete kudasai. | Please, eat.
A: いただきます。 | Itadakimasu. | Let's eat. Thank you for this.
B: どうですか。 | Dō desu ka? | How is it?
A: とてもおいしいです。 | Totemo oishii desu. | It's very delicious.
B: 辛いですか。 | Karai desu ka? | Is it spicy?
A: いいえ、大丈夫です。 | Iie, daijōbu desu. | No, it's fine.
B: もっとどうぞ。 | Motto dōzo. | Have some more.
A: ありがとうございます。でも、おなかがいっぱいです。 | Arigatō gozaimasu. Demo, onaka ga ippai desu. | Thank you, but I'm full.
A: ごちそうさまでした。 | Gochisōsama deshita. | Thank you for the meal.
` }, `
このケーキはとても甘いです。 | Kono kēki wa totemo amai desu. | This cake is very sweet.
これは辛くないです。 | Kore wa karakunai desu. | This isn't spicy.
おなかがすきましたか。 | Onaka ga sukimashita ka? | Are you hungry?
スプーンをください。 | Supūn o kudasai. | A spoon, please.
`);

  U('groceries', 'A1', 'Food and groceries', `
meat | 肉 | niku
fish | 魚 | sakana
vegetables | 野菜 | yasai
fruit | 果物 | kudamono
eggs | 卵 | tamago
milk | 牛乳 | gyūnyū
rice (uncooked) | お米 | okome
bread | パン | pan
chicken | 鶏肉 | toriniku
pork | 豚肉 | butaniku
where is the milk? | 牛乳はどこにありますか | gyūnyū wa doko ni arimasu ka | ありますか=arimasu ka ; どこにありますか=doko ni arimasu ka
I'm vegetarian | ベジタリアンです | bejitarian desu
does this have meat in it? | これは肉が入っていますか | kore wa niku ga haitte imasu ka | 入っていますか=haitte imasu ka
`, { scene: 'At a supermarket.', you: 'the shopper', lines: `
A: すみません、卵はどこにありますか。 | Sumimasen, tamago wa doko ni arimasu ka? | Excuse me, where are the eggs?
B: 牛乳の横です。 | Gyūnyū no yoko desu. | Next to the milk.
A: ありがとうございます。それから、このお弁当は肉が入っていますか。 | Arigatō gozaimasu. Sore kara, kono obentō wa niku ga haitte imasu ka? | Thank you. And does this lunch box have meat in it?
B: はい、鶏肉が入っています。 | Hai, toriniku ga haitte imasu. | Yes, it has chicken.
A: 魚のお弁当はありますか。 | Sakana no obentō wa arimasu ka? | Is there a fish lunch box?
B: こちらです。 | Kochira desu. | Here it is.
` }, `
野菜を買いたいです。 | Yasai o kaitai desu. | I want to buy vegetables.
果物はどこにありますか。 | Kudamono wa doko ni arimasu ka? | Where is the fruit?
これは豚肉が入っていますか。 | Kore wa butaniku ga haitte imasu ka? | Does this have pork in it?
卵と牛乳を買いました。 | Tamago to gyūnyū o kaimashita. | I bought eggs and milk.
`);

  U('clothes', 'A1', 'Clothes and colours', `
clothes | 服 | fuku
big | 大きいです | ōkii desu
small | 小さいです | chiisai desu
a bigger one | もっと大きいの | motto ōkii no
a different colour | ほかの色 | hoka no iro
red | 赤 | aka
blue | 青 | ao
white | 白 | shiro
black | 黒 | kuro
size | サイズ | saizu
it's a little small | ちょっと小さいです | chotto chiisai desu
do you have it in black? | 黒はありますか | kuro wa arimasu ka
shoes | 靴 | kutsu
`, { scene: 'Buying a jacket in a department store.', you: 'the shopper', lines: `
A: すみません、これを試着してもいいですか。 | Sumimasen, kore o shichaku shite mo ii desu ka? | Excuse me, may I try this on?
B: はい、どうぞ。 | Hai, dōzo. | Yes, go ahead.
A: ちょっと小さいです。 | Chotto chiisai desu. | It's a little small.
A: もっと大きいのはありますか。 | Motto ōkii no wa arimasu ka? | Do you have a bigger one?
B: はい、こちらです。 | Hai, kochira desu. | Yes, here.
A: 黒はありますか。 | Kuro wa arimasu ka? | Do you have it in black?
B: すみません、白と青だけです。 | Sumimasen, shiro to ao dake desu. | Sorry, only white and blue.
A: じゃあ、青にします。 | Jā, ao ni shimasu. | Then I'll take the blue.
` }, `
赤い靴が欲しいです。 | Akai kutsu ga hoshii desu. | I want red shoes.
この服は大きいです。 | Kono fuku wa ōkii desu. | These clothes are big.
白はありますか。 | Shiro wa arimasu ka? | Do you have it in white?
ほかのサイズはありますか。 | Hoka no saizu wa arimasu ka? | Do you have another size?
`);

  U('describing-things', 'A1', 'Describing things', `
it's not expensive | 高くないです | takaku nai desu | | An i adjective changes i to ku nai for not: takai, takaku nai.
it's not quiet | 静かじゃないです | shizuka ja nai desu | | A na adjective adds ja nai: shizuka, shizuka ja nai.
it wasn't good | よくなかったです | yoku nakatta desu
it's not very good | あまりよくないです | amari yoku nai desu | | Ii, good, is irregular: yoku nai, not good.
cheap and delicious | 安くておいしいです | yasukute oishii desu | おいしいです=oishii desu
quiet and pretty | 静かできれいです | shizuka de kirei desu | きれいです=kirei desu
what kind of …? | どんな… | donna …
interesting | 面白いです | omoshiroi desu
boring | つまらないです | tsumaranai desu
heavy | 重いです | omoi desu
light | 軽いです | karui desu
easy to understand | わかりやすいです | wakariyasui desu
`, { scene: 'Asking a friend about a new café.', you: 'the friend', lines: `
A: 新しいカフェはどんなところですか。 | Atarashii kafe wa donna tokoro desu ka? | What's the new café like?
B: 静かできれいです。 | Shizuka de kirei desu. | Quiet and pretty.
A: 高いですか。 | Takai desu ka? | Is it expensive?
B: いいえ、高くないです。安くておいしいです。 | Iie, takaku nai desu. Yasukute oishii desu. | No, it isn't. It's cheap and good.
A: コーヒーはどうですか。 | Kōhī wa dō desu ka? | How's the coffee?
B: あまりよくないです。でも、ケーキはおいしいです。 | Amari yoku nai desu. Demo, kēki wa oishii desu. | Not very good. But the cake is delicious.
` }, `
この本は面白くないです。 | Kono hon wa omoshiroku nai desu. | This book isn't interesting.
ホテルは静かじゃなかったです。 | Hoteru wa shizuka ja nakatta desu. | The hotel wasn't quiet.
このかばんは軽くて便利です。 | Kono kaban wa karukute benri desu. | This bag is light and handy.
昨日の映画はつまらなかったです。 | Kinō no eiga wa tsumaranakatta desu. | Yesterday's film was boring.
`);

  U('about-you', 'A1', 'About you', `
I | 私 | watashi
I'm … (name) | 私は…です | watashi wa … desu
I'm American | アメリカ人です | amerikajin desu | | Add jin to a country to say a person from there: Igirisu, Igirisujin.
I'm from America | アメリカから来ました | amerika kara kimashita | 来ました=kimashita
where are you from? | どちらから来ましたか | dochira kara kimashita ka | 来ましたか=kimashita ka
what's your name? | お名前は何ですか | onamae wa nan desu ka | 何ですか=nan desu ka
what do you do (for work)? | お仕事は何ですか | oshigoto wa nan desu ka
I'm a teacher | 教師です | kyōshi desu
I'm a student | 学生です | gakusei desu
I live in Tokyo | 東京に住んでいます | tōkyō ni sunde imasu | 住んでいます=sunde imasu
how old are you? | 何歳ですか | nansai desu ka
I'm thirty | 三十歳です | sanjussai desu
`, { scene: 'Chatting with someone at a church lunch.', you: 'the visitor', lines: `
B: お名前は何ですか。 | Onamae wa nan desu ka? | What's your name?
A: 私はマットです。 | Watashi wa Matto desu. | I'm Matt.
B: どちらから来ましたか。 | Dochira kara kimashita ka? | Where are you from?
A: アメリカから来ました。 | Amerika kara kimashita. | I'm from America.
B: お仕事は何ですか。 | Oshigoto wa nan desu ka? | What do you do?
A: 弁護士です。 | Bengoshi desu. | I'm a lawyer.
B: そうですか。日本に住んでいますか。 | Sō desu ka. Nihon ni sunde imasu ka? | I see. Do you live in Japan?
A: いいえ、旅行です。 | Iie, ryokō desu. | No, I'm travelling.
` }, `
私は学生です。 | Watashi wa gakusei desu. | I'm a student.
イギリスから来ました。 | Igirisu kara kimashita. | I'm from Britain.
大阪に住んでいます。 | Ōsaka ni sunde imasu. | I live in Osaka.
私はカナダ人です。 | Watashi wa kanadajin desu. | I'm Canadian.
二十五歳です。 | Nijūgosai desu. | I'm twenty-five.
`);

  U('family', 'A1', 'Family', `
family | 家族 | kazoku
my father | 父 | chichi | | Your own family members have plain names; other people's get polite ones. My father is chichi, your father is otōsan.
my mother | 母 | haha
your father, someone's father | お父さん | otōsan
your mother, someone's mother | お母さん | okāsan
my older brother | 兄 | ani
my older sister | 姉 | ane
my younger brother | 弟 | otōto
my younger sister | 妹 | imōto
my husband | 夫 | otto
my wife | 妻 | tsuma
child, children | 子ども | kodomo
I have two children | 子どもが二人います | kodomo ga futari imasu | 二人います=futari imasu | For people and animals, there is is imasu. For things, arimasu.
`, { scene: 'Showing photos of your family to a new friend.', you: 'the friend', lines: `
B: これはご家族ですか。 | Kore wa gokazoku desu ka? | Is this your family?
A: はい、これは妻です。 | Hai, kore wa tsuma desu. | Yes, this is my wife.
B: お子さんはいますか。 | Okosan wa imasu ka? | Do you have children?
A: はい、子どもが二人います。 | Hai, kodomo ga futari imasu. | Yes, I have two children.
A: 息子と娘です。 | Musuko to musume desu. | A son and a daughter.
B: かわいいですね。 | Kawaii desu ne. | They're cute.
A: ありがとうございます。ご兄弟はいますか。 | Arigatō gozaimasu. Gokyōdai wa imasu ka? | Thank you. Do you have brothers and sisters?
B: 姉が一人います。 | Ane ga hitori imasu. | I have one older sister.
` }, `
兄が二人います。 | Ani ga futari imasu. | I have two older brothers.
妹は学生です。 | Imōto wa gakusei desu. | My younger sister is a student.
父は東京に住んでいます。 | Chichi wa Tōkyō ni sunde imasu. | My father lives in Tokyo.
子どもがいません。 | Kodomo ga imasen. | I don't have children.
お母さんはお元気ですか。 | Okāsan wa ogenki desu ka? | How is your mother?
`);

  U('friends', 'A1', 'Friends', `
friend | 友だち | tomodachi
together | 一緒に | issho ni
let's go together | 一緒に行きましょう | issho ni ikimashō | 行きましょう=ikimashō
are you free? | 暇ですか | hima desu ka
are you busy? | 忙しいですか | isogashii desu ka
shall we exchange LINE? | LINEを交換しませんか | rain o kōkan shimasen ka | 交換しませんか=kōkan shimasen ka | Line is the messaging app almost everyone in Japan uses.
please contact me | 連絡してください | renraku shite kudasai | してください=shite kudasai
it was fun | 楽しかったです | tanoshikatta desu
let's meet again | また会いましょう | mata aimashō
my friend (when introducing) | 友だちの… | tomodachi no …
see you tomorrow | また明日 | mata ashita
`, { scene: 'Saying goodbye after an evening out.', you: 'the friend', lines: `
A: 今日は楽しかったです。 | Kyō wa tanoshikatta desu. | Today was fun.
B: 私も楽しかったです。 | Watashi mo tanoshikatta desu. | I had fun too.
A: LINEを交換しませんか。 | Rain o kōkan shimasen ka? | Shall we exchange Line?
B: いいですよ。 | Ii desu yo. | Sure.
B: 来週は暇ですか。 | Raishū wa hima desu ka? | Are you free next week?
A: はい、土曜日は暇です。 | Hai, doyōbi wa hima desu. | Yes, I'm free on Saturday.
B: じゃあ、また会いましょう。 | Jā, mata aimashō. | Then let's meet again.
A: はい、連絡してください。 | Hai, renraku shite kudasai. | Yes, get in touch.
` }, `
明日は忙しいです。 | Ashita wa isogashii desu. | I'm busy tomorrow.
友だちと一緒に行きます。 | Tomodachi to issho ni ikimasu. | I'm going with a friend.
今日は暇ですか。 | Kyō wa hima desu ka? | Are you free today?
また来週会いましょう。 | Mata raishū aimashō. | Let's meet again next week.
`);

  U('small-talk', 'A1', 'Small talk', `
nice weather, isn't it? | いい天気ですね | ii tenki desu ne | | Ne at the end asks for agreement, like isn't it. Japanese uses it all the time.
is this your first time in Japan? | 日本は初めてですか | nihon wa hajimete desu ka | 初めてですか=hajimete desu ka
it's my first time | 初めてです | hajimete desu
it's my second time | 二回目です | nikaime desu
what are your hobbies? | 趣味は何ですか | shumi wa nan desu ka
I like … | …が好きです | … ga suki desu
I like Japanese food | 日本の料理が好きです | nihon no ryōri ga suki desu | 好きです=suki desu ; 料理が好きです=ryōri ga suki desu
I don't really like it | あまり好きじゃないです | amari suki ja nai desu | 好きじゃないです=suki ja nai desu
your Japanese is good | 日本語が上手ですね | nihongo ga jōzu desu ne | 上手ですね=jōzu desu ne
not at all, not yet | いいえ、まだまだです | iie, mada mada desu | | The polite answer to a compliment: still far from it.
how long have you been in Japan? | 日本は長いですか | nihon wa nagai desu ka
`, { scene: 'Waiting for a bus with a friendly stranger.', you: 'the visitor', lines: `
B: いい天気ですね。 | Ii tenki desu ne. | Nice weather, isn't it?
A: そうですね。 | Sō desu ne. | It is.
B: 日本は初めてですか。 | Nihon wa hajimete desu ka? | Is this your first time in Japan?
A: いいえ、二回目です。 | Iie, nikaime desu. | No, my second.
B: 日本語が上手ですね。 | Nihongo ga jōzu desu ne. | Your Japanese is good.
A: いいえ、まだまだです。 | Iie, mada mada desu. | Oh no, not yet.
B: 日本の料理は好きですか。 | Nihon no ryōri wa suki desu ka? | Do you like Japanese food?
A: はい、大好きです。ラーメンが好きです。 | Hai, daisuki desu. Rāmen ga suki desu. | Yes, I love it. I like ramen.
` }, `
すしが好きです。 | Sushi ga suki desu. | I like sushi.
日本は三回目です。 | Nihon wa sankaime desu. | It's my third time in Japan.
英語が上手ですね。 | Eigo ga jōzu desu ne. | Your English is good.
コーヒーはあまり好きじゃないです。 | Kōhī wa amari suki ja nai desu. | I don't really like coffee.
趣味は音楽です。 | Shumi wa ongaku desu. | My hobby is music.
`);

  U('reactions', 'A1', 'Reactions', `
that's right; I see | そうですね | sō desu ne
is that so? I see | そうですか | sō desu ka
really? | 本当ですか | hontō desu ka
amazing! | すごい | sugoi
that's good; I'm glad | よかったです | yokatta desu
that's a shame | 残念です | zannen desu
it's okay; no problem | 大丈夫です | daijōbu desu
congratulations | おめでとうございます | omedetō gozaimasu
that's hard; that must be tough | 大変ですね | taihen desu ne
I don't know | わかりません | wakarimasen
I'm not sure | ちょっとわかりません | chotto wakarimasen
good idea | いいですね | ii desu ne
`, { scene: 'A friend tells you their news.', you: 'the friend', lines: `
B: 来月、結婚します。 | Raigetsu, kekkon shimasu. | I'm getting married next month.
A: 本当ですか。おめでとうございます。 | Hontō desu ka? Omedetō gozaimasu. | Really? Congratulations!
B: ありがとうございます。でも、忙しいです。 | Arigatō gozaimasu. Demo, isogashii desu. | Thank you. But I'm busy.
A: 大変ですね。 | Taihen desu ne. | That must be hard.
B: 新婚旅行はハワイです。 | Shinkon ryokō wa Hawai desu. | Our honeymoon is in Hawaii.
A: すごい。いいですね。 | Sugoi. Ii desu ne. | Wow. That's great.
` }, `
それは残念ですね。 | Sore wa zannen desu ne. | That's a shame.
お誕生日おめでとうございます。 | Otanjōbi omedetō gozaimasu. | Happy birthday.
本当に大丈夫ですか。 | Hontō ni daijōbu desu ka? | Are you really okay?
それはよかったですね。 | Sore wa yokatta desu ne. | I'm glad to hear that.
`);

  U('feelings', 'A1', 'Feelings', `
happy, glad | うれしいです | ureshii desu
fun, enjoyable | 楽しいです | tanoshii desu
I'm tired | 疲れました | tsukaremashita
I'm sleepy | 眠いです | nemui desu
sad | 悲しいです | kanashii desu
I'm worried | 心配です | shinpai desu
I'm bored | 退屈です | taikutsu desu
I'm nervous | 緊張しています | kinchō shite imasu
I'm happy to meet you | 会えてうれしいです | aete ureshii desu
how are you feeling? | 気分はどうですか | kibun wa dō desu ka | どうですか=dō desu ka
very | とても | totemo
a little | 少し | sukoshi
`, { scene: 'Meeting a friend at the end of a long day.', you: 'the friend', lines: `
B: 元気ですか。 | Genki desu ka? | How are you?
A: ちょっと疲れました。 | Chotto tsukaremashita. | I'm a little tired.
B: 大丈夫ですか。 | Daijōbu desu ka? | Are you okay?
A: はい、大丈夫です。でも、眠いです。 | Hai, daijōbu desu. Demo, nemui desu. | Yes, I'm okay. But I'm sleepy.
B: 今日は楽しかったですか。 | Kyō wa tanoshikatta desu ka? | Was today fun?
A: はい、とても楽しかったです。 | Hai, totemo tanoshikatta desu. | Yes, a lot of fun.
A: 会えてうれしいです。 | Aete ureshii desu. | I'm happy to see you.
` }, `
とても悲しいです。 | Totemo kanashii desu. | I'm very sad.
少し心配です。 | Sukoshi shinpai desu. | I'm a little worried.
今日は楽しいです。 | Kyō wa tanoshii desu. | Today is fun.
疲れましたか。 | Tsukaremashita ka? | Are you tired?
`);

  U('days-times', 'A1', 'Days', `
today | 今日 | kyō
tomorrow | 明日 | ashita
yesterday | 昨日 | kinō
Monday | 月曜日 | getsuyōbi
Tuesday | 火曜日 | kayōbi
Wednesday | 水曜日 | suiyōbi
Thursday | 木曜日 | mokuyōbi
Friday | 金曜日 | kin'yōbi
Saturday | 土曜日 | doyōbi
Sunday | 日曜日 | nichiyōbi
the weekend | 週末 | shūmatsu
what day is it today? | 今日は何曜日ですか | kyō wa nan'yōbi desu ka | 何曜日ですか=nan'yōbi desu ka
next week | 来週 | raishū
last week | 先週 | senshū
`, { scene: 'Planning a visit with a friend.', you: 'the friend', lines: `
B: 今日は何曜日ですか。 | Kyō wa nan'yōbi desu ka? | What day is it today?
A: 水曜日です。 | Suiyōbi desu. | Wednesday.
B: 週末は暇ですか。 | Shūmatsu wa hima desu ka? | Are you free this weekend?
A: 土曜日は忙しいです。 | Doyōbi wa isogashii desu. | I'm busy on Saturday.
A: 日曜日は教会に行きます。 | Nichiyōbi wa kyōkai ni ikimasu. | On Sunday I go to church.
B: じゃあ、来週の月曜日はどうですか。 | Jā, raishū no getsuyōbi wa dō desu ka? | Then how about next Monday?
A: いいですよ。 | Ii desu yo. | Sounds good.
` }, `
明日は金曜日です。 | Ashita wa kin'yōbi desu. | Tomorrow is Friday.
昨日は日曜日でした。 | Kinō wa nichiyōbi deshita. | Yesterday was Sunday.
来週の火曜日は忙しいです。 | Raishū no kayōbi wa isogashii desu. | I'm busy next Tuesday.
木曜日に行きます。 | Mokuyōbi ni ikimasu. | I'm going on Thursday.
`);

  U('telling-time', 'A1', 'Telling the time', `
what time is it? | 今、何時ですか | ima, nanji desu ka
one o'clock | 一時 | ichiji
four o'clock | 四時 | yoji | | Four o'clock is yoji, seven is shichiji, and nine is kuji.
seven o'clock | 七時 | shichiji
nine o'clock | 九時 | kuji
half past | 半 | han
half past three | 三時半 | sanji han
ten minutes | 十分 | juppun
in the morning, a.m. | 午前 | gozen
in the afternoon, p.m. | 午後 | gogo
from … to … | …から…まで | … kara … made
what time does it start? | 何時からですか | nanji kara desu ka
it's late | 遅いです | osoi desu
`, { scene: 'Checking the time of a meeting.', you: 'the visitor', lines: `
A: すみません、今、何時ですか。 | Sumimasen, ima, nanji desu ka? | Excuse me, what time is it now?
B: 二時十五分です。 | Niji jūgofun desu. | It's 2:15.
A: 会議は何時からですか。 | Kaigi wa nanji kara desu ka? | What time does the meeting start?
B: 三時半からです。 | Sanji han kara desu. | From half past three.
A: 何時までですか。 | Nanji made desu ka? | Until what time?
B: 五時までです。 | Goji made desu. | Until five.
A: わかりました。ありがとうございます。 | Wakarimashita. Arigatō gozaimasu. | Got it. Thank you.
` }, `
今、四時です。 | Ima, yoji desu. | It's four o'clock now.
九時から五時までです。 | Kuji kara goji made desu. | It's from nine to five.
午後七時半です。 | Gogo shichiji han desu. | It's 7:30 p.m.
十時からです。 | Jūji kara desu. | It starts at ten.
午前六時に起きます。 | Gozen rokuji ni okimasu. | I get up at 6 a.m.
`);

  U('dates', 'A1', 'Dates and seasons', `
January | 一月 | ichigatsu | | Months are numbers with gatsu: ichigatsu, nigatsu. April is shigatsu, July shichigatsu, September kugatsu.
April | 四月 | shigatsu
what month? | 何月 | nangatsu
the first (of the month) | 一日 | tsuitachi | | The first ten days have their own names: tsuitachi, futsuka, mikka, yokka, itsuka, muika, nanoka, yōka, kokonoka, tōka.
the second | 二日 | futsuka
the third | 三日 | mikka
the tenth | 十日 | tōka
the twentieth | 二十日 | hatsuka
what's the date today? | 今日は何月何日ですか | kyō wa nangatsu nannichi desu ka | 何日ですか=nannichi desu ka ; 何月何日ですか=nangatsu nannichi desu ka
when is your birthday? | 誕生日はいつですか | tanjōbi wa itsu desu ka | いつですか=itsu desu ka
spring | 春 | haru
summer | 夏 | natsu
autumn | 秋 | aki
winter | 冬 | fuyu
New Year | お正月 | oshōgatsu
`, { scene: 'Talking about birthdays and holidays.', you: 'the friend', lines: `
B: 誕生日はいつですか。 | Tanjōbi wa itsu desu ka? | When is your birthday?
A: 五月十日です。 | Gogatsu tōka desu. | May the tenth.
B: もうすぐですね。 | Mō sugu desu ne. | That's soon.
A: はい。あなたの誕生日は？ | Hai. Anata no tanjōbi wa? | Yes. And your birthday?
B: 十二月二十日です。冬です。 | Jūnigatsu hatsuka desu. Fuyu desu. | December the twentieth. In winter.
A: クリスマスの前ですね。 | Kurisumasu no mae desu ne. | Just before Christmas.
B: はい。お正月は家族と過ごします。 | Hai. Oshōgatsu wa kazoku to sugoshimasu. | Yes. I spend New Year with my family.
` }, `
今日は三月三日です。 | Kyō wa sangatsu mikka desu. | Today is March the third.
私の誕生日は八月です。 | Watashi no tanjōbi wa hachigatsu desu. | My birthday is in August.
春が一番好きです。 | Haru ga ichiban suki desu. | I like spring best.
七月二十日に日本に行きます。 | Shichigatsu hatsuka ni Nihon ni ikimasu. | I'm going to Japan on July the twentieth.
冬は寒いです。 | Fuyu wa samui desu. | Winter is cold.
`);

  U('weather', 'A1', 'Weather', `
it's hot | 暑いです | atsui desu
it's cold | 寒いです | samui desu
it's warm | 暖かいです | atatakai desu
it's cool | 涼しいです | suzushii desu
rain | 雨 | ame
it's raining | 雨が降っています | ame ga futte imasu | 降っています=futte imasu
snow | 雪 | yuki
sunny | 晴れ | hare
cloudy | 曇り | kumori
the weather forecast | 天気予報 | tenki yohō
an umbrella | 傘 | kasa
it's hot today, isn't it? | 今日は暑いですね | kyō wa atsui desu ne | 暑いですね=atsui desu ne
`, { scene: 'Leaving the house on a grey morning.', you: 'the guest', lines: `
B: 今日は寒いですね。 | Kyō wa samui desu ne. | It's cold today, isn't it?
A: そうですね。雨ですか。 | Sō desu ne. Ame desu ka? | It is. Is it going to rain?
B: 天気予報は午後から雨です。 | Tenki yohō wa gogo kara ame desu. | The forecast says rain from the afternoon.
A: 傘がありません。 | Kasa ga arimasen. | I don't have an umbrella.
B: この傘をどうぞ。 | Kono kasa o dōzo. | Take this umbrella.
A: ありがとうございます。 | Arigatō gozaimasu. | Thank you.
` }, `
明日は雪です。 | Ashita wa yuki desu. | It will snow tomorrow.
今日は晴れです。 | Kyō wa hare desu. | It's sunny today.
東京は暑いですね。 | Tōkyō wa atsui desu ne. | Tokyo is hot, isn't it?
雨が降っていますか。 | Ame ga futte imasu ka? | Is it raining?
`);

  U('health', 'A1', 'Health', `
I feel sick | 気分が悪いです | kibun ga warui desu | 悪いです=warui desu
I have a headache | 頭が痛いです | atama ga itai desu | 痛いです=itai desu
my stomach hurts | おなかが痛いです | onaka ga itai desu
I have a fever | 熱があります | netsu ga arimasu
I have a cold | 風邪をひきました | kaze o hikimashita
medicine | 薬 | kusuri
a doctor | 医者 | isha
please call an ambulance | 救急車を呼んでください | kyūkyūsha o yonde kudasai | 呼んでください=yonde kudasai
I'm allergic to … | …のアレルギーがあります | … no arerugī ga arimasu
it hurts here | ここが痛いです | koko ga itai desu
take care of yourself | お大事に | odaiji ni
get some rest | 休んでください | yasunde kudasai
`, { scene: 'At a pharmacy, feeling unwell.', you: 'the customer', lines: `
A: すみません、風邪をひきました。 | Sumimasen, kaze o hikimashita. | Excuse me, I've caught a cold.
B: 熱がありますか。 | Netsu ga arimasu ka? | Do you have a fever?
A: はい、少しあります。頭も痛いです。 | Hai, sukoshi arimasu. Atama mo itai desu. | Yes, a little. My head hurts too.
B: この薬はどうですか。 | Kono kusuri wa dō desu ka? | How about this medicine?
A: 一日何回飲みますか。 | Ichinichi nankai nomimasu ka? | How many times a day do I take it?
B: 三回です。食事の後に飲んでください。 | Sankai desu. Shokuji no ato ni nonde kudasai. | Three times. Take it after meals.
B: お大事に。 | Odaiji ni. | Take care.
` }, `
おなかが痛いです。 | Onaka ga itai desu. | My stomach hurts.
医者を呼んでください。 | Isha o yonde kudasai. | Please call a doctor.
卵のアレルギーがあります。 | Tamago no arerugī ga arimasu. | I'm allergic to eggs.
今日は休んでください。 | Kyō wa yasunde kudasai. | Please rest today.
熱がありません。 | Netsu ga arimasen. | I don't have a fever.
`);

  U('phone', 'A1', 'On the phone', `
hello (on the phone) | もしもし | moshi moshi
this is … speaking | …です | … desu
phone number | 電話番号 | denwa bangō
I'll call again | また電話します | mata denwa shimasu | 電話します=denwa shimasu
could you say that again? | もう一度言ってください | mō ichido itte kudasai | 言ってください=itte kudasai
I can't hear you | よく聞こえません | yoku kikoemasen
is … there? | …さんはいますか | … san wa imasu ka
a message | メッセージ | messēji
please call me | 電話してください | denwa shite kudasai
the battery is dying | 電池がなくなりそうです | denchi ga nakunarisō desu
sorry, wrong number | すみません、間違えました | sumimasen, machigaemashita
`, { scene: 'Phoning a friend from a noisy street.', you: 'the caller', lines: `
B: もしもし。 | Moshi moshi. | Hello?
A: もしもし、マットです。 | Moshi moshi, Matto desu. | Hello, it's Matt.
B: すみません、よく聞こえません。 | Sumimasen, yoku kikoemasen. | Sorry, I can't hear you well.
A: マットです。今、駅にいます。 | Matto desu. Ima, eki ni imasu. | It's Matt. I'm at the station now.
B: ああ、わかりました。 | Ā, wakarimashita. | Ah, got it.
A: 電池がなくなりそうです。また電話します。 | Denchi ga nakunarisō desu. Mata denwa shimasu. | My battery is dying. I'll call again.
B: はい、じゃあ、また。 | Hai, jā, mata. | Okay, talk later.
` }, `
田中さんはいますか。 | Tanaka-san wa imasu ka? | Is Tanaka-san there?
明日電話してください。 | Ashita denwa shite kudasai. | Please call me tomorrow.
電話番号は何番ですか。 | Denwa bangō wa nanban desu ka? | What's the phone number?
メッセージをください。 | Messēji o kudasai. | Send me a message, please.
`);

  U('culture', 'A1', 'Temples, shrines and manners', `
a Buddhist temple | お寺 | otera
a Shinto shrine | 神社 | jinja
please take off your shoes | 靴を脱いでください | kutsu o nuide kudasai | 脱いでください=nuide kudasai
may I take a photo? | 写真を撮ってもいいですか | shashin o totte mo ii desu ka
photos are not allowed | 写真は禁止です | shashin wa kinshi desu
a bow | お辞儀 | ojigi
a hot spring | 温泉 | onsen
a souvenir | お土産 | omiyage | | Bringing omiyage, a small gift, from your trip is expected in Japan.
this is a small gift for you | つまらないものですが | tsumaranai mono desu ga | | Literally it's a boring thing, but. A humble way to hand over a gift.
it's beautiful | きれいです | kirei desu
quiet, please | 静かにしてください | shizuka ni shite kudasai
is it all right to come in? | 入ってもいいですか | haitte mo ii desu ka
`, { scene: 'Visiting a famous temple in Kyoto.', you: 'the visitor', lines: `
A: すみません、入ってもいいですか。 | Sumimasen, haitte mo ii desu ka? | Excuse me, may I come in?
B: はい、靴を脱いでください。 | Hai, kutsu o nuide kudasai. | Yes, please take off your shoes.
A: 写真を撮ってもいいですか。 | Shashin o totte mo ii desu ka? | May I take photos?
B: 中は写真は禁止です。外はいいですよ。 | Naka wa shashin wa kinshi desu. Soto wa ii desu yo. | No photos inside. Outside is fine.
A: わかりました。きれいですね。 | Wakarimashita. Kirei desu ne. | I understand. It's beautiful.
B: 千年前のお寺です。 | Sennen mae no otera desu. | The temple is a thousand years old.
A: すごいですね。 | Sugoi desu ne. | That's amazing.
` }, `
ここは神社ですか。 | Koko wa jinja desu ka? | Is this a shrine?
お土産を買いたいです。 | Omiyage o kaitai desu. | I want to buy souvenirs.
温泉に行きたいです。 | Onsen ni ikitai desu. | I want to go to a hot spring.
ここで靴を脱いでください。 | Koko de kutsu o nuide kudasai. | Please take off your shoes here.
`);

  U('faith', 'A1', 'Faith', `
God | 神様 | kamisama
Jesus | イエス様 | iesu-sama
the Bible | 聖書 | seisho
a church | 教会 | kyōkai
a worship service | 礼拝 | reihai
a pastor | 牧師 | bokushi
to pray | 祈ります | inorimasu
may I pray for you? | お祈りしてもいいですか | oinori shite mo ii desu ka | いいですか=ii desu ka ; してもいいですか=shite mo ii desu ka
God loves you | 神様はあなたを愛しています | kamisama wa anata o aishite imasu | 愛しています=aishite imasu ; あなたを愛しています=anata o aishite imasu
God bless you | 神様の祝福がありますように | kamisama no shukufuku ga arimasu yō ni | ありますように=arimasu yō ni ; 祝福がありますように=shukufuku ga arimasu yō ni
I'm a Christian | クリスチャンです | kurisuchan desu
in Jesus' name, amen | イエス様の名前によって祈ります。アーメン | iesu-sama no namae ni yotte inorimasu. āmen | アーメン=āmen ; 祈ります。アーメン=inorimasu. āmen | This is how Japanese prayers usually end.
thank God | 感謝します | kansha shimasu
`, { scene: 'Talking with a new friend after a Bible study.', you: 'the visitor', lines: `
B: 教会は初めてですか。 | Kyōkai wa hajimete desu ka? | Is this your first time at church?
A: いいえ、私はクリスチャンです。 | Iie, watashi wa kurisuchan desu. | No, I'm a Christian.
B: そうですか。私は最近、聖書を読んでいます。 | Sō desu ka. Watashi wa saikin, seisho o yonde imasu. | I see. I've recently been reading the Bible.
A: いいですね。神様はあなたを愛しています。 | Ii desu ne. Kamisama wa anata o aishite imasu. | That's great. God loves you.
B: ありがとうございます。 | Arigatō gozaimasu. | Thank you.
A: お祈りしてもいいですか。 | Oinori shite mo ii desu ka? | May I pray for you?
B: はい、お願いします。 | Hai, onegai shimasu. | Yes, please.
A: 神様の祝福がありますように。 | Kamisama no shukufuku ga arimasu yō ni. | God bless you.
` }, `
日曜日に礼拝があります。 | Nichiyōbi ni reihai ga arimasu. | There is a service on Sunday.
毎日聖書を読みます。 | Mainichi seisho o yomimasu. | I read the Bible every day.
牧師は東京に住んでいます。 | Bokushi wa Tōkyō ni sunde imasu. | The pastor lives in Tokyo.
一緒に祈りましょう。 | Issho ni inorimashō. | Let's pray together.
神様に感謝します。 | Kamisama ni kansha shimasu. | I thank God.
`);

  U('comparing', 'A1', 'Comparing', `
… is bigger than … | …は…より大きいです | … wa … yori ōkii desu
which is better? | どちらがいいですか | dochira ga ii desu ka | いいですか=ii desu ka
this one is better | こちらのほうがいいです | kochira no hō ga ii desu | いいです=ii desu ; ほうがいいです=hō ga ii desu
the most; number one | 一番 | ichiban
the most delicious | 一番おいしいです | ichiban oishii desu
the same | 同じです | onaji desu
different | 違います | chigaimasu | | Chigaimasu also means that's wrong, a polite way to say no.
more | もっと | motto
cheaper | もっと安い | motto yasui
which do you like better, A or B? | AとBとどちらが好きですか | ē to bī to dochira ga suki desu ka | 好きですか=suki desu ka ; どちらが好きですか=dochira ga suki desu ka
both | 両方 | ryōhō
`, { scene: 'Choosing between two rail passes.', you: 'the traveller', lines: `
A: すみません、どちらがいいですか。 | Sumimasen, dochira ga ii desu ka? | Excuse me, which is better?
B: こちらのほうが安いです。 | Kochira no hō ga yasui desu. | This one is cheaper.
A: 時間は同じですか。 | Jikan wa onaji desu ka? | Is the time the same?
B: いいえ、違います。こちらのほうが速いです。 | Iie, chigaimasu. Kochira no hō ga hayai desu. | No. This one is faster.
A: 一番速いのはどれですか。 | Ichiban hayai no wa dore desu ka? | Which is the fastest?
B: 新幹線です。 | Shinkansen desu. | The bullet train.
A: じゃあ、新幹線にします。 | Jā, shinkansen ni shimasu. | Then I'll take the bullet train.
` }, `
東京は大阪より大きいです。 | Tōkyō wa Ōsaka yori ōkii desu. | Tokyo is bigger than Osaka.
これが一番安いです。 | Kore ga ichiban yasui desu. | This one is the cheapest.
二つは同じですか。 | Futatsu wa onaji desu ka? | Are the two the same?
すしとラーメンとどちらが好きですか。 | Sushi to rāmen to dochira ga suki desu ka? | Which do you like better, sushi or ramen?
両方好きです。 | Ryōhō suki desu. | I like both.
`);
})();
