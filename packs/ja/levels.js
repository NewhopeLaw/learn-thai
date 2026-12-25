// Japanese: the kanji course in levels (Script › Levels). Parts first, then the kanji built from them, then
// words written with those kanji. app/levels.js runs it: it asks, schedules and opens the levels; this file is
// only what it teaches.
//
// The kanji are from the jōyō list, the government's list of 2,136 kanji for everyday use. The order, the words,
// the names of the parts and every memory story are this course's own. More levels are added at the end.
//
//   PARTS   name | kanji it is shown in, and which of that kanji's parts it is (from 0) | what it looks like
//   LEVELS  kanji | reading | meanings | story for the meaning | story for the reading | other readings | words
//           The reading is in katakana if it is an on reading, in hiragana if it is a kun reading.
//           words are  word=kana=meanings  or  word=kana=meanings=other right readings,  separated by ;
//           A word waits until every kanji in it has been taught, so a word may name a kanji of a level that is
//           not written yet: it is left out until then.
//
// What a kanji is made of comes from parts.js, so the parts have the same names here and when tracing. A part
// that is a kanji itself (sun, tree) is that kanji; NAMED says which.
// Readings were checked against JMdict and KANJIDIC2, and "other readings" come from them: licenses/EDRDG.txt
(() => {
  'use strict';
  const NAMED = { mouth: '口', sun: '日', person: '人', tree: '木', earth: '土', moon: '月', one: '一', two: '二', five: '五', seven: '七', eight: '八', nine: '九', ten: '十',
    'rice field': '田', hand: '手', evening: '夕', words: '言', temple: '寺', gate: '門', power: '力', woman: '女', stand: '立', eye: '目', see: '見', shell: '貝',
    heart: '心', water: '水', white: '白', thread: '糸', child: '子', food: '食', arrow: '矢', village: '里', sword: '刀', craft: '工', big: '大', small: '小',
    bow: '弓', direction: '方', insect: '虫', wings: '羽', sheep: '羊', master: '主', cow: '牛', king: '王', mother: '母', rain: '雨', crossing: '交', ear: '耳',
    sell: '売', fire: '火', market: '市', book: '本', every: '毎', bamboo: '竹', 'fit together': '合', stone: '石', stop: '止', few: '少', run: '走', use: '用',
    winter: '冬', replace: '代', metal: '金', rice: '米', heavy: '重', car: '車', father: '父', early: '早', bean: '豆', jewel: '玉' };

  const PARTS = `
peaked roof|今0|A roof with two sloping sides, seen from the front.
hook|今1|A bent hook hanging down.
roof|安0|A roof with a chimney on top. Whatever is under it is indoors.
private|私1|An arm curled round something: this is mine, keep out.
legs|先1|Two legs walking off. One foot kicks up at the end.
road|道1|A winding road along the left and the bottom. Something is always travelling on it.
cover|学1|A cloth cover laid over the top, hanging down a little at both ends.
lid|高0|A pot lid with a knob on it.
frame|高2|A door frame, open at the bottom.
axe|新2|An axe leaning against a wall, blade to the left.
grass|花0|Two blades of grass poking out of the ground.
enclosure|国0|A wall all the way round. Something is kept inside.
knife|前2|A knife stood on end, with the blade beside the handle.
step|行0|Someone taking a step: the left half of a crossroads.
short thread|後1|A short twist of thread.
slow feet|夏1|Two feet dragging along, one crossing the other.
bent top|毎0|Someone bending over: a short slanting stroke, then a long flat one.
can|何1|A mouth under a big bent nail: "Can do!"
fire dots|黒1|Four little flames licking along the bottom.
bent hook|魚0|A fish hook, bent over at the top.
dot|犬1|Just a dot. Ask what it is doing there.
shelter|店0|A lean-to: a roof and one long wall.
old|教0|An old man bent over his stick.
horns|前0|Two small horns on a flat head.
right hand|友1|A right hand with the fingers crossed.
three sparks|学0|Three sparks flying up.
brush|書0|A hand gripping a writing brush.
yawn|飲1|Someone with the head thrown back, yawning wide.
cloud|会1|A flat cloud with a curl under it.
grain|秋0|A stalk of grain with a heavy, drooping head.
ruler|駅1|A folding ruler, half open.
not yet|妹1|A tree whose top branch is longer than usual. It is still growing: not yet done.
foot|足1|A foot in mid-stride with a long sole.
spoon|花2|A spoon with a curved bowl.
hole|空0|A roof with two legs under it: the mouth of a cave.
horse|駅0|A horse with its mane flying and four legs galloping underneath.
arrive|室1|An arrow that has landed with its point in the earth: it has arrived.
government office|館1|An office building: a roof with two rooms stacked under it.
officer|使1|An officer holding a rod across his chest.
centre|英1|A person standing with a yoke across the shoulders, right in the centre.
pair of posts|開1|Two gateposts joined by two bars.
scholar|仕1|A cross on a short base. The scholar's hat is wider than his feet.
hand like ヨ|帰1|A hand seen from the side with three fingers pointing left.
small bird|集0|A plump little bird, perched, with its wing feathers in rows.
divining rod|外1|A stick with a twig: a rod for finding hidden things.
all around|週0|A field fenced all around with a mouth inside, shouting the news.
inside strokes|南2|A little goat face: two horns, two bars and a nose.
steam|気0|Wisps of steam drifting up and curling away.
crossed strokes|気1|An X. It marks the spot.
lightning|電1|A field with a bolt running through it and out of the bottom.
cow top|先0|The top of a cow: a horn, two bars and a neck, with no tail.
tongue|話1|A tongue sticking out of a mouth.
good|食1|A full bowl on a stand. It tastes good.
net|買0|A net lying on its side, with three gaps to catch things.
stop walking|行1|The right half of a crossroads. Here you wait to cross.
spring top|春0|A big person with three layers of clothes: spring is still chilly.
head|夏0|A head: an eye with a flat hat on.
ice|冬1|Two chips of ice.
sun in the grass|朝0|The sun caught between grass above and grass below.
sunrise|昼1|The sun just clear of the horizon line.
two strokes down|弟2|One stroke straight down and one sweeping off to the left.
pig|家1|A pig with a round back and lots of little legs.
four strokes down|赤1|Four strokes running down like drips.
growing plant|青0|A plant with three rows of leaves, growing up.
coil|色1|A snake curled up with its tail flicked out.
wind frame|風0|A sail bulging in the wind.
bird's head and back|鳥0|A bird's head with a crest, an eye and a long back.
feet|鳥1|Four little claws in a row.
against|飯1|A hand pushing against a cliff.
nail|町1|A nail with a bent point.
fortune-telling|店1|A divining rod over a mouth: someone telling your fortune.
flag roof|屋0|A flat roof with one side hanging down like a flag.
hill|院0|A steep hill with bumps down one side.
complete|院1|A house with a founder standing in it: complete.
rays|場2|The sun's rays slanting down under a bar.
also|地1|A scorpion with its tail up. It is also here.
in advance|野1|A hook handed over ahead of time.
neck|道0|A head with two tufts of hair, cut off at the neck.
between|界1|A person squeezed in between two lines.
avoid|勉0|A rabbit crouching, about to dash off and avoid you.
strike|教2|A hand swinging a stick.
mouth and man|漢2|A big man with a wide mouth across his chest.
this|題0|The sun over a foot: this one, right here.
page, head|題1|A head on a neck with a flat hat: also the top of a page.
ceremony|試1|A stake planted in the ground beside some craft work: a ceremony.
gathered together|験1|Everyone gathered under one peaked roof.
altar|社0|A little altar with an offering on it.
row of spikes|業0|A rack with a row of spikes on top.
sheep on a tree|業1|A sheep, of all things, standing on a tree.
saw|作1|A saw with its teeth pointing right.
self|起1|A twisting snake that sees only itself.
hook like マ|通0|A small hooked shape, like the katakana マ.
see off|送0|Someone waving, arms up and legs apart, to see you off.
army|運0|A chariot under a cover: an army on the move.
long ago|借1|Days piled up under rows of grass: long ago.
bent stroke|考1|A stroke that bends back on itself, like a puzzled question mark.
lines of speech|言0|Lines of sound, one above another.
streamers|物1|Streamers fluttering off a pole.
family name|紙1|A name flag with a long tail.
dots and cross|図1|Two dots and an X, like marks on a treasure map.
field with a stem|画1|A rice field with a stalk growing out of the top.
open box|画2|A box with no lid.
give|写1|A hand passing something down.
next in line|悪0|Someone bent double at the front and back, waiting to be next in line.
four sparks|楽1|Four sparks, two on each side.
bundle|無0|A big bundle of sticks tied with two cords.
stake|代1|A stake with a cord on it.
box|医0|A box lying on its side, open on the right.
sickbed|病0|A bed under a lean-to, with two drips at the side.
third|病1|A bench with someone sitting under it: third in the queue.
bare bones|死0|Bare bones: what is left in the end.
people following|旅2|People walking in a line behind a flag.
kneeling, with a hand|服1|Someone kneeling with a hand laid on them.
stubborn|銀1|An eye glaring back over its shoulder. It will not move.
ladle|料1|A ladle with two drops of soup.
twenty|度1|Two tens tied together: twenty.
tent|発0|A tent with its flaps pulled open.
two bars and legs|発1|Two bars with a pair of legs running under them.
long stride|建1|One very long stride.
cloth|市1|A cloth hanging from a rail.
inch|寺1|A hand with a dot at the wrist: one inch up from the palm.
cliff|原0|A cliff with an overhang.
stick|引1|One straight stick.
corner|直2|A corner, square and true.
shelf|組1|A set of shelves on a base.
rice grains|番0|Rice grains scattered from a hand.
spring of water|線1|White water bubbling up from a spring.
flag|声1|A flag with one square coloured in.
three hairs|形1|Three brush hairs in a row.
handsome face|顔0|A handsome face standing under a cliff, with three whiskers.`;

  const LEVELS = [
    `
一|イチ|one|One line on its own. One.|EACH one of us starts at number one. EACH-ee: いち.|ひと,ひとつ,いつ|一人=ひとり=one person, alone=いちにん
二|ニ|two|Two lines, one above the other. Two.|You have two KNEEs.|ふた,ふたつ,ふたたび,じ|二人=ふたり=two people=ににん;二十=にじゅう=twenty=はた,はたち
三|サン|three|Three lines. Three. After this it stops being so easy.|Three days of SUN in a row.|み,みつ,みっ,みっつ,ぞう|三十=さんじゅう=thirty=みそ
四|シ|four|A window with four corners and curtains hanging inside. Four.|SHE has four of everything.|よ,よつ,よっ,よっつ,よん|四十=よんじゅう=forty=しじゅう,よそ
五|ゴ|five|Count the ends that stick out on the left and right of the frame: they add up to about a handful. Five.|Five, four, three, two, one: GO!|いつ,いつつ|五人=ごにん=five people
六|ロク|six|A lid with two legs under it, like a beetle seen from behind. A beetle has six legs.|A beetle hides under a ROCK. ROCK-oo: ろく.|む,むつ,むっ,むっつ,むい,りく|六人=ろくにん=six people
七|シチ|seven|Turn it upside down and it is a 7 with a bar through it, the way people write it in France.|SHE CHEATs by counting to seven twice.|なな,ななつ,なの|七人=しちにん=seven people;七日=なのか=the seventh of the month, seven days=なぬか
八|ハチ|eight|Two strokes leaning apart, like the two halves of a cut eight.|Eight chicks HATCH. HATCH-ee: はち.|や,やつ,やっ,やっつ,よう|八人=はちにん=eight people
九|キュウ|nine|Someone doing a push-up. They manage nine and give up before ten.|Nine people are in the QUEUE.|ここの,ここのつ,く|九人=きゅうにん=nine people;九日=ここのか=the ninth of the month, nine days=ここぬか
十|ジュウ|ten|A plus sign: add up all your fingers and you have ten.|JUIce for all ten of us. じゅう.|とお,と,そ,じっ,じゅっ|十分=じゅうぶん=enough=じっぷん,じゅっぷん;十人=じゅうにん=ten people
人|ジン|person|Two legs, walking. A person.|A person in blue JEANs.|ひと,り,と,にん|日本人=にほんじん=Japanese person=にっぽんじん;人=ひと=person=じん,と,にん;大人=おとな=adult=だいにん,たいじん
口|くち|mouth|A mouth, wide open.|The mouth gets a sweet and says "COOCHIE-coo".|こう,く|入口=いりぐち=entrance=いりくち,はいりぐち,はいりくち;出口=でぐち=exit;人口=じんこう=population
日|ニチ|sun, day|A window with the sun behind it. When the sun comes up it is a new day.|On a sunny day my KNEE goes CHEEk to cheek with yours. に, ち.|ひ,び,か,じつ|日=ひ=day, sun=にち,か;一日=いちにち=one day=いちじつ,ひとひ,ひとえ,つきたち,ついたち,さくじつ,いっぴ;毎日=まいにち=every day
月|ゲツ|moon, month|A crescent moon with two clouds across it. One round of the moon is a month.|The moon GETS brighter every night. GETS-oo: げつ.|つき,がつ|月=つき=moon, month=げつ;一か月=いっかげつ=one month
火|カ|fire|A person waving both arms: they are on fire!|The CAR is on fire.|ひ,び,ほ|火=ひ=fire=か;火山=かざん=volcano
水|スイ|water|A stream down the middle with water splashing off both sides.|SWEEt water: すい sounds like SWEE.|みず|水=みず=water=み,すい;水道=すいどう=water supply, tap water
木|モク|tree, wood|A trunk with branches and roots. A tree, and the wood it gives.|A MOCKing bird sits in the tree. MOCK-oo: もく.|き,こ,ぼく|木=き=tree=もく
金|キン|gold, money, metal|Under a roof a king sits on two nuggets of gold.|KEEN on gold: きん.|かね,かな,がね,こん,ごん|金=きん=gold=かね,かな,こがね,きがね,くがね;現金=げんきん=cash
土|ド|earth, soil|A plant sticking up out of the earth.|Mix soil and water and you get mud like DOUGH, cut short: ど.|つち,と|土=つち=earth, soil=つし,ど,に,と
山|サン|mountain|Three peaks, the tallest in the middle. A mountain.|The SUN goes down behind the mountain.|やま,せん|山=やま=mountain=さん,ざん,むれ;富士山=ふじさん=Mount Fuji=ふじやま
川|かわ|river|Three streams of water flowing down together. A river.|A COW WAs standing in the river. か, わ.|せん|川=かわ=river=がわ
田|た|rice field|A field seen from above, split into four plots of rice.|TA-ta! We are off to the rice field.|でん|田んぼ=たんぼ=rice field=でんぽ,でんぼ;山田=やまだ=Yamada (surname)
大|ダイ|big|A person with arms and legs stretched wide: "It was THIS big!"|A big DIVE: だい sounds like DIE.|おお,おおきい,おおいに,たい|大きい=おおきい=big;大学=だいがく=university;大切=たいせつ=important=たいせち,おおぎり
小|ショウ|small|A person with their arms pulled in tight to look small.|A small SHOW for two people.|ちい,ちいさい,こ,お,さ|小さい=ちいさい=small;小学生=しょうがくせい=primary school pupil
中|チュウ|middle, inside|A line straight through the middle of a box.|CHEW it, then swallow: now it is inside.|なか,うち,あた,あたる|中=なか=inside, middle=うち,ちゅう,じゅう,ぢゅう,ちゅん;中学生=ちゅうがくせい=middle school student
上|ジョウ|up, above|A plant growing up above the ground line.|JOE lives in the flat above.|うえ,うわ,かみ,あ,あげる,あがる,あがり,のぼ,のぼる,のぼり,のぼせる,のぼす,たてまつ,たてまつる,しょう,しゃん|上=うえ=on top, above=うわ,かみ,じょう;上手=じょうず=good at, skilled=じょうて,じょうしゅ,うわて,かみて
下|カ|down, below|A root growing down below the ground line.|The CAR is parked down below.|した,しも,もと,さ,さげる,さがる,くだ,くだる,くだり,くだす,くださる,お,おろす,おりる,げ|下=した=under, below=もと,げ,しも,か;地下=ちか=underground;下手=へた=bad at, unskilled=したて,したで,しもて
女|ジョ|woman|A woman sitting with her legs crossed and her arms out.|JO is a woman. じょ is the short sound in "JOlly".|おんな,め,にょ,にょう|女=おんな=woman=おみな,おうな,うみな,おな,じょ,め;女性=じょせい=woman, female=にょしょう
子|シ|child|A baby with its arms out and its legs wrapped in a blanket.|SHE is only a child.|こ,ね,す,つ|子=こ=child=ね,み,し,す,こう;女子=じょし=girl, woman=おなご,おみなご,めこ;男子=だんし=boy, man
力|リョク|power, strength|A bent arm showing off its muscle.|You need strength to ROCK the boat, YO! Squeeze the yo into ROCK-oo: りょく.|ちから,りき,りい|力=ちから=power, strength=りき,りょく;体力=たいりょく=stamina`,
    `
目|モク|eye|An eye turned on its side, with the pupil between two lines.|The eye MOCKs you with a wink. It shares もく with 木.|め,ま,ぼく|目=め=eye=もく;目的=もくてき=purpose
手|シュ|hand|A wrist with the fingers spread out to both sides.|You SHOO a fly away with your hand.|て,た,ず|手=て=hand;手紙=てがみ=letter;歌手=かしゅ=singer
足|ソク|foot, leg, enough|A mouth on top of a foot. You put your foot in your mouth.|A foot goes in a SOCK. SOCK-oo: そく.|あし,た,たりる,たる,たす|足=あし=foot, leg=そく;足りる=たりる=to be enough;一足=いっそく=one pair of shoes=ひとあし
耳|みみ|ear|The outside of an ear, with its folds.|"ME! ME!" shouts someone right into your ear.|じ|耳=みみ=ear
心|シン|heart, mind|A heart with three drops of blood jumping out as it beats.|Your heart sinks when you bang your SHIN.|こころ,ごころ|心=こころ=heart, mind=しん;安心=あんしん=peace of mind, relief=あんじん
石|セキ|stone|A stone falls off the edge of a cliff and lands by a mouth-shaped hole.|You SAY the KEY is under the stone? せ, き.|いし,しゃく,こく|石=いし=stone=こく,せき;宝石=ほうせき=jewel
竹|たけ|bamboo|Two stalks of bamboo, each with a leaf hanging off.|TAKE a stick of bamboo. Say TAH-keh.|ちく|竹=たけ=bamboo;竹の子=たけのこ=bamboo shoot=たかんな,たかむな,たこうな
王|オウ|king|Heaven, earth and people, and one line joining all three. That is the king.|"OH! The king!"|のう|王=おう=king=おおきみ,おおぎみ;王子=おうじ=prince
玉|たま|ball, jewel|The king has dropped something: a dot. It is a jewel, round as a ball.|TAMmy the cat chases the ball. TAH-mah.|だま,ぎょく|玉=たま=ball=ぎょく;玉ねぎ=たまねぎ=onion;十円玉=じゅうえんだま=ten-yen coin
糸|いと|thread|Thread twisted into a knot, with three loose ends at the bottom.|EAT a TOffee off a thread. い, と.|し|糸=いと=thread=し
貝|かい|shell, shellfish|A shell with ridges, on two little feet.|I found the shell by flying a KITE: かい sounds like KI in kite.|ばい|貝=かい=shell, shellfish=ばい
犬|ケン|dog|A big animal with a dot: the ball it wants you to throw. A dog.|The dog has chewed up a KEN doll.|いぬ|犬=いぬ=dog;子犬=こいぬ=puppy
牛|ギュウ|cow|A cow's head with one horn showing.|The cow gives you a hug: ぎゅう is also the sound Japanese uses for a tight squeeze.|うし|牛=うし=cow=ぎゅう;牛肉=ぎゅうにく=beef
千|セン|thousand|A ten with a stroke on top, to make it far more. A thousand.|You SENt a thousand messages.|ち|千=せん=thousand=ち;二千=にせん=two thousand
万|マン|ten thousand|A man striding off with one leg bent, carrying ten thousand yen.|A MAN with ten thousand yen. Say MAHN.|よろず,ばん|一万=いちまん=ten thousand
百|ヒャク|hundred|One line over white. A hundred years turns one head of hair white.|HE YAKs on for a hundred minutes. ひゃく.|もも,びゃく|百=ひゃく=hundred=もも,はく;二百=にひゃく=two hundred
円|エン|yen, circle|A bank teller's window, where the yen are handed out.|YEN without the y is えん.|まる,まるい,まど,まどか,まろ,まろやか|十円=じゅうえん=ten yen;百円玉=ひゃくえんだま=hundred-yen coin
年|ネン|year|A calendar page with a corner turned over: another year gone.|I will be NINe next year. Say NEN.|とし|年=とし=year=ねん,とせ;一年=いちねん=one year=ひととし,ひととせ;三年生=さんねんせい=third-year student
半|ハン|half|A line cuts straight down through the middle, with a spark on each side. Two halves.|HAND over half. Say HAHN.|なか,なかば|半年=はんとし=half a year=はんねん
分|ブン|part, minute, understand|A sword splits something in eight. Now it is in parts.|Losing one part is a BOON for the rest.|わ,わける,わけ,わかれる,わかる,わかつ,ふん,ぶ|自分=じぶん=oneself;三分=さんぷん=three minutes=さんぶん;分ける=わける=to divide
本|ホン|book, origin|A tree with a mark at the root: the origin. Trees are also where books come from.|HONk if you love books. Say HOHN.|もと|本=ほん=book=もと;一本=いっぽん=one (long thing);山本=やまもと=Yamamoto (surname)
生|セイ|life, birth|A plant pushing up out of the soil, one layer at a time. Life.|SAY hello to a new life.|い,いきる,いかす,いける,う,うまれる,うま,うまれ,うむ,お,おう,は,はえる,はやす,き,なま,な,なる,なす,む,むす,しょう|生まれる=うまれる=to be born;先生=せんせい=teacher=しーさん,せんじょう,せんしょう,ぜんじょう;人生=じんせい=life
右|みぎ|right|A hand over a mouth. You eat with your right hand.|ME? I GIve with my right hand. み, ぎ.|う,ゆう|右=みぎ=right (side);右手=みぎて=right hand
左|ひだり|left|A hand over some craft work. The left hand holds it still.|HE DArted REally fast to the left. ひ, だ, り.|さ,しゃ|左=ひだり=left (side)=さ;左手=ひだりて=left hand=ゆんで
夕|ゆう|evening|A moon with a stroke missing: it is only just rising. Evening.|YOU and I, this evening.|せき|夕方=ゆうがた=evening, late afternoon;夕日=ゆうひ=setting sun=せきじつ,せきよう
外|ガイ|outside|In the evening someone goes outside with a divining rod to look for water.|The GUY outside: がい.|そと,ほか,はず,はずす,はずれる,と,げ|外=そと=outside=と,ほか,よそ,がい;外国=がいこく=foreign country=そとぐに;外す=はずす=to take off, to remove
名|メイ|name|In the evening it is too dark to see, so you open your mouth and call out your name.|My name is MAY.|な,みょう|名前=なまえ=name;有名=ゆうめい=famous
天|テン|heaven, sky|One line above a big person: the sky, higher than anybody.|TEN out of ten: heaven.|あまつ,あめ,あま|天国=てんごく=heaven, paradise
工|コウ|craft, construction|A steel beam seen from the end. Construction.|Put on a COAT before you go to the building site. こう is the long CO.|く,ぐ|工事=こうじ=construction work
白|ハク|white|The sun with one ray on top, so bright it looks white.|A HACKer in a white hat. HACK-oo: はく.|しろ,しら,しろい,びゃく|白=しろ=white=しら,はく;白い=しろい=white
刀|トウ|sword|A curved blade and its handle. A sword.|Do not drop the sword on your TOE.|かたな,そり|刀=かたな=sword=とう;日本刀=にほんとう=Japanese sword=にっぽんとう`,
    `
男|ダン|man|Power in the rice field. That is the man doing the digging.|DAN is a man.|おとこ,お,なん|男=おとこ=man=おっこ,おのこ,お,なん,だん;男性=だんせい=man, male
林|リン|small forest, grove|Two trees side by side: a small forest.|The bell RINGs through the grove. Say REEN.|はやし|林=はやし=small forest, grove;山林=さんりん=mountain forest
森|シン|forest|Three trees. Now it is a real forest.|You bang your SHIN on a log in the forest. It shares しん with 心.|もり|森=もり=forest;森林=しんりん=forest, woodland
休|キュウ|rest|A person leaning on a tree, having a rest.|A long QUEUE to sit down for a rest.|やす,やすむ,やすまる,やすめる|休む=やすむ=to rest, to take a day off;休日=きゅうじつ=day off
先|セン|previous, ahead|A cow's top half on a pair of legs has run on ahead.|I SENT it ahead.|さき,ま,まず|先=さき=ahead, tip=さっき,せん;先月=せんげつ=last month;先日=せんじつ=the other day
早|ソウ|early|The sun has only just climbed over the ten. It is early.|SO early!|はや,はやい,はやまる,はやめる,さ,さっ|早い=はやい=early
明|メイ|bright|The sun and the moon out together. How bright!|In MAY the days get bright.|あ,あかり,あか,あかるい,あかるむ,あからむ,あき,あきらか,あける,あけ,あく,あくる,あかす,みょう,みん|明るい=あかるい=bright;説明=せつめい=explanation;明日=あした=tomorrow=あす,みょうにち
父|ちち|father|Two hands holding two sticks crossed: a father at work.|Father eats CHEAP CHEEse. ち, ち.|ふ|父=ちち=(my) father=とと,ちゃん,てて,かぞ,かそ,しし,あて;お父さん=おとうさん=father=おとっさん;父母=ふぼ=father and mother=ちちはは,ててはは,かぞいろは,ぶも,かぞいろ
母|はは|mother|A mother's lap, with two dots where a baby feeds.|"HA HA!" laughs mother.|も,ぼ|母=はは=(my) mother=はわ,かか,おも,いろは,あも;お母さん=おかあさん=mother
毎|マイ|every|A bent-over mother. She does everything, every single day.|MY every day is the same.|ごと,ごとに|毎月=まいつき=every month=まいげつ;毎年=まいとし=every year=まいねん
友|ユウ|friend|A hand and a right hand meet in a handshake. Friends.|YOU are my friend.|とも|友だち=ともだち=friend;友人=ゆうじん=friend
今|コン|now|Under the peaked roof hangs a hook with a clock on it. It says: now.|A CON man wants the money now.|いま,きん|今=いま=now=こん;今日=きょう=today=こんにち,こんち,こんじつ;今週=こんしゅう=this week
前|ゼン|in front, before|Horns, a moon and a knife: a bull charging by moonlight, right in front of you.|ZEN calm before the storm.|まえ|前=まえ=in front, before=さき,ぜん;午前=ごぜん=morning, a.m.
後|ゴ|after, behind|One step, with a short thread round the ankles and slow feet. You will arrive long after the rest.|GO after them!|のち,うし,うしろ,あと,おく,おくれる,こう|後ろ=うしろ=behind;午後=ごご=afternoon, p.m.;最後=さいご=last, end
午|ゴ|noon|A clock hand pointing straight up to the top bar: noon.|At noon we GO for lunch. It shares ご with 五.|うま|正午=しょうご=noon
時|ジ|time, hour|The sun moves over the temple and the monks can tell the time.|A JEEp arrives on time: じ.|とき,どき|時=とき=time, when=じ,どき;一時=いちじ=one o'clock=ひととき,いっとき;何時=なんじ=what time=いつ,なんどき
寺|ジ|temple|A patch of earth measured out to the inch for a temple.|A JEEp parked at the temple. It shares じ with 時.|てら|寺=てら=temple=じ;お寺=おてら=Buddhist temple
切|セツ|cut|Seven strokes of the sword and it is cut to pieces.|He SETS the knife down and cuts. SETS-oo: せつ.|き,きる,きり,ぎ,ぎり,きれる,きれ,ぎれ,さい|切る=きる=to cut;親切=しんせつ=kind;切手=きって=postage stamp=きれて
立|リツ|stand|A person in a flat hat standing on the ground.|At the RITZ, the doorman stands all day. RITZ-oo: りつ.|た,たつ,たち,たてる,たて,だ,だて,だてる,りゅう,りっとる|立つ=たつ=to stand;国立=こくりつ=national, state-run
門|モン|gate|A pair of swinging gates, like a saloon door.|A MONk stands at the gate. Say MOHN.|かど,と|門=もん=gate=と,かど
間|カン|between, interval|The sun shines through the gap between the two sides of the gate.|You CAN squeeze in between.|あいだ,ま,あい,けん|間=あいだ=between=あわい,ま,はざま,はさま,かん,けん;時間=じかん=time, hours;人間=にんげん=human being=じんかん
古|コ|old|Ten mouths have told this story. It must be old.|An old COt: こ is a short CO.|ふる,ふるい,ふるす|古い=ふるい=old;中古=ちゅうこ=second-hand=ちゅうぶる
何|なに|what|A person says "Can do!" And you ask: do what?|"NAh, NEEd what?" な, に.|なん,か|何=なに=what=なん;何人=なんにん=how many people=なにびと,なんびと,なんぴと,なにじん;何か=なにか=something=なんか
出|シュツ|leave, exit|One mountain growing out of the top of another: it wants to leave.|He SHOOTS out of the exit. SHOOTS-oo: しゅつ.|で,でる,だ,だす,い,いでる,いだす,すい|出る=でる=to go out, to leave;出す=だす=to take out;外出=がいしゅつ=going out=そとで
入|ニュウ|enter|Like a person, but leaning in through the door to enter.|Something NEW enters. にゅう.|い,いる,いり,いれる,いれ,はい,はいる,じゅ|入る=はいる=to enter=いる;入れる=いれる=to put in;入学=にゅうがく=entering a school
車|シャ|car, vehicle|A cart from above: an axle through the middle and a wheel at each end.|The SHAh rides in a gold car.|くるま|車=くるま=car=しゃ;電車=でんしゃ=train
雨|ウ|rain|A window with four drops of rain running down it.|"OOh, rain!" う.|あめ,あま,さめ|雨=あめ=rain;大雨=おおあめ=heavy rain
青|セイ|blue|A growing plant under the moon. By moonlight everything looks blue.|SAY something, you look blue.|あお,あおい,しょう|青=あお=blue;青い=あおい=blue
虫|むし|insect, bug|A bug with a round head, a long body and a sting.|A MUSHy bug. MOO-shee.|ちゅう,き|虫=むし=insect, bug;虫歯=むしば=tooth decay=うし,くし
赤|セキ|red|Earth on top, with four strokes of hot red lava running down below.|You SAY the KEY is the red one? It shares せき with 石.|あか,あかい,あからむ,あからめる,しゃく|赤=あか=red;赤い=あかい=red;赤ちゃん=あかちゃん=baby`,
    `
学|ガク|study, learning|Three sparks over a child's head, under a cover: the ideas light up as the child studies.|GAH! COOl! I learned something. がく.|まな,まなぶ|学ぶ=まなぶ=to learn;学生=がくせい=student=がくしょう,がくそう;学校=がっこう=school
校|コウ|school|Next to a tree the paths of all the children cross. That is where the school is.|Hang your COAT on a hook at school. It shares こう with 工.|きょう|高校=こうこう=high school;校長=こうちょう=head teacher
交|コウ|mix, exchange, cross|Father puts the lid on and shakes, to mix it.|We exchange COATs.|まじ,まじわる,まじえる,ま,まじる,まざる,まぜる,か,かう,かわす,かわ,こもごも|交番=こうばん=police box;交通=こうつう=traffic, transport
字|ジ|character, letter|Indoors, under the roof, a child practises writing a character.|JEEp is a word of four letters. Another じ.|あざ,あざな,な|字=じ=character, handwriting=あざ,あざな;文字=もじ=letter, character=もんじ;漢字=かんじ=kanji
安|アン|cheap, peaceful|A woman under a roof, at peace. It helps that the rent is cheap.|ANN found somewhere cheap. Say AHN.|やす,やすい,やすまる,やすらか|安い=やすい=cheap;安全=あんぜん=safe, safety=あんせん
高|コウ|tall, expensive, high|A lid, a mouth, a frame and another mouth: a tower with windows upstairs and down. Tall, and expensive.|An expensive COAT hanging up high.|たか,たかい,だか,たかまる,たかめる|高い=たかい=tall, expensive
長|チョウ|long, chief|Long hair blowing back in the wind, on an old chief.|CHOsen as chief. Hold it long: ちょう.|なが,ながい,おさ|長い=ながい=long;社長=しゃちょう=company president;長男=ちょうなん=eldest son
新|シン|new|Stand by the tree with an axe. Soon you will have new wood.|A new SHIN pad. It shares しん with 心 and 森.|あたら,あたらしい,あら,あらた,にい|新しい=あたらしい=new;新聞=しんぶん=newspaper
見|ケン|see, look|An eye on a pair of legs. It walks about to see the sights.|KEN went to see it.|み,みる,みえる,みせる|見る=みる=to see, to look;見せる=みせる=to show;見学=けんがく=study visit, tour
行|コウ|go|Step on the left, stop on the right: a crossroads. Which way will you go?|Take your COAT and go.|い,いく,ゆ,ゆく,ゆき,いき,おこな,おこなう,おこ,ぎょう,あん|行く=いく=to go=ゆく;銀行=ぎんこう=bank;旅行=りょこう=trip, travel
来|ライ|come|A tree with two grains of rice in its branches. Birds come from all over.|Come and LIE down: らい.|く,くる,きた,きたる,きたす,き,こ,たい|来る=くる=to come=きたる;来月=らいげつ=next month;来週=らいしゅう=next week
食|ショク|eat, food|Under a peaked roof there is something good. Time to eat.|What a SHOCK, this food is good! SHOCK-oo: しょく.|く,くう,くらう,た,たべる,は,はむ,じき|食べる=たべる=to eat;食事=しょくじ=meal
飲|イン|drink|Food, and a yawning mouth held open over it. It pours the lot down: drink.|INN: a place to have a drink.|の,のむ,のみ,おん|飲む=のむ=to drink;飲み物=のみもの=a drink
会|カイ|meet, meeting|Under one roof, heads in a cloud. It must be a meeting.|We meet to fly a KITE.|あ,あう,あわせる,あつ,あつまる,え|会う=あう=to meet;会社=かいしゃ=company;会話=かいわ=conversation
言|ゲン|say, word|Lines of speech coming out of a mouth: what you say.|Say it aGAIN: げん.|い,いう,こと,ごん|言う=いう=to say=ゆう;言葉=ことば=word, language=けとば
話|ワ|talk, story|Words on your tongue. You are about to talk.|"WAh, wah, wah": all talk.|はな,はなす,はなし|話=はなし=talk, story=わ;話す=はなす=to speak;電話=でんわ=telephone
読|ドク|read|Words, and a scholar under a cover with his legs crossed. He is reading in bed.|The DOCtor reads your notes. DOCK-oo: どく.|よ,よむ,よみ,とく,とう|読む=よむ=to read;読書=どくしょ=reading books=とくしょ
書|ショ|write|A brush held over the sun, to write down the date.|SHOw me what you wrote. Keep it short: しょ.|か,かく,が,がき|書く=かく=to write;図書館=としょかん=library=ずしょかん;辞書=じしょ=dictionary
聞|ブン|hear, listen, ask|An ear pressed to the gate, to hear what they say inside.|Good hearing is a BOON. It shares ぶん with 分.|き,きく,きこえる,もん|聞く=きく=to hear, to ask;聞こえる=きこえる=to be heard
語|ゴ|language, word|Words from five mouths, all talking at once, each in a different language.|GO and learn a language.|かた,かたる,かたらう|日本語=にほんご=Japanese language=にっぽんご;英語=えいご=English language
国|コク|country|A jewel kept safe inside an enclosure. That is how a king sees his country.|COCKatoos come from another country. COCK-oo: こく.|くに|国=くに=country;中国=ちゅうごく=China=ちゅうこく;外国人=がいこくじん=foreigner
東|トウ|east|The sun coming up behind a tree. That way is east.|Dip a TOE in the sea on the east coast.|ひがし|東=ひがし=east=あずま,あづま,ひむかし,ひんがし,とん;東京=とうきょう=Tokyo=とうけい
西|セイ|west|A sheriff in a wide hat sits with his legs folded. He is from the wild west.|"What did you SAY?" asks the cowboy from the west.|にし,さい,す|西=にし=west=せい,しゃー;北西=ほくせい=northwest
南|ナン|south|A ten over a frame with a goat in it. The goats went south for the winter.|NAN has retired to the south. Say NAHN.|みなみ,な|南=みなみ=south=なん;東南=とうなん=southeast=ひがしみなみ
北|ホク|north|Two people back to back against the cold north wind.|HOCKey is played in the north. HOCK-oo: ほく.|きた|北=きた=north=ぺー;東北=とうほく=northeast, the Tohoku region=ひがしきた
気|キ|spirit, mood, air|Steam rising, and an X to mark where it came from. You can feel it in the air.|The KEY to a good mood.|け|元気=げんき=well, lively;天気=てんき=weather;人気=にんき=popularity=ひとけ,ひとげ,じんき
電|デン|electricity|Rain, with lightning running through it. Electricity!|Plug it in down in the DEN.||電気=でんき=electricity, light;電話する=でんわする=to phone
駅|エキ|station|A horse waits by a ruler that measures the miles: an old coaching station.|A shop EH... KEY? Someone is always asking for a lost key at the station. え, き.||駅=えき=station;駅員=えきいん=station worker
買|バイ|buy|Throw a net over some shells, which used to be money. Now you can buy things.|BUY: ばい. That one is free.|か,かう|買う=かう=to buy;買い物=かいもの=shopping=かいもん
米|こめ|rice|Grains of rice flying off the stalk in every direction.|COME and eat rice. Say KOH-meh.|よね,べい,まい,めえとる|米=こめ=rice (uncooked)=めーとる,めめ,べい,よね;米国=べいこく=the United States`,
    `
花|カ|flower|Grass, a person and a spoon: someone digging in the grass to plant a flower.|The CAR is covered in flowers. It shares か with 火 and 下.|はな,け|花=はな=flower;花見=はなみ=cherry blossom viewing;花びん=かびん=vase=はながめ,かへい
草|ソウ|grass, plant|The first grass, early in the spring.|SO much grass! It shares そう with 早.|くさ,ぐさ|草=くさ=grass=そう
茶|チャ|tea|Leaves of grass, a peaked roof and a tree: a tea hut among the tea bushes.|CHAt over a cup of tea.|さ|お茶=おちゃ=tea;茶色=ちゃいろ=brown
魚|ギョ|fish|A bent hook at the top, a scaly body like a rice field, and fire dots cooking it from below. Fish for dinner.|Fish GYOza. ぎょ.|うお,さかな,ざかな|魚=さかな=fish=うお;金魚=きんぎょ=goldfish
鳥|チョウ|bird|A bird's head and back, on little feet.|A bird is CHOsen as king of the sky. It shares ちょう with 長.|とり|鳥=とり=bird;白鳥=はくちょう=swan=しろとり,しらとり
肉|ニク|meat|A frame with two people's worth of ribs hanging in it: a butcher's window.|NICK some meat from the plate. NICK-oo: にく.|しし|肉=にく=meat=しし;肉屋=にくや=butcher's shop
内|ナイ|inside|A person inside a frame. They are inside.|A NIght inside: ない.|うち,だい|内=うち=inside, home=ない;国内=こくない=domestic, within the country=こくだい,くぬち;家内=かない=(my) wife=やうち
海|カイ|sea|Water in every direction. That is the sea.|A KITE flying over the sea.|うみ|海=うみ=sea=み,わた,わだ;海外=かいがい=overseas;日本海=にほんかい=Sea of Japan
空|クウ|sky, empty|A hole in the roof, and a craft drifting past in the empty sky.|A COOl, empty sky.|そら,あ,あく,あき,あける,から,す,すく,すかす,むな,むなしい|空=そら=sky=から,うろ,うつお,うつほ,うつせ,くう;空気=くうき=air;空港=くうこう=airport
風|フウ|wind|An insect caught in a wind frame: the wind blows it along.|Only a FOOl flies a kite in this wind.|かぜ,かざ,ふ|風=かぜ=wind=ふり,ふう;台風=たいふう=typhoon
春|シュン|spring|Three people's worth of clothes on top, but the sun is out below. It must be spring.|SHOOt! Up comes a new shoot in spring. しゅん is SHOON.|はる|春=はる=spring;春休み=はるやすみ=spring holiday
夏|カ|summer|A hot head and slow feet. It is summer.|The CAR is like an oven in summer. か again.|なつ,が,げ|夏=なつ=summer=か,げ;夏休み=なつやすみ=summer holiday
秋|シュウ|autumn|The grain turns the colour of fire. Autumn.|You lose a SHOE in the autumn leaves. しゅう.|あき,とき|秋=あき=autumn=とき;秋分=しゅうぶん=autumn equinox
冬|トウ|winter|Slow feet on the ice. Winter.|Your TOEs freeze in winter.|ふゆ|冬=ふゆ=winter;冬休み=ふゆやすみ=winter holiday
朝|チョウ|morning|The sun in the grass is up while the moon has not set yet. Early morning.|You are CHOsen to make breakfast this morning.|あさ|朝=あさ=morning=あした,ちょう;今朝=けさ=this morning=こんちょう;朝食=ちょうしょく=breakfast=あさげ,あさけ
昼|チュウ|daytime, noon|You measure the sunrise with a ruler. When the sun is high enough, it is daytime.|You CHEW your lunch at noon.|ひる|昼=ひる=noon, daytime;昼ご飯=ひるごはん=lunch
夜|ヤ|night|Put the lid on the day. A person sees the evening turn into night.|"YAwn!" It is night.|よ,よる|夜=よる=night=よ,や;今夜=こんや=tonight
里|リ|village|A rice field on top of the earth. Where there is food, a village grows up.|READy to go home to the village. り.|さと|里=さと=village, home town=り
野|ヤ|field, plain|The land that lies in advance of the village: an open field.|"YAhoo!" you shout across the field.|の,しょ|野球=やきゅう=baseball;野原=のはら=field, plain
町|チョウ|town|A rice field nailed to a street corner: once it is built on, it is a town.|A town is CHOsen to hold the games.|まち|町=まち=town=ちょう
村|ソン|village|A few trees and an inch of land. It is only a small village.|A father and SON run the village. Say SOHN.|むら|村=むら=village=そん;村長=そんちょう=village mayor=むらおさ
京|キョウ|capital|A lid, a mouth and something small: a tall gate with a small person shouting "Welcome to the capital!"|KYOto was the old capital. きょう.|みやこ,けい,きん|東京=とうきょう=Tokyo=とうけい;京都=きょうと=Kyoto;上京する=じょうきょうする=to go to Tokyo
市|シ|city, market|A lid of canvas with cloth hanging down: a market stall in the city.|SHE sells at the market.|いち|市=し=city=いち;市場=いちば=market=しじょう;市長=しちょう=mayor
店|テン|shop|A fortune-telling stall under a shelter. It is a shop.|A shop where everything costs TEN yen. It shares てん with 天.|みせ,たな|店=みせ=shop=てん,たな;店員=てんいん=shop assistant=ていいん;書店=しょてん=bookshop
家|カ|house, home|A pig under a roof. In the old days the pig lived in the house too.|A CAR outside the house. か.|いえ,や,うち,け|家=いえ=house, home=うち,け,や,か,んち;家族=かぞく=family;作家=さっか=writer
室|シツ|room|You come in under the roof and arrive in your room.|She SHEETs the furniture in the room. SHEET-soo: しつ.|むろ|教室=きょうしつ=classroom;室内=しつない=indoors
屋|や|shop, roof|You arrive under a flag roof. The flag tells you what the shop sells.|YAH! The shop is open. It shares や with 夜.|おく|本屋=ほんや=bookshop=ほんおく;部屋=へや=room;屋上=おくじょう=rooftop
院|イン|institution|A complete building up on the hill: a hospital or some other institution.|An INN on the hill became an institution. It shares いん with 飲.||病院=びょういん=hospital;大学院=だいがくいん=graduate school;入院=にゅういん=going into hospital
堂|ドウ|hall|Three sparks light up the cover, a mouth sings, and the earth floor shakes. A concert in the hall.|DOUGH balls are served in the hall.||食堂=しょくどう=canteen, dining hall=じきどう
道|ドウ|road, way|A neck, stretched out to see how far the road goes.|A trail of DOUGH along the road.|みち,いう,とう|道=みち=road, way=どう,ち,ぢ;水道=すいどう=water supply, tap water;茶道=さどう=tea ceremony=ちゃどう`,
    `
兄|キョウ|older brother|A big mouth on legs, always telling you what to do. Your older brother.|Your older brother has moved to KYOto.|あに,けい|兄=あに=(my) older brother=けい,にい,このかみ;お兄さん=おにいさん=older brother;兄弟=きょうだい=brothers and sisters=けいてい
弟|ダイ|younger brother|A boy with his hair in horns, playing with a bow. Your younger brother.|Your younger brother wants to DYE his hair.|おとうと,てい,で|弟=おとうと=younger brother=てい,おとと,おと
姉|シ|older sister|The woman who goes to the market for the family: your older sister.|SHE is my older sister. し.|あね,はは|姉=あね=(my) older sister=し,ねえ;お姉さん=おねえさん=older sister
妹|マイ|younger sister|A woman, but not yet: she is still small. Your younger sister.|MY younger sister.|いもうと|妹=いもうと=younger sister=いも;姉妹=しまい=sisters=きょうだい
私|シ|I, private|Grain with an arm round it. "This is private. I grew it."|SHE wants to know what I do in private.|わたくし,わたし|私=わたし=I, me=あたし,あたくし,あたい,あて,わらわ,わし,あっし,わっし,わい,わて,わたい,し,わたくし,わっち;私立=しりつ=private (school)=わたくしりつ
親|シン|parent, close|Someone stands on top of a tree to see if you are coming home. That is a parent.|A parent kisses your sore SHIN better.|おや,した,したしい,したしむ|親=おや=parent=しん;両親=りょうしん=parents=ふたおや;父親=ちちおや=father;親しい=したしい=close, friendly=ちかしい
思|シ|think|A rice field over a heart. The farmer cannot stop thinking about the harvest.|What does SHE think?|おも,おもう,おもえら,おもえらく,おぼ,おぼす|思う=おもう=to think;思い出す=おもいだす=to remember, to recall
黒|コク|black|A village on fire. Everything is burnt black.|A black COCKatoo. It shares こく with 国.|くろ,くろずむ,くろい|黒=くろ=black;黒い=くろい=black
色|ショク|colour|A bent hook lifts a coiled snake with skin in every colour.|What a SHOCK, that colour! It shares しょく with 食.|いろ,しき|色=いろ=colour=しょく,しき;赤色=あかいろ=red=せきしょく
味|ミ|flavour, taste|The mouth says "not yet": taste it first, the flavour is not right.|Let ME taste it.|あじ,あじわう|味=あじ=flavour, taste=み;意味=いみ=meaning
飯|ハン|cooked rice, meal|Food, and a hand pushing against the bowl: no more rice for me!|HAND me the rice. It shares はん with 半.|めし|ご飯=ごはん=cooked rice, meal;夕飯=ゆうはん=evening meal=ゆうめし;朝ご飯=あさごはん=breakfast
館|カン|public building, hall|Food at the government office: a big public building with its own canteen.|You CAN go in: it is a public building.|やかた,たて|映画館=えいがかん=cinema;旅館=りょかん=Japanese inn;会館=かいかん=assembly hall
場|ジョウ|place|Earth lit by the sun's rays: a sunny place to sit.|JOE knows a good place.|ば,ちょう|場所=ばしょ=place;場合=ばあい=case, situation;工場=こうじょう=factory=こうば
地|チ|ground, land|The earth, and also whatever crawls on it: the ground.|CHEAp ground: ち.|じ|地図=ちず=map;地下鉄=ちかてつ=underground railway;土地=とち=land=どおじ,どじ,どち
世|セ|world, generation|Three tens tied together: thirty years is one generation of the world.|SEt the world to rights. せ.|よ,せい,そう|世界=せかい=world;世話=せわ=care, looking after
界|カイ|world, boundary|A person stands between the rice fields, marking the boundary of their world.|See the whole world from a KITE.||世界=せかい=world;世界中=せかいじゅう=all over the world
元|ゲン|origin, former|Two people's legs, from the very origin of the family.|Start aGAIN from the origin.|もと,がん|元気=げんき=well, lively;元日=がんじつ=New Year's Day=がんにち;元=もと=former, origin=げん,ゆあん
多|タ|many, a lot|One evening after another. That is a lot of evenings.|Eat a lot and end up TALL. Say TAH: た.|おお,おおい,まさ,まさに,まさる|多い=おおい=many, a lot;多分=たぶん=probably;多少=たしょう=more or less, somewhat
少|ショウ|few, a little|Something small, and then a slice is cut off. Now there is only a little.|A SHOW with only a few people watching. It shares しょう with 小.|すく,すくない,すこ,すこし|少ない=すくない=few, not many;少し=すこし=a little;少年=しょうねん=boy
近|キン|near|You can hear the axe on the road. Someone is near.|I am KEEN to live near the station.|ちか,ちかい,こん|近い=ちかい=near;近所=きんじょ=neighbourhood;最近=さいきん=recently
週|シュウ|week|You go all around the road and are back where you began: that is a week.|One new pair of SHOEs a week.||一週間=いっしゅうかん=one week;毎週=まいしゅう=every week;週末=しゅうまつ=weekend;先週=せんしゅう=last week
回|カイ|times, go round|A mouth inside an enclosure, like a wheel in a wheel. It goes round, how many times?|The KITE goes round and round.|まわ,まわる,まわり,まわす,まわし,もとお,もとおる,か,かえる,え|回る=まわる=to go round=めぐる,もとおる,みる;一回=いっかい=once;今回=こんかい=this time
合|ゴウ|fit, match|A peaked roof, one line and a mouth: the lid fits the pot exactly.|These shoes fit. GO, GO! ごう is a long GO.|あ,あう,あい,あわす,あわせる,がっ,かっ|合う=あう=to fit, to match=おう;試合=しあい=match, game;場合=ばあい=case, situation
同|ドウ|same|One mouth in a frame. Every window in the block is the same.|Every bun is made of the same DOUGH.|おな,おなじ|同じ=おなじ=same=おんなじ;同時=どうじ=same time
止|シ|stop|A foot planted on the ground. Stop!|"Stop!" SHE says.|と,とまる,ど,どまり,とめる,どめ,とど,とどめる,とどめ,とどまる,や,やめる,やむ,よ,よす,さ,さす,さし|止まる=とまる=to stop=とどまる,やまる;止める=とめる=to stop (something)=やめる,とどめる;中止=ちゅうし=cancellation
歩|ホ|walk|Stop for a few seconds, then go on. That is how you walk.|HOp or walk, it is up to you. ほ.|ある,あるく,あゆ,あゆむ,ぶ,ふ|歩く=あるく=to walk;散歩=さんぽ=a walk;歩道=ほどう=pavement
走|ソウ|run|A foot kicking up earth. It runs!|SO fast! It shares そう with 早.|はし,はしる|走る=はしる=to run
方|ホウ|direction, way, person|A man pointing the way with his arm stretched out.|Which way is HOme? ほう.|かた,がた|方=かた=person (polite), way of doing=ほう,さま,がた,へ,べ,え;方法=ほうほう=method;話し方=はなしかた=way of speaking
矢|や|arrow|An arrow with a sharp head and feathers at the end.|"YAH!" goes the archer. や.|し|矢=や=arrow=さ;矢印=やじるし=arrow sign
体|タイ|body|A person's book: your whole life is written on your body.|TIE a belt round your body.|からだ,かたち,てい|体=からだ=body=たい,てい;体重=たいじゅう=body weight;大体=だいたい=roughly, mostly
弓|キュウ|bow|A bow, bent and ready to shoot.|Archers QUEUE up with their bows. It shares きゅう with 九 and 休.|ゆみ|弓=ゆみ=bow (for arrows)=ゆ,きゅう,たらし`,
    `
族|ゾク|family, tribe|They all face one direction, bent over with their arrows. A tribe on the hunt.|A family of ZOCKs? Hang your SOCK up and make it buzz: ZOCK-oo, ぞく.||家族=かぞく=family;水族館=すいぞくかん=aquarium=すいぞっかん
勉|ベン|effort|You would rather avoid it, but you use your power and make an effort.|BEN makes an effort.|つと,つとめる|勉強=べんきょう=study
強|キョウ|strong|An insect with a bow, guarding what is private. Small, but strong.|The strong wrestlers live in KYOto.|つよ,つよい,つよまる,つよめる,し,しいる,こわ,こわい,ごう|強い=つよい=strong=こわい;勉強する=べんきょうする=to study
教|キョウ|teach|An old man, a child and a stick. That is how they used to teach.|She teaches in KYOto.|おし,おしえる,おそ,おそわる|教える=おしえる=to teach, to tell;教室=きょうしつ=classroom;教会=きょうかい=church
習|シュウ|learn, practise|White wings: a young bird learns to fly.|You learn to tie your SHOE.|なら,ならう,ならい,じゅ|習う=ならう=to learn;練習=れんしゅう=practice;習字=しゅうじ=calligraphy practice
羽|はね|feather, wing|Two wings with their feathers showing.|HA! NEver seen a wing so big. は, ね.|は,わ,う|羽=はね=feather, wing=は,わ,ば,ぱ,う
文|ブン|sentence, writing|A lid over a big X: a sentence, crossed out and written again.|A good sentence is a BOON. It shares ぶん with 分.|ふみ,あや,もん|文=ぶん=sentence=ふみ,もん,あや;作文=さくぶん=essay, composition=さくもん;文化=ぶんか=culture
漢|カン|China, Han|Water, grass, and a big man with a wide mouth: the people of the river plains of China.|You CAN read Chinese characters.||漢字=かんじ=kanji
英|エイ|English, excellent|A flower of grass in the centre: the best, excellent. It also stands for England.|English starts with A: えい.|はなぶさ|英語=えいご=English language;英国=えいこく=Britain;英会話=えいかいわ=English conversation
問|モン|question, ask|A mouth at the gate, asking a question.|A MONk asks a question. It shares もん with 門.|と,とう,とい,とん|問題=もんだい=problem, question;質問=しつもん=question;問う=とう=to ask
題|ダイ|topic, title|This, at the head of the page: the title.|I DIED when I saw the exam topic.||題=だい=title, topic;話題=わだい=topic of conversation;宿題=しゅくだい=homework
答|トウ|answer|Slips of bamboo that fit together: a question and its answer.|The answer is on the tip of my TOE.|こた,こたえる,こたえ|答える=こたえる=to answer;答え=こたえ=an answer=いらえ
質|シツ|quality, substance|Two axes chop open a shell to check its quality.|Bed SHEETs of good quality. It shares しつ with 室.|たち,ただ,ただす,もと,わりふ,しち,ち|質=しつ=quality=たち,しち;質問する=しつもんする=to ask a question
試|シ|try, test|Words at a ceremony. You try them out first.|SHE will try anything.|こころ,こころみる,ため,ためす|試す=ためす=to try out;試合=しあい=match, game;試験=しけん=exam
験|ケン|test, experience|Horses are gathered together to test which is best.|KEN fails the test. It shares けん with 見 and 犬.|あかし,しるし,ため,ためす,ためし,げん|経験=けいけん=experience;受験=じゅけん=taking an exam
研|ケン|polish, sharpen|A stone between a pair of posts, for sharpening knives.|KEN sharpens his wits.|と,とぐ|研究=けんきゅう=research;研究室=けんきゅうしつ=laboratory, study
究|キュウ|research, investigate|Nine people go down a hole to investigate.|They QUEUE up to investigate.|きわ,きわめる,く|研究者=けんきゅうしゃ=researcher
仕|シ|serve, work for|A person who works for a scholar.|SHE works for the king.|つか,つかえる,じ|仕事=しごと=work, job;仕方=しかた=way, method
事|ジ|matter, thing|A hand holding a long pole with everything hung on it: all the things you have to deal with.|The JEEp is a serious matter.|こと,つか,つかう,つかえる,ず|事=こと=thing, matter=こん,じ,ごと;大事=だいじ=important=おおごと;返事=へんじ=reply;火事=かじ=fire (accident)
社|シャ|company, shrine|An altar on a piece of earth: a shrine. Later, a company with a shrine on the roof.|The SHAh owns the company. It shares しゃ with 車.|やしろ|会社=かいしゃ=company;神社=じんじゃ=Shinto shrine=じんしゃ;社会=しゃかい=society
員|イン|member, staff|A mouth and a shell: you say your name and pay your money, and you are a member.|The staff of the INN.||会員=かいいん=member;会社員=かいしゃいん=office worker;店員=てんいん=shop assistant=ていいん
業|ギョウ|business, profession|A row of spikes and a sheep on a tree. It is an odd business, but it pays.|A GYOza business. Hold it long: ぎょう.|わざ,ごう|工業=こうぎょう=manufacturing industry;授業=じゅぎょう=lesson, class;業者=ぎょうしゃ=trader, contractor
作|サク|make|A person with a saw. They are going to make something.|Make a SACK out of cloth. SACK-oo: さく.|つく,つくる,つくり,づく,づくり,さ|作る=つくる=to make;作文=さくぶん=essay, composition=さくもん;作品=さくひん=a work (of art)
用|ヨウ|use, errand|A fence with a pole through it, ready to use.|Use the YO-yo. よう.|もち,もちいる|用事=ようじ=errand, things to do;用意=ようい=preparation;使用=しよう=use
起|キ|get up, happen|Run yourself out of bed. Get up!|Turn the KEY and get up.|お,おきる,おこる,おこす,おこ,た,たつ|起きる=おきる=to get up, to happen;起こす=おこす=to wake (someone)
着|チャク|wear, arrive|A sheep with its eye on your jumper. You wear its wool.|CHUCK on a coat and wear it. CHUCK-oo: ちゃく.|き,きる,きせる,つ,つく,つける,じゃく|着る=きる=to wear;着く=つく=to arrive=はく;着物=きもの=kimono=きるもの;下着=したぎ=underwear
羊|ヨウ|sheep|A sheep's head with two horns and a woolly face.|The sheep plays with a YO-yo.|ひつじ|羊=ひつじ=sheep;羊毛=ようもう=wool
台|ダイ|stand, counter for machines|Something private, on top of a mouth-shaped box: a stand to show it on.|The cake stand is made of DYEd glass.|うてな,われ,つかさ,たい|台所=だいどころ=kitchen=だいどこ;一台=いちだい=one machine or vehicle;台風=たいふう=typhoon
通|ツウ|pass through, commute|A hook on a road you use every day: you pass through it to commute.|TWO roads pass through here. つう.|とお,とおる,とおり,どお,どおり,とおす,とおし,どおし,かよ,かよう,つ|通る=とおる=to pass through;通う=かよう=to commute;通学=つうがく=travelling to school
正|セイ|correct|One line to stop at. You stop exactly on it. Correct!|"SAY it again. Correct!"|ただ,ただしい,ただす,まさ,まさに,しょう|正しい=ただしい=correct;正月=しょうがつ=New Year;正午=しょうご=noon`,
    `
送|ソウ|send|Someone waves on the road to see off a parcel you send.|SO, send it!|おく,おくる|送る=おくる=to send;放送=ほうそう=broadcast
運|ウン|carry, luck|An army on the road, carrying everything with it. You need luck too.|"OOhn!" you groan as you carry it. うん.|はこ,はこぶ|運ぶ=はこぶ=to carry;運動=うんどう=exercise;運転=うんてん=driving;運がいい=うんがいい=lucky
開|カイ|open|A gate, and a pair of hands pulling the bar off. Open!|Open the window and fly the KITE.|ひら,ひらく,ひらき,びら,びらき,ひらける,あ,あく,あける|開ける=あける=to open=ひらける,はだける;開く=ひらく=to open, to hold (an event)=あく;開会=かいかい=opening of a meeting
始|シ|begin|A woman on the stand. The speech is about to begin.|SHE begins.|はじ,はじめる,はじまる|始まる=はじまる=to begin;始める=はじめる=to begin (something);開始=かいし=start
終|シュウ|end|The thread runs out in winter: the end of the year.|The end of a SHOElace.|お,おわる,おわ,おえる,つい,ついに|終わる=おわる=to end;終わり=おわり=end;終電=しゅうでん=last train
待|タイ|wait|One step from the temple, you wait to be let in.|TIE up the horse and wait.|ま,まつ,まち|待つ=まつ=to wait;期待=きたい=expectation
持|ジ|hold, have|A hand at the temple holding a candle.|I have a JEEp.|も,もつ,もち,もてる|持つ=もつ=to hold, to have;気持ち=きもち=feeling;持ち物=もちもの=belongings
使|シ|use|A person tells an officer to use his rod.|SHE will use it.|つか,つかう,つかい,づか,づかい|使う=つかう=to use;大使館=たいしかん=embassy;使い方=つかいかた=way of using
借|シャク|borrow|A person borrowed it long ago and still has not brought it back.|SHACK to rent? I will borrow one. SHACK-oo: しゃく.|か,かりる|借りる=かりる=to borrow;借金=しゃっきん=debt
貸|タイ|lend|You replace your shell money with a promise: you lend it.|I lend him a TIE.|か,かす,かし|貸す=かす=to lend
売|バイ|sell|A scholar under a cover, on tired legs, trying to sell his books.|You sell, they BUY. Both are ばい.|う,うる,うれる|売る=うる=to sell;売り場=うりば=sales counter;売店=ばいてん=stall, kiosk
住|ジュウ|live, reside|The person who is master here. This is where they live.|JUIce is free for all who live here. It shares じゅう with 十.|す,すむ,すまう,ず,ずまい,ぢゅう,ちゅう|住む=すむ=to live, to reside;住所=じゅうしょ=address
知|チ|know|An answer as quick as an arrow from the mouth. You know it.|Be CHEEky if you know it all. It shares ち with 地.|し,しる,しらせる|知る=しる=to know;知人=ちじん=acquaintance;お知らせ=おしらせ=notice, announcement
考|コウ|think, consider|An old man bent into a question mark. He is thinking it over.|Think: will I need a COAT?|かんが,かんがえる,かんがえ|考える=かんがえる=to think, to consider;考え=かんがえ=idea, thought;参考書=さんこうしょ=reference book
歌|カ|song, sing|Can do, can do, says the yawning mouth. It is singing a song.|Sing a song in the CAR.|うた,うたう|歌=うた=song;歌う=うたう=to sing;歌手=かしゅ=singer
物|ブツ|thing, object|A cow with streamers, sold at the fair along with all sorts of things.|BOOTS are useful things. BOOTS-oo: ぶつ.|もの,もつ|物=もの=thing=もん,ぶつ;食べ物=たべもの=food;動物=どうぶつ=animal;荷物=にもつ=luggage
品|ヒン|goods, quality|Three mouths, three boxes stacked up. Goods.|A HINt of quality. Say HEEN.|しな,ほん|品物=しなもの=goods;食品=しょくひん=food products
紙|シ|paper|Thread pressed flat, with a family name written on it: paper.|SHEET of paper: SHE. し.|かみ|紙=かみ=paper=し;手紙=てがみ=letter;表紙=ひょうし=cover (of a book)
図|ズ|diagram, plan|An enclosure with dots and a cross: a treasure map.|A plan of the ZOO. ず.|え,はか,はかる,と|図=ず=diagram;地図=ちず=map;図書館=としょかん=library=ずしょかん
画|ガ|picture, stroke|A field with a stem, drawn in one line and set in an open box. A picture in its frame.|GAsp at the picture. が.|えが,えがく,かく,かくする,かぎ,かぎる,はかりごと,はか,はかる,え,かい|映画=えいが=film;画家=がか=painter;計画=けいかく=plan
写|シャ|copy, photograph|Under the cover of a black cloth he gives you your photograph.|The SHAh has his photograph taken.|うつ,うつす,うつる,うつし,じゃ|写真=しゃしん=photograph;写す=うつす=to copy
映|エイ|reflect, project|The sun shines from the centre of the lens and projects a film.|An A-list film: えい.|うつ,うつる,うつす,は,はえる,ば,ばえ|映画=えいが=film;映る=うつる=to be reflected, to appear on screen
音|オン|sound|Someone stands on the sun. Imagine the sound they make!|Switch the sound ON. おん.|おと,ね,いん,のん|音=おと=sound=ね,おん;音楽=おんがく=music;発音=はつおん=pronunciation
広|コウ|wide, spacious|A private shelter with nobody else in it. So spacious!|A spacious COAT.|ひろ,ひろい,ひろまる,ひろめる,ひろがる,ひろげる|広い=ひろい=wide, spacious;広場=ひろば=square, plaza;広告=こうこく=advertisement
悪|アク|bad|The one next in line with a bad heart: they push in.|A bad ACtor. ACK-oo: あく.|わる,わるい,あ,あし,にく,にくい,ああ,いずくに,いずくんぞ,にくむ,お|悪い=わるい=bad=にくい,がたい;最悪=さいあく=the worst
楽|ラク|fun, easy, comfortable|White light and four sparks round a tree. A party! What fun.|LUCKy you, it is easy. LACK-oo: らく.|たの,たのしい,たのしむ,この,このむ,がく,ごう|楽しい=たのしい=fun, enjoyable;楽=らく=easy, comfortable=がく;音楽=おんがく=music
別|ベツ|separate, another|A mouth, power and a knife: bite, pull or cut, and it comes apart. Separate.|Place your BETS on separate horses. BETS-oo: べつ.|わか,わかれる,わ,わける|別に=べつに=not particularly;別の=べつの=another, different;特別=とくべつ=special;別れる=わかれる=to part, to separate
特|トク|special|The temple keeps a cow. It must be a special one.|TALK about something special. TALK-oo: とく.||特に=とくに=especially;特急=とっきゅう=limited express train
主|シュ|master, main|A king with a dot on top, like a flame. He is the master.|"SHOO!" says the master. It shares しゅ with 手.|ぬし,おも,あるじ,す,しゅう|主人=しゅじん=husband, master=あるじ;主に=おもに=mainly;主語=しゅご=subject (grammar)
代|ダイ|generation, replace, fee|A person takes the old stake out and puts in a new one. One generation replaces another.|One generation DIEs out, the next begins.|か,かわる,かわ,かわり,がわ,がわり,が,かえる,よ,しろ,たい|時代=じだい=era, period;代わりに=かわりに=instead;電気代=でんきだい=electricity bill`,
    `
無|ム|nothing, without|A bundle on the fire. Soon there is nothing.|A cow without a MOO. む.|な,ない,ぶ|無料=むりょう=free of charge;無理=むり=impossible, unreasonable;無い=ない=there is not
不|フ|not, un-|A bird flying up at the ceiling. It is not going to get through.|You are not a FOOl. Keep it short: ふ.|ぶ|不便=ふべん=inconvenient=ふびん;不安=ふあん=anxiety;不足=ふそく=shortage
者|シャ|person, someone who|An old man out in the sun. He is a person who has seen a lot.|The SHAh is a person too.|もの|医者=いしゃ=doctor;学者=がくしゃ=scholar;読者=どくしゃ=reader
重|ジュウ|heavy|A cart with load upon load stacked on the axle. Heavy!|A heavy crate of JUIce.|え,おも,おもい,おもり,おもなう,かさ,かさねる,かさなる,ちょう|重い=おもい=heavy;体重=たいじゅう=body weight;重ねる=かさねる=to pile up
自|ジ|self|A dot over an eye, right where your nose is. You point at your nose to say "myself".|I drive the JEEp myself.|みずか,みずから,おの,おのずから,おのずと,し|自分=じぶん=oneself;自転車=じてんしゃ=bicycle=じでんしゃ;自由=じゆう=freedom;自動車=じどうしゃ=car
公|コウ|public|Eight people sharing something private. Now it is public.|A COAT left in a public place.|おおやけ,く|公園=こうえん=park;公開=こうかい=opening to the public
有|ユウ|have, exist|A hand reaching out for the moon. Some people have everything.|YOU have it.|あ,ある,う|有る=ある=to exist, to have;有名=ゆうめい=famous;有料=ゆうりょう=charged for, not free
医|イ|doctor, medicine|The doctor keeps an arrow in a box: the first needle.|"EEE!" you squeal at the doctor's. い.|いやす,いする,くすし|医学=いがく=medical science;医者=いしゃ=doctor
病|ビョウ|ill, sick|Third in the queue for a sickbed. You must be ill.|"BE YOur best," says the nurse to the sick. びょう.|や,やむ,やみ,やまい,へい|病気=びょうき=illness=やまいけ;病院=びょういん=hospital;病人=びょうにん=sick person
死|シ|die, death|Bare bones and a spoon. He starved to death.|SHE is dead.|しぬ,しに|死ぬ=しぬ=to die;死者=ししゃ=the dead
旅|リョ|trip, travel|They head in one direction, bent under their bags, people following behind. A trip.|A trip to RIO, said quickly: りょ.|たび|旅行=りょこう=trip, travel;旅=たび=journey=りょ;旅館=りょかん=Japanese inn
洋|ヨウ|ocean, Western|Water full of white waves, like a flock of sheep. The ocean.|A YO-yo floating in the ocean. It shares よう with 羊.||洋服=ようふく=Western clothes;西洋=せいよう=the West;東洋=とうよう=the East
服|フク|clothes|By the light of the moon someone is kneeling with a hand out, to pick up their clothes.|HOOK up your clothes. HOOK-oo: ふく.||服=ふく=clothes=ぶく;洋服=ようふく=Western clothes
銀|ギン|silver|A stubborn metal: it will never be gold. Silver.|GIN in a silver cup. Hard g: ぎん.|しろがね|銀=ぎん=silver=かね,かな,しろがね,しろかね;銀行=ぎんこう=bank;銀色=ぎんいろ=silver colour
料|リョウ|fee, materials|Rice measured out with a ladle: your fee for the day.|What is the fee to fly to RIO? りょう.||料理=りょうり=cooking, a dish;料金=りょうきん=fee, charge;無料=むりょう=free of charge
理|リ|reason, logic|The king runs the village by reason.|REAson starts with り.|ことわり|理由=りゆう=reason=わけ;料理=りょうり=cooking, a dish;地理=ちり=geography
計|ケイ|measure, plan|Words and ten fingers: you count out loud to measure it.|Measure the flour for the CAke. けい.|はか,はかる,はからう|時計=とけい=clock, watch=ときはかり;計画=けいかく=plan;合計=ごうけい=total
意|イ|mind, meaning, intention|Someone stands in the sun with a hand on their heart and says what they mean.|"EEE, what did you mean by that?"||意見=いけん=opinion;意味=いみ=meaning;注意=ちゅうい=caution, attention
度|ド|degree, times|Under a shelter a right hand counts to twenty degrees.|Put the DOUGH in at two hundred degrees. Keep it short: ど.|たび,た,たい,と,たく|今度=こんど=this time, next time;一度=いちど=once=ひとたび;三十度=さんじゅうど=thirty degrees
真|シン|true, real|Ten eyes looked at it, one by one, then eight more. It must be true.|It is true: I broke my SHIN.|ま,まこと|写真=しゃしん=photograph;真ん中=まんなか=the middle;真っ白=まっしろ=pure white=ましろ
以|イ|by means of, than|A person on the right pushes a plough on the left, by means of hard work.|"EEE, more than that?"|もっ,もって|以上=いじょう=more than, at least;以下=いか=less than, at most=いげ;以外=いがい=other than;以前=いぜん=before, formerly
急|キュウ|hurry, sudden|A bent hook and a hand grab at your heart. Hurry!|Hurry, or there will be a QUEUE.|いそ,いそぐ,いそぎ,せ,せく|急ぐ=いそぐ=to hurry;急に=きゅうに=suddenly;特急=とっきゅう=limited express train
集|シュウ|gather, collect|Small birds gather in a tree.|Collect SHOEs.|あつ,あつまる,あつめる,つど,つどう|集める=あつめる=to collect;集まる=あつまる=to gather;集中=しゅうちゅう=concentration
動|ドウ|move|Something heavy. With enough power, it will move.|DOUGH moves as it rises.|うご,うごく,うごかす|動く=うごく=to move;動物=どうぶつ=animal;動物園=どうぶつえん=zoo;自動=じどう=automatic
発|ハツ|depart, emit|You burst out of the tent and your legs carry you off. Depart!|HATS on, we depart. HATS-oo: はつ.|た,たつ,あば,あばく,おこ,おこる,つか,つかわす,はな,はなつ,ほつ|出発=しゅっぱつ=departure;発音=はつおん=pronunciation;発見=はっけん=discovery
建|ケン|build|Draw the plans with a brush, take a long stride across the site, and build.|KEN builds his own house.|た,たてる,たて,だ,だて,たつ,こん|建てる=たてる=to build;建物=たてもの=building
転|テン|turn, roll|The car hits a cloud of dust and starts to roll.|It rolls over TEN times.|ころ,ころがる,ころげる,ころがす,ころぶ,まろ,まろぶ,うたた,うつ,うつる,くる,くるめく|転ぶ=ころぶ=to fall over=まろぶ;自転車=じてんしゃ=bicycle=じでんしゃ;運転手=うんてんしゅ=driver
注|チュウ|pour, pay attention|The master pours the water. Pay attention, or he will spill it.|CHEW, then pour a drink.|そそ,そそぐ,さ,さす,つ,つぐ|注意=ちゅうい=caution, attention;注文=ちゅうもん=an order=ちゅうぶん
去|キョ|leave, past|You leave your private piece of earth behind. It is in the past.|I left KYOto in the past. Short: きょ.|さ,さる,こ|去年=きょねん=last year=こぞ;去る=さる=to leave
曜|ヨウ|day of the week|The sun flies past on the wings of a small bird, one day of the week after another.|YO! What day is it?||曜日=ようび=day of the week;日曜日=にちようび=Sunday;月曜日=げつようび=Monday;金曜日=きんようび=Friday`,
    `
当|トウ|hit, right|Three sparks fly as the hand hits the target.|It hit my TOE.|あ,あたる,あたり,あてる,あて,まさ,まさに,まさにべし|本当=ほんとう=truth, really=ほんと,ほんとー;当たる=あたる=to hit, to be right;弁当=べんとう=boxed lunch
太|タイ|fat, thick|A big person with a dot of a belly button showing. Fat.|His TIE sits on his fat tummy.|ふと,ふとい,ふとる,た|太い=ふとい=thick, fat;太る=ふとる=to get fat;太陽=たいよう=sun
光|コウ|light, shine|Three sparks fly from one torch as the legs run past. Light!|A shiny COAT.|ひか,ひかる,ひかり|光=ひかり=light;光る=ひかる=to shine;日光=にっこう=sunlight
丸|まる|round|Nine and a dot. Roll the nine up and it is round.|MARble: a round thing. ま, る.|まるめる,まるい,がん|丸い=まるい=round=まろい;丸=まる=circle=がん
毛|け|hair, fur|A hand gone wild with one line too many and a curl at the end: hair.|KEpt hair: a lock in a box. け.|もう|毛=け=hair, fur=もう
戸|と|door|A flag roof over a door with one panel.|TOp half of the door. と.|こ|戸=と=door=こ
才|サイ|talent, years old|A plant with one shoot leaning out. It has talent.|A SIgh: "So young, and so much talent." さい.||天才=てんさい=genius;二十才=はたち=twenty years old
豆|トウ|bean|A pot with a lid, on a stand. Beans are cooking.|A bean between your TOEs.|まめ,ず|豆=まめ=bean;豆ふ=とうふ=tofu;コーヒー豆=コーヒーまめ=coffee beans
皿|さら|plate, dish|A dish seen from the side, with a pattern painted on it.|SARAh washes the plates. さ, ら.|べい|皿=さら=plate, dish
平|ヘイ|flat, level, calm|A pair of scales with the same on each side. Level.|HAY spread flat on the field. へい.|たい,たいら,たいらげる,ひら,びょう,ひょう|平ら=たいら=flat=だいら;平日=へいじつ=weekday=ひらび;平和=へいわ=peace=ぴんふ,ぴんほー
化|カ|change, -ization|A person bends over a spoon and changes shape.|The CAR changes into a robot.|ば,ばける,ばかす,ふ,ふける,け,けする|文化=ぶんか=culture;化学=かがく=chemistry=ばけがく;強化=きょうか=strengthening
記|キ|write down, record|Words about yourself: you write them down in a diary.|The KEY to the diary.|しる,しるす|日記=にっき=diary;記者=きしゃ=journalist;暗記=あんき=learning by heart
点|テン|point, dot, mark|A fortune-telling with fire: a hot point leaves a mark on the bone.|TEN points! It shares てん with 天 and 店.|つ,つける,つく,た,たてる,さ,さす,とぼ,とぼす,とも,ともす,ぼち|点=てん=point, mark=ちょぼ,ぽち,ぽつ;百点=ひゃくてん=full marks;点数=てんすう=score
活|カツ|active, lively|Water on the tongue, and you are lively again.|CUTS and bruises from an active life. CUTS-oo: かつ.|い,いきる,いかす,いける|生活=せいかつ=life, living;活動=かつどう=activity;活発=かっぱつ=lively, active
原|ゲン|field, original|A small white spring under a cliff: the original source of the river, out in the fields.|Back to the original aGAIN.|はら|原因=げんいん=cause=げいいん;野原=のはら=field, plain;高原=こうげん=highland, plateau
引|イン|pull|A bow and a stick: put the arrow in and pull.|Pull up at the INN.|ひ,ひく,ひける|引く=ひく=to pull;引き出し=ひきだし=drawer;引力=いんりょく=gravity
直|チョク|fix, straight, direct|Ten eyes check the corner. Is it straight? If not, fix it.|CHALK a straight line. CHOCK-oo: ちょく.|ただ,ただちに,なお,なおす,なおる,なおき,す,すぐ,じき,じか|直す=なおす=to fix, to correct;直る=なおる=to be fixed;直前=ちょくぜん=just before
組|ソ|group, assemble|Thread tied round a set of shelves, to keep the group together.|A group SOng. そ.|く,くむ,くみ,ぐみ|組む=くむ=to put together, to team up;組=くみ=group, class;番組=ばんぐみ=TV or radio programme
番|バン|number, turn, watch|Rice grains in a field, planted in numbered rows. Which number is yours?|That number is BANned. Say BAHN.|つが,つがい|番号=ばんごう=number;一番=いちばん=number one, most=ひとつがい;交番=こうばん=police box;二番目=にばんめ=second
線|セン|line|A thread of water running from a spring. A thin line.|I SENT you a line.|すじ|線=せん=line;新幹線=しんかんせん=bullet train;電線=でんせん=power line
数|スウ|number, count|A woman hits the rice sack with a stick at each scoop, to count the number.|SUE counts the numbers. すう.|かず,かぞ,かぞえる,しばしば,せ,せめる,わずらわ,わずらわしい,す,さく,そく,しゅ|数=かず=number=しばしば,すう;数える=かぞえる=to count;数学=すうがく=mathematics;数字=すうじ=numeral
雪|セツ|snow|Rain you can hold in your hand. It is snow.|The snow SETS hard. SETS-oo: せつ.|ゆき|雪=ゆき=snow;大雪=おおゆき=heavy snow=たいせつ
雲|ウン|cloud|Rain, and the cloud it falls from.|"OOhn," groans the rain cloud. It shares うん with 運.|くも,ぐも|雲=くも=cloud;雨雲=あまぐも=rain cloud
声|セイ|voice|A scholar waves a flag and raises his voice.|SAY it in a loud voice.|こえ,こわ,しょう|声=こえ=voice=しょう;音声=おんせい=sound, audio=おんじょう
形|ケイ|shape, form|Between a pair of posts, three hairs of a brush draw the shape.|A CAke in the shape of a star.|かた,がた,かたち,なり,ぎょう|形=かたち=shape=よう,かた,がた,なり,けい;人形=にんぎょう=doll;図形=ずけい=figure, shape
顔|ガン|face|A handsome face at the head of the page.|Beware the GANg with painted faces. Say GAHN.|かお|顔=かお=face=がん,かんばせ;顔色=かおいろ=complexion=がんしょく;笑顔=えがお=smile
頭|トウ|head|A head the size of a bean, at the top of the page.|From head to TOE.|あたま,かしら,がしら,かぶり,ず,と|頭=あたま=head=とう,かしら,がしら,どたま,かぶし,こうべ,かぶり,ず,つむり,つむ,つぶり,かぶ;頭痛=ずつう=headache;先頭=せんとう=front, lead
帰|キ|go home, return|You hang up the knife, wipe your hand on a cloth and cover the bench. Time to go home.|You need a KEY to get home.|かえ,かえる,かえす,おく,おくる,とつ,とつぐ|帰る=かえる=to go home, to return;帰国=きこく=return to one's country;帰り道=かえりみち=the way home`,
  ];

  const rows = t => t.trim().split('\n').map(l => l.split('|'));
  const list = (s, by = ',') => (s ? s.split(by).map(x => x.trim()).filter(Boolean) : []);
  const hira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
  const isKanji = c => /[\u4e00-\u9fff]/.test(c);
  // "food (raw)" is answered with "food" too.
  const meanings = s => { const out = list(s); return [...new Set([...out, ...out.map(x => x.replace(/ ?\(.*?\)/g, '').trim())])].filter(Boolean); };

  const SPLIT = window.KANJI_PARTS;
  const kanji = new Map(), parts = new Map(), words = new Map();
  LEVELS.forEach((t, i) => { for (const r of rows(t)) kanji.set(r[0], { level: i + 1, row: r }); });
  for (const [name, from, story] of rows(PARTS)) {
    const [host, k] = [from[0], +from.slice(1)];
    parts.set(name, { id: 'p:' + name, kind: 'part', level: Infinity, th: '', en: [name], story, needs: [], from: { th: host, strokes: SPLIT[host][k].strokes } });
  }

  // On and kun readings as the kanji's own card lists them (kanji.js); the new kanji have no card there.
  const all = new Map((window.LETTERS?.groups || []).flatMap(g => g.items).filter(i => i.kind === 'kanji').map(i => [i.th, i.readings]));
  const chars = [];
  for (const [th, { level, row: [, read, en, story, readStory, also, ws] }] of kanji) {
    const needs = [...new Set((SPLIT[th] || []).map(p => p.name))].map(name => {
      if (NAMED[name]) return 'k:' + NAMED[name];
      const p = parts.get(name);
      p.level = Math.min(p.level, level);
      return p.id;
    });
    chars.push({ id: 'k:' + th, kind: 'char', level, th, en: meanings(en), read: [hira(read)], readLabel: read === hira(read) ? 'kun reading' : 'on reading', story, readStory, needs, other: list(also),
      ...(all.has(th) && { note: `All its usual readings: ${all.get(th)}` }) });
    for (const w of list(ws, ';')) {
      const [wth, kana, wen, other] = w.split('='), inside = [...new Set([...wth].filter(isKanji))];
      if (words.has(wth) || !inside.every(c => kanji.has(c))) continue;
      words.set(wth, { id: 'w:' + wth, kind: 'word', level: Math.max(...inside.map(c => kanji.get(c).level)), th: wth, en: meanings(wen), read: [hira(kana)], other: list(other), needs: inside.map(c => 'k:' + c) });
    }
  }

  // ---------- typed readings: romaji or kana in, hiragana out ----------
  const KANA = {};
  const ROWS = { '': 'あいうえお', k: 'かきくけこ', s: 'さしすせそ', t: 'たちつてと', n: 'なにぬねの', h: 'はひふへほ', m: 'まみむめも', r: 'らりるれろ',
    g: 'がぎぐげご', z: 'ざじずぜぞ', d: 'だぢづでど', b: 'ばびぶべぼ', p: 'ぱぴぷぺぽ' };
  for (const [c, row] of Object.entries(ROWS)) [...row].forEach((k, i) => {
    KANA[c + 'aiueo'[i]] = k;
    if (c && i === 1) for (const [v, y] of [['a', 'ゃ'], ['u', 'ゅ'], ['o', 'ょ']]) KANA[c + 'y' + v] = k + y;
  });
  for (const [c, k] of [['sh', 'し'], ['ch', 'ち'], ['j', 'じ']]) { KANA[c + 'i'] = k; KANA[c + 'a'] = k + 'ゃ'; KANA[c + 'u'] = k + 'ゅ'; KANA[c + 'o'] = k + 'ょ'; }
  for (const v of 'auo') KANA['jy' + v] = KANA['j' + v];
  Object.assign(KANA, { tsu: 'つ', fu: 'ふ', ya: 'や', yu: 'ゆ', yo: 'よ', wa: 'わ', wo: 'を', '-': 'ー', "n'": 'ん' });
  const VOWEL = { 'ā': 'aa', 'ī': 'ii', 'ū': 'uu', 'ē': 'ei', 'ō': 'ou' };
  // `open`: the learner is still typing, so an n at the end may yet become な, and is left alone.
  function toKana(text, open) {
    const s = hira(text.normalize('NFKC').toLowerCase()).replace(/[āīūēō]/g, c => VOWEL[c]).replace(/[\s.。、・]/g, '').replace(/’/g, "'");
    let out = '';
    for (let i = 0; i < s.length;) {
      const hit = [3, 2, 1].map(n => s.slice(i, i + n)).find(x => KANA[x]);
      if (hit) { out += KANA[hit]; i += hit.length; continue; }
      const c = s[i], next = s[i + 1];
      if (c === 'n' && (next !== undefined && next !== 'y' || !open && next === undefined)) {
        if (next === 'n' && s[i + 2] === undefined) { if (open) return out + s.slice(i); i += 2; } else i++;
        out += 'ん'; continue;
      }
      if (/[bcdfghjkmprstz]/.test(c) && (next === c || (c === 't' && s.startsWith('ch', i + 1)))) { out += 'っ'; i++; continue; }
      out += c; i++;
    }
    return out;
  }
  const reading = {
    label: 'Reading',
    hint: "Type it in romaji or kana: gakkou, kin'en, juusho",
    normalize: t => toKana(t),
    // A true reading that isn't the one wanted is not a mistake: say so and let them try again.
    check(typed, item) {
      const t = toKana(typed);
      if (item.read.some(r => hira(r) === t)) return 'right';
      if (!item.other.some(r => hira(r) === t)) return 'wrong';
      return item.kind === 'word' ? 'That is right too, but this course teaches another reading. Try that one.' : `That is one of its readings. Here we want the ${item.readLabel}${item.readLabel[0] === 'o' ? ', the one from Chinese' : ', the Japanese one'}.`;
    },
    // Romaji turns into kana as it is typed.
    input(el) {
      el.lang = 'ja'; el.autocapitalize = 'none'; el.autocomplete = 'off'; el.spellcheck = false;
      el.addEventListener('input', e => {
        if (e.isComposing || el.selectionStart !== el.value.length) return;
        const k = toKana(el.value, true);
        if (k !== el.value) el.value = k;
      });
    },
  };

  window.LEVELS = {
    lang: 'ja', reading, names: { char: 'kanji' }, plurals: { char: 'kanji' },
    about: 'Know hiragana first. Then learn the parts, the kanji built from them, and words that use them. Each has a story to remember it by, and comes back after hours, then days, then months.',
    more: `Levels 1 to ${LEVELS.length} teach ${kanji.size} of the 2,136 jōyō kanji. More levels are on the way, and your progress carries over.`,
    items: [...[...parts.values()].filter(p => p.level < Infinity), ...chars, ...words.values()],
  };
})();
