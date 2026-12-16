// Japanese: kanji for the Script tab (after the kana), and the words that use them for the Words tab.
//
// One line per kanji, in the order they are learned:
//   kanji | the reading the voice says (kana) | that reading in romaji | meaning | readings | word | word …
// Readings: on readings in katakana, kun readings in hiragana, the part written in kana in brackets.
// Each word is  word=romaji=meaning.  The first word is the kanji card's example; all of them become
// spoken flashcards in Words, in a unit with the same name as the kanji group.
//
// Levels follow the usual JLPT study lists (N5, then N4); the grouping by theme is this course's own.
// A word may use a kanji from a later group: words are learned by ear first, and Read shows them in
// kanji once they are known.
(() => {
  const GROUPS = [
    ['N5', 'Numbers 1 to 8', `
一|いち|ichi|one|イチ・ひと(つ)|一つ=hitotsu=one thing|一月=ichigatsu=January
二|に|ni|two|ニ・ふた(つ)|二つ=futatsu=two things|二月=nigatsu=February
三|さん|san|three|サン・みっ(つ)|三つ=mittsu=three things|三月=sangatsu=March
四|よん|yon|four|シ・よん・よっ(つ)|四つ=yottsu=four things|四月=shigatsu=April
五|ご|go|five|ゴ・いつ(つ)|五つ=itsutsu=five things|五月=gogatsu=May
六|ろく|roku|six|ロク・むっ(つ)|六つ=muttsu=six things|六月=rokugatsu=June
七|なな|nana|seven|シチ・なな|七つ=nanatsu=seven things|七月=shichigatsu=July
八|はち|hachi|eight|ハチ・やっ(つ)|八つ=yattsu=eight things|八月=hachigatsu=August`],
    ['N5', 'Numbers and money', `
九|きゅう|kyū|nine|キュウ・ク・ここの(つ)|九つ=kokonotsu=nine things|九月=kugatsu=September
十|じゅう|jū|ten|ジュウ・とお|十月=jūgatsu=October|十日=tōka=the tenth of the month; ten days
百|ひゃく|hyaku|hundred|ヒャク|三百=sanbyaku=three hundred|百円=hyakuen=a hundred yen
千|せん|sen|thousand|セン・ち|三千=sanzen=three thousand|千円=sen'en=a thousand yen
万|まん|man|ten thousand|マン|一万円=ichiman'en=ten thousand yen|百万=hyakuman=a million
円|えん|en|yen; circle|エン・まる(い)|五千円=gosen'en=five thousand yen|円い=marui=round
半|はん|han|half|ハン・なか(ば)|半分=hanbun=half|三時半=sanjihan=half past three
分|ふん|fun|minute; part; to understand|フン・ブン・わ(かる)|分かる=wakaru=to understand|五分=gofun=five minutes`],
    ['N5', 'Days of the week', `
日|ひ|hi|day; sun|ニチ・ジツ・ひ・か|日本=Nihon=Japan|日曜日=nichiyōbi=Sunday
月|つき|tsuki|moon; month|ゲツ・ガツ・つき|月曜日=getsuyōbi=Monday|今月=kongetsu=this month
火|ひ|hi|fire|カ・ひ|火曜日=kayōbi=Tuesday|花火=hanabi=fireworks
水|みず|mizu|water|スイ・みず|水曜日=suiyōbi=Wednesday|お水=omizu=water
木|き|ki|tree; wood|モク・ボク・き|木曜日=mokuyōbi=Thursday
金|きん|kin|gold; money|キン・かね|金曜日=kin'yōbi=Friday|お金=okane=money
土|つち|tsuchi|earth, soil|ド・ト・つち|土曜日=doyōbi=Saturday|土地=tochi=land
年|とし|toshi|year|ネン・とし|今年=kotoshi=this year|来年=rainen=next year`],
    ['N5', 'Time', `
時|とき|toki|time; o'clock|ジ・とき|時間=jikan=time; hours|時々=tokidoki=sometimes
間|あいだ|aida|between; interval|カン・ケン・あいだ・ま|一週間=isshūkan=one week|間に合う=ma ni au=to be in time
今|いま|ima|now|コン・いま|今晩=konban=this evening|今週=konshū=this week
午|ご|go|noon|ゴ|午前=gozen=morning, a.m.|午後=gogo=afternoon, p.m.
前|まえ|mae|before; in front|ゼン・まえ|名前=namae=name|前に=mae ni=before; in front
後|あと|ato|after; behind|ゴ・コウ・あと・うし(ろ)|後ろ=ushiro=behind|後で=ato de=later
毎|まい|mai|every|マイ|毎日=mainichi=every day|毎朝=maiasa=every morning
週|しゅう|shū|week|シュウ|来週=raishū=next week|先週=senshū=last week`],
    ['N5', 'People', `
人|ひと|hito|person|ジン・ニン・ひと|日本人=Nihonjin=a Japanese person|三人=sannin=three people
男|おとこ|otoko|man, male|ダン・ナン・おとこ|男の人=otoko no hito=a man|男の子=otoko no ko=a boy
女|おんな|onna|woman, female|ジョ・おんな|女の人=onna no hito=a woman|女の子=onna no ko=a girl
子|こ|ko|child|シ・ス・こ|子ども=kodomo=child
父|ちち|chichi|father|フ・ちち|お父さん=otōsan=father|父=chichi=my father
母|はは|haha|mother|ボ・はは|お母さん=okāsan=mother|母=haha=my mother
友|とも|tomo|friend|ユウ・とも|友だち=tomodachi=friend
名|な|na|name|メイ・ミョウ・な|有名=yūmei=famous`],
    ['N5', 'Position', `
上|うえ|ue|up, above|ジョウ・うえ・あ(がる)|上手=jōzu=good at, skilled|上がる=agaru=to go up
下|した|shita|down, below|カ・ゲ・した・さ(がる)|下手=heta=bad at, unskilled|地下鉄=chikatetsu=subway
中|なか|naka|inside, middle|チュウ・なか|中国=Chūgoku=China|一日中=ichinichijū=all day long
外|そと|soto|outside|ガイ・ゲ・そと・ほか|外国=gaikoku=foreign country|外国人=gaikokujin=foreigner
右|みぎ|migi|right|ウ・ユウ・みぎ|右手=migite=right hand|右がわ=migigawa=the right side
左|ひだり|hidari|left|サ・ひだり|左手=hidarite=left hand|左がわ=hidarigawa=the left side
東|ひがし|higashi|east|トウ・ひがし|東京=Tōkyō=Tokyo|東口=higashiguchi=east exit
西|にし|nishi|west|セイ・サイ・にし|西口=nishiguchi=west exit|関西=Kansai=the Kansai region`],
    ['N5', 'Nature and weather', `
南|みなみ|minami|south|ナン・みなみ|南口=minamiguchi=south exit
北|きた|kita|north|ホク・きた|北口=kitaguchi=north exit|北海道=Hokkaidō=Hokkaido
山|やま|yama|mountain|サン・やま|富士山=Fujisan=Mount Fuji|火山=kazan=volcano
川|かわ|kawa|river|セン・かわ|小川=ogawa=stream
天|てん|ten|heaven, sky|テン・あま|天気=tenki=weather
気|き|ki|spirit, air, feeling|キ・ケ|元気=genki=well, healthy|電気=denki=electricity; a light
雨|あめ|ame|rain|ウ・あめ|大雨=ōame=heavy rain
電|でん|den|electricity|デン|電車=densha=train|電話=denwa=telephone`],
    ['N5', 'Describing things', `
大|おおきい|ōkii|big|ダイ・タイ・おお(きい)|大きい=ōkii=big|大学=daigaku=university
小|ちいさい|chiisai|small|ショウ・ちい(さい)・こ|小さい=chiisai=small|小学校=shōgakkō=elementary school
高|たかい|takai|tall; expensive|コウ・たか(い)|高い=takai=tall; expensive|高校=kōkō=high school
安|やすい|yasui|cheap; calm|アン・やす(い)|安い=yasui=cheap|安心=anshin=peace of mind
新|あたらしい|atarashii|new|シン・あたら(しい)|新しい=atarashii=new|新聞=shinbun=newspaper
古|ふるい|furui|old|コ・ふる(い)|古い=furui=old, of things|中古=chūko=second-hand
長|ながい|nagai|long; chief|チョウ・なが(い)|長い=nagai=long|社長=shachō=company president
白|しろ|shiro|white|ハク・しろ(い)|白い=shiroi=white`],
    ['N5', 'School', `
学|まなぶ|manabu|study, learning|ガク・まな(ぶ)|学生=gakusei=student|学校=gakkō=school
校|こう|kō|school|コウ|高校生=kōkōsei=high-school student
生|せい|sei|life; birth; raw|セイ・ショウ・い(きる)・う(まれる)・なま|先生=sensei=teacher|生まれる=umareru=to be born
先|さき|saki|ahead; before|セン・さき|先月=sengetsu=last month
本|ほん|hon|book; origin|ホン・もと|日本語=Nihongo=Japanese, the language|本屋=hon'ya=bookshop
語|ご|go|language; word|ゴ・かた(る)|英語=eigo=English|中国語=Chūgokugo=Chinese, the language
国|くに|kuni|country|コク・くに|韓国=Kankoku=South Korea|国=kuni=country
何|なに|nani|what|カ・なに・なん|何時=nanji=what time|何曜日=nan'yōbi=what day of the week`],
    ['N5', 'Everyday verbs', `
見|みる|miru|see|ケン・み(る)|見る=miru=to see, to watch|見せる=miseru=to show
聞|きく|kiku|hear; ask|ブン・モン・き(く)|聞く=kiku=to listen; to ask|聞こえる=kikoeru=can be heard
読|よむ|yomu|read|ドク・よ(む)|読む=yomu=to read|読書=dokusho=reading books
書|かく|kaku|write|ショ・か(く)|書く=kaku=to write|辞書=jisho=dictionary
話|はなす|hanasu|speak, talk|ワ・はな(す)・はなし|話す=hanasu=to speak|会話=kaiwa=conversation
食|たべる|taberu|eat|ショク・た(べる)|食べる=taberu=to eat|食事=shokuji=a meal
飲|のむ|nomu|drink|イン・の(む)|飲む=nomu=to drink|飲み物=nomimono=a drink
買|かう|kau|buy|バイ・か(う)|買う=kau=to buy|買い物=kaimono=shopping`],
    ['N5', 'Coming and going', `
行|いく|iku|go|コウ・ギョウ・い(く)・おこな(う)|行く=iku=to go|銀行=ginkō=bank|旅行=ryokō=travel
来|くる|kuru|come|ライ・く(る)|来る=kuru=to come|来月=raigetsu=next month
出|でる|deru|go out; put out|シュツ・で(る)・だ(す)|出る=deru=to go out, to leave|出口=deguchi=exit
入|はいる|hairu|enter; put in|ニュウ・はい(る)・い(れる)|入る=hairu=to enter|入口=iriguchi=entrance
休|やすむ|yasumu|rest|キュウ・やす(む)|休む=yasumu=to rest|休み=yasumi=a day off, a break
立|たつ|tatsu|stand|リツ・た(つ)|立つ=tatsu=to stand
会|あう|au|meet|カイ・あ(う)|会う=au=to meet|会社=kaisha=company
車|くるま|kuruma|car|シャ・くるま|自転車=jitensha=bicycle|車=kuruma=car`],

    ['N4', 'Seasons and times of day', `
春|はる|haru|spring|シュン・はる|春休み=haruyasumi=spring break
夏|なつ|natsu|summer|カ・なつ|夏休み=natsuyasumi=summer holiday
秋|あき|aki|autumn|シュウ・あき|秋=aki=autumn
冬|ふゆ|fuyu|winter|トウ・ふゆ|冬休み=fuyuyasumi=winter holiday
朝|あさ|asa|morning|チョウ・あさ|朝ご飯=asagohan=breakfast|今朝=kesa=this morning
昼|ひる|hiru|noon, daytime|チュウ・ひる|昼ご飯=hirugohan=lunch|昼休み=hiruyasumi=lunch break
夜|よる|yoru|night|ヤ・よる・よ|今夜=kon'ya=tonight|夜=yoru=night
夕|ゆう|yū|evening|セキ・ゆう|夕方=yūgata=early evening|夕飯=yūhan=dinner`],
    ['N4', 'Family', `
兄|あに|ani|older brother|ケイ・キョウ・あに|お兄さん=onīsan=older brother|兄弟=kyōdai=brothers; siblings
弟|おとうと|otōto|younger brother|テイ・ダイ・おとうと|弟=otōto=younger brother
姉|あね|ane|older sister|シ・あね|お姉さん=onēsan=older sister
妹|いもうと|imōto|younger sister|マイ・いもうと|妹=imōto=younger sister
親|おや|oya|parent; close|シン・おや・した(しい)|両親=ryōshin=parents|親切=shinsetsu=kind
族|ぞく|zoku|tribe, family|ゾク|家族=kazoku=family
家|いえ|ie|house, home|カ・ケ・いえ・や|家=ie=house|家内=kanai=my wife
私|わたし|watashi|I; private|シ・わたし|私=watashi=I, me|私立=shiritsu=private, of a school`],
    ['N4', 'Body and mind', `
口|くち|kuchi|mouth|コウ・ク・くち|人口=jinkō=population|口=kuchi=mouth
目|め|me|eye|モク・め|目=me=eye|目的=mokuteki=purpose
手|て|te|hand|シュ・て|手紙=tegami=letter|歌手=kashu=singer
足|あし|ashi|foot, leg; to be enough|ソク・あし・た(りる)|足=ashi=foot, leg|足りる=tariru=to be enough
体|からだ|karada|body|タイ・からだ|体=karada=body|体育=taiiku=physical education
力|ちから|chikara|power, strength|リョク・リキ・ちから|力=chikara=strength|協力=kyōryoku=cooperation
心|こころ|kokoro|heart, mind|シン・こころ|心配=shinpai=worry|心=kokoro=heart, mind
思|おもう|omou|think|シ・おも(う)|思う=omou=to think|思い出す=omoidasu=to remember`],
    ['N4', 'Colours and nature', `
赤|あか|aka|red|セキ・あか(い)|赤い=akai=red|赤ちゃん=akachan=baby
青|あお|ao|blue|セイ・あお(い)|青い=aoi=blue
黒|くろ|kuro|black|コク・くろ(い)|黒い=kuroi=black
色|いろ|iro|colour|ショク・シキ・いろ|色=iro=colour|景色=keshiki=scenery
花|はな|hana|flower|カ・はな|花=hana=flower|花見=hanami=cherry-blossom viewing
海|うみ|umi|sea|カイ・うみ|海=umi=sea|海外=kaigai=overseas
空|そら|sora|sky; empty|クウ・そら・あ(く)・から|空=sora=sky|空港=kūkō=airport
風|かぜ|kaze|wind; style|フウ・かぜ|風=kaze=wind|台風=taifū=typhoon`],
    ['N4', 'Animals and food', `
犬|いぬ|inu|dog|ケン・いぬ|犬=inu=dog|子犬=koinu=puppy
鳥|とり|tori|bird|チョウ・とり|鳥=tori=bird|小鳥=kotori=small bird
魚|さかな|sakana|fish|ギョ・さかな・うお|魚=sakana=fish
牛|うし|ushi|cow|ギュウ・うし|牛乳=gyūnyū=milk|牛肉=gyūniku=beef
肉|にく|niku|meat|ニク|肉=niku=meat|鳥肉=toriniku=chicken, the meat
飯|めし|meshi|cooked rice, meal|ハン・めし|ご飯=gohan=cooked rice; a meal|晩ご飯=bangohan=dinner
茶|ちゃ|cha|tea|チャ・サ|お茶=ocha=green tea|喫茶店=kissaten=coffee shop
味|あじ|aji|taste|ミ・あじ|味=aji=taste|意味=imi=meaning`],
    ['N4', 'Around town', `
町|まち|machi|town|チョウ・まち|町=machi=town
店|みせ|mise|shop|テン・みせ|店=mise=shop|店員=ten'in=shop assistant
駅|えき|eki|station|エキ|駅=eki=station|駅前=ekimae=in front of the station
屋|や|ya|shop; roof|オク・や|部屋=heya=room|屋上=okujō=rooftop
室|しつ|shitsu|room|シツ|教室=kyōshitsu=classroom
館|かん|kan|large building|カン|図書館=toshokan=library|映画館=eigakan=cinema
堂|どう|dō|hall|ドウ|食堂=shokudō=cafeteria, dining hall
院|いん|in|institution|イン|病院=byōin=hospital|入院=nyūin=going into hospital`],
    ['N4', 'Places', `
場|ば|ba|place|ジョウ・ば|場所=basho=place|工場=kōjō=factory
地|ち|chi|ground, land|チ・ジ|地図=chizu=map|地下=chika=underground
田|た|ta|rice field|デン・た|田んぼ=tanbo=rice field|田舎=inaka=the countryside
野|の|no|field|ヤ・の|野菜=yasai=vegetables
道|みち|michi|road, way|ドウ・みち|道=michi=road, way|水道=suidō=water supply
京|きょう|kyō|capital|キョウ・ケイ|京都=Kyōto=Kyoto
世|よ|yo|world; generation|セイ・セ・よ|世界=sekai=the world|世話=sewa=care, looking after someone
界|かい|kai|world, bounds|カイ|世界中=sekaijū=all over the world`],
    ['N4', 'Studying', `
勉|べん|ben|effort|ベン|勉強=benkyō=study
強|つよい|tsuyoi|strong|キョウ・つよ(い)|強い=tsuyoi=strong
教|おしえる|oshieru|teach|キョウ・おし(える)|教える=oshieru=to teach, to tell|教会=kyōkai=church
習|ならう|narau|learn|シュウ・なら(う)|習う=narau=to learn from someone|練習=renshū=practice
字|じ|ji|character, letter|ジ|字=ji=character, handwriting
漢|かん|kan|China; Han|カン|漢字=kanji=kanji
英|えい|ei|English; excellent|エイ|英会話=eikaiwa=English conversation
文|ぶん|bun|sentence; writing|ブン・モン・ふみ|作文=sakubun=composition, essay|文化=bunka=culture`],
    ['N4', 'Questions and tests', `
問|とう|tou|ask|モン・と(う)|問題=mondai=problem, question
題|だい|dai|topic|ダイ|宿題=shukudai=homework
答|こたえる|kotaeru|answer|トウ・こた(える)|答える=kotaeru=to answer|答え=kotae=an answer
質|しつ|shitsu|quality|シツ・シチ|質問=shitsumon=a question
試|ためす|tamesu|try, test|シ・こころ(みる)・ため(す)|試験=shiken=exam|試合=shiai=match, game
験|けん|ken|test|ケン|経験=keiken=experience
研|けん|ken|sharpen; study|ケン・と(ぐ)|研究=kenkyū=research
究|きゅう|kyū|research|キュウ・きわ(める)|研究者=kenkyūsha=researcher`],
    ['N4', 'Work', `
仕|し|shi|serve|シ・つか(える)|仕事=shigoto=work, job|仕方=shikata=way of doing
事|こと|koto|thing, matter|ジ・こと|大事=daiji=important|火事=kaji=a fire
社|しゃ|sha|company; shrine|シャ・やしろ|社会=shakai=society|神社=jinja=shrine
員|いん|in|member|イン|会社員=kaishain=company employee
業|ぎょう|gyō|business; work|ギョウ・わざ|授業=jugyō=class, lesson|工業=kōgyō=industry
工|こう|kō|craft|コウ・ク|工事=kōji=construction work
作|つくる|tsukuru|make|サク・サ・つく(る)|作る=tsukuru=to make
用|よう|yō|use; errand|ヨウ・もち(いる)|用事=yōji=errand, things to do|利用=riyō=use`],
    ['N4', 'Getting around', `
歩|あるく|aruku|walk|ホ・ある(く)|歩く=aruku=to walk|散歩=sanpo=a walk
走|はしる|hashiru|run|ソウ・はし(る)|走る=hashiru=to run
帰|かえる|kaeru|return|キ・かえ(る)|帰る=kaeru=to go home, to return
起|おきる|okiru|get up; happen|キ・お(きる)|起きる=okiru=to get up|起こす=okosu=to wake someone
着|きる|kiru|wear; arrive|チャク・き(る)・つ(く)|着る=kiru=to wear|着く=tsuku=to arrive|着物=kimono=kimono
通|とおる|tōru|pass through; commute|ツウ・とお(る)・かよ(う)|通る=tōru=to pass through|通う=kayou=to commute, to attend|交通=kōtsū=traffic
送|おくる|okuru|send|ソウ・おく(る)|送る=okuru=to send
運|はこぶ|hakobu|carry; luck|ウン・はこ(ぶ)|運ぶ=hakobu=to carry|運転=unten=driving|運動=undō=exercise`],
    ['N4', 'Starting, stopping, using', `
開|あける|akeru|open|カイ・あ(ける)・ひら(く)|開ける=akeru=to open something
始|はじめる|hajimeru|begin|シ・はじ(める)|始める=hajimeru=to begin something|始まる=hajimaru=to begin
終|おわる|owaru|end|シュウ・お(わる)|終わる=owaru=to end
止|とまる|tomaru|stop|シ・と(まる)|止まる=tomaru=to stop|中止=chūshi=cancellation
待|まつ|matsu|wait|タイ・ま(つ)|待つ=matsu=to wait
持|もつ|motsu|hold, have|ジ・も(つ)|持つ=motsu=to hold, to have|気持ち=kimochi=feeling
使|つかう|tsukau|use|シ・つか(う)|使う=tsukau=to use|大使館=taishikan=embassy
借|かりる|kariru|borrow|シャク・か(りる)|借りる=kariru=to borrow`],
    ['N4', 'More verbs', `
貸|かす|kasu|lend|タイ・か(す)|貸す=kasu=to lend
売|うる|uru|sell|バイ・う(る)|売る=uru=to sell|売り場=uriba=sales counter
切|きる|kiru|cut|セツ・き(る)|切る=kiru=to cut|大切=taisetsu=important, precious|切手=kitte=postage stamp
住|すむ|sumu|live somewhere|ジュウ・す(む)|住む=sumu=to live somewhere|住所=jūsho=address
知|しる|shiru|know|チ・し(る)|知る=shiru=to know, to find out|知らせる=shiraseru=to let someone know
考|かんがえる|kangaeru|think about|コウ・かんが(える)|考える=kangaeru=to think about, to consider
言|いう|iu|say|ゲン・ゴン・い(う)・こと|言う=iu=to say|言葉=kotoba=word, language
歌|うた|uta|song|カ・うた・うた(う)|歌=uta=song|歌う=utau=to sing`],
    ['N4', 'Things and pictures', `
物|もの|mono|thing|ブツ・モツ・もの|食べ物=tabemono=food|動物=dōbutsu=animal|荷物=nimotsu=luggage
品|しな|shina|goods|ヒン・しな|品物=shinamono=goods|食料品=shokuryōhin=groceries
紙|かみ|kami|paper|シ・かみ|紙=kami=paper
図|ず|zu|diagram|ズ・ト・はか(る)|図=zu=diagram, figure
画|が|ga|picture; stroke|ガ・カク|映画=eiga=film|計画=keikaku=a plan|漫画=manga=manga
写|うつす|utsusu|copy, photograph|シャ・うつ(す)|写真=shashin=photograph|写す=utsusu=to copy
映|うつる|utsuru|reflect, project|エイ・うつ(る)|映る=utsuru=to be reflected, to show on a screen
音|おと|oto|sound|オン・イン・おと・ね|音=oto=sound|音楽=ongaku=music`],
    ['N4', 'More describing', `
多|おおい|ōi|many|タ・おお(い)|多い=ōi=many, a lot
少|すくない|sukunai|few|ショウ・すく(ない)・すこ(し)|少ない=sukunai=few|少し=sukoshi=a little
早|はやい|hayai|early|ソウ・はや(い)|早い=hayai=early
近|ちかい|chikai|near|キン・ちか(い)|近い=chikai=near|近所=kinjo=neighbourhood|最近=saikin=recently
広|ひろい|hiroi|wide|コウ・ひろ(い)|広い=hiroi=wide, spacious
重|おもい|omoi|heavy|ジュウ・チョウ・おも(い)|重い=omoi=heavy
悪|わるい|warui|bad|アク・わる(い)|悪い=warui=bad
楽|たのしい|tanoshii|fun; easy|ガク・ラク・たの(しい)|楽しい=tanoshii=fun, enjoyable|楽=raku=easy, comfortable`],
    ['N4', 'Same, different, with, without', `
明|あかるい|akarui|bright|メイ・ミョウ・あか(るい)・あ(ける)|明るい=akarui=bright|説明=setsumei=explanation
正|ただしい|tadashii|correct|セイ・ショウ・ただ(しい)|正しい=tadashii=correct|お正月=oshōgatsu=New Year
同|おなじ|onaji|same|ドウ・おな(じ)|同じ=onaji=the same
別|べつ|betsu|separate|ベツ・わか(れる)|別れる=wakareru=to part, to break up|特別=tokubetsu=special
特|とく|toku|special|トク|特に=toku ni=especially
有|ある|aru|have, exist|ユウ・ウ・あ(る)|有料=yūryō=charged for, not free
無|ない|nai|nothing, without|ム・ブ・な(い)|無料=muryō=free of charge|無理=muri=impossible, unreasonable
不|ふ|fu|not, un-|フ・ブ|不便=fuben=inconvenient|不安=fuan=anxiety`],
    ['N4', 'People and health', `
者|もの|mono|person|シャ・もの|医者=isha=doctor
主|おも|omo|main; master|シュ・ぬし・おも|主人=shujin=husband; master|主に=omo ni=mainly
自|じ|ji|self|ジ・シ・みずか(ら)|自分=jibun=oneself|自動車=jidōsha=automobile|自由=jiyū=freedom
公|こう|kō|public|コウ・おおやけ|公園=kōen=park
代|だい|dai|generation; replace; fee|ダイ・タイ・か(わる)|時代=jidai=era, period|代わりに=kawari ni=instead
医|い|i|medicine|イ|医学=igaku=medical science
病|びょう|byō|illness|ビョウ・やまい|病気=byōki=illness
死|しぬ|shinu|die|シ・し(ぬ)|死ぬ=shinu=to die`],
    ['N4', 'Travel, cooking, things', `
旅|たび|tabi|trip|リョ・たび|旅館=ryokan=Japanese inn
洋|よう|yō|ocean; Western|ヨウ|洋服=yōfuku=Western clothes|西洋=seiyō=the West
服|ふく|fuku|clothes|フク|服=fuku=clothes
銀|ぎん|gin|silver|ギン|銀=gin=silver
料|りょう|ryō|fee; material|リョウ|料理=ryōri=cooking, a dish|料金=ryōkin=fee, charge
理|り|ri|reason, logic|リ|理由=riyū=reason
台|だい|dai|stand; counter for machines|ダイ・タイ|台所=daidokoro=kitchen
計|けい|kei|measure; plan|ケイ・はか(る)|時計=tokei=clock, watch`],
    ['N4', 'Ideas and degree', `
意|い|i|mind, meaning|イ|意見=iken=opinion|注意=chūi=caution, attention
度|ど|do|degree; times|ド・たび|今度=kondo=this time; next time|一度=ichido=once
方|かた|kata|direction; way of doing|ホウ・かた|読み方=yomikata=way of reading|両方=ryōhō=both
元|もと|moto|origin|ゲン・ガン・もと|元日=ganjitsu=New Year's Day
真|ま|ma|true|シン・ま|真ん中=mannaka=the middle
以|い|i|from, than|イ|以上=ijō=more than|以下=ika=less than|以外=igai=other than
急|いそぐ|isogu|hurry|キュウ・いそ(ぐ)|急ぐ=isogu=to hurry|急に=kyū ni=suddenly
集|あつめる|atsumeru|gather|シュウ・あつ(める)|集める=atsumeru=to collect|集まる=atsumaru=to gather`],
    ['N4', 'Moving and building', `
動|うごく|ugoku|move|ドウ・うご(く)|動く=ugoku=to move
発|はつ|hatsu|depart; emit|ハツ・ホツ|出発=shuppatsu=departure|発音=hatsuon=pronunciation
建|たてる|tateru|build|ケン・コン・た(てる)|建てる=tateru=to build|建物=tatemono=building
転|てん|ten|turn, roll|テン・ころ(ぶ)|転ぶ=korobu=to fall over
注|ちゅう|chū|pour; note|チュウ・そそ(ぐ)|注文=chūmon=an order
去|さる|saru|leave; past|キョ・コ・さ(る)|去年=kyonen=last year
曜|よう|yō|day of the week|ヨウ|曜日=yōbi=day of the week`],
  ];

  const letters = [], units = [], seen = new Set(), count = {};
  for (const [level, name, table] of GROUPS) {
    const n = count[level] = (count[level] || 0) + 1;
    const title = `${level} · ${n} · ${name}`;
    const kanji = [], words = [];
    for (const line of table.trim().split('\n')) {
      const [th, kana, rom, en, readings, ...ws] = line.split('|');
      const list = ws.map(w => { const [wth, wrom, wen] = w.split('='); return { th: wth, rom: wrom, en: wen }; });
      kanji.push({ id: 'J:' + th, th, name: kana, rom, kind: 'kanji', en, say: `It means: ${en}`, readings, example: list[0],
        ask: 'How is this kanji read, and what does it mean?', meaning: true }); // several share a reading
      for (const w of list) if (!seen.has(w.th)) { seen.add(w.th); words.push({ id: 'jw:' + w.th, en: w.en, th: w.th, rom: w.rom }); }
    }
    letters.push({ key: `${level}-${n}`.toLowerCase(), title, items: kanji });
    units.push({ key: `${level}-${n}`.toLowerCase(), level, title, items: words });
  }
  // After the kana (kana.js) and the spoken course (course.js), which load first.
  window.LETTERS = { groups: [...((window.LETTERS || {}).groups || []), ...letters] };
  window.COURSE = { units: [...((window.COURSE || {}).units || []), ...units] };
})();
