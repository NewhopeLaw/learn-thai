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
    winter: '冬', replace: '代', metal: '金', rice: '米', heavy: '重', car: '車', father: '父', early: '早', bean: '豆', jewel: '玉',
    writing: '文', door: '戸', straight: '直', again: '更', report: '申', blue: '青', dish: '皿', west: '西', reason: '由', sound: '音', bird: '鳥', grove: '林',
    leg: '足', tune: '曲', compare: '比', world: '世', correct: '正', attach: '付', origin: '元', source: '原', someone: '者', take: '取', most: '最', move: '動',
    ahead: '先', round: '丸', north: '北', what: '何', hundred: '百', dog: '犬', life: '生', capital: '京', talent: '才', spicy: '辛', right: '右', mutual: '相',
    now: '今', ancient: '古', husband: '夫', interval: '間', long: '長', friend: '友', not: '不', oneself: '自', build: '建', platform: '台', receive: '受', east: '東',
    lose: '失', leave: '去', peaceful: '安', fruit: '果', 'older brother': '兄', happiness: '幸', sheaf: '束', vote: '票', heaven: '天', fun: '楽',
    support: '支', half: '半', phrase: '句', become: '成', middle: '中', same: '同', add: '加', autumn: '秋', divide: '分', extend: '延', hard: '固', tooth: '歯',
    change: '化', leather: '革', 'go out': '出', justice: '義', inside: '内', meat: '肉', spine: '呂', duty: '任', left: '左', keep: '保', combine: '兼', red: '赤',
    all: '皆', control: '制', think: '思', scenery: '景', river: '川', public: '公', festival: '祭', system: '系', prefecture: '県', ability: '能', way: '道', fish: '魚',
    district: '区', guest: '客', flat: '平', strange: '奇', both: '両', well: '井', mountain: '山', next: '次' };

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
handsome face|顔0|A handsome face standing under a cliff, with three whiskers.
town wall|部2|A wall with a bulge in it, on the right side: a town behind its wall.
bent line|局1|A line bent round like the end of a counter.
skin|彼1|A hide stretched over a frame: skin.
planted foot|定1|A foot planted firmly under a line. It is not going anywhere.
low ground|低1|The foot of a hill, with a line under it to show how low it is.
weapon|投1|A hand with a short weapon raised above it.
turtle shell|押1|A turtle's shell seen from above, with its tail out below.
blade of grass|宅1|A single blade of grass, bending at the root.
each|客1|Slow feet and a mouth: each one stops to say its name.
lost|忙1|A lid over a corner with nothing in it: lost.
wrong|悲0|Two wings pointing opposite ways. That is wrong.
everyone|感0|A crowd with one mouth and one spear: everyone together.
broken centre|決1|A box with its side broken open.
eternity|泳1|A river with all its streams, flowing for an eternity.
two spears|浅1|Three lines crossed by a long spear: enough for two.
struggle|静1|A hook and a hand pulling at the same pole.
stairs|段0|A flight of stairs seen from the side.
pierced|慣1|Two boxes with one line pierced through both.
wrap|句0|An arm wrapped round something.
sail|恐1|A sail with a dot of a sailor behind it.
framework|講1|Beams laid one on another: a framework.
tiger|演1|A tiger under a roof, its stripes showing.
dragon|農1|A dragon curled up under a cliff.
show|票1|An altar table with drops falling from it: it is there to show you something.
upside-down person|逆0|A person standing on their head, legs in the air.
table legs|済2|Two table legs with two shelves between them.
kneeling seal|命3|Someone kneeling, bent like a stamp.
omen|逃0|Cracks running out on both sides: an omen read from a burnt shell.
heel|降2|A foot stamping down with its heel.
bed|寝1|A bed turned up on its side.
valley|欲0|Two slopes, two more slopes, and an opening at the bottom: a valley.
robe|袋1|A collar on top and the folds of a robe below.
curl|礼1|One curl, flicking up at the end.
stack|師0|Two boxes stacked with a little flag on top.
scoop|約1|A scoop with one drop in it.
two hands|弁1|Two hands reaching up from below.
coat|初0|A coat on a hanger, one sleeve showing.
me|議2|A hand holding a spear: "Me!"
prayer stick|拝1|A stick with paper streamers, held up in prayer.
breath|呼1|A stroke of breath rising from a hook.
slice of meat|然0|A slice of meat with two streaks of fat.
robe bottom|遠2|The folds at the bottom of a robe.
claw|菜1|A claw reaching down with three talons.
harvest|歳1|A sickle over a small altar: the harvest is in.
spears with bars|残1|A long spear crossed by bars.
red top|変0|A lid with four strokes dripping down from it.
stacked bricks|寒1|Bricks stacked up on a pair of legs.
patrol|違0|Feet above and feet below, walking round a square: a patrol.
long slash|産1|One long slash down the left side.
heron|観0|A heron with a crest of feathers, standing on its perch.
yellow|横1|A field with grass on top and two legs below, all ripe and yellow.
table|机1|A small table with curved legs.
beast|猫0|A beast with a bent back, standing on its hind legs.
wine jar|配0|A wine jar with a stopper, half full.
cut grass|散0|Grass cut short on a line.
worry|優1|A heavy head over a heart, dragging its feet: worry.
hanging branches|郵0|Branches hanging down on both sides of a trunk.
people|眠1|Houses leaning on each other: the people.
body|謝1|A body seen from the side, with a big belly.
reach|吸1|A hand stretched out as far as it can reach.
left over|除1|A roof over a tree with branches left over.
hand and stick|存0|A hand holding an upright stick.
curled up|危2|Someone curled up on the ground.
deep hole|探1|A tree at the bottom of a deep hole.
order|冷1|Someone kneeling under a roof to take an order.
winding pipe|過0|A pipe that winds round and round.
rake and water|康1|A hand with a rake, and water running below.
wild boar|刻0|A wild boar with a lid of bristles and four short legs.
long hair|髪0|Long hair on the left, with three strands blowing on the right.
together|港1|Two hands holding one thing up together.
request|球1|Hands stretched out in every direction, asking.
basket|期0|A basket woven in squares, on two feet.
bent person|笑1|A person with their head bent to one side.
hand holding a pole|争1|A hand like ヨ gripping a long pole.
spear|戦2|A long spear with a crossbar and a tassel.
round eye|環1|A wide eye over a robe: wide open with surprise.
territory|惑0|A spear guarding a mouth and a line of ground.
heart drops|添2|A heart squeezed flat, with drops at the sides.
tree with a drop|術1|A tree with one drop of sap at its shoulder.
bow and stick|第1|A bow wound round a stick, like a coil round a pole.
collected pages|論1|Pages tied together under a roof: a book of strips.
garden patch|薄2|A small patch of garden in a fence, one shoot sticking out.
looking up|仰1|One person standing, one kneeling and looking up.
halberd|務0|A long pole with a hooked blade at the top.
held-back foot|延0|A foot lifted and held back by a stroke across the top.
yellow clay|勤0|A block of yellow clay with straw mixed in, stacked in layers.
emperor|締1|A tall hat over a robe with a sash hanging down: the emperor.
lifting hands|興0|Two hands, one on each side, lifting something between them.
elephant head|象0|An elephant's head with its trunk curling over.
tall tower|橋1|A tower with a bent roof, a window and a gate below.
grain bowl|節1|A bowl heaped with grain, on a stand.
horned beast|離0|A beast with a crest, a crossed face and a curled tail.
bent streams|拶1|Three streams, each bent in the middle.
person in a window|換1|Someone bent over, seen through a window, with their legs apart below.
bent leg|携2|A leg with the knee bent.
buckled belt|帯0|A belt with a buckle in the middle and three loops.
retainer|蔵2|A loyal retainer, eye wide open, watching over his lord.
borrowed time|暇1|A stack of days on one side, a hand holding a clock hand on the other.
four people|傘1|Four little people in two rows.
tusk|邪0|A long tusk, curving down out of a jaw.
drying pole|幹2|A pole with two crossbars, for drying clothes.
battle-axe|越1|A battle-axe with a hooked blade.
bonfire|僚1|Logs piled up big, sparks flying, the sun behind them.
thorn|刺0|A tree with a frame of thorns round it.
rolled up|藤2|Two hands rolling something up.
squeezed|狭1|A big man with something squeezed in on both sides of him.
granary door|倉1|A door with a bar across, under the roof of a barn.
spinning top|恵0|A top spinning on its point.
squeezed between|極1|Someone squeezed between a line above and a line below, mouth and hand calling for help.
hooked post|収0|A post with a hook on its side, for hanging things up.
pressing hand|印0|A hand pressing down from the left.
trimmed tree|制0|A tree with its branches cut back.
horn|解0|A horn with ridges across it.
open shutters|留0|Two shutters standing open.
loom|機1|A loom with two twists of thread hanging from a frame.
tiger skin|慮0|The skin of a tiger, stripes and all, hung over a pole.
branching stream|派1|A stream that splits into branches.
bow with two sticks|費0|A bow with two sticks tied through it.
red tree|株1|A tree cut across, its wood red inside.
blood|衆0|A dish with one drop of blood falling into it.
crowd|衆1|Three people pressed together.
three-legged pot|融0|A pot on three legs, steam trapped under the lid.
aimed arrow|候2|An arrow just below the mark it is aimed at.
hilltop|兵0|A flat hilltop with an axe-cut edge.`;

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
    `
夫|フ|husband, man|A big man with a second line across his chest: broad shoulders. A husband.|My husband is no FOOl. It shares ふ with 不.|ふう,ぶ,おっと,それ|夫=おっと=(my) husband=つま,お,そ;夫人=ふじん=wife (polite), Mrs=ぶにん,はしかし;大丈夫=だいじょうぶ=all right, OK=だいじょぶ,だいじょうふ
丈|ジョウ|sturdy, height|A man leaning on a stick crossed under him. It holds: it is sturdy.|JOE is a sturdy man.|たけ,だけ|丈夫=じょうぶ=sturdy, strong=じょうふ,ますらお;丈=たけ=length, height=だけ,たき,じょう
好|コウ|like, fond of|A woman holding her child. She likes nothing better.|I like that COAT.|この,このむ,す,すく,よ,よい,い,いい|好き=すき=like, fond of=ずき;大好き=だいすき=love, like very much;好物=こうぶつ=favourite food
昨|サク|yesterday, previous|The saw has cut a day off. That day was yesterday.|Yesterday I got the SACK. It shares さく with 作.||昨日=きのう=yesterday=さくじつ;昨年=さくねん=last year
全|ゼン|whole, all|A king under his roof. All of it is his, the whole lot.|ZEN: all is one.|まった,まったく,すべ,すべて|全部=ぜんぶ=all, everything;全く=まったく=completely, not at all;安全=あんぜん=safe, safety=あんせん;全然=ぜんぜん=not at all
両|リョウ|both|A pair of scales under one beam, with a weight on both sides.|Fly both of them to RIO.|てる,ふたつ|両方=りょうほう=both;両親=りょうしん=parents=ふたおや;両手=りょうて=both hands=もろて,もろで,そうしゅ
次|ジ|next|You yawn icy air in the queue. "Next!"|The next JEEp, please.|し,つ,つぐ,つぎ|次=つぎ=next=じ;目次=もくじ=table of contents;次回=じかい=next time
号|ゴウ|number, signal|A mouth above a bent stroke, calling out a number.|When they call your number, GO!|さけ,さけぶ,よびな|番号=ばんごう=number;信号=しんごう=traffic light, signal;一号車=いちごうしゃ=car number one
由|ユウ|reason, cause|A sprout breaking up out of a rice field. Every plant has a seed, and everything has a cause.|YOU are the reason.|ゆ,ゆい,よし,よ,よる|理由=りゆう=reason=わけ;自由=じゆう=freedom
申|シン|say humbly, report|A tongue stuck straight through a mouth: it has something to report.|I report a bruise on my SHIN.|もう,もうす,もうし,さる|申す=もうす=to say, to be called (humble);申し上げる=もうしあげる=to say (very humble)
曲|キョク|bend, tune, melody|A basket of bent bamboo. The tune bends up and down in the same way.|A KYOto COOk hums a tune. きょ, く.|ま,まがる,まげる,くま|曲=きょく=piece of music, tune=くま,まが,くせ;曲がる=まがる=to bend, to turn;作曲=さっきょく=composing music
末|マツ|end, tip|A tree with a long line at the very top. That is the tip, the end of it.|MATS lie at the end of the hall. MATS-oo: まつ.|ばつ,すえ,うら,うれ|週末=しゅうまつ=weekend;末=すえ=end=うら,うれ,まつ;月末=げつまつ=end of the month=つきずえ
束|ソク|bundle, sheaf|A tree with a rope tied round it: a bundle of wood.|A bundle of SOCKs. It shares そく with 足.|たば,たばねる,つか,つかねる|約束=やくそく=promise;花束=はなたば=bunch of flowers
速|ソク|fast|A sheaf of letters goes down the road by fast courier.|Fast feet in thick SOCKs.|はや,はやい,はやめる,すみ,すみやか|速い=はやい=fast;高速=こうそく=high speed;速度=そくど=speed
対|タイ|against, opposite|You measure your writing against his, inch by inch.|Two teams, and it ends in a TIE.|つい,あいて,こた,こたえる,そろ,そろい,つれあ,つれあい,なら,ならぶ,むか,むかう|反対=はんたい=opposite, opposition;対する=たいする=to face, to be against;対立=たいりつ=confrontation
部|ブ|section, part|Someone stands and shouts at the town wall: each section has its own guard.|"BOO!" shouts the whole section.|べ|部屋=へや=room;部分=ぶぶん=part, portion;部長=ぶちょう=head of department
所|ショ|place|An axe by the door marks the woodcutter's place.|SHOw me the place. Short: しょ.|ところ,どころ,とこ|所=ところ=place=とこ,しょ;近所=きんじょ=neighbourhood;住所=じゅうしょ=address;台所=だいどころ=kitchen=だいどこ
局|キョク|bureau, office|A flag on the roof, a counter bent round, and a mouth behind it saying "Next!" It is a government office.|KYOto COOks queue at the office. It shares きょく with 曲.|つぼね|薬局=やっきょく=pharmacy, chemist's;郵便局=ゆうびんきょく=post office;放送局=ほうそうきょく=broadcasting station
向|コウ|facing, direction|A house front with a window in it, facing you.|Hang your COAT facing the wall.|む,むく,むい,むき,むける,むけ,むかう,むかい,むこう,むこ,むか|向こう=むこう=over there, the other side;向かう=むかう=to head towards;方向=ほうこう=direction
成|セイ|become, turn into|An axe and a nail: a few blows, and the plank will become a table.|SAY what you want to become.|じょう,な,なる,なす|成る=なる=to become;成人=せいじん=adult;成功=せいこう=success;成長=せいちょう=growth
反|ハン|anti-, opposite|A hand pushing against a cliff: it is against, it is anti.|HAND held up against it. It shares はん with 飯.|ほん,たん,ほ,そ,そる,そらす,かえ,かえす,かえる|反対=はんたい=opposite, opposition;反発=はんぱつ=backlash, resistance
返|ヘン|return, give back|You turn against the road and walk back, to return something.|The HEN returns to the nest.|かえ,かえす,かえる|返す=かえす=to return, to give back;返事=へんじ=reply;返る=かえる=to be returned
相|ソウ|mutual, each other|You eye the tree and the tree eyes you. The interest is mutual.|SO, we agree with each other.|しょう,あい|相談=そうだん=consultation, talking it over;相手=あいて=partner, opponent;首相=しゅしょう=prime minister
談|ダン|discuss, talk|Words with fire on fire: a heated discussion.|DAN likes to discuss everything. It shares だん with 男.||相談=そうだん=consultation, talking it over;会談=かいだん=talks, conference
値|チ|value, price|An honest person gives you a straight price.|CHEAp value. ち.|ね,あたい|値段=ねだん=price;価値=かち=value, worth;値上げ=ねあげ=price rise
彼|かれ|he|He steps by in a leather skin. Who is he?|He is a CAR EHpert. CAH-reh: かれ.|ひ,かの,か|彼=かれ=he, boyfriend=あれ,あ,かの;彼女=かのじょ=she, girlfriend;彼ら=かれら=they=あれら
定|テイ|fix, decide|You plant your foot under your own roof. It is decided: this is home.|TAKE your time and decide. Say TEH: てい.|じょう,さだ,さだめる,さだまる,さだか|予定=よてい=plan, schedule;決定=けってい=decision;定食=ていしょく=set meal
予|ヨ|beforehand, in advance|The hook handed over in advance.|A YO-yo string tied in advance. Short: よ.|しゃ,あらかじ,あらかじめ|予約=よやく=reservation, booking;予定=よてい=plan, schedule;予習=よしゅう=preparing for a lesson
比|ヒ|compare|Two people sitting side by side. You cannot help but compare them.|HE compares himself with me.|くら,くらべる|比べる=くらべる=to compare;対比=たいひ=contrast
失|シツ|lose|A husband with something flying off his shoulder: he is about to lose it.|You lose a bed SHEET. It shares しつ with 室 and 質.|うしな,うしなう,う,うせる|失う=うしなう=to lose;失礼=しつれい=rude, excuse me=しつらい,しちらい;失業=しつぎょう=unemployment`,
    `
取|シュ|take|A hand on an ear, about to take it. Warriors once took ears home as proof.|"SHOO! Do not take that!"|と,とる,とり,ど,どり|取る=とる=to take;受け取る=うけとる=to receive;取り替える=とりかえる=to exchange
最|サイ|most, extreme|Take the sun itself: that is the most you could ever take.|The most extreme SIgh.|しゅ,もっと,もっとも,つま|最近=さいきん=recently;最後=さいご=last, end;最初=さいしょ=first, beginning;最も=もっとも=most=もとも
付|フ|attach|A person holds the label an inch away and sticks it on.|Only a FOOl attaches it there.|つ,つける,づ,づける,つけ,づけ,つく,づく,つき,づき|付く=つく=to be attached=づく;付ける=つける=to attach;気付く=きづく=to notice
信|シン|trust, believe|A person standing by their words. You can trust them.|I trust my SHIN pads.||信じる=しんじる=to believe;自信=じしん=self-confidence;信号=しんごう=traffic light, signal
伝|デン|pass on, transmit|A person blows smoke clouds to pass on a message.|Pass it on down in the DEN. It shares でん with 電.|てん,つた,つたわる,つたえる,つたう,つだ,つだう,づた,づたい,つて|伝える=つたえる=to pass on, to tell;手伝う=てつだう=to help;伝言=でんごん=message=つてこと
他|タ|other|There is this person, and also that one: the other.|The other one is TAll. It shares た with 多.|ほか|他の=ほかの=other;他人=たにん=stranger, other people=ひと,あだびと
件|ケン|matter, case|A person and a missing cow. The police open a case.|KEN is on the case.|くだん|事件=じけん=incident, case;用件=ようけん=business, matter
任|ニン|duty, responsibility|A person next to the king is given a duty.|A NINja does his duty. にん.|まか,まかせる,まかす|任せる=まかせる=to entrust, to leave to someone;主任=しゅにん=person in charge
低|テイ|low|A person standing on low ground.|TAKE the low road. It shares てい with 定.|ひく,ひくい,ひくめる,ひくまる|低い=ひくい=low;最低=さいてい=lowest, the worst;低下=ていか=decline
更|コウ|again, renew, further|The sun tied down with a cross. Tomorrow you will have to do it again.|Put your COAT on again.|さら,さらに,ふ,ふける,ふかす|変更=へんこう=change, alteration;更に=さらに=furthermore, even more
便|ベン|convenience|A person comes back again and again: it must be convenient.|BEN finds it convenient. It shares べん with 勉.|びん,たよ,たより|便利=べんり=convenient;不便=ふべん=inconvenient=ふびん;郵便=ゆうびん=post, mail
利|リ|advantage, profit|Cut the grain with a knife and sell it for a profit.|REAp a profit.|き,きく|便利=べんり=convenient;利用=りよう=use;有利=ゆうり=advantageous
和|ワ|harmony, Japan, peace|Grain for every mouth: peace and harmony.|"WAh!" they sigh in harmony. It shares わ with 話.|お,か,やわ,やわらぐ,やわらげる,なご,なごむ,なごやか,あ,あえる|平和=へいわ=peace=ぴんふ,ぴんほー;和食=わしょく=Japanese food;和室=わしつ=Japanese-style room
打|ダ|hit, strike|A hand and a nail. Hit it!|DArn, I hit my thumb. だ.|だーす,う,うつ,うち,ぶ,ぶつ|打つ=うつ=to hit=ぶつ;打者=だしゃ=batter (baseball)
投|トウ|throw|A hand with a weapon. Throw it!|Throw it and miss your own TOE.|な,なげる,なげ|投げる=なげる=to throw;投手=とうしゅ=pitcher
払|はらう|pay, sweep away|A hand goes into a private pocket, to pay.|HA! RAre that he pays. OOh! はらう.|ふつ,ひつ,ほつ,はら,はらい,ばら,ばらい|払う=はらう=to pay;支払い=しはらい=payment
指|シ|finger, point to|The hand holds up a spoon to the sun: you point with one finger.|SHE points her finger.|ゆび,さ,さす,さし|指=ゆび=finger=および,おゆび,さし;指輪=ゆびわ=ring;指定=してい=designation
押|おす|push, press|A hand on a turtle's shell gives it a push.|"OH, Sorry!" says the one who pushes. おす.|おう,お,おし,おっ,おさえる,おさ|押す=おす=to push, to press;押し入れ=おしいれ=closet
放|ホウ|release, let go|A blow in every direction: the birds are let go.|You let go and run HOme. It shares ほう with 方.|はな,はなす,っぱな,っぱなし,はなつ,はなれる,こ,こく,ほうる|放す=はなす=to let go;放送=ほうそう=broadcast;放っておく=ほうっておく=to leave alone=ほっておく,ほおっておく
改|カイ|reform, revise|You give yourself a tap with a stick: time to reform.|Revise the plan for the KITE.|あらた,あらためる,あらたまる|改める=あらためる=to revise, to correct;改正=かいせい=revision;改めて=あらためて=again, anew
枚|マイ|counter for flat things|You strike a tree into planks and count the flat sheets.|MY, how many sheets! It shares まい with 毎.|ばい|一枚=いちまい=one sheet=ひとひら;何枚=なんまい=how many sheets
故|コ|reason, past, accident|An ancient wall is struck. That is the reason for the accident.|An accident in an old COt. It shares こ with 古.|ゆえ,ふる,ふるい,もと|事故=じこ=accident=ことゆえ;故に=ゆえに=therefore
政|セイ|politics, government|The government corrects you with a stick.|Politicians SAY a lot. It shares せい with 正.|しょう,まつりごと,まん|政治=せいじ=politics;政府=せいふ=government
府|フ|government office, prefecture|A shelter with offices attached: a government office.|FOOls fill the office. It shares ふ with 付.||政府=せいふ=government;京都府=きょうとふ=Kyoto Prefecture
守|シュ|protect, keep|Under this roof every inch is protected.|"SHOO!" says the guard.|す,まも,まもる,まもり,もり,かみ|守る=まもる=to protect, to keep (a promise);お守り=おまもり=lucky charm=おもり;留守=るす=being away from home
宅|タク|home, house|A blade of grass on the roof: it is an old country house.|TACK a sign on the house. TACK-oo: たく.||お宅=おたく=your home;住宅=じゅうたく=housing;帰宅=きたく=returning home
宝|ホウ|treasure|A jewel kept under the roof: a treasure.|My HOme is my treasure.|たから|宝=たから=treasure;宝石=ほうせき=jewel
実|ジツ|truth, reality, fruit|Under the roof hangs last spring's fruit. It is real.|JEETS! Is it the truth? JEET-soo: じつ.|しつ,み,みの,みのる,まこと,みち,みちる|実は=じつは=actually, to tell the truth;事実=じじつ=fact;実=み=fruit, nut=じつ,じち,まこと,さね,そうじみ,ただみ,むざね;実行=じっこう=carrying out
客|キャク|guest, customer|Each one who comes under the roof is a guest.|A guest from KYoto brings a CAKe: きゃく.|かく|客=きゃく=guest, customer=かく,まろうど,まろうと,まれびと;お客さん=おきゃくさん=guest, customer;乗客=じょうきゃく=passenger=じょうかく
案|アン|plan, idea|In the peaceful shade of a tree you get an idea.|ANN has a plan. It shares あん with 安.|つくえ|案内=あんない=guidance, showing around=あない;案=あん=idea, plan=つくえ,つき;名案=めいあん=good idea`,
    `
性|セイ|sex, nature, quality|What your heart was given at birth: your nature.|SAY what is in your nature. It shares せい with 生.|しょう,さが|女性=じょせい=woman, female=にょしょう;男性=だんせい=man, male;性格=せいかく=personality
忙|ボウ|busy|So busy that you have lost your heart.|Too busy to tie a BOW. ぼう.|もう,いそが,いそがしい,せわ,せわしい,おそ,おそれる,うれえるさま|忙しい=いそがしい=busy=せわしい;多忙=たぼう=very busy
忘|ボウ|forget|Lost from the heart: you forget.|You forget the BOW on the present. It shares ぼう with 忙.|わす,わすれる|忘れる=わすれる=to forget;忘れ物=わすれもの=lost item;忘年会=ぼうねんかい=end-of-year party
念|ネン|thought, wish|What is in your heart now: a thought, a wish.|I think NINe good thoughts. Say NEN. It shares ねん with 年.||残念=ざんねん=a pity, disappointing;記念=きねん=commemoration;念のため=ねんのため=just in case
息|ソク|breath, son|From your own nose down to your heart: a breath.|One breath of that SOCK is enough!|いき|息=いき=breath=おき,むすこ,そく;息子=むすこ=son=そく;休息=きゅうそく=rest
悲|ヒ|sad|Something is wrong in the heart: sad.|HE is sad.|かな,かなしい,かなしむ|悲しい=かなしい=sad;悲しむ=かなしむ=to be sad
感|カン|feeling, sense|What is in everyone's heart: feeling.|You CAN feel it.||感じる=かんじる=to feel;感じ=かんじ=feeling, impression;感動=かんどう=being deeply moved;感謝=かんしゃ=gratitude
法|ホウ|law, method|Water leaves by the same way every time: that is a law.|The law of the HOme.|はっ,ほっ,ふらん,のり|方法=ほうほう=method;文法=ぶんぽう=grammar;法=ほう=law
決|ケツ|decide|The dam has broken and the water decides where to go.|KETchup or not? Decide! けつ.|き,きめる,ぎ,ぎめ,きまる,さ,さく|決める=きめる=to decide;決まる=きまる=to be decided;決して=けっして=never=けして;決定=けってい=decision
治|ジ|cure, govern|Pure water on a platform will cure you.|The doctor comes by JEEp to cure you.|ち,おさ,おさめる,おさまる,なお,なおる,なおす|治る=なおる=to get well, to heal;政治=せいじ=politics;治す=なおす=to cure
泊|ハク|stay overnight|White moonlight on the water: we stay overnight by the lake.|A HACK for staying overnight. It shares はく with 白.|と,とまる,とめる|泊まる=とまる=to stay overnight;二泊=にはく=two nights' stay
泣|なく|cry|Someone stands there with water running down their face.|A NAUghty COOk cries. な, く.|きゅう,な|泣く=なく=to cry;泣き声=なきごえ=crying voice
洗|セン|wash|Water comes ahead of dinner: wash your hands.|I SENT it to the wash. It shares せん with 先.|あら,あらう|洗う=あらう=to wash;お手洗い=おてあらい=toilet;洗濯=せんたく=washing, laundry=せんだく
泳|エイ|swim|You could stay in the water for an eternity, swimming.|An A for swimming.|およ,およぐ|泳ぐ=およぐ=to swim;水泳=すいえい=swimming
池|チ|pond|A little water here, and also there: a pond.|CHEAp pond life. It shares ち with 地.|いけ|池=いけ=pond;電池=でんち=battery
浅|あさい|shallow|The water is only two spears deep. Shallow.|"AH, SIgh, it is only shallow." あ, さ, い.|せん,あさ|浅い=あさい=shallow
晴|セイ|clear weather|The sun in a blue sky.|SAY, what clear weather! It shares せい with 青.|は,はれる,はれ,ば,ばれ,はらす|晴れる=はれる=to clear up;晴れ=はれ=fine weather
清|セイ|pure, clean|Water so blue that it must be clean.|SAY it is clean. The same せい as 青 and 晴.|しょう,しん,きよ,きよい,きよまる,きよめる|清い=きよい=pure, clean;清書=せいしょ=fair copy
静|セイ|quiet|After the struggle the sea turns blue and quiet.|SAY it in a quiet voice. せい again.|じょう,しず,しずか,しずまる,しずめる|静か=しずか=quiet;安静=あんせい=rest, quiet
温|オン|warm|Water in a dish, left in the sun: it gets warm.|Switch the heating ON. It shares おん with 音.|あたた,あたたか,あたたかい,あたたまる,あたためる,ぬく|温かい=あたたかい=warm (to the touch)=あったかい;温度=おんど=temperature;気温=きおん=air temperature;体温=たいおん=body temperature
湯|トウ|hot water|The sun's rays beat on the water until it is hot.|You dip a TOE in the hot water.|ゆ|お湯=おゆ=hot water;湯=ゆ=hot water=たん
涼|リョウ|cool|Water runs through the streets of the capital and keeps it cool.|RIO is never cool.|すず,すずしい,すずむ,すずやか,うす,うすい,ひや,ひやす,まことに|涼しい=すずしい=cool, refreshing
陽|ヨウ|sun, positive|The sun's rays on the hill: the sunny side.|YO! The sun is out!|ひ|太陽=たいよう=sun;陽気=ようき=cheerful, lively
暗|アン|dark|The sun has gone and there is only sound. It is dark.|ANN is afraid of the dark.|くら,くらい,くらむ,くれ,くれる|暗い=くらい=dark;暗記=あんき=learning by heart
暑|ショ|hot (weather)|The sun right on top of someone. How hot!|SHOrts in hot weather. Short: しょ.|あつ,あつい|暑い=あつい=hot (weather);暑さ=あつさ=heat
景|ケイ|scenery, view|The sun over the capital. What a view!|A CAke with a view.||景色=けしき=scenery=けいしょく;夜景=やけい=night view;風景=ふうけい=landscape
昔|むかし|long ago|Days piled up under rows of grass: long ago.|A MOO CAlled SHEep long ago. む, か, し.|せき,しゃく|昔=むかし=long ago, the old days;大昔=おおむかし=ancient times
混|コン|mix, crowded|Water and sun side by side, all mixed up.|A CON man mixes in with the crowd. It shares こん with 今.|ま,まじる,まじり,まざる,まぜる,こ,こむ|混む=こむ=to be crowded;混ぜる=まぜる=to mix;混雑=こんざつ=congestion
果|カ|fruit, result|A tree with something round at the top: the fruit, the result of all that work.|A CAR full of fruit.|は,はたす,はた,はてる,はて|果物=くだもの=fruit=かぶつ;結果=けっか=result;果たす=はたす=to carry out
単|タン|simple, single|Three sparks early in the morning: a simple breakfast on a camp fire.|A simple TAN. Say TAHN.|ひとえ|簡単=かんたん=easy, simple;単語=たんご=word;単位=たんい=unit, credit`,
    `
面|メン|face, surface, mask|A face with an eye in the middle, drawn on a flat mask.|MEN with masks.|べん,おも,おもて,つら|面白い=おもしろい=interesting, funny;方面=ほうめん=direction, area;場面=ばめん=scene
乗|ジョウ|ride, get on|A person climbing up on a tree with their arms spread, to ride it like a horse.|JOE rides the bus. It shares じょう with 場.|しょう,の,のる,のり,のせる|乗る=のる=to ride, to get on;乗せる=のせる=to give a ride;乗客=じょうきゃく=passenger=じょうかく
側|ソク|side|A person cuts a shell open from the side.|One SOCK on each side.|かわ,がわ,そば|側=がわ=side=そば,そく,はた,かわ,かたわら;右側=みぎがわ=right side=うそく;両側=りょうがわ=both sides=りょうそく
続|ゾク|continue|You sell thread by the metre, and it goes on and on.|Buzz the SOCK: ZOCK. It shares ぞく with 族.|しょく,こう,きょう,つづ,つづく,つづける,つぐ,つぐない|続く=つづく=to continue;続ける=つづける=to continue (something);手続き=てつづき=procedure
調|チョウ|investigate, tone|You send words all around to investigate.|He is CHOsen to investigate.|しら,しらべる,しらべ,ととの,ととのう,ととのえる|調べる=しらべる=to look up, to investigate;調子=ちょうし=condition, tone;強調=きょうちょう=emphasis
段|ダン|step, grade|You go up the stairs with a weapon in your hand, step by step.|DAN climbs the steps.|たん|階段=かいだん=stairs;値段=ねだん=price;手段=しゅだん=means, way
慣|カン|get used to|Shells threaded on a string next to the heart: you wear it until you are used to it.|You CAN get used to it.|な,なれる,ならす|慣れる=なれる=to get used to;習慣=しゅうかん=habit, custom
頼|ライ|rely on, request|A sheaf of papers on your head: they rely on you for everything.|I rely on you not to LIE.|たの,たのむ,たのもしい,たよ,たよる|頼む=たのむ=to ask, to request;信頼=しんらい=trust;頼る=たよる=to rely on
説|セツ|explain, theory|Your older brother, horns and all, explains it in words.|He SETS it out and explains. It shares せつ with 切.|ぜい,と,とく|説明=せつめい=explanation;小説=しょうせつ=novel;説=せつ=theory
価|カ|price, value|A person from the west asks the price.|What is the price of the CAR?|け,あたい|物価=ぶっか=prices (of things);価格=かかく=price;高価=こうか=expensive
届|とどく|reach, deliver|There is a reason for the flag on the roof: so the parcel can reach you.|TOes, DOughnuts, COOkies: it all reached me. と, ど, く.|かい,とど,とどける,とどけ|届く=とどく=to reach, to arrive;届ける=とどける=to deliver
誰|だれ|who|A small bird asks in words: "Who, who?"|"DAh, REally? Who?" だ, れ.|すい,たれ,た|誰=だれ=who=だあれ,たれ,た;誰か=だれか=someone;誰も=だれも=nobody
戻|もどる|go back, return|Somebody big at the door: they have come back.|MOther DOes REturn. も, ど, る.|れい,もど,もどす|戻る=もどる=to go back, to return=もとる;戻す=もどす=to put back
鳴|メイ|chirp, ring|A mouth and a bird: it chirps.|The birds chirp in MAY.|な,なく,なる,ならす|鳴く=なく=to chirp, to make a sound (animal);鳴る=なる=to ring, to sound
格|カク|status, frame|Each tree has its own frame, and its status in the forest.|CACKling at his own status. CACK-oo: かく.|こう,きゃく,ごう|性格=せいかく=personality;合格=ごうかく=passing an exam;価格=かかく=price
句|ク|phrase, verse|Words from a mouth, wrapped up neatly: a phrase.|A COOl phrase. く.||文句=もんく=complaint;句=く=phrase
確|カク|certain, sure|Under the stone cover the small bird is certain to be safe.|I am sure I heard a CACKle. It shares かく with 格.|こう,たし,たしか,たしかめる|確か=たしか=certain, if I remember rightly;確認=かくにん=confirmation;正確=せいかく=accurate
認|ニン|recognise, admit|With a sword at your heart you admit everything in words.|The NINja is recognised.|みと,みとめる,したた,したためる|認める=みとめる=to admit, to recognise=したためる;確認=かくにん=confirmation
恐|キョウ|fear, dread|A small craft with one sail in a storm. The heart fills with fear.|Fear of ghosts in KYOto.|おそ,おそれる,おそる,おそろしい,こわ,こわい,こわがる|恐い=こわい=scary;恐ろしい=おそろしい=terrible, frightening;恐れる=おそれる=to fear
承|ショウ|agree to, receive|Two hands lifting something up between them: they receive it and agree.|You agree to the SHOW.|じょう,うけたまわ,うけたまわる,う,うける|承知=しょうち=consent, being aware;承認=しょうにん=approval
路|ロ|road, path|Each leg makes its own path.|ROll along the road. ろ.|る,じ,みち|道路=どうろ=road;線路=せんろ=railway track;通路=つうろ=aisle, passage
関|カン|barrier, connection|You see them off at the gate. The barrier closes.|You CAN pass the barrier.|せき,ぜき,かか,かかわる,からくり,かんぬき|関係=かんけい=relationship, connection;関心=かんしん=interest;玄関=げんかん=entrance hall
講|コウ|lecture|Words built up into a framework: a lecture.|He keeps his COAT on for the lecture.||講義=こうぎ=lecture;講演=こうえん=lecture, talk;講堂=こうどう=lecture hall
演|エン|perform|A tiger jumps through water: it performs in a circus.|He performs for YEN. It shares えん with 円.||演じる=えんじる=to perform, to act;出演=しゅつえん=appearing on stage;講演=こうえん=lecture, talk
減|ゲン|decrease|Everyone takes some water, and it decreases.|It goes down aGAIN.|へ,へる,へらす|減る=へる=to decrease;減らす=へらす=to reduce;加減=かげん=degree, adjustment
加|カ|add, join|Add the power of your mouth: shout along and join in.|Add it to the CAR.|くわ,くわえる,くわわる|加える=くわえる=to add;参加=さんか=participation;加減=かげん=degree, adjustment
限|ゲン|limit|A stubborn hill that will not let you past: the limit.|You reach the limit aGAIN. It shares げん with 減.|かぎ,かぎる,かぎり|限る=かぎる=to limit;期限=きげん=deadline;限界=げんかい=limit
可|カ|possible, can|A mouth under a big nail: "Can do!" It is possible.|Can you drive a CAR?|こく,べ,べき,べし|可能=かのう=possible;不可=ふか=not allowed
例|レイ|example|A person takes a knife to a skeleton, to show the class an example.|A RAY of light, for example. れい.|たと,たとえる|例えば=たとえば=for example;例=れい=example=ためし;例文=れいぶん=example sentence
要|ヨウ|need, main point|The woman from the west says what she needs.|I need a YO-yo.|い,いる,かなめ|必要=ひつよう=necessary;要る=いる=to need;重要=じゅうよう=important;要点=ようてん=main point`,
    `
歴|レキ|passage of time, history|Under the cliff a grove has stopped growing. You can read its history.|A wREck with a history. REK-ee: れき.|れっき|歴史=れきし=history;学歴=がくれき=academic background
史|シ|history|A mouth crossed by a brush: someone writes down what was said. History.|SHE writes history.||歴史=れきし=history;日本史=にほんし=Japanese history
遊|ユウ|play|Children run down the road in every direction, bent over with laughing. They play.|YOU play with me.|ゆ,あそ,あそぶ,あそばす|遊ぶ=あそぶ=to play=あすぶ,すさぶ;遊び=あそび=play, game=すさび;遊園地=ゆうえんち=amusement park
農|ノウ|farming|The farmer hums a tune and ploughs with a dragon.|NO farm, no food. のう.||農業=のうぎょう=agriculture;農家=のうか=farmer, farmhouse
票|ヒョウ|vote, slip of paper|In the west you show your slip of paper and vote.|"HE, YO!" they vote. ひょう.||投票=とうひょう=voting;一票=いっぴょう=one vote
標|ヒョウ|mark, sign|A slip of paper on a tree: a sign.|"HE, YO, look at the sign!" It shares ひょう with 票.|しるべ,しるし|目標=もくひょう=goal, target=めじるし;標準=ひょうじゅん=standard
準|ジュン|standard, level|Ten small birds float on the water, all at the same level.|In JUNE all is level. じゅん.|じゅんじる,じゅんずる,なぞら,なぞらえる,のり,ひと,ひとしい,みずもり|準備=じゅんび=preparation;標準=ひょうじゅん=standard
備|ビ|prepare, equip|A person puts grass under a cliff to use in winter. They prepare.|BE prepared!|そな,そなえる,そなわる,つぶさ,つぶさに|準備=じゅんび=preparation;備える=そなえる=to prepare, to provide for
皆|みな|everyone|Compare them: under white light everyone is alike.|MEAn? NAh, everyone is kind. み, な.|かい,みんな|皆さん=みなさん=everyone;皆=みんな=everybody=みな
逆|ギャク|reverse, opposite|An upside-down person on the road: they go in reverse.|A reverse GAg. Squeeze a y in: GYACK-oo, ぎゃく.|げき,さか,さかさ,さからう|逆=ぎゃく=opposite, reverse=さか;逆に=ぎゃくに=conversely
量|リョウ|quantity, measure|From sunrise the village measures one sack after another: what a quantity!|A quantity of coffee from RIO. It shares りょう with 料.|はか,はかる|量=りょう=quantity=はか;大量=たいりょう=large quantity;量る=はかる=to weigh, to measure
葉|ヨウ|leaf|The green world on top of a tree: leaves.|A leaf goes up and down like a YO-yo.|は|葉=は=leaf=よう;言葉=ことば=word, language=けとば;紅葉=こうよう=autumn leaves=もみじ
積|セキ|pile up, accumulate|Grain, plants and shells, all in one pile.|SAY, the KEY is under the pile. It shares せき with 石.|つ,つむ,づ,づみ,つもる,つもり|積む=つむ=to pile up;積極的=せっきょくてき=positive, active;面積=めんせき=area
責|セキ|blame, responsibility|You pay for the plant with your shells: it is your responsibility.|You lost the KEY? They SAY you are to blame. せき again.|せ,せめる|責任=せきにん=responsibility;責める=せめる=to blame
経|ケイ|pass through, manage|A hand passes a thread through the earth.|CAke passes through many hands.|きょう,きん,へ,へる,た,たつ,たていと,はか,はかる,のり|経験=けいけん=experience;経済=けいざい=economy;経つ=たつ=to pass (time)
済|サイ|finish, settle|Wash the writing off the table: finished!|You finish with a SIgh. It shares さい with 才 and 最.|せい,す,すむ,ず,ずみ,すまない,すます,すく,すくう,な,なす,わたし,わた,わたる|済む=すむ=to be finished;経済=けいざい=economy;返済=へんさい=repayment
罪|ザイ|crime, guilt|They did wrong and were caught in the net: a crime.|DIE for a crime? Buzz it: ZAI, ざい.|つみ|罪=つみ=crime, sin=ざい;有罪=ゆうざい=guilty
命|メイ|life, fate, order|Under one roof a mouth gives an order and someone kneels. Their life depends on it.|MAY your life be long. It shares めい with 名.|みょう,いのち|命=いのち=life=めい,みこと;命令=めいれい=order;一生懸命=いっしょうけんめい=with all one's might
頑|ガン|stubborn|A head that never moves from its point of origin: stubborn.|A stubborn GANg. It shares がん with 顔.|かたく|頑張る=がんばる=to do one's best;頑固=がんこ=stubborn
張|チョウ|stretch, insist|Pull the bow until it is long: stretch it.|He is CHOsen to stretch the bow. It shares ちょう with 長.|は,はる,はり,ば,ばり|頑張る=がんばる=to do one's best;引っ張る=ひっぱる=to pull;出張=しゅっちょう=business trip
逃|にげる|escape|A bad omen, so you take to the road and escape.|My NIEce GETs REady to escape. に, げ, る.|とう,に,にがす,のが,のがす,のがれる|逃げる=にげる=to run away, to escape;逃す=のがす=to miss, to let slip
願|ガン|wish, request|The source of everything in your head: a wish.|The GANg makes a wish.|ねが,ねがう,ねがい|願う=ねがう=to wish;お願い=おねがい=request, please;願望=がんぼう=desire=がんもう
降|コウ|descend, fall|Slow feet, heel first, coming down a hill.|Rain falls on your COAT.|ご,お,おりる,おろす,ふ,ふる,ふり,くだ,くだる,くだす|降る=ふる=to fall (rain, snow)=くだる;降りる=おりる=to get off, to go down;下降=かこう=descent
緒|ショ|together, beginning|A thread tied to someone, so you stay together.|SHOw up together. It shares しょ with 暑.|ちょ,お,いとぐち|一緒に=いっしょに=together;内緒=ないしょ=secret=ないしょう
痛|ツウ|pain|On the sickbed a hook is used. Pain!|TWO teeth in pain. It shares つう with 通.|いた,いたい,いたむ,いたましい,いためる|痛い=いたい=painful;頭痛=ずつう=headache;痛む=いたむ=to hurt
撮|サツ|take a photo|The hand clicks when the smile is at its most.|He SATS still for the photo. SATS-oo: さつ.|と,とる,つま,つまむ,ど,どり|撮る=とる=to take (a photo);撮影=さつえい=photography, filming
寝|シン|sleep|Under the roof, a bed. A hand pulls the cover up, and the other hand switches off the lamp. Sleep.|You bang your SHIN going to bed.|ね,ねる,ねかす,い,いぬ,みたまや,や,やめる|寝る=ねる=to sleep, to go to bed;昼寝=ひるね=nap;寝坊=ねぼう=oversleeping
遅|チ|late, slow|A sheep waits under the flag roof while the road empties. It will be late.|CHEAp shoes make you late.|おく,おくれる,おくらす,おそ,おそい|遅い=おそい=late, slow;遅れる=おくれる=to be late;遅刻=ちこく=being late
神|シン|god, spirit|At the altar you report to the god.|The god has silver SHIN guards. It shares しん with 申.|じん,かみ,かん,こう|神=かみ=god=しん,じん,み,かむ,かん;神社=じんじゃ=Shinto shrine=じんしゃ;神経=しんけい=nerve
欲|ヨク|want, desire|A mouth wide as a valley, yawning for more: desire.|A YOKe of desire. YOCK-oo: よく.|ほっ,ほっする,ほ,ほしい|欲しい=ほしい=wanted, to want;食欲=しょくよく=appetite`,
    `
働|ドウ|work|A person on the move all day: they work.|Work for your DOUGH. It shares どう with 動.|はたら,はたらく|働く=はたらく=to work;労働=ろうどう=labour
袋|ふくろ|bag, sack|You replace your robe with an old sack.|FOOl! COOl ROpe on that bag! ふ, く, ろ.|たい,だい|袋=ふくろ=bag=たい;手袋=てぶくろ=gloves;紙袋=かみぶくろ=paper bag=かんぶくろ
礼|レイ|thanks, bow, manners|You curl over in front of the altar: a bow of thanks.|A RAY of thanks. It shares れい with 例.|らい|お礼=おれい=thanks=おんれい;失礼=しつれい=rude, excuse me=しつらい,しちらい;礼=れい=bow, thanks
師|シ|teacher, master|A stack of books and one cloth to wipe the board: the teacher.|SHE is the teacher.|いくさ|教師=きょうし=teacher;医師=いし=doctor=くすし,くすりし
難|ナン|difficult|A big man shouts in the grass, trying to catch a small bird. It is difficult.|NAN finds it difficult. It shares なん with 南.|かた,かたい,がた,がたい,むずか,むずかしい,むづか,むづかしい,むつか,むつかしい,にく,にくい|難しい=むずかしい=difficult=むつかしい;困難=こんなん=difficulty;難民=なんみん=refugee
薬|ヤク|medicine|Grass that makes life fun again: medicine.|The YAK needs medicine. YACK-oo: やく.|くすり|薬=くすり=medicine=やく;薬局=やっきょく=pharmacy, chemist's;薬指=くすりゆび=ring finger
約|ヤク|promise, about|A thread tied round your scoop, to remind you of a promise.|I promise the YAK. It shares やく with 薬.|つづ,つづまる,つづめる,つづま,つづまやか|約束=やくそく=promise;予約=よやく=reservation, booking;約=やく=about, approximately
弁|ベン|speech, dialect, petal|Two hands help a private person give a speech.|BEN gives a speech.|へん,かんむり,わきま,わきまえる,わ,わける,はなびら,あらそ,あらそう|弁当=べんとう=boxed lunch;弁護士=べんごし=lawyer;関西弁=かんさいべん=Kansai dialect
初|ショ|first|Before you sew a coat you cut the cloth. That comes first.|The first SHOw. Short: しょ.|はじ,はじめ,はじめて,はつ,うい,そ,そめる,ぞ,ぞめ|初めて=はじめて=for the first time;最初=さいしょ=first, beginning;初めに=はじめに=at first
疲|ヒ|tired|On the sickbed, all skin and bones: worn out.|HE is tired.|つか,つかれる,づか,づかれ,つからす|疲れる=つかれる=to get tired;疲れ=つかれ=tiredness=づかれ
議|ギ|debate, discussion|Words between me and a sheep. It is a one-sided debate.|GEEse debate loudly. ぎ.||会議=かいぎ=meeting, conference;議論=ぎろん=debate, argument;不思議=ふしぎ=mysterious
熱|ネツ|heat, fever|Earth on legs on earth, something round, and fire below: it all gives off heat.|NETS on fire. NETS-oo: ねつ.|あつ,あつい|熱=ねつ=fever, heat=ねち;熱い=あつい=hot (to the touch);熱心=ねっしん=enthusiastic
背|ハイ|back, height|You turn your back on the north moon.|"HI!" says someone behind your back. はい.|せ,せい,そむ,そむく,そむける|背=せ=height, back=せい;背中=せなか=back (body);背景=はいけい=background
拝|ハイ|worship, look at humbly|A hand holds up a prayer stick, to worship.|"HI!" says the monk. It shares はい with 背.|おが,おがむ,おろが,おろがむ|拝見=はいけん=looking at (humble);拝む=おがむ=to pray, to worship
晩|バン|evening, night|You avoid the sun until evening.|Noise is BANned in the evening. It shares ばん with 番.||今晩=こんばん=this evening;毎晩=まいばん=every evening;晩ご飯=ばんごはん=evening meal
荷|に|luggage, load|What is in this load? Only grass.|Luggage hurts my KNEE. に.|か|荷物=にもつ=luggage;手荷物=てにもつ=hand luggage
宿|シュク|lodging, inn|A roof over a hundred people: an inn.|SHOOK by the noise at the inn. SHOOK-oo: しゅく.|やど,やどる,やどす|宿題=しゅくだい=homework;宿=やど=inn=しゅく;下宿=げしゅく=lodgings
迷|まよう|get lost, hesitate|Grains of rice scattered over the road. Which way? You get lost.|MAh, YOU got lost! ま, よ, う.|めい,まよ|迷う=まよう=to get lost, to hesitate;迷子=まいご=lost child
婚|コン|marriage|A woman takes a new family name on a sunny day: marriage.|A CON man wants to marry.||結婚=けっこん=marriage;離婚=りこん=divorce;新婚=しんこん=newly married
呼|よぶ|call|A mouth lets out its breath to call someone.|"YO! BOOk!" I call. よ, ぶ.|こ,よ|呼ぶ=よぶ=to call;呼び出す=よびだす=to call, to summon
都|ト|capital, metropolis|Someone builds a wall round the town, and it becomes a capital.|TOkyo is the capital. と.|つ,みやこ|都市=とし=city;京都=きょうと=Kyoto;都合=つごう=convenience, circumstances
浴|ヨク|bathe|The water in the valley: a place to bathe.|A YOKe is no use in the bath. It shares よく with 欲.|あ,あびる,あびせる|浴びる=あびる=to bathe in, to shower;入浴=にゅうよく=taking a bath;浴室=よくしつ=bathroom
然|ゼン|so, natural|A slice of meat, a dog and a fire. Naturally, the dog comes near.|ZEN is natural.|ねん,しか,しかり,しかし,さ|自然=しぜん=nature=じねん;全然=ぜんぜん=not at all;当然=とうぜん=naturally, of course
祝|シュク|celebrate|Your older brother stands at the altar: a wedding to celebrate.|SHOOK hands to celebrate. It shares しゅく with 宿.|しゅう,いわ,いわう|祝う=いわう=to celebrate;お祝い=おいわい=celebration;祝日=しゅくじつ=public holiday
福|フク|good fortune, luck|At the altar: one mouth and a whole rice field to feed it. What good fortune!|HOOK some luck. It shares ふく with 服.||幸福=こうふく=happiness;福=ふく=good fortune
幸|コウ|happiness|The earth on top and a sheep's horns below, the same whichever way up you turn it. Happy either way.|A happy COAT.|さいわ,さいわい,さち,しあわ,しあわせ|幸せ=しあわせ=happiness=しやわせ;幸福=こうふく=happiness;不幸=ふこう=unhappiness
現|ゲン|present, appear|You see the king appear, in the present, right before you.|He appears aGAIN.|あらわ,あらわれる,あらわす,うつつ,うつ|現れる=あらわれる=to appear;現金=げんきん=cash;現実=げんじつ=reality;表現=ひょうげん=expression
座|ザ|sit, seat|Two people sit on the earth under a shelter.|The TsAr sits. ZAH: ざ.|すわ,すわる|座る=すわる=to sit;座席=ざせき=seat;正座=せいざ=kneeling upright=しょうざ
遠|エン|far|Earth in your mouth and your robe in rags: you have come a long road.|It takes YEN to go far. It shares えん with 円.|おん,とお,とおい|遠い=とおい=far;遠足=えんそく=school outing;遠慮=えんりょ=holding back
菜|サイ|vegetable|A claw picks greens from between the grass and the trees: vegetables.|You SIgh at the vegetables. It shares さい with 才.|な|野菜=やさい=vegetable;菜食=さいしょく=vegetarian diet`,
    `
卵|たまご|egg|Two halves of a shell with a yolk in each: an egg.|TAMe the GOat with an egg. た, ま, ご.|らん|卵=たまご=egg=かい,かいご,らん;ゆで卵=ゆでたまご=boiled egg
乳|ニュウ|milk|A hand holds the child, curled up, for its milk.|NEW milk. It shares にゅう with 入.|ちち,ち|牛乳=ぎゅうにゅう=(cow's) milk;乳製品=にゅうせいひん=dairy products
歳|サイ|years old, age|You stop to count the harvests: that is your age.|You SIgh at your age. It shares さい with 才.|せい,とし,とせ,よわい|二十歳=はたち=twenty years old=はたとせ;何歳=なんさい=how old
妻|サイ|wife|A woman with a broom in her hand, ready to sweep out the nonsense: the wife.|The wife SIghs.|つま|妻=つま=(my) wife=め,さい,そばめ;夫妻=ふさい=husband and wife
残|ザン|remain, leftover|Bones and broken spears: all that remains of the battle.|Buzz the SUN: ZAN. Only sand remains. ざん.|さん,のこ,のこる,のこす,そこな,そこなう,のこり|残る=のこる=to remain;残す=のこす=to leave (behind);残念=ざんねん=a pity, disappointing;残業=ざんぎょう=overtime
変|ヘン|change, strange|Red on top with slow feet: something strange has made it change.|A strange HEN. It shares へん with 返.|か,かわる,かわり,かえる|変=へん=strange;変わる=かわる=to change;変える=かえる=to change (something);大変=たいへん=tough, very
結|ケツ|tie, conclude|The scholar holds the thread in his mouth to tie the knot.|KETchup on the tie! けつ.|けち,むす,むすぶ,ゆ,ゆう,ゆわえる|結ぶ=むすぶ=to tie;結果=けっか=result;結婚=けっこん=marriage;結局=けっきょく=in the end
寒|カン|cold|Under the roof, brick walls and still there is ice on the floor. Cold!|You CAN feel the cold.|さむ,さむい|寒い=さむい=cold (weather)=さぶい;寒さ=さむさ=coldness
違|イ|differ, wrong|The patrol takes a different road: the wrong one.|"EEE, that's wrong!" It shares い with 意.|ちが,ちがう,ちがい,ちがえる,たが,たがう,たがえる|違う=ちがう=to differ, to be wrong=たがう;間違える=まちがえる=to make a mistake;間違い=まちがい=mistake
脱|ダツ|take off, escape|By moonlight your older brother takes off his horns.|DATS! Take it off! DATS-oo: だつ.|ぬ,ぬぐ,ぬげる|脱ぐ=ぬぐ=to take off (clothes);脱出=だっしゅつ=escape
産|サン|give birth, produce|New life stands up on its own: the cow has given birth.|The SUN produces life. It shares さん with 三.|う,うむ,うまれる,うぶ,む,むす|産業=さんぎょう=industry;生産=せいさん=production=せいざん;お土産=おみやげ=souvenir=おみあげ;産む=うむ=to give birth
愛|アイ|love|A hand covers a heart and walks off with it on slow feet: love.|I love you. あい sounds like "I".|いと,いとしい,かな,かなしい,め,めでる,お,おしむ,まな|愛=あい=love=まな;愛する=あいする=to love;愛情=あいじょう=affection
落|ラク|fall, drop|Each drop of water falls onto the grass.|LUCKy it did not fall on you. It shares らく with 楽.|お,おちる,おち,おとす|落ちる=おちる=to fall, to fail (an exam);落とす=おとす=to drop;落ち着く=おちつく=to calm down
眼|ガン|eyeball, eye|A stubborn eye that will not blink.|The GANg has one eye.|げん,まなこ,め|眼鏡=めがね=glasses=がんきょう;眼科=がんか=eye clinic
鏡|キョウ|mirror|Metal polished until the sun stands in it on its own legs: a mirror.|A mirror from KYOto.|けい,かがみ|鏡=かがみ=mirror;望遠鏡=ぼうえんきょう=telescope
財|ザイ|wealth, property|Shells earned by talent: wealth.|You cannot take wealth when you DIE. It shares ざい with 罪.|さい,ぞく,たから|財布=さいふ=wallet, purse;財産=ざいさん=property, fortune
布|フ|cloth, spread|A hand spreads out a cloth.|A FOOl wrapped in cloth.|ほ,ぬの,し,しく,きれ|布=ぬの=cloth=ふ,にの,にぬ,の;財布=さいふ=wallet, purse;毛布=もうふ=blanket
観|カン|look at, view|A heron can see everything from up there. What a view!|You CAN look.|み,みる,しめ,しめす|観光=かんこう=sightseeing;観客=かんきゃく=audience, spectators;楽観=らっかん=optimism
横|よこ|side, horizontal|A yellow tree has fallen on its side.|YO, COme to my side! よ, こ.|おう|横=よこ=side, beside, horizontal;横断歩道=おうだんほどう=pedestrian crossing
机|つくえ|desk|A table made from a tree: a desk.|TSUzy's COOl EHpic desk. つ, く, え.|き|机=つくえ=desk=つき
猫|ねこ|cat|A small beast in the grass by the rice field, hunting mice: a cat.|The cat has a NEat COat. NEH-koh: ねこ.|びょう|猫=ねこ=cat=ねこま;子猫=こねこ=kitten
辛|からい|spicy, bitter|You stand there for ten minutes with your tongue out: spicy!|The CAR RAdiator burns, "EEE!" か, ら, い.|しん,から,つら,つらい,づら,づらい,かのと|辛い=からい=spicy=つらい,づらい,ずらい;塩辛い=しおからい=salty=からい
配|ハイ|distribute, hand out|I hand out the wine myself.|"HI!" says the postman handing out letters.|くば,くばる|心配=しんぱい=worry;配る=くばる=to hand out;配達=はいたつ=delivery=はいだつ
報|ホウ|report, news|Someone kneels to bring happy news.|Good news from HOme.|むく,むくいる|報告=ほうこく=report;情報=じょうほう=information;予報=よほう=forecast
辞|ジ|word, resign|A tongue that uses spicy words, and then has to resign.|He drives off in a JEEp when he resigns.|や,やめる,いな,いなむ|辞書=じしょ=dictionary;辞める=やめる=to quit, to resign;お世辞=おせじ=flattery=おせいじ
登|トウ|climb|You pitch a tent, eat beans and climb the mountain.|You climb on your TOEs.|と,どう,しょう,ちょう,のぼ,のぼる,あ,あがる|登る=のぼる=to climb;登山=とざん=mountain climbing;登場=とうじょう=appearing, entrance (on stage)
散|サン|scatter|You strike the cut grass by moonlight and it scatters.|The SUN scatters its light.|ち,ちる,ちらす,ちらかす,ちらかる,ちらばる,ばら,ばらける|散歩=さんぽ=a walk;散る=ちる=to scatter, to fall (petals);解散=かいさん=breaking up
歯|シ|tooth|Grains of rice in an open box stop here to be chewed: teeth.|SHE has good teeth.|よわい,は,よわ,よわいする|歯=は=tooth=よわい,し;歯医者=はいしゃ=dentist;虫歯=むしば=tooth decay=うし,くし
優|ユウ|kind, superior|A person who worries about others is kind.|YOU are kind.|う,やさ,やさしい,すぐ,すぐれる,まさ,まさる|優しい=やさしい=kind, gentle;優勝=ゆうしょう=winning the championship
若|わかい|young|The grass on the right is still young.|WAh, a CAr like an "EEE"! It is for the young. わ, か, い.|じゃく,にゃく,にゃ,わか,も,もしくわ,もし,もしくは,ごと,ごとし|若い=わかい=young;若者=わかもの=young people`,
    `
突|トツ|thrust, sudden|Something big bursts out of a hole: sudden!|He TOTS up a sudden bill. TOTS-oo: とつ.|か,つ,つく|突然=とつぜん=suddenly;突く=つく=to poke, to thrust=つつく
助|ジョ|help, rescue|Put your power under the shelf to help lift it.|JO helps. It shares じょ with 女.|たす,たすける,たすかる,す,すける,すけ|助ける=たすける=to help, to rescue;助かる=たすかる=to be saved;助言=じょげん=advice=じょごん
郵|ユウ|mail|Branches hang over the town wall, and the mail is thrown over it.|YOU have mail.||郵便局=ゆうびんきょく=post office;郵便=ゆうびん=post, mail
箱|はこ|box|Two bamboo halves that fit each other: a box.|HA, COme and open the box! は, こ.|そう|箱=はこ=box;ごみ箱=ごみばこ=rubbish bin
甘|あまい|sweet|A mouth with something sweet held in it.|AH, MY! So sweet! あ, ま, い.|かん,あま,あまえる,あまやかす,うま,うまい|甘い=あまい=sweet=うまい;甘える=あまえる=to act spoiled
軽|ケイ|light (weight)|A car you can lift off the earth with one hand: it is light.|A CAke as light as air.|きょう,きん,かる,かるい,かろ,かろやか,かろんじる|軽い=かるい=light (weight)=かろい;手軽=てがる=easy, simple
連|レン|take along, link|Cars on the road, one behind another, all linked.|You take aLONG a friend. LEN comes too: れん.|つら,つらなる,つらねる,つ,つれる,づ,づれ|連れて行く=つれていく=to take (someone) along=つれてゆく;連絡=れんらく=contact;連休=れんきゅう=consecutive holidays
絡|ラク|entwine, connect|Each thread is entwined with the next.|LUCK connects us. It shares らく with 楽 and 落.|から,からむ,からまる|連絡=れんらく=contact;絡む=からむ=to get tangled up
眠|ミン|sleep|The people close their eyes and sleep.|MEANwhile, everyone sleeps. みん.|ねむ,ねむる,ねむい|眠い=ねむい=sleepy;眠る=ねむる=to sleep=ねぶる;睡眠=すいみん=sleep
禁|キン|prohibit|A sign shown in the grove: entry prohibited!|KEEN to go in? It is prohibited. It shares きん with 金.||禁止=きんし=prohibition;禁煙=きんえん=no smoking
謝|シャ|apologise, thank|You bow your body an inch lower with every word: you apologise.|The SHAh never apologises.|あやま,あやまる|謝る=あやまる=to apologise;感謝=かんしゃ=gratitude
富|フ|wealth, abundant|Under one roof, one mouth and a whole rice field: such wealth!|A FOOl and his wealth are soon parted.|ふう,と,とむ,とみ|富=とみ=wealth, riches;富士山=ふじさん=Mount Fuji=ふじやま;豊富=ほうふ=abundant
得|トク|gain, profit|Every step you take from sunrise gains you one inch.|Money TALKs when you profit. It shares とく with 特.|え,える,う,うる|得意=とくい=good at;得る=える=to get, to gain=うる;得=とく=profit, bargain=う
苦|ク|suffer, bitter|Ancient grass boiled into tea: bitter. You suffer to drink it.|COOl it, I suffer! く.|くる,くるしい,ぐる,ぐるしい,くるしむ,くるしめる,にが,にがい,にがる|苦しい=くるしい=painful, hard;苦い=にがい=bitter;苦手=にがて=bad at, not keen on;苦労=くろう=hardship
吸|キュウ|suck, breathe in|The mouth reaches out to suck through a straw.|A QUEUE to suck the straw. It shares きゅう with 急.|す,すう|吸う=すう=to breathe in, to smoke;吸収=きゅうしゅう=absorption
替|かえる|replace, exchange|One husband by day, another by night: she has exchanged them.|A CAR for an EHpic RUby: let's exchange. か, え, る.|たい,か,かえ,かわる|替える=かえる=to exchange, to replace;着替える=きがえる=to change clothes=きかえる;両替=りょうがえ=changing money
掃|ソウ|sweep|Two hands and a cloth: sweep and wipe.|SO much to sweep! It shares そう with 走.|しゅ,は,はく|掃除=そうじ=cleaning;掃く=はく=to sweep
除|ジョ|remove, exclude|What is left over is thrown behind the hill: removed.|JO removes it. It shares じょ with 助.|じ,のぞ,のぞく,よ,よけ|掃除=そうじ=cleaning;除く=のぞく=to remove, to exclude
簡|カン|simple, brief|A slip of bamboo with only an interval of space on it: keep it simple.|You CAN keep it simple.|けん,えら,えらぶ,ふだ|簡単=かんたん=easy, simple
舎|シャ|hut, house|A roof, an earth floor and an open door: a hut.|The SHAh would not live in a hut.|せき,やど,やどる|田舎=いなか=countryside=でんしゃ,でんじゃ;校舎=こうしゃ=school building
覚|カク|remember, wake up|Three sparks go off as you see it: now you remember.|A CACKle wakes you up. It shares かく with 格.|おぼ,おぼえる,さ,さます,さめる,さと,さとる|覚える=おぼえる=to remember, to memorise;目が覚める=めがさめる=to wake up;感覚=かんかく=sense, feeling
園|エン|garden, park|Inside the enclosure there is earth to dig, and you get it in your mouth and on your robe: a garden.|YEN to get into the park. It shares えん with 円 and 遠.|その|公園=こうえん=park;動物園=どうぶつえん=zoo;園長=えんちょう=head of a zoo or kindergarten
存|ゾン|exist, know|A hand and a stick hold up the child: it exists because of them.|A ZONe where nobody exists. Say ZOHN.|そん,ながら,ながらえる,あ,ある,たも,たもつ,と,とう|存じる=ぞんじる=to know (humble);ご存じ=ごぞんじ=knowing (respectful);保存=ほぞん=preservation, saving
参|サン|go (humble), take part|A big man combs his last three hairs in private, then goes to take part.|Go out in the SUN.|しん,まい,まいる,まじわる,みつ|参る=まいる=to go, to come (humble);参加=さんか=participation;お参り=おまいり=visit to a shrine
危|キ|dangerous|Someone hangs from a cliff by a hook, and someone lies curled up below. Dangerous!|Danger: do not lose the KEY.|あぶ,あぶない,あや,あやうい,あやぶむ|危ない=あぶない=dangerous;危険=きけん=danger
険|ケン|steep, dangerous|They are gathered together on a steep hill. It is dangerous.|KEN is in danger. It shares けん with 験.|けわ,けわしい|危険=きけん=danger;保険=ほけん=insurance;険しい=けわしい=steep
探|さがす|search, look for|A hand feels around in a deep hole, searching.|SAGA: Search again! SOOn! さ, が, す.|たん,さぐ,さぐる,さが|探す=さがす=to look for;探検=たんけん=exploration
的|テキ|target, -like|A white target, and a scoop of paint in the middle of it.|TECKy target. TECK-ee: てき.|まと|目的=もくてき=purpose;的=まと=target=てき;積極的=せっきょくてき=positive, active
冷|レイ|cold, chill|An order for ice: something cold.|A cold RAY of light. It shares れい with 礼.|つめ,つめたい,ひ,ひえる,ひや,ひややか,ひやす,ひやかす,さ,さめる,さます|冷たい=つめたい=cold (to the touch)=つべたい;冷蔵庫=れいぞうこ=refrigerator;冷える=ひえる=to get cold
庫|コ|storehouse, garage|A shelter for a car: a garage.|An old COt in the garage.|く,くら|冷蔵庫=れいぞうこ=refrigerator;車庫=しゃこ=garage`,
    `
抜|ぬく|pull out, leave out|You take your friend's hand and pull them out.|NOOdles! COOk pulls them out. ぬ, く.|ばつ,はつ,はい,ぬ,ぬき,ぬける,ぬかす,ぬかる|抜く=ぬく=to pull out;抜ける=ぬける=to come out, to be missing
杯|ハイ|counter for cups|It is not a tree any more: it is a wooden cup.|"HI! One more cup!"|さかずき|一杯=いっぱい=one cup, full;何杯=なんばい=how many cups;乾杯=かんぱい=cheers!
娘|むすめ|daughter|A good girl who will be a woman one day: a daughter.|MOOse MEt my daughter. む, す, め.|じょう,こ|娘=むすめ=daughter=じょう;一人娘=ひとりむすめ=only daughter
退|タイ|retreat, withdraw|Even the stubborn one takes the road back: retreat.|He takes off his TIE and withdraws.|しりぞ,しりぞく,しりぞける,ひ,ひく,の,のく,のける,ど,どく|退院=たいいん=leaving hospital;退屈=たいくつ=boring;引退=いんたい=retirement
過|カ|pass, exceed|Along the road past a winding pipe: you have gone too far.|The CAR passes.|す,すぎる,すごす,あやま,あやまち,あやまつ,よぎ,よぎる,よ|過ぎる=すぎる=to pass, to exceed=よぎる;過去=かこ=the past;過ごす=すごす=to spend (time);通過=つうか=passing through
曇|くもる|cloud over|The sun has gone behind a rain cloud.|COOl MOre clouds, and it RUins the day. く, も, る.|どん,くも|曇る=くもる=to become cloudy=くぐもる;曇り=くもり=cloudy weather
窓|まど|window|A hole in the wall through which you see into a private heart: a window.|MA! DOn't break the window! ま, ど.|そう,す,てんまど,けむだし|窓=まど=window;窓口=まどぐち=counter, ticket window;同窓会=どうそうかい=class reunion
置|おく|put, place|You put the net down, nice and straight.|"OH, COOl, put it there." お, く.|ち,お,おき|置く=おく=to put, to place;位置=いち=position
夢|ゆめ|dream|In the evening, under your cover, a net in the grass catches a dream.|YOU MEt me in a dream. ゆ, め.|む,ぼう,ゆめみる,くら,くらい|夢=ゆめ=dream;夢中=むちゅう=absorbed in
札|サツ|banknote, tag|A curl of paper made from a tree: a banknote.|He SATS on his banknotes. It shares さつ with 撮.|ふだ|お札=おさつ=banknote=おふだ;千円札=せんえんさつ=thousand-yen note;改札口=かいさつぐち=ticket gate
濯|タク|wash, rinse|A small bird rinses its wings in the water.|TACK the washing on the line. It shares たく with 宅.|すす,すすぐ,ゆす,ゆすぐ|洗濯=せんたく=washing, laundry=せんだく;洗濯機=せんたくき=washing machine=せんたっき
健|ケン|healthy|A person who likes to build things stays healthy.|KEN is healthy. It shares けん with 建.|すこ,すこやか|健康=けんこう=health;健全=けんぜん=sound, wholesome
康|コウ|health, ease|A shelter with a rake and water: healthy country life.|A COAT keeps you healthy.||健康=けんこう=health;不健康=ふけんこう=unhealthy
刻|コク|carve, moment|You carve a wild boar with a knife. It takes a moment.|COCKatoo carved in wood. It shares こく with 国.|きざ,きざむ,きざみ|時刻=じこく=time (of day);遅刻=ちこく=being late;深刻=しんこく=serious
坊|ボウ|boy, monk|A boy digs in the earth in every direction.|A boy with a BOW.|ぼっ|赤ん坊=あかんぼう=baby=あかんぼ;寝坊=ねぼう=oversleeping;坊さん=ぼうさん=monk
閉|ヘイ|close|The gate is barred from the inside: closed, whatever your talent.|"HEY, it's closed!" It shares へい with 平.|と,とじる,とざす,し,しめる,しまる,た,たてる|閉める=しめる=to close;閉じる=とじる=to close, to shut;閉店=へいてん=closing of a shop
髪|かみ|hair|Your friend with the long hair.|CAn you see ME behind all this hair? か, み.|はつ|髪=かみ=hair (on the head)=はつ;髪の毛=かみのけ=hair;白髪=しらが=white hair=はくはつ,しろかみ,しらかみ
久|ひさしい|long time|A man with a long robe dragging behind him. He has walked for a long time.|HE SAw SHE was "EEE!" after a long time. ひ, さ, し, い.|きゅう,く,ひさ|久しぶり=ひさしぶり=after a long time;永久=えいきゅう=eternity=とこしえ,とわ
受|ジュ|receive|One hand passes something under a cover and the other hand receives it.|Receive some JUice. Short: じゅ.|う,うける,うけ,うかる|受ける=うける=to receive, to take (an exam);受験=じゅけん=taking an exam;受付=うけつけ=reception desk
授|ジュ|teach, grant|A hand gives and the other receives: knowledge is granted.|The teacher grants you JUice. It shares じゅ with 受.|さず,さずける,さずかる|授業=じゅぎょう=lesson, class;教授=きょうじゅ=professor
商|ショウ|trade, business|A shop with a lid for a roof and horns for a sign. In the door frame stands a trader, all legs and mouth.|Business is a SHOW.|あきな,あきなう|商品=しょうひん=goods;商売=しょうばい=trade, business;商店=しょうてん=shop
訳|ヤク|translate, reason|You measure words with a ruler to translate them.|Translate it for the YAK. It shares やく with 約.|わけ|訳す=やくす=to translate;言い訳=いいわけ=excuse;通訳=つうやく=interpreter
席|セキ|seat|Under the shelter, twenty cloths are laid out: one seat each.|They SAY the KEY is under your seat.|むしろ|席=せき=seat=むしろ,えん;出席=しゅっせき=attendance;欠席=けっせき=absence
辺|ヘン|area, vicinity|A man with a sword guards the road in this area.|There is a HEN in this area. It shares へん with 変.|あた,あたり,ほと,ほとり,べ|この辺=このへん=around here;辺り=あたり=vicinity=ほとり,わたり;周辺=しゅうへん=surroundings
港|コウ|harbour|Water where boats lie together, each keeping to itself: a harbour.|Wear a COAT at the harbour.|みなと|空港=くうこう=airport;港=みなと=harbour, port=こう
球|キュウ|ball, sphere|The king's request: "Throw me the ball!"|QUEUE up for the ball.|たま|野球=やきゅう=baseball;地球=ちきゅう=the Earth;電球=でんきゅう=light bulb
鉄|テツ|iron|The metal you lose to rust: iron.|TETSuo is as strong as iron. TETS-oo: てつ.|くろがね|地下鉄=ちかてつ=underground railway;鉄=てつ=iron=かね,かな,くろがね;鉄道=てつどう=railway
練|レン|practise, knead|You face east every morning and practise with your thread.|LEN practises. It shares れん with 連.|ね,ねる,ねり|練習=れんしゅう=practice;訓練=くんれん=training
期|キ|period, term|The moon fills up like a basket: one period.|The KEY period.|ご|時期=じき=period, season;期待=きたい=expectation;学期=がっき=school term;期間=きかん=period of time
表|ヒョウ|surface, express, table|A robe with plants sewn on the surface, for everyone to see.|"HE, YO, look at my face!" It shares ひょう with 票.|おもて,あらわ,あらわす,あらわれる,あら|表す=あらわす=to express, to show=ひょうす;発表=はっぴょう=announcement, presentation;表=おもて=surface, front=ひょう;代表=だいひょう=representative`,
    `
告|コク|tell, announce|The cow opens its mouth to announce something.|A COCKatoo tells everyone.|つ,つげる|広告=こうこく=advertisement;報告=ほうこく=report;告白=こくはく=confession
因|イン|cause|A big man shut in an enclosure. What was the cause?|A fight at the INN was the cause.|よ,よる,ちな,ちなむ|原因=げんいん=cause=げいいん;要因=よういん=factor
笑|ショウ|laugh, smile|Someone bent over like bamboo in the wind: laughing.|The SHOW makes you laugh.|わら,わらう,え,えむ|笑う=わらう=to laugh;笑顔=えがお=smile;笑い話=わらいばなし=funny story
増|ゾウ|increase|Earth, a field and the sun: the number of horns increases every year.|SO becomes ZO: it increases. ぞう.|ま,ます,まし,ふ,ふえる,ふやす|増える=ふえる=to increase;増やす=ふやす=to increase (something);増加=ぞうか=increase
検|ケン|inspect, check|They are gathered together round a tree to inspect it.|KEN inspects it. It shares けん with 険 and 験.|しら,しらべる|検査=けんさ=inspection;点検=てんけん=check, inspection;検討=けんとう=consideration
求|キュウ|request, seek|Hands stretched out in every direction, seeking something.|They QUEUE to make a request. It shares きゅう with 球.|ぐ,もと,もとめる|求める=もとめる=to seek, to request;要求=ようきゅう=demand;求人=きゅうじん=job offer
争|ソウ|struggle, compete|A hook on one side and a hand on the other, both pulling the same pole: a struggle.|SO they compete.|あらそ,あらそう,いか,いかでか|争う=あらそう=to compete, to quarrel=あらがう;戦争=せんそう=war;競争=きょうそう=competition
戦|セン|war, battle|Sparks early in the morning, and spears: the battle has begun.|They SENT him to war.|いくさ,たたか,たたかう,おのの,おののく,そよ,そよぐ,わなな,わななく|戦う=たたかう=to fight;戦争=せんそう=war;作戦=さくせん=strategy
課|カ|section, lesson|Words that bear fruit: a lesson.|A lesson in the CAR. It shares か with 果.||課長=かちょう=section chief;日課=にっか=daily routine;課題=かだい=task, issue
進|シン|advance, progress|A small bird hops along the road. It is making progress.|You advance and hit your SHIN.|すす,すすむ,すすめる|進む=すすむ=to advance=すさむ;進める=すすめる=to move (something) forward;進歩=しんぽ=progress
給|キュウ|supply, wage|Threads that fit together, one for each: a fair supply.|QUEUE up for your wages.|たま,たまう,たも,たもう,たまえ|給料=きゅうりょう=salary;給食=きゅうしょく=school lunch;時給=じきゅう=hourly wage
庭|テイ|garden, courtyard|The king takes long strides in his sheltered courtyard.|TAKE a walk in the garden. It shares てい with 定.|にわ|庭=にわ=garden;家庭=かてい=home, household;校庭=こうてい=school playground
接|セツ|touch, contact|A woman stands and holds out her hand to make contact.|He SETS a hand on hers. It shares せつ with 説.|しょう,つ,つぐ|直接=ちょくせつ=directly;面接=めんせつ=interview;接する=せっする=to come into contact
寄|キ|drop in, approach|A big "Can do!" from under the roof: so you drop in.|Here is the KEY, drop in any time.|よ,よる,より,よせる|寄る=よる=to drop in, to approach;年寄り=としより=elderly person;寄付=きふ=donation
在|ザイ|exist, be located|A stick in the earth, held by a hand: "I am located here."|I exist until I DIE. ざい.|あ,ある|現在=げんざい=the present;在庫=ざいこ=stock;不在=ふざい=absence
介|カイ|mediate, between|A person squeezed in between two others, to mediate.|A KITE between two trees. It shares かい with 界.||介入=かいにゅう=intervention;紹介=しょうかい=introduction;介護=かいご=nursing care
支|シ|support, branch|Ten fingers and a right hand hold up the branch: support.|SHE supports me.|ささ,ささえる,つか,つかえる,か,かう|支える=ささえる=to support=つかえる,つっかえる;支店=してん=branch (shop, office);支度=したく=getting ready
式|シキ|ceremony, formula|A stake planted beside some craft work: a ceremony.|SHE has the KEY to the ceremony. し, き.||結婚式=けっこんしき=wedding;正式=せいしき=official, formal;入学式=にゅうがくしき=school entrance ceremony
美|ビ|beautiful|A big sheep with a fine coat: beautiful!|BE beautiful. It shares び with 備.|み,うつく,うつくしい|美しい=うつくしい=beautiful;美人=びじん=beautiful woman;美術館=びじゅつかん=art museum
役|ヤク|role, duty, use|You step up with a weapon: that is your role.|The YAK plays a role.|えき|役に立つ=やくにたつ=to be useful;役=やく=role=えき,えだち;市役所=しやくしょ=city hall;役割=やくわり=role, part
民|ミン|people, nation|A row of houses leaning on each other: the people.|MEANwhile, the people wait. It shares みん with 眠.|たみ|国民=こくみん=the people, citizens=くにたみ;市民=しみん=citizen;住民=じゅうみん=resident
選|セン|choose, elect|Two rivals travel the road together, and you choose one.|They SENT you to choose.|えら,えらぶ,え,える,よ,よる|選ぶ=えらぶ=to choose;選手=せんしゅ=player, athlete;選挙=せんきょ=election
挙|キョ|raise, list|Three sparks fly over a hand as you raise it.|Raise your hand in KYOto. It shares きょ with 去.|あ,あげる,あがる,こぞ,こぞる|選挙=せんきょ=election;挙げる=あげる=to raise, to give (an example)
震|シン|quake, tremble|The dragon in the rain clouds makes the earth quake.|My SHINs tremble.|ふる,ふるう,ふるえる|地震=じしん=earthquake=ない,なえ,じぶるい;震える=ふるえる=to tremble
境|キョウ|boundary, border|Someone stands on their own legs in the sun, at the edge of their earth: the boundary.|The border of KYOto. It shares きょう with 鏡.|けい,さかい|環境=かんきょう=environment;国境=こっきょう=national border=くにざかい,こっかい;境=さかい=boundary=きょう
環|カン|ring, surround|The king's round eye sees the whole ring around him.|You CAN join the ring.|わ|環境=かんきょう=environment;循環=じゅんかん=circulation
惑|ワク|be puzzled|Your heart has strayed into strange territory: you are puzzled.|WACKy and puzzling. WACK-oo: わく.|まど,まどう|迷惑=めいわく=nuisance, trouble;戸惑う=とまどう=to be puzzled
悔|くやしい|regret, vexing|Every day it comes back to your heart: regret.|COOl? YAh, SHE regrets it, "EEE!" く, や, し, い.|かい,く,くいる,くやむ,くや|悔しい=くやしい=frustrating, vexing=くちおしい;後悔=こうかい=regret
添|テン|add, accompany|Water from heaven falls in drops, added to the sea.|Add TEN. It shares てん with 点.|そ,そえる,そう|添える=そえる=to attach, to add;添付=てんぷ=attachment
隣|となり|next to, neighbour|In the evening the neighbour crosses the hill, rice in hand, down at heel.|TOe to toe, NAh, REad next to me. と, な, り.|りん,とな,となる|隣=となり=next to, neighbour;隣人=りんじん=neighbour`,
    `
能|ノウ|ability, talent|A private moon and two spoons: enough talent to cook dinner at midnight.|There is NO limit to my ability. NO-oo: のう.|よ,よく,あた,あたう|能力=のうりょく=ability=のうりき;可能=かのう=possible;能=のう=Noh (theatre)
技|ギ|skill, technique|A hand that can support anything: real skill.|A black belt GEEk has skill. Say ギ.|わざ|技=わざ=skill, technique=ぎ;演技=えんぎ=acting, performance;競技=きょうぎ=contest, sport
術|ジュツ|art, technique|Step by step around the sap tree, until you learn the art of tapping it.|The JUdo expert has the art, and it TSUits them. じゅ, つ.|すべ|技術=ぎじゅつ=technology, technique;手術=しゅじゅつ=surgery, operation=しゅずつ;芸術=げいじゅつ=art
第|ダイ|number (in order)|Bamboo strips tied to a bow, numbered so they stay in order.|DIE number one, die number two.|てい|第一=だいいち=first, number one;次第に=しだいに=gradually;第二=だいに=second, number two
条|ジョウ|clause, item|Slow feet walk along the branches of a tree, one clause after another.|JOE reads every clause. It shares じょう with 丈.|ちょう,でき,えだ,すじ|条件=じょうけん=condition, terms;条約=じょうやく=treaty
否|ヒ|deny, no|A mouth that says "not!": it denies everything.|HE denies it.|いな,いや|否定=ひてい=denial;否定的=ひていてき=negative;安否=あんぴ=safety, whether someone is safe=あんぷ,あんぶ,あんび
論|ロン|argument, theory|Words collected on page after page: a whole theory.|RON has a theory.|あげつら,あげつらう|理論=りろん=theory;議論=ぎろん=debate, argument;結論=けつろん=conclusion;論文=ろんぶん=thesis, academic paper
伴|ハン|accompany|A person and their other half: they go along with each other.|HAN accompanies you everywhere. It shares はん with 半.|ばん,ともな,ともなう|伴う=ともなう=to accompany, to go with;同伴=どうはん=accompanying, going together
従|ジュウ|obey, follow|Step where the horned leader plants a foot. You follow and obey.|JEW'll follow the law. It shares じゅう with 十.|しょう,じゅ,したが,したがう,したがえる,より|従う=したがう=to obey, to follow;従業員=じゅうぎょういん=employee;従って=したがって=therefore
徐|ジョ|gradually, slowly|You step with the energy left over: slowly.|JOgging slowly. It shares じょ with 除.|おもむ,おもむろに|徐々に=じょじょに=gradually;徐行=じょこう=going slowly (vehicles)
展|テン|unfold, display|Under a flag, a robe is unfolded on the cut grass for all to see.|TEN things on display.||発展=はってん=development, growth;展示=てんじ=display, exhibit;展開=てんかい=unfolding, development
薄|ハク|thin, weak, pale|Grass in a watered garden patch, one inch high: still thin.|I can HACK through thin ice. はく.|うす,うすい,うすめる,うすまる,うすらぐ,うすら,うすれる,すすき|薄い=うすい=thin, weak (taste);薄暗い=うすぐらい=dim, gloomy
井|い|well|The frame round the top of a well, seen from above.|An EEl lives in the well. This one is a Japanese reading.|せい,しょう|井戸=いど=well (for water);天井=てんじょう=ceiling
囲|イ|surround|A wall round a well: it is surrounded.|EEls surround you. It shares い with 井.|かこ,かこむ,かこう,かこい|周囲=しゅうい=surroundings, circumference;囲む=かこむ=to surround=かごむ;範囲=はんい=range, extent
募|ボ|recruit, raise (money)|Out on the grass in the big sun, they want more power: they recruit.|BOnus for those who recruit. ぼ.|つの,つのる|応募=おうぼ=applying (for a job or contest);募集=ぼしゅう=recruiting;募金=ぼきん=fund-raising
懐|カイ|nostalgia, bosom|Your heart keeps ten memories in a net, tucked inside your robe.|My KItE from childhood: nostalgia. かい.|え,ふところ,なつ,なつかしい,なつかしむ,なつく,なつける,なず,なずける,いだ,いだく,おも,おもう|懐かしい=なつかしい=dear, nostalgic;懐中電灯=かいちゅうでんとう=torch, flashlight
衣|イ|clothes, garment|A collar like a lid, and the folds of a robe below: clothes.|EEl-skin clothes. It shares い with 囲.|え,ころも,きぬ,ぎ|衣服=いふく=clothes;衣類=いるい=clothing;衣=ころも=robe, batter (on fried food)=きぬ,い
周|シュウ|circumference, around|A frame round some earth and a mouth. Walk all the way around it.|Tie your SHOE, then run a lap around. It shares しゅう with 週.|まわ,まわり|周り=まわり=around, surroundings;周辺=しゅうへん=surroundings;一周=いっしゅう=one lap, once around
仰|ギョウ|look up to|A person looking up, at someone they respect.|Look up at the GYOza on the top shelf. ぎょう.|こう,あお,あおぐ,おお,おおせ,お,おっしゃる,おっしゃ|仰ぐ=あおぐ=to look up at, to look up to;信仰=しんこう=religious faith;仰天=ぎょうてん=being amazed
応|オウ|respond|A heart in a shelter. You knock and it responds.|OH! they respond.|よう,のう,あた,あたる,まさに,こた,こたえる|応じる=おうじる=to respond, to accept;反応=はんのう=reaction=はんおう;対応=たいおう=dealing with, response
迎|ゲイ|welcome, meet|You look up the road to meet your guests.|A GAme to welcome the guests. げい.|むか,むかえる|迎える=むかえる=to welcome, to meet;歓迎=かんげい=welcome;出迎え=でむかえ=meeting someone on arrival
歓|カン|joy, delight|A heron opens its mouth wide, with joy.|The joy of a CAN of cola. It shares かん with 観.|よろこ,よろこぶ|歓声=かんせい=cheer, shout of joy;歓迎会=かんげいかい=welcome party
驚|キョウ|surprise|You strike the grass with a loud phrase and the horse jumps in surprise.|KYOto was a surprise. きょう.|おどろ,おどろく,おどろかす|驚く=おどろく=to be surprised;驚かす=おどろかす=to surprise someone;驚異=きょうい=wonder, marvel
示|ジ|show, indicate|Two lines over a small altar: the gods show a sign.|The JEEp's needle shows the speed. It shares じ with 次.|し,しめ,しめす|示す=しめす=to show;指示=しじ=instructions=しし;表示=ひょうじ=display, indication
査|サ|inspect|You check the tree shelf by shelf: you inspect it.|SAnta inspects the list twice.||調査=ちょうさ=investigation, survey;検査=けんさ=inspection
務|ム|duty, task|Guard with your halberd, strike with power: that is your duty.|MOOve, you have a duty.|つと,つとめる|事務所=じむしょ=office;務める=つとめる=to serve as;公務員=こうむいん=civil servant;義務=ぎむ=duty, obligation
延|エン|extend, postpone|A foot is held back in mid-stride. The walk is extended to tomorrow.|END? No, it is extended. It shares えん with 円.|の,のびる,のべる,のべ,のばす|延期=えんき=postponement;延長=えんちょう=extension;延びる=のびる=to be extended, to be delayed
革|カク|leather, reform|Twenty hides stretched and turned to leather by ten mouths chewing.|A leather CACtus. It shares かく with 格.|かわ|革=かわ=leather=つくりかわ,つくりがわ;改革=かいかく=reform;革命=かくめい=revolution
再|サイ|again, twice|A shelf put up, then a second one across it: you do it all again.|I SIGH: "Again?" It shares さい with 最.|さ,ふたた,ふたたび|再び=ふたたび=again;再来週=さらいしゅう=the week after next;再会=さいかい=meeting again
契|ケイ|pledge, contract|You cut a big notch in the plant with a sword: the deal is made.|A contract for a CAKE. けい.|ちぎ,ちぎる|契約=けいやく=contract;契機=けいき=turning point, trigger`,
    `
提|テイ|present, put forward|Your hand holds this out: you put it forward.|They present the TAble. It shares てい with 定.|ちょう,だい,さ,さげる|提案=ていあん=proposal;提出=ていしゅつ=handing in;前提=ぜんてい=premise
勤|キン|work, serve|You dig yellow clay with all your power: hard work.|KEEN to work. It shares きん with 金.|ごん,つと,つとめる,づと,づとめ,つとまる,いそ,いそしむ|勤める=つとめる=to work for;通勤=つうきん=commuting;出勤=しゅっきん=going to work
討|トウ|debate, attack|Words that gain inch by inch: a debate.|I debate on my TOES. とう.|う,うつ|検討=けんとう=consideration;討論=とうろん=debate;討つ=うつ=to attack, to defeat
締|テイ|tighten, fasten|The emperor's sash is thread pulled tight.|TAme that loose knot: tighten it. It shares てい with 提.|し,しまる,しまり,しめる,しめ,じ,じめ|締める=しめる=to tighten, to fasten;締め切り=しめきり=deadline;締結=ていけつ=concluding (a treaty)
江|コウ|large river, inlet|Water big enough for boats and craft: a great river.|COlumbia is a large river. It shares こう with 工.|え|江戸=えど=Edo (old Tokyo);江戸時代=えどじだい=Edo period
統|トウ|unite, govern|Private legs marching under one lid, all tied by a thread: united.|Unite from head to TOE. It shares とう with 討.|す,すべる,ほび,ほびる|伝統=でんとう=tradition;大統領=だいとうりょう=president;統一=とういつ=unification
将|ショウ|commander, about to|The general gets out of bed, claws at the map and moves the army an inch.|The commander puts on a SHOW. It shares しょう with 小.|そう,まさ,まさに,はた,ひきい,ひきいる,もって|将来=しょうらい=future;将軍=しょうぐん=shogun, general;将棋=しょうぎ=shogi, Japanese chess
聴|チョウ|listen carefully|Your ear is a net that catches ten sounds and passes them to your heart.|Listen: someone is CHOpping. It shares ちょう with 朝.|てい,き,きく,ゆる,ゆるす|聴く=きく=to listen (carefully);聴解=ちょうかい=listening comprehension;視聴者=しちょうしゃ=viewer, audience
興|キョウ|interest, rise|Many hands lift the same table together. Now everyone's interest rises.|KYOto is of interest. It shares きょう with 京.|こう,おこ,おこる,おこす|興味=きょうみ=interest;興奮=こうふん=excitement;復興=ふっこう=reconstruction, revival
遺|イ|leave behind|In the middle of the road lies one shell that someone left behind.|EAch thing left behind. It shares い with 以.|ゆい,のこ,のこす|遺産=いさん=inheritance, heritage;世界遺産=せかいいさん=World Heritage;遺跡=いせき=ruins, remains
象|ショウ|elephant, image|An elephant's head on a body like a pig's.|SHOW me the elephant. It shares しょう with 小.|ぞう,かたど,かたどる|象=ぞう=elephant=しょう;印象=いんしょう=impression;対象=たいしょう=target, subject;現象=げんしょう=phenomenon
徴|チョウ|sign, collect|Step up the mountain. The king strikes a gong: it is a sign.|A CHOsen sign. It shares ちょう with 長.|ち,しるし|特徴=とくちょう=characteristic, feature;象徴=しょうちょう=symbol;徴収=ちょうしゅう=collecting (fees or tax)
城|ジョウ|castle|Earth piled up until it becomes a castle.|JOE's castle. It shares じょう with 場.|せい,しろ|城=しろ=castle=じょう,き;大阪城=おおさかじょう=Osaka Castle;城下町=じょうかまち=castle town
奇|キ|strange|A big can of something. How strange.|A strange KEY. It shares き with 気.|く,くしき,あや,あやしい,くし,めずら,めずらしい|奇妙=きみょう=strange, odd;奇数=きすう=odd number;好奇心=こうきしん=curiosity
跡|セキ|trace, ruins|Leg prints in red: someone has left a trace.|SECKs of time leave a trace. SEK-kee: せき.|あと|跡=あと=trace, mark=せき;奇跡=きせき=miracle;足跡=あしあと=footprint=そくせき
祭|サイ|festival|A right hand puts meat on the altar to show the gods: a festival.|The festival is over. SIGH. It shares さい with 最.|まつ,まつる,まつり|祭り=まつり=festival;文化祭=ぶんかさい=culture festival (at school);祭日=さいじつ=national holiday
橋|キョウ|bridge|Tree trunks laid from one tall tower to the next: a bridge.|A bridge in KYOto. It shares きょう with 京.|はし|橋=はし=bridge=きょう;歩道橋=ほどうきょう=footbridge;鉄橋=てっきょう=railway bridge
旧|キュウ|old, former|A stick stood by the sun to count the days: they are old now.|A CUE from the old days. It shares きゅう with 九.|ふる,ふるい,もと|旧=きゅう=old, former=ふる,もと;旧姓=きゅうせい=maiden name;復旧=ふっきゅう=restoration, repair=ふくきゅう;旧友=きゅうゆう=old friend
架|カ|rack, build across|You add one tree across another: a rack.|The CAr goes on the rack. It shares か with 加.|かける,かかる|架空=かくう=imaginary, fictional=がくう;高架=こうか=elevated (road or track);架ける=かける=to build across (a bridge);十字架=じゅうじか=cross
章|ショウ|chapter, badge|You stand up early to read one more chapter.|A SHOW in five chapters. It shares しょう with 象.||文章=ぶんしょう=writing, sentence=もんじょう,もんぞう;第一章=だいいっしょう=chapter one;章=しょう=chapter
節|セツ|season, joint|Bamboo has joints, like the seasons. You kneel to a bowl of grain in each one.|The SETS are joined. SETS-oo: せつ.|せち,ふし,ぶし,のっと|季節=きせつ=season;調節=ちょうせつ=adjustment;節約=せつやく=saving, economising
与|ヨ|give, grant|A hand hooked under a gift, ready to give it.|YO, give me that!|あた,あたえる,あずか,あずかる,くみ,くみする,ともに|与える=あたえる=to give;給与=きゅうよ=salary, pay;与党=よとう=ruling party
離|リ|separate, apart|The small bird flies off the back of the horned beast: they separate.|They split the LEAse and separate. It shares り with 理.|はな,はなれる,はなす|離れる=はなれる=to separate, to leave;離婚=りこん=divorce;距離=きょり=distance
鼻|ビ|nose|Pointing at oneself with two hands, over the rice field: this is my nose.|A BEE on your nose. It shares び with 美.|はな|鼻=はな=nose;鼻水=はなみず=runny nose;耳鼻科=じびか=ear, nose and throat clinic
津|つ|harbour, ferry|Water painted with a brush: a quiet harbour.|TWO boats in the harbour. TSU: a Japanese reading.|しん|津波=つなみ=tsunami;興味津々=きょうみしんしん=very interested;津々浦々=つつうらうら=all over the country=つづうらうら
我|ガ|I, self, ego|A hand holding a spear, guarding what is mine: me!|The GArden is mine, says I.|われ,わ,わが|我々=われわれ=we;我慢=がまん=patience, putting up with;我が国=わがくに=our country;怪我=けが=injury
慢|マン|lazy, boastful, slow|A heart that lies in the sun in a net, hand waving: lazy.|A lazy MAN. It shares まん with 万.||自慢=じまん=boasting, pride;慢性=まんせい=chronic
紹|ショウ|introduce|A thread ties two strangers: with one sharp word the mouth introduces them.|SHOW me your friend: introduce us. It shares しょう with 小.||紹介=しょうかい=introduction;自己紹介=じこしょうかい=introducing yourself
梅|バイ|plum|A tree that flowers first every spring: the plum.|BUY plums. It shares ばい with 売.|うめ|梅=うめ=plum=むめ;梅雨=つゆ=rainy season=ばいう;梅干し=うめぼし=pickled plum;梅酒=うめしゅ=plum wine
愁|シュウ|sorrow, grief|Autumn in the heart: sorrow.|I lost a SHOE. Sorrow! It shares しゅう with 秋.|うれ,うれえる,うれい|郷愁=きょうしゅう=homesickness, nostalgia;哀愁=あいしゅう=sorrow;愁い=うれい=grief, sadness;ご愁傷様=ごしゅうしょうさま=my condolences`,
    `
挨|アイ|push close|A hand pushes through, with a private arrow to clear the way.|EYE to eye: we are close. Say あい.|ひら,ひらく|挨拶=あいさつ=greeting
拶|サツ|press close|A hand pushes the evening crowd along like streams bending past.|The crowd presses close and my hat SATS crooked. SATS-oo: さつ.|せま,せまる|挨拶=あいさつ=greeting
傷|ショウ|wound, injury|A person bent over under the sun's hot rays: burnt and wounded.|SHOW me the wound. It shares しょう with 小.|きず,いた,いたむ,いためる|傷=きず=wound, scratch;負傷=ふしょう=injury;傷つける=きずつける=to hurt, to wound
雰|フン|atmosphere, fog|Rain divided into tiny drops hangs in the air: an atmosphere.|A FUN atmosphere. It shares ふん with 分.||雰囲気=ふんいき=atmosphere, mood=ふいんき
泥|デイ|mud|Water under the roof, scooped out with a spoon: mud.|A rainy DAY makes mud. でい.|ない,で,に,どろ,なず,なずむ|泥=どろ=mud;泥棒=どろぼう=thief=どろぼー;泥水=どろみず=muddy water=でいすい
継|ケイ|inherit, continue|A thread ties the rice store in the corner to the next generation: you inherit it.|I inherit the CAKE. It shares けい with 契.|つ,つぐ,まま|継ぐ=つぐ=to inherit, to take over;継続=けいぞく=continuation;中継=ちゅうけい=live broadcast, relay=なかつぎ
固|コ|hard, firm|Something ancient, shut in a wall for ages: it has gone hard.|A hard COconut. It shares こ with 古.|かた,かためる,かたまる,かたまり,かたい|固い=かたい=hard, firm;固まる=かたまる=to harden;固定=こてい=fixing in place;頑固=がんこ=stubborn
個|コ|individual, piece|A person with a hard shell of their own: an individual.|Each COconut is an individual. It shares こ with 固.|か|個人=こじん=individual;一個=いっこ=one (small thing);個性=こせい=individuality
箇|カ|item, place|Hard bamboo tags, one tied to each item.|A CArd on each item. か.|こ|箇所=かしょ=place, spot;箇条書き=かじょうがき=itemised list, bullet points
霊|レイ|spirit, ghost|Rain falls on two lines and a row of spikes. A ghost stands on the fence.|A RAY of ghostly light. It shares れい with 礼.|りょう,たま|幽霊=ゆうれい=ghost;霊=れい=spirit, soul=たましい,だましい,たま,み,りょう,ろう
祈|キ|pray|You lay down your axe at the altar and pray.|The KEY is to pray. It shares き with 奇.|いの,いのる|祈る=いのる=to pray;お祈り=おいのり=prayer
様|ヨウ|manner, Mr/Ms (polite)|A sheep under a tree by the water: a calm manner.|YO, Sir! Mind your manner. It shares よう with 用.|しょう,さま,さん|様々=さまざま=various=さまさま;お客様=おきゃくさま=customer, guest (polite);様子=ようす=state, appearance;神様=かみさま=god
箸|はし|chopsticks|Bamboo sticks an old man uses, a dot of rice between them, every day under the sun.|HA! SHE drops her chopsticks. は, し.|ちょ,ちゃく|箸=はし=chopsticks;割り箸=わりばし=disposable chopsticks
牧|ボク|pasture|You strike the ground with a stick to move the cow to its pasture.|My BOOK is lost in the pasture. BOH-koo: ぼく.|まき|牧場=ぼくじょう=ranch, farm=まきば;遊牧民=ゆうぼくみん=nomads
令|レイ|order, command|Under the roof someone kneels to hear an order.|A RAY gun and an order: hands up! It shares れい with 礼.||命令=めいれい=order;令和=れいわ=Reiwa era (from 2019)
鈴|レイ|bell|Metal that gives an order when it rings: a bell.|The bell RAng. れい. It shares its sound with 令.|りん,すず|鈴=すず=bell=りん,れい;風鈴=ふうりん=wind chime
齢|レイ|age|The order your teeth grow in tells your age.|An X-RAY of teeth shows age. It shares れい with 令.|よわい,とし|年齢=ねんれい=age;高齢者=こうれいしゃ=elderly person
誕|タン|be born|The family's words are extended: a new voice is born.|Born with a TAN. It shares たん with 短.||誕生日=たんじょうび=birthday;誕生=たんじょう=birth
搭|トウ|board, load|Hands fit the grass bales together and load them on board.|Mind your TOE as you board. It shares とう with 討.||搭乗=とうじょう=boarding (a plane);搭乗口=とうじょうぐち=boarding gate
符|フ|tag, mark|A piece of bamboo you attach as a tag.|A tag on my FOOt. It shares ふ with 付.||切符=きっぷ=ticket;音符=おんぷ=musical note;符号=ふごう=sign, mark
換|カン|exchange|A hand reaches to a person in a window: money in exchange for a ticket.|Exchange this CAN. It shares かん with 間.|か,かえる,かわる|交換=こうかん=exchange;換える=かえる=to exchange;乗り換え=のりかえ=changing trains;換気=かんき=ventilation
携|ケイ|carry with you|A small bird on your hand, one leg bent: you carry it with you.|Carry CAKE with you. It shares けい with 契.|たずさ,たずさえる,たずさわる|携帯=けいたい=mobile phone=けーたい;携わる=たずさわる=to be involved in
帯|タイ|belt, sash, zone|A buckle on a cover of cloth: a belt.|TIE your belt. It shares たい with 太.|お,おびる,おび|帯=おび=sash, obi=たらし,たい;携帯電話=けいたいでんわ=mobile phone;時間帯=じかんたい=time slot
蔵|ゾウ|storehouse, hide away|Under grass on a cliff, a retainer with a spear guards the storehouse.|ZOmbies hide in the storehouse. ぞう.|そう,くら,おさ,おさめる,かく,かくれる|冷蔵庫=れいぞうこ=refrigerator;蔵=くら=storehouse, warehouse=ぞう;地蔵=じぞう=Jizo statue
鍵|かぎ|key|Metal, built to fit one door: a key.|A KAyak GEEk lost the key. か, ぎ.|けん|鍵=かぎ=key=けん;合鍵=あいかぎ=spare key;鍵盤=けんばん=keyboard (of a piano)
預|ヨ|deposit, entrust|You pay in advance and get a page to prove it: a deposit.|YO, look after my deposit. It shares よ with 予.|あず,あずける,あずかる|預ける=あずける=to leave with, to deposit;預金=よきん=bank deposit;預かる=あずかる=to look after
乾|カン|dry|The sun in the grass makes every blade bend and curl: dry.|A dry CAN. It shares かん with 間.|けん,かわ,かわく,かわかす,ほ,ほす,ひ,ひる,いぬい|乾く=かわく=to get dry;乾杯=かんぱい=cheers!;乾電池=かんでんち=dry battery;乾燥=かんそう=dryness
士|シ|gentleman, warrior|A man with broad shoulders and narrow feet: a warrior.|SHE is a warrior. It shares し with 仕.|さむらい|武士=ぶし=samurai, warrior=ぶふ,もののふ;富士山=ふじさん=Mount Fuji=ふじやま;弁護士=べんごし=lawyer
護|ゴ|protect, guard|Soft words, and a right hand round a small bird in the grass: you protect it.|GO and protect them. It shares ご with 語.|まも,まもる|看護師=かんごし=nurse;保護=ほご=protection;介護=かいご=nursing care
靴|くつ|shoes|Leather changed into something new: shoes.|COO! TSUper shoes. く, つ.|か|靴=くつ=shoes;靴下=くつした=socks;長靴=ながぐつ=boots=ちょうか`,
    `
召|ショウ|summon, call for|A mouth calls out under a raised sword: you are summoned.|You are summoned to the SHOW. It shares しょう with 紹.|め,めす|召し上がる=めしあがる=to eat, to drink (honorific);召集=しょうしゅう=calling together
司|シ|official, preside|A bent arm over a mouth giving instructions: the official.|SHE is the official. It shares し with 士.|つかさど,つかさどる|司会=しかい=hosting, chairing;上司=じょうし=boss;司る=つかさどる=to be in charge of
鶏|ケイ|chicken|A bird with claws, and her husband crows at dawn: chickens.|A chicken in the CAKE. It shares けい with 携.|にわとり,とり|鶏肉=とりにく=chicken (meat)=けいにく,ちょうにく;鶏=にわとり=chicken=とり,かけ,くたかけ;養鶏=ようけい=chicken farming
豚|トン|pig, pork|A pig as round as the moon: ready to be pork.|A TON of pork. とん.|ぶた|豚=ぶた=pig=とん;豚肉=ぶたにく=pork=とんにく;豚カツ=とんかつ=pork cutlet
阪|ハン|slope, Osaka|You lean against the hill: it is a slope, like the one Osaka is named after.|HAN climbs the slope. It shares はん with 反.|さか|大阪=おおさか=Osaka=おおざか;阪神=はんしん=Osaka and Kobe
暇|カ|free time, leisure|A day in the sun, on borrowed time: leisure.|A CAr trip in my free time. It shares か with 加.|ひま,いとま|暇=ひま=free time=いとま;休暇=きゅうか=holiday, time off
趣|シュ|taste, purport|You run to take the thing you like. It is a matter of taste.|SHOO, I have better taste. It shares しゅ with 取.|おもむき,おもむ,おもむく|趣味=しゅみ=hobby;趣旨=しゅし=aim, point;趣=おもむき=charm, flavour
屈|クツ|bend, yield|The roof is low. To go out you have to bend.|Bend over to tie your COOl shoeTS. くつ.|かが,かがむ,かがめる|退屈=たいくつ=boring;理屈=りくつ=reason, argument;屈辱=くつじょく=humiliation
緊|キン|tense, tight|The retainer's right hand pulls the thread tight. Everyone is tense.|KEEN and tense. It shares きん with 勤.|し,しめる,しまる|緊張=きんちょう=tension, nervousness;緊急=きんきゅう=emergency, urgent
暖|ダン|warm|One friend holds you like a claw in the sun: warm.|DAN is warm. It shares だん with 段.|のん,あたた,あたたか,あたたかい,あたたまる,あたためる|暖かい=あたたかい=warm=あったかい;暖房=だんぼう=heating;温暖化=おんだんか=global warming
傘|サン|umbrella|Four people under one roof on a pole: an umbrella.|The SUN is out, yet I hold an umbrella. It shares さん with 三.|かさ|傘=かさ=umbrella=からかさ;日傘=ひがさ=parasol;傘下=さんか=affiliated with
邪|ジャ|wicked|A tusk breaks through the town wall: something wicked is here.|JAckals are wicked. じゃ.|よこし,よこしま|風邪=かぜ=a cold=ふうじゃ;邪魔=じゃま=in the way, disturbance;無邪気=むじゃき=innocent
救|キュウ|rescue, save|Somebody requests help and you strike out to save them.|On CUE, a rescue. It shares きゅう with 球.|すく,すくう|救う=すくう=to save, to rescue;救急車=きゅうきゅうしゃ=ambulance;救助=きゅうじょ=rescue
義|ギ|justice, morality|I give a sheep of my own: that is what justice asks of me.|A GEEk for justice. It shares ぎ with 技.||主義=しゅぎ=principle, -ism;意義=いぎ=significance;正義=せいぎ=justice;講義=こうぎ=lecture
儀|ギ|ceremony|A person doing justice to the occasion: a ceremony.|A GEEk at a ceremony. It shares ぎ with 義.||儀式=ぎしき=ceremony;礼儀=れいぎ=manners;お辞儀=おじぎ=bow
泉|セン|spring, fountain|White water bubbling up: a spring.|CENts thrown in the fountain. It shares せん with 線.|いずみ|温泉=おんせん=hot spring;泉=いずみ=spring, fountain
聖|セイ|holy, sacred|A king with an ear for heaven and a mouth that repeats it: holy.|SAY a holy word. It shares せい with 生.|しょう,ひじり|聖書=せいしょ=the Bible;神聖=しんせい=sacred
幹|カン|trunk, main part|From the sunny grass up to the roof runs one strong pole: the trunk.|A trunk like a CAN. It shares かん with 乾.|みき|新幹線=しんかんせん=bullet train;幹=みき=tree trunk=かん,から;幹部=かんぶ=executive, leaders
腐|フ|rot, decay|Meat left attached to a hook in a shelter: it rots.|FOOd that rots. It shares ふ with 付.|くさ,くさる,くされる,くされ,くさらす,くさす|豆腐=とうふ=tofu;腐る=くさる=to rot, to go bad
閣|カク|tower, cabinet|Each gate leads up to the same tower, where the cabinet meets.|A CACtus on top of the tower. It shares かく with 格.||内閣=ないかく=cabinet (government);金閣寺=きんかくじ=Temple of the Golden Pavilion;閣僚=かくりょう=cabinet minister
越|エツ|go over, cross|You run over the border with a battle-axe.|It gETS over the wall. ETS-oo: えつ.|おつ,こ,こす,ご,ごし,こえる,ごえ|越える=こえる=to go over, to exceed;引っ越す=ひっこす=to move house=ひきこす;追い越す=おいこす=to overtake;優越感=ゆうえつかん=sense of superiority
納|ノウ|pay, supply, accept|You tie the money inside with thread and pay it.|NO, I won't pay. It shares のう with 能.|なっ,な,なん,とう,おさ,おさめる,おさまる|納得=なっとく=being convinced, agreeing;納豆=なっとう=natto (fermented beans);納める=おさめる=to pay, to supply;納税=のうぜい=paying tax
匹|ひき|counter for small animals|An animal curled up in its box, two legs showing. That makes one.|HE KEEps small animals. ひ, き.|ひつ|一匹=いっぴき=one (small animal);二匹=にひき=two (small animals);匹敵=ひってき=being a match for
磨|マ|polish, brush|In a shelter by the grove, you rub a stone until it shines.|MAma says: brush your teeth.|みが,みがく,す,する|磨く=みがく=to polish, to brush;歯磨き=はみがき=brushing your teeth;研磨=けんま=polishing
賛|サン|approve, praise|Two husbands put down a shell each: they approve.|The SUN approves. It shares さん with 傘.|たす,たすける,たた,たたえる|賛成=さんせい=agreement, approval;賛否=さんぴ=for and against;絶賛=ぜっさん=high praise
呂|ロ|backbone, bath (in 風呂)|Two bones joined by a short stroke: a backbone, resting in the bath.|ROw your boat in the bath.|りょ,せぼね|風呂=ふろ=bath;お風呂=おふろ=bath (polite);風呂場=ふろば=bathroom
僚|リョウ|colleague, official|The person you sit beside at the bonfire: a colleague.|A colleague from RIO. It shares りょう with 両.||同僚=どうりょう=colleague;官僚=かんりょう=bureaucrat
刺|シ|stab, pierce|A thorn and a knife: both stab.|SHE stabs the meat. It shares し with 士.|さ,さす,ささる,さし,とげ|刺す=さす=to stab, to sting;刺身=さしみ=sashimi;名刺=めいし=business card;刺激=しげき=stimulus
営|エイ|run (a business)|Sparks over the roof and a strong spine below: you run the business day and night.|An A for how you run it. It shares えい with 英.|いとな,いとなむ,いとなみ|経営=けいえい=management;営業=えいぎょう=business, sales;営む=いとなむ=to run (a business)
賃|チン|rent, wages|It is your duty to hand over the shells: rent day.|Chin up, pay the rent. ちん.||家賃=やちん=rent;運賃=うんちん=fare;賃金=ちんぎん=wages=ちんきん`,
    `
誘|ユウ|invite, tempt|Words as tempting as ripe grain: you bend a leg and come along. An invitation.|YOU are invited. It shares ゆう with 由.|さそ,さそう,いざな,いざなう|誘う=さそう=to invite=いざなう;誘惑=ゆうわく=temptation;勧誘=かんゆう=canvassing, inviting to join
佐|サ|assistant, help|The person on your left: your assistant.|SAnta's assistant. It shares さ with 査.||佐藤=さとう=Sato (surname);補佐=ほさ=assistant, aide
藤|トウ|wisteria|A vine that rolls up towards the moon and falls back like water: wisteria.|Wisteria round my TOE. It shares とう with 討.|どう,ふじ|藤=ふじ=wisteria;伊藤=いとう=Ito (surname);葛藤=かっとう=conflict, inner struggle=つづらふじ
盗|トウ|steal|"The next dish is mine." You steal it.|I steal on tipTOE. It shares とう with 討.|ぬす,ぬすむ,ぬすみ|盗む=ぬすむ=to steal;強盗=ごうとう=robbery, robber;盗難=とうなん=theft
保|ホ|keep, preserve|A person with a mouth to feed stores fruit under the tree: it will keep.|Keep the HOse. ほ.|ほう,たも,たもつ|保存=ほぞん=preservation, saving;保険=ほけん=insurance;保つ=たもつ=to keep, to maintain=もつ
褒|ホウ|praise|Something to keep close, inside your robe: words of praise.|Praise the new HOme. It shares ほう with 方.|ほ,ほめる|褒める=ほめる=to praise;褒美=ほうび=reward
怒|ド|angry|A woman's right hand on her heart: how dare you! She is angry.|DOn't get angry. It shares ど with 度.|ぬ,いか,いかる,おこ,おこる|怒る=おこる=to get angry=いかる;怒り=いかり=anger;怒鳴る=どなる=to shout at
資|シ|resources, funds|Shells kept for the next project: your resources.|SHE has the funds. It shares し with 士.||資料=しりょう=materials, data;資格=しかく=qualification;資源=しげん=resources;投資=とうし=investment
踏|トウ|step on, tread|A leg treads in the water on a sunny day.|You step on my TOE. It shares とう with 盗.|ふ,ふむ,ふまえる|踏む=ふむ=to step on;踏切=ふみきり=level crossing;雑踏=ざっとう=crowd, throng
警|ケイ|warn, guard|A phrase, a strike on the grass, then stronger words: a warning.|I warn you: hands off the CAKE. It shares けい with 携.|いまし,いましめる|警察=けいさつ=police;警告=けいこく=warning;警備=けいび=security, guarding
察|サツ|guess, perceive|Sounds under the roof: you guess there is a festival inside.|I guess the hat SATS well. SATS-oo: さつ.||警察官=けいさつかん=police officer;観察=かんさつ=observation;診察=しんさつ=medical examination
壊|カイ|break, destroy|Ten nets and a robe fall to the earth: everything is broken.|A broken KItE. It shares かい with 会.|え,こわ,こわす,こわれる,やぶ,やぶる|壊れる=こわれる=to break, to be broken;壊す=こわす=to break, to destroy;破壊=はかい=destruction
兼|ケン|combine, at the same time|One hand holding two stalks of grain at once: two jobs combined.|KEN has two jobs at once. It shares けん with 見.|か,かねる|兼ねる=かねる=to combine, to serve as both;兼業=けんぎょう=side business
嫌|ケン|dislike|A woman asked to combine two jobs: she dislikes it.|KEN dislikes it. It shares けん with 兼.|げん,きら,きらう,きらい,いや|嫌い=きらい=disliked=ぎらい;嫌=いや=unpleasant, no way=や;嫌悪=けんお=disgust
狭|キョウ|narrow|A beast squeezed between two walls: narrow.|Narrow streets in KYOto. It shares きょう with 京.|こう,せま,せまい,せば,せばめる,せばまる,さ|狭い=せまい=narrow, small (space);狭心症=きょうしんしょう=angina
鎌|かま|sickle|Metal that gathers many stalks into one bundle: a sickle.|The KArate MAster swings a sickle. か, ま.|れん,けん|鎌倉=かまくら=Kamakura;鎌=かま=sickle
倉|ソウ|barn, warehouse|A roof, a door and an opening for the grain: a barn.|SO much grain in the barn. It shares そう with 早.|くら|倉庫=そうこ=warehouse;倉=くら=barn, storehouse
覧|ラン|look over, view|The retainer bends over one page to see it all: a look over it.|I RAN to view it. らん.|み,みる|ご覧=ごらん=look (honorific);展覧会=てんらんかい=exhibition;一覧=いちらん=list, overview
恵|ケイ|blessing|A child's heart spins like a top: what a blessing.|CAKE is a blessing. It shares けい with 警.|え,めぐ,めぐむ,めぐみ|知恵=ちえ=wisdom;恵む=めぐむ=to bless, to give to;恩恵=おんけい=benefit, favour
赦|シャ|pardon, forgive|Red with anger, about to strike, you stop: you pardon them.|You broke my SHAdes. I forgive you. It shares しゃ with 社.||恩赦=おんしゃ=amnesty, pardon;容赦=ようしゃ=mercy
永|エイ|eternal|One drop, then a river that runs on for ever.|An A that lasts for ever. It shares えい with 営.|なが,ながい|永遠=えいえん=eternity, for ever;永い=ながい=very long (time);永住=えいじゅう=living somewhere permanently
煙|エン|smoke|A fire in the west, smouldering on the earth: smoke.|Smoke at the END. It shares えん with 延.|けむ,けむる,けむり,けむい|煙=けむり=smoke=けぶり,けむ,けぶ;禁煙=きんえん=no smoking;喫煙=きつえん=smoking
望|ボウ|hope, desire|A lost king looks up at the moon and hopes.|I hope to find my BOW. It shares ぼう with 忘.|もう,のぞ,のぞむ,もち|希望=きぼう=hope;望む=のぞむ=to hope for;失望=しつぼう=disappointment
労|ロウ|labour|Sparks fly over the roof from all that power: labour.|ROW the boat: hard labour. ろう.|ろうする,いたわ,いたわる,いた,いたずき,ねぎら,つか,つかれる,ねぎらう|苦労=くろう=hardship;過労=かろう=overwork;疲労=ひろう=fatigue
情|ジョウ|feeling, facts|A blue heart: that is a feeling.|JOE has feelings. It shares じょう with 条.|せい,なさ,なさけ|情報=じょうほう=information;友情=ゆうじょう=friendship;事情=じじょう=circumstances;情け=なさけ=sympathy, pity
極|キョク|extreme, pole|A pole of wood squeezed between earth and sky: the extreme end of the world.|KYOto COOks go to extremes. It shares きょく with 曲.|ごく,きわ,きわめる,きわまる,きわまり,きわみ,き,きめる,ぎ,ぎめ,きまる|積極的=せっきょくてき=positive, active;北極=ほっきょく=North Pole;極めて=きわめて=extremely
位|イ|rank, position|Where a person stands: their rank.|EEls rank last. It shares い with 囲.|くらい,ぐらい|一位=いちい=first place;地位=ちい=position, status;位=くらい=rank=い;単位=たんい=unit, credit
必|ヒツ|certainly, must|A heart pinned down by one slash: it must stay, for certain.|He certainly HITS it. HITS-oo: ひつ.|かなら,かならず|必ず=かならず=certainly, without fail;必要=ひつよう=necessary;必死=ひっし=desperate
科|カ|department, subject|Grain measured out with a ladle: a share for every department.|A CAr for each department. It shares か with 加.||科学=かがく=science;教科書=きょうかしょ=textbook;内科=ないか=internal medicine
玄|ゲン|mysterious, dark|A short thread under a lid. What is it for? A mystery.|AGAIN a mystery: げん. It shares げん with 元.|くろ,くろい|玄関=げんかん=entrance hall;玄米=げんまい=brown rice=くろごめ,くろまい,こくまい`,
    `
系|ケイ|system, lineage|Threads hanging from one line: a family tree, a system.|A CAKE system. It shares けい with 警.||体系=たいけい=system;太陽系=たいようけい=solar system;系統=けいとう=lineage, system
欠|ケツ|lack, missing|Someone yawns. They lack sleep.|There is a lack of KETtles, TSUper sad. けつ.|けん,か,かける,かく|欠席=けっせき=absence;欠点=けってん=fault, weak point;欠ける=かける=to be chipped, to lack
県|ケン|prefecture|An eye in every corner, down to the small ones, watches the prefecture.|KEN lives in the next prefecture. It shares けん with 見.|か,かける|県=けん=prefecture=あがた;県民=けんみん=people of a prefecture;県庁=けんちょう=prefectural office
懸|ケン|hang, suspend|The whole prefecture hangs by a thread, and your heart hangs with it.|KEN hangs on. It shares けん with 県.|け,か,かける,かかる|一生懸命=いっしょうけんめい=with all one's might;懸ける=かける=to stake, to risk;懸念=けねん=worry, concern
困|コン|be in trouble|A tree shut in a box has no room to grow. It is in trouble.|A CONman is in trouble. It shares こん with 今.|こま,こまる|困る=こまる=to be in trouble;貧困=ひんこん=poverty
断|ダン|cut off, refuse|An axe cuts off the rice in the corner. "No more!"|DAN refuses. It shares だん with 段.|た,たつ,ことわ,ことわる,さだ,さだめる|断る=ことわる=to refuse;判断=はんだん=judgement;横断歩道=おうだんほどう=pedestrian crossing;断水=だんすい=water cut
収|シュウ|take in, income|A right hand takes the harvest in off a hooked post: income.|Put your income in a SHOE. It shares しゅう with 週.|おさ,おさめる,おさまる|収入=しゅうにゅう=income;収める=おさめる=to obtain, to put away;吸収=きゅうしゅう=absorption
睡|スイ|sleep, drowsy|Your eyelid hangs down like a branch: you sleep.|SWEEt sleep. It shares すい with 水.|ねむ,ねむる,ねむい|睡眠=すいみん=sleep;睡眠薬=すいみんやく=sleeping pills;熟睡=じゅくすい=sound sleep
紅|コウ|crimson, deep red|Thread dyed by a master of the craft: deep red.|A crimson COat. It shares こう with 工.|く,べに,くれない,あか,あかい|紅茶=こうちゃ=black tea;紅葉=こうよう=autumn leaves=もみじ;口紅=くちべに=lipstick
階|カイ|floor, stairs|A hill cut into steps so that all can climb it: stairs.|A KItE from the top floor. It shares かい with 会.|きざはし|一階=いっかい=ground floor, first floor;階段=かいだん=stairs;段階=だんかい=stage, step=きざはし,きだはし,はし
割|カツ|divide, split|Under the roof you take a knife to the plant and divide it for every mouth.|CATS split the fish. CATS-oo: かつ.|わ,わる,わり,われる,さ,さく|割る=わる=to divide, to break;時間割=じかんわり=timetable;分割=ぶんかつ=division=ぶわり;役割=やくわり=role, part
功|コウ|achievement, merit|Craft and power together: an achievement.|My COat won a medal: what an achievement. It shares こう with 工.|く,いさお|成功=せいこう=success;功績=こうせき=achievement
印|イン|seal, mark|A hand presses down a seal: it leaves a mark.|A mark in INk. It shares いん with 員.|しるし,じるし,しる,しるす|印刷=いんさつ=printing;印=しるし=mark, sign=いん;矢印=やじるし=arrow sign
塩|エン|salt|From the earth to a dish to your mouth: salt.|Salt it at the END. It shares えん with 円.|しお|塩=しお=salt=えん;食塩=しょくえん=table salt;塩分=えんぶん=salt content
達|タツ|attain, reach|The sheep go over earth and road and reach their field.|I reach my TATTered shoeS. TATS-oo: たつ.|だ,たち|友達=ともだち=friend;発達=はったつ=development;達する=たっする=to reach;配達=はいたつ=delivery=はいだつ
制|セイ|system, control|A tree trimmed with a knife: it is under control.|SAY the rules: we are in control. It shares せい with 生.||制度=せいど=system;制服=せいふく=uniform;制限=せいげん=limit, restriction
製|セイ|manufacture, made in|A robe made under strict control: manufactured.|SAY where it was made. It shares せい with 制.||製品=せいひん=product;日本製=にほんせい=made in Japan;製造=せいぞう=manufacturing
解|カイ|solve, undo|A sword takes the horn off a cow: the problem is solved.|A KItE string to undo. It shares かい with 会.|げ,と,とく,とかす,とける,ほど,ほどく,ほどける,わか,わかる,さと,さとる|理解=りかい=understanding;解決=かいけつ=solution;解く=とく=to solve=ほどく;誤解=ごかい=misunderstanding
留|リュウ|stay, detain|You open the shutters on the rice field: you have decided to stay.|YOU'RE staying: りゅう. It shares りゅう with 流.|る,と,とめる,とまる,とど,とどめる,とどまる,るうぶる|留学生=りゅうがくせい=foreign student;留守=るす=being away from home;留学=りゅうがく=studying abroad;書留=かきとめ=registered mail
競|キョウ|compete|Two older brothers stand side by side, ready to race.|KYOto competes. It shares きょう with 京.|けい,きそ,きそう,せ,せる,くら,くらべる|競争=きょうそう=competition;競う=きそう=to compete;競馬=けいば=horse racing=くらべうま
機|キ|machine, chance|A wooden loom: the first machine.|Turn the KEY in the machine. It shares き with 気.|はた|飛行機=ひこうき=aeroplane;機会=きかい=opportunity;機械=きかい=machine;機能=きのう=function
慮|リョ|consider|You see a tiger and think: consider this carefully.|Consider RYOkan inns. りょ.|おもんぱく,おもんぱくる,おもんぱか,おもんぱかる|遠慮=えんりょ=holding back;配慮=はいりょ=consideration;考慮=こうりょ=taking into account
輪|リン|wheel, ring|Spokes set side by side like pages, on a car: a wheel.|The wheel makes a RINg. りん.|わ|車輪=しゃりん=wheel;指輪=ゆびわ=ring;輪=わ=ring, circle=りん;五輪=ごりん=the Olympics
雑|ザツ|mixed, rough|Nine sorts of small bird in one tree: all mixed.|ZATs a mixed bag. ZATS-oo: ざつ.|ぞう,まじ,まじえる,まじる|雑誌=ざっし=magazine;複雑=ふくざつ=complicated;雑音=ざつおん=noise
影|エイ|shadow, image|Three dark strokes drawn beside the scenery: its shadow.|An A casts a shadow. It shares えい with 英.|かげ|影響=えいきょう=influence;影=かげ=shadow;撮影=さつえい=photography, filming
豊|ホウ|plentiful, rich|A happy tune over a pot of beans: there is plenty.|Plenty for the HOme. It shares ほう with 方.|ぶ,ゆた,ゆたか,とよ|豊か=ゆたか=rich, plentiful;豊富=ほうふ=abundant;豊作=ほうさく=good harvest
深|シン|deep|Water at the bottom of a deep hole.|SHIN-deep in water. It shares しん with 申.|ふか,ふかい,ぶか,ぶかい,ふかまる,ふかめる,み|深い=ふかい=deep;深夜=しんや=late at night;深刻=しんこく=serious
訓|クン|instruction, kun reading|Words that flow like a river: instruction.|COON: the raccoon's instruction. くん.|きん,おし,おしえる,よ,よむ,くんずる|訓練=くんれん=training;訓読み=くんよみ=kun reading;教訓=きょうくん=lesson, moral
勝|ショウ|win|You roll up your sleeves by moonlight and use all your power: you win.|You win the SHOW. It shares しょう with 小.|か,かつ,が,がち,まさ,まさる,すぐ,すぐれる|勝つ=かつ=to win;優勝=ゆうしょう=winning the championship;勝負=しょうぶ=match, game;勝手=かって=selfish, one's own way
首|シュ|neck, leader|Horns on top of oneself: hold the neck high, like a leader.|SHOO, my neck hurts. It shares しゅ with 取.|くび|首=くび=neck=しゅきゅう,しるし,しゅ,つかさ,おびと,おひと,おうと,このかみ,かしら,こうべ,かぶり,ず,つむり,つむ,つぶり,かぶ;首都=しゅと=capital city;首相=しゅしょう=prime minister;手首=てくび=wrist`,
    `
党|トウ|political party|Sparks fly as the older brothers meet under one roof: a party.|The party keeps you on your TOES. It shares とう with 討.|なかま,むら|政党=せいとう=political party;野党=やとう=opposition party;党首=とうしゅ=party leader
氏|シ|family name, clan|A root holding a clan to the ground: the family name.|SHE has my family name. It shares し with 紙.|うじ|氏名=しめい=full name=うじな;彼氏=かれし=boyfriend;氏=し=Mr, Ms (formal)=うじ
協|キョウ|cooperate|Ten people add power to power to power: they cooperate.|KYOto cooperates. It shares きょう with 京.||協力=きょうりょく=cooperation;協会=きょうかい=association;妥協=だきょう=compromise
総|ソウ|total, whole|One thread through every public heart: the whole country.|SO that is the total. It shares そう with 早.|す,すべて,すべ,ふさ|総理大臣=そうりだいじん=prime minister;総合=そうごう=comprehensive;総会=そうかい=general meeting
区|ク|district, ward|A box on the map with a cross in it: your district.|A COOl district.|おう,こう|地区=ちく=area, district;区別=くべつ=distinction;区役所=くやくしょ=ward office;区切る=くぎる=to divide, to separate
領|リョウ|territory, govern|The head who gives the orders governs the territory.|RIO is my territory. It shares りょう with 両.|えり|領収書=りょうしゅうしょ=receipt;領土=りょうど=territory;要領=ようりょう=main point, knack
係|ケイ|connection, person in charge|A person tied into the system: the one in charge.|Who is in charge of the CAKE? It shares けい with 系.|かか,かかる,かかり,がかり,かかわる|関係=かんけい=relationship, connection;係=かかり=person in charge=がかり;係員=かかりいん=attendant
設|セツ|set up, establish|With words and weapons they set up a camp.|SETS are set up. It shares せつ with 節.|もう,もうける|設備=せつび=equipment, facilities;設計=せっけい=design, plan;建設=けんせつ=construction;設ける=もうける=to set up
権|ケン|right, authority|The heron at the top of the tree has the right to sit there.|KEN has the right. It shares けん with 県.|ごん,おもり,かり,はか,はかる|権利=けんり=right;人権=じんけん=human rights;権力=けんりょく=power, authority
派|ハ|faction, group|The water branches off: one group goes its own way.|HA! Our faction wins.||派手=はで=showy, flashy;立派=りっぱ=splendid;派遣=はけん=dispatch, temp work
共|キョウ|together|Two hands under one load, lifting it together.|Together in KYOto. It shares きょう with 供.|とも,ともに,ども|共に=ともに=together;共通=きょうつう=in common;公共=こうきょう=public;共同=きょうどう=joint, shared
際|サイ|occasion, edge|A festival on the edge of the hill: a grand occasion.|The occasion ends. SIGH. It shares さい with 祭.|きわ,ぎわ|国際=こくさい=international;実際=じっさい=in fact, reality;際=さい=occasion, when=きわ,ぎわ;交際=こうさい=going out, socialising
委|イ|entrust, committee|The grain is entrusted to the woman who shares it out.|Entrust it to an EEl. It shares い with 位.|ゆだ,ゆだねる|委員=いいん=committee member;委員会=いいんかい=committee;委ねる=ゆだねる=to entrust
軍|グン|army|A covered car full of soldiers: the army.|The army has GUNs. ぐん.|いくさ|軍隊=ぐんたい=army, troops;軍人=ぐんじん=soldier;海軍=かいぐん=navy
判|ハン|judge, seal|A knife cuts it exactly in half: the judge has decided.|HAN is the judge. It shares はん with 半.|ばん,わか,わかる|批判=ひはん=criticism;評判=ひょうばん=reputation;裁判=さいばん=trial;判子=はんこ=personal seal
策|サク|plan, measure|Bamboo stakes and thorns round the camp: a clever plan.|A plan to SACK the castle. It shares さく with 作.||政策=せいさく=policy;対策=たいさく=countermeasure;散策=さんさく=stroll
団|ダン|group|People packed inside a wall, an inch apart: a group.|DAN joins the group. It shares だん with 段.|とん,かたまり,まる,まるい|団体=だんたい=group, organisation;集団=しゅうだん=group, mass;布団=ふとん=futon;団地=だんち=housing estate
官|カン|government official|Stacks of papers under a roof: an official works here.|The official opens a CAN. It shares かん with 館.||長官=ちょうかん=director, secretary=かみ,かん,こう;外交官=がいこうかん=diplomat;器官=きかん=organ (of the body)
基|キ|base, foundation|Baskets of earth, packed down: the foundation.|The KEY is a good foundation. It shares き with 期.|もと,もとい|基本=きほん=basics;基づく=もとづく=to be based on;基準=きじゅん=standard;基礎=きそ=foundation
各|カク|each, every|Slow feet stop at each door, and a mouth calls out.|A CACtus for each of us. It shares かく with 格.|おのおの|各地=かくち=every place;各国=かっこく=each country=かくこく;各駅=かくえき=every station;各自=かくじ=each person
島|トウ|island|A bird rests on a mountain in the sea: an island.|Dip a TOE off the island. It shares とう with 討.|しま|島=しま=island=とう;半島=はんとう=peninsula;広島=ひろしま=Hiroshima;無人島=むじんとう=desert island
勢|セイ|force, energy|Legs pushing off the round earth with power: what a force.|SAY it with force. It shares せい with 制.|ぜい,いきお,いきおい,はずみ|勢い=いきおい=force, momentum=いきよい;大勢=おおぜい=many people=たいぜい,たいせい;姿勢=しせい=posture;勢力=せいりょく=power, influence
容|ヨウ|contents, form|A roof over a valley: room for a lot of contents.|YO, look at the contents. It shares よう with 様.|い,いれる|内容=ないよう=contents;美容院=びよういん=beauty salon;容器=ようき=container;容易=ようい=easy, simple
企|キ|plan, undertake|You stop under a roof to plan the next step.|The KEY to a plan. It shares き with 基.|くわだ,くわだてる,たくら,たくらむ|企業=きぎょう=company, enterprise;企画=きかく=plan, project;企てる=くわだてる=to plan, to attempt
流|リュウ|flow, current|The lid is off, and private water flows away down the river.|The current takes YOU: りゅう. It shares りゅう with 留.|る,なが,ながれる,ながれ,ながす|流れる=ながれる=to flow;交流=こうりゅう=exchange, interaction;流行=りゅうこう=fashion, trend=はやり;一流=いちりゅう=first-class
疑|ギ|doubt|A spoon or an arrow? You plant your foot and doubt both.|A GEEk doubts everything. It shares ぎ with 義.|うたが,うたがう|疑う=うたがう=to doubt;疑問=ぎもん=question, doubt;質疑=しつぎ=question, inquiry
税|ゼイ|tax|The horned big brother comes for part of your grain: tax.|They ZAp my pay with tax. ぜい.||税金=ぜいきん=tax;消費税=しょうひぜい=consumption tax;税務署=ぜいむしょ=tax office
常|ジョウ|usual, always|The same cloth covering the same mouth, every day: the usual.|JOE has the usual. It shares じょう with 情.|つね,とこ|日常=にちじょう=everyday life;非常に=ひじょうに=extremely;正常=せいじょう=normal;常に=つねに=always
沢|タク|marsh, abundance|Water you can measure with a ruler, and plenty of it: a marsh.|TACKle the marsh. It shares たく with 宅.|さわ,うるお,うるおい,うるおす,つや|沢山=たくさん=many, a lot=だくさん;贅沢=ぜいたく=luxury;沢=さわ=marsh, mountain stream=たく;光沢=こうたく=gloss, shine
裁|サイ|judge, cut cloth|A robe cut to shape with a spear. The one who cuts is the judge.|The judge SIGHs. It shares さい with 際.|た,たつ,さば,さばく|裁判所=さいばんしょ=court;裁く=さばく=to judge;独裁=どくさい=dictatorship;裁縫=さいほう=sewing`,
    `
状|ジョウ|condition, letter|A dog lying on the bed: what a condition the sheets are in.|JOE's condition is good. It shares じょう with 情.||状況=じょうきょう=situation;状態=じょうたい=state, condition;年賀状=ねんがじょう=New Year's card;招待状=しょうたいじょう=invitation (letter)
職|ショク|job, employment|An ear for the sound of a spear: a guard's job.|A SHOck: I got the job. It shares しょく with 食.|そく|職業=しょくぎょう=occupation;就職=しゅうしょく=getting a job;職場=しょくば=workplace;職員=しょくいん=staff member
証|ショウ|evidence, proof|Words shown to be correct: proof.|SHOW me proof. It shares しょう with 紹.|あかし|証明=しょうめい=proof;証拠=しょうこ=evidence;保証=ほしょう=guarantee
援|エン|aid, help|A hand held out, grabbing one friend and pulling them up: help.|Help to the END. It shares えん with 延.||応援=おうえん=support, cheering on;援助=えんじょ=assistance;支援=しえん=support
供|キョウ|offer, provide|People together, each offering something.|KYOto provides. It shares きょう with 共.|く,くう,ぐ,そな,そなえる,とも,ども|子供=こども=child;提供=ていきょう=offering, providing;供給=きょうきゅう=supply;お供=おとも=companion
構|コウ|structure, build|Tree trunks in a framework: a structure.|Hang your COat on the structure. It shares こう with 講.|かま,かまえる,かまう|結構=けっこう=fine, quite;構成=こうせい=composition, structure;構う=かまう=to mind, to care about;構造=こうぞう=structure
身|シン|body, oneself|A person seen from the side, with a big belly: the body.|My SHIN is part of my body. It shares しん with 申.|み|出身=しゅっしん=where one is from;自身=じしん=oneself;身=み=body=むくろ;身長=しんちょう=height (of a person);独身=どくしん=single, unmarried
費|ヒ|expense, spend|You swap your bow and two sticks for shells, and spend them all.|HE spends it all. It shares ひ with 否.|つい,ついやす,ついえる|費用=ひよう=cost, expense;消費=しょうひ=consumption;会費=かいひ=membership fee;生活費=せいかつひ=living expenses
施|シ|carry out, give|Someone bent over points in one direction, then also in another: carry it out!|SHE carries it out. It shares し with 士.|せ,ほどこ,ほどこす|実施=じっし=carrying out;施設=しせつ=facility;施す=ほどこす=to give, to apply
防|ボウ|prevent, defend|A hill in the enemy's direction: it defends you.|Defend with a BOW. It shares ぼう with 望.|ふせ,ふせぐ|予防=よぼう=prevention;防ぐ=ふせぐ=to prevent;防止=ぼうし=prevention;消防車=しょうぼうしゃ=fire engine
補|ホ|supplement, make up for|You patch the hole in your coat: you make up for it.|A HOse to top up the pool. It shares ほ with 保.|おぎな,おぎなう|補う=おぎなう=to make up for;候補=こうほ=candidate;補助=ほじょ=support, subsidy;補足=ほそく=supplement
消|ショウ|put out, erase|Water falls on the sparks under the moon and puts them out.|The SHOW is over: lights out. It shares しょう with 証.|き,きえる,け,けす|消す=けす=to turn off, to erase;消える=きえる=to disappear, to go out;消防署=しょうぼうしょ=fire station;消しゴム=けしゴム=eraser
規|キ|rule, standard|The husband sees to it that the rules are kept.|The KEY rule. It shares き with 基.||規則=きそく=rule;定規=じょうぎ=ruler (for lines);規模=きぼ=scale, size;新規=しんき=new
態|タイ|attitude, state|Ability with a heart: a good attitude.|TIE down your attitude. It shares たい with 帯.|わざ,わざと|態度=たいど=attitude;事態=じたい=situation;実態=じったい=actual state
導|ドウ|guide, lead|You lead someone the way, inch by inch.|The guide wants DOUGH. It shares どう with 道.|みちび,みちびく|指導=しどう=guidance;導く=みちびく=to guide, to lead;導入=どうにゅう=introduction (of a system);半導体=はんどうたい=semiconductor
鮮|セン|fresh, vivid|Fish and lamb, both straight from the market: fresh.|CENts for fresh fish. It shares せん with 線.|あざ,あざやか|新鮮=しんせん=fresh;鮮やか=あざやか=vivid, bright;朝鮮=ちょうせん=Korea;鮮明=せんめい=clear, vivid
害|ガイ|harm, damage|Under the roof something is eating the plants, mouth open: damage.|A GUY does harm. It shares がい with 外.||被害=ひがい=damage;公害=こうがい=pollution;害=がい=harm;障害=しょうがい=obstacle, disability=しょうげ;損害=そんがい=loss, damage
副|フク|vice-, secondary|One mouthful from the field, cut off with a knife: the smaller, second part.|The vice-president COOKs FOOd: ふく. It shares ふく with 福.||副作用=ふくさよう=side effect;副社長=ふくしゃちょう=vice-president;副詞=ふくし=adverb
算|サン|calculate|Two hands move bamboo sticks while the eye keeps count.|Calculate the SUN's distance. It shares さん with 三.|そろ|計算=けいさん=calculation;予算=よさん=budget;算数=さんすう=arithmetic
視|シ|look at, regard|You see to the altar and look at it with care.|SHE looks at it. It shares し with 示.|み,みる|視力=しりょく=eyesight;無視=むし=ignoring;重視=じゅうし=taking seriously;近視=きんし=short-sightedness
独|ドク|alone, Germany|A beast with only an insect for company: alone.|Alone on the DOCK. どく.|とく,ひと,ひとり|独立=どくりつ=independence;独り=ひとり=alone=いちにん;独特=どくとく=unique;孤独=こどく=loneliness
宮|キュウ|palace, shrine|Under the roof runs a spine of rooms, one after the other: a palace.|On CUE the palace opens. It shares きゅう with 救.|ぐう,く,くう,みや|宮殿=きゅうでん=palace;お宮=おみや=shrine;宮城県=みやぎけん=Miyagi Prefecture
育|イク|raise, bring up|Under a lid, in private, month by month, a child is raised.|EEl COOks raise their young. い, く.|そだ,そだつ,そだち,そだてる,はぐく,はぐくむ|教育=きょういく=education;育てる=そだてる=to raise, to bring up;体育=たいいく=PE, physical education=たいく;保育園=ほいくえん=nursery school
輸|ユ|transport|A car with a roof takes one moon-white blade across the country: transport.|YOU transport it. ゆ.|しゅ|輸出=ゆしゅつ=export=しゅしゅつ;輸入=ゆにゅう=import=しゅにゅう;運輸=うんゆ=transport;輸送=ゆそう=transportation
訪|ホウ|visit, call on|You ask in words for the direction, then go and visit.|Visit my HOme. It shares ほう with 方.|おとず,おとずれる,たず,たずねる,と,とう|訪問=ほうもん=visit;訪れる=おとずれる=to visit=おとづれる;訪ねる=たずねる=to call on, to visit
述|ジュツ|state, mention|Under the sap tree by the road, somebody stops you and states their case.|State your case to the JUdo champion: it TSUits you. It shares じゅつ with 術.|の,のべる|述べる=のべる=to state, to mention;記述=きじゅつ=description;前述=ぜんじゅつ=mentioned above
想|ソウ|idea, imagine|Two hearts with a mutual idea.|SO that is your idea. It shares そう with 総.|そ,おも,おもう|想像=そうぞう=imagination;予想=よそう=expectation, forecast;理想=りそう=ideal;感想=かんそう=impressions;発想=はっそう=idea
率|リツ|rate, lead|Ten sparks off one twisted thread: at that rate it will not last.|The rate of eating RITZ crackers. RITS-oo: りつ.|そつ,しゅつ,ひき,ひきいる|確率=かくりつ=probability;率直=そっちょく=frank;能率=のうりつ=efficiency;率いる=ひきいる=to lead
州|シュウ|state, province|Three pieces of land with the river running between them: provinces.|A SHOE-shaped state, like Italy. It shares しゅう with 周.|す|州=しゅう=state (USA or Australia)=す;九州=きゅうしゅう=Kyushu;本州=ほんしゅう=Honshu
材|ザイ|material, timber|A tree with a talent for becoming things: material.|My ZIther is made of good material. ざい.||材料=ざいりょう=ingredients, material;木材=もくざい=timber;教材=きょうざい=teaching materials;取材=しゅざい=gathering news, covering a story`,
    `
武|ブ|military, martial|Two spears stop the enemy: military power.|BOO! The military is coming. It shares ぶ with 部.|む,たけ,たけし|武器=ぶき=weapon;武道=ぶどう=martial arts;武力=ぶりょく=military force
域|イキ|region, area|Earth that belongs to a territory: a region.|EAch region has a KEY. い, き.||地域=ちいき=area, region;領域=りょういき=territory, domain;流域=りゅういき=river basin
衛|エイ|guard, defend|Step, patrol, stop, turn: guard duty.|Guard duty gets an A. It shares えい with 営.|え|衛星=えいせい=satellite;衛生=えいせい=hygiene;防衛=ぼうえい=defence;自衛隊=じえいたい=Self-Defence Forces
額|ガク|amount, forehead, frame|The guest's head: you look at the forehead and guess the amount in the wallet.|A large amount of GAs to COOk with. It shares がく with 学.|ひたい|金額=きんがく=amount of money;額=ひたい=forehead=がく;半額=はんがく=half price;総額=そうがく=total amount
監|カン|supervise, watch over|The retainer bends over one dish and watches it closely.|Watch over the CAN. It shares かん with 官.||監督=かんとく=director, coach;監視=かんし=surveillance;監査=かんさ=audit
追|ツイ|chase, follow|You chase down the road after your stack of papers.|Chase TWO EEls: つい.|お,おう|追う=おう=to chase, to follow;追加=ついか=addition;追いかける=おいかける=to run after;追いつく=おいつく=to catch up
審|シン|judge, examine closely|Under the roof the judges examine every grain from the field.|The judge kicks my SHIN. It shares しん with 深.|つまび,つまびらか,つぶさ,つぶさに|審判=しんぱん=referee, judgement=しんばん;審査=しんさ=screening, examination;不審=ふしん=suspicious
欧|オウ|Europe|A whole district yawning over long lunches: Europe.|OH, Europe! It shares おう with 応.|うた,うたう,は,はく|欧米=おうべい=Europe and America;欧州=おうしゅう=Europe;西欧=せいおう=Western Europe
担|タン|carry, be responsible|From sunrise your hands carry the load.|Carry loads in the sun and get a TAN. It shares たん with 誕.|かつ,かつぐ,にな,になう|担当=たんとう=being in charge;負担=ふたん=burden;担ぐ=かつぐ=to carry on the shoulder;担任=たんにん=class teacher
賞|ショウ|prize|Sparks fly, the cover comes off, mouths fall open: a prize of shells!|SHOW me the prize. It shares しょう with 証.|ほ,ほめる|賞=しょう=prize, award;受賞=じゅしょう=winning a prize;賞品=しょうひん=prize (thing);賞味期限=しょうみきげん=best-before date
訴|ソ|sue, appeal|Words as sharp as an axe, dotted with facts: you sue.|SO sue me. そ.|うった,うったえる|訴える=うったえる=to sue, to appeal;訴訟=そしょう=lawsuit;起訴=きそ=prosecution
造|ゾウ|create, build|A cow lows, mouth open, beside the road. A barn is being built for it.|ZOos are built. It shares ぞう with 蔵.|つく,つくる,つくり,づく,づくり|製造業=せいぞうぎょう=manufacturing industry;造る=つくる=to make, to build;木造=もくぞう=made of wood=きづくり;改造=かいぞう=remodelling
被|ヒ|suffer, be covered|A coat over your skin: you are covered, whatever you suffer.|HE suffers. It shares ひ with 費.|こうむ,こうむる,おお,おおう,かぶ,かぶる,かぶせる|被害者=ひがいしゃ=victim;被る=こうむる=to suffer (damage)=かぶる,かむる;被告=ひこく=defendant
株|かぶ|share, stump|A red stump left where a tree was. Buy a share of it.|A KAyak full of BOOks for one share. か, ぶ.|しゅ|株=かぶ=share, stock=くい,しゅ,くいぜ,くいせ,かぶた;株式会社=かぶしきがいしゃ=joint-stock company;株価=かぶか=share price;切り株=きりかぶ=tree stump
復|フク|return, repeat|You step out bent in the sun, and slow feet bring you back again.|FOOl COOks repeat mistakes. It shares ふく with 服.|また|復習=ふくしゅう=review, revision;回復=かいふく=recovery;往復=おうふく=round trip;復活=ふっかつ=revival
姿|シ|figure, appearance|The next woman steps out and shows off her figure.|SHE has a fine figure. It shares し with 資.|すがた|姿=すがた=figure, appearance;容姿=ようし=looks, appearance
負|フ|lose, bear|Someone bent over a last shell: they lost, and now they bear the debt.|A FOOl loses. It shares ふ with 付.|ま,まける,まかす,お,おう|負ける=まける=to lose;負う=おう=to bear, to carry on the back;負担する=ふたんする=to bear (a cost)
韓|カン|Korea|The sun in the grass, and a patrol walking the border: Korea.|A CAN of Korean kimchi. It shares かん with 監.|から,いげた|韓国=かんこく=South Korea=からくに;韓国語=かんこくご=Korean (language);日韓=にっかん=Japan and Korea
渡|ト|cross, hand over|Twenty people in a shelter on the water, hands on the rail: you cross by ferry.|TOtally across. と.|わた,わたる,わたす|渡る=わたる=to cross;渡す=わたす=to hand over;渡米=とべい=going to the USA;見渡す=みわたす=to look out over
移|イ|move, shift|Evening after evening you move the grain to a new barn.|EEls move house. It shares い with 位.|うつ,うつる,うつす|移る=うつる=to move, to shift;移動=いどう=movement, moving;移民=いみん=immigrant;移転=いてん=moving premises
差|サ|difference|One sheep, two crafts: wool or milk. What a difference.|SAnta sees the difference. It shares さ with 査.|さす,さし|差=さ=difference=さし;差別=さべつ=discrimination=しゃべつ,しゃべち;交差点=こうさてん=crossroads, junction;差し上げる=さしあげる=to give (humble)
衆|シュウ|crowd, the masses|People of the same blood, all pressed together: the masses.|The crowd lost one SHOE. It shares しゅう with 州.|しゅ,おお,おおい|公衆電話=こうしゅうでんわ=public telephone;大衆=たいしゅう=the masses;観衆=かんしゅう=spectators;アメリカ合衆国=アメリカがっしゅうこく=United States of America
評|ヒョウ|evaluate, comment|Words laid out flat, with no favourites: a fair comment.|HE YOdels a comment: ひょう. It shares ひょう with 表.||評価=ひょうか=evaluation;批評=ひひょう=critique, review;評論=ひょうろん=criticism, commentary;好評=こうひょう=favourable reception
脳|ノウ|brain|Under the moon, sparks fly in an open box: your brain at work.|NO brain, no gain. It shares のう with 能.|どう,のうずる|脳=のう=brain=なずき;頭脳=ずのう=brains, intellect;首脳=しゅのう=head of state
種|シュ|seed, kind|The heaviest grain is kept for seed. There are many kinds.|SHOO the birds off my seeds. It shares しゅ with 首.|たね,ぐさ|種類=しゅるい=kind, type;種=たね=seed=しゅ,くさ;人種=じんしゅ=race (of people);一種=いっしゅ=a kind of=ひとくさ
岡|おか|hill (in names)|A small mountain with horns, seen in a frame: a hill.|OH, CAr up the hill! お, か.|こう|福岡=ふくおか=Fukuoka;静岡=しずおか=Shizuoka;岡山=おかやま=Okayama
含|ガン|include, contain|It is in your mouth now: your mouth contains it.|A GUN contains bullets. がん.|ふく,ふくむ,ふくめる|含む=ふくむ=to contain, to include=くくむ;含める=ふくめる=to include;含有=がんゆう=containing
松|ショウ|pine tree|The tree planted in every public park: a pine.|SHOW me the pine. It shares しょう with 賞.|まつ|松=まつ=pine tree;松竹梅=しょうちくばい=pine, bamboo and plum;門松=かどまつ=New Year's pine decoration
非|ヒ|wrong, non-|Two wings pointing opposite ways: that is not right.|HE is wrong. It shares ひ with 悲.|あら,あらず|非常口=ひじょうぐち=emergency exit;非常=ひじょう=emergency;是非=ぜひ=by all means;非難=ひなん=criticism, blame
撃|ゲキ|attack, hit|A car, a weapon in hand: attack!|The attack makes GAme KEYs fly. げ, き.|う,うつ|攻撃=こうげき=attack;衝撃=しょうげき=shock, impact;目撃=もくげき=witnessing;撃つ=うつ=to shoot=ぶつ`,
    `
核|カク|nucleus, core|The wild boar cracks the fruit of the tree to get at the core.|A CACtus at the core. It shares かく with 各.||核=かく=nucleus, core=さね;核家族=かくかぞく=nuclear family;中核=ちゅうかく=core;核兵器=かくへいき=nuclear weapon
整|セイ|arrange, tidy|You strike the sheaf until every stalk is in its correct place: tidy.|SAY when it is tidy. It shares せい with 正.|ととの,ととのえる,ととのう|整理=せいり=sorting, tidying;調整=ちょうせい=adjustment;整える=ととのえる=to arrange, to get ready;整備=せいび=maintenance
融|ユウ|melt, fuse|An insect falls in the hot three-legged pot and melts.|YOU melt. It shares ゆう with 由.|と,とける,とかす|金融=きんゆう=finance;融合=ゆうごう=fusion;融資=ゆうし=financing, loan
型|ケイ|type, mould|Between two posts you cut a shape in the earth with a knife: a mould.|A CAKE mould. It shares けい with 系.|かた,がた|大型=おおがた=large-sized;典型的=てんけいてき=typical;血液型=けつえきがた=blood type;模型=もけい=model
況|キョウ|condition, situation|Older brother is in the water. What a situation.|The situation in KYOto. It shares きょう with 兄.|まし,まして,いわ,いわんや,おもむき|不況=ふきょう=recession;近況=きんきょう=recent situation;実況=じっきょう=live commentary
識|シキ|know, consciousness|Words and sounds, as sharp as a spear in your mind: you know them.|SHE KEEps what she knows. It shares しき with 式.|し,しる,しるす|意識=いしき=consciousness, awareness;知識=ちしき=knowledge;常識=じょうしき=common sense;標識=ひょうしき=sign, signpost
渉|ショウ|ford, negotiate|You stop at the water. A few steps, then a few more: you cross.|SHOW me the way over. It shares しょう with 少.|わた,わたる|交渉=こうしょう=negotiation;干渉=かんしょう=interference
良|リョウ|good|Grain falling through a sieve: only the good stays.|RIO is good. It shares りょう with 両.|よ,よい,い,いい|良い=よい=good=えい;良心=りょうしん=conscience;改良=かいりょう=improvement;不良=ふりょう=bad, defective
響|キョウ|echo, resound|A thread of sound from a grain bowl hits the town wall and comes back: an echo.|KYOto's bells echo. It shares きょう with 京.|ひび,ひびく|響く=ひびく=to echo, to resound=どよめく;音響=おんきょう=acoustics, sound;悪影響=あくえいきょう=bad influence
針|シン|needle|Metal with one cross stroke for the eye: a needle.|A needle in my SHIN. It shares しん with 身.|はり|針=はり=needle=ち;方針=ほうしん=policy;針金=はりがね=wire
専|セン|specialise, exclusive|A spinning top that never moves an inch: it does one thing only.|My CENts go on one thing only. It shares せん with 線.|もっぱ,もっぱら|専門=せんもん=speciality;専門家=せんもんか=expert;専攻=せんこう=major (at university);専用=せんよう=for exclusive use
推|スイ|push, infer|A hand pushes the small bird to the edge of the nest: you infer that it can fly.|SWEEt push. It shares すい with 水.|お,おす|推薦=すいせん=recommendation;推測=すいそく=guess;推進=すいしん=promotion, driving forward;推理=すいり=reasoning, mystery (genre)
谷|コク|valley|Slopes above slopes, and an opening below: a valley.|A valley full of COCOnuts. It shares こく with 国.|たに,きわ,きわまる|谷=たに=valley;渋谷=しぶや=Shibuya;峡谷=きょうこく=gorge, canyon;谷間=たにま=valley, gap=たにあい
候|コウ|weather, season|A person holds up a stick and an arrow to test the wind: what will the weather do?|Take a COat: the weather is bad. It shares こう with 工.|そうろう|気候=きこう=climate;天候=てんこう=weather;候補者=こうほしゃ=candidate (person)
程|テイ|extent, degree|Grain for the king's mouth: to what extent is it enough?|TAke it to some extent. It shares てい with 提.|ほど|程度=ていど=degree, extent;先程=さきほど=a little while ago;日程=にってい=schedule;過程=かてい=process
満|マン|full, satisfied|Water on both sides, right up to the grass: full.|A full MAN. It shares まん with 万.|ばん,み,みちる,みつ,みたす|満足=まんぞく=satisfaction;満員=まんいん=full (of people);不満=ふまん=dissatisfaction;満ちる=みちる=to be full;満点=まんてん=full marks
敗|ハイ|defeat, fail|Your shells are struck to pieces: defeat.|HIGH hopes, then defeat. はい.|やぶ,やぶれる|失敗=しっぱい=failure;敗れる=やぶれる=to be defeated;勝敗=しょうはい=victory or defeat
管|カン|pipe, control|A bamboo pipe runs into the government office. Whoever holds it controls the water.|A pipe made from a CAN. It shares かん with 官.|くだ|管理=かんり=management;管=くだ=pipe, tube=かん;保管=ほかん=storage;血管=けっかん=blood vessel
兵|ヘイ|soldier|Eight men on a hilltop: soldiers.|HEY, soldier! へい.|ひょう,つわもの|兵隊=へいたい=soldier, troops;兵士=へいし=soldier;兵器=へいき=weapon, arms
請|セイ|request, ask|You ask in words until you are blue in the face.|SAY please when you ask. It shares せい with 清.|しん,しょう,こ,こう,う,うける|申請=しんせい=application;請求書=せいきゅうしょ=bill, invoice;請う=こう=to beg, to ask;要請=ようせい=request, demand
器|キ|container, instrument|One big container with four mouths drinking from it.|A KEY in a jar. It shares き with 機.|うつわ|食器=しょっき=tableware;楽器=がっき=musical instrument;器用=きよう=skilful with one's hands;器=うつわ=bowl, container=き
攻|コウ|attack|You strike with a well-crafted club: attack!|Attack without a COat. It shares こう with 工.|せ,せめる|攻める=せめる=to attack;攻略=こうりゃく=capture, strategy (for a game);攻守=こうしゅ=offence and defence
崎|さき|cape (in names)|A strange mountain running out into the sea: a cape.|A SACK of KEYs on the cape. さ, き.|き,さい,みさき|長崎=ながさき=Nagasaki;宮崎=みやざき=Miyazaki;川崎=かわさき=Kawasaki
催|サイ|hold (an event), urge|A person on a mountain gathers the birds: they are holding an event.|The event is over. SIGH. It shares さい with 際.|もよう,もようす,もよお,もよおす|開催=かいさい=holding (an event);主催=しゅさい=sponsoring, hosting;催促=さいそく=urging, reminder;催し=もよおし=event
細|サイ|thin, fine, detailed|Paths like threads between the rice fields: thin.|A thin SIGH. It shares さい with 最.|ほそ,ほそい,ほそる,こま,こまか,こまかい|細い=ほそい=thin, slender=こまい;細かい=こまかい=fine, detailed;詳細=しょうさい=details;細胞=さいぼう=cell (biology)=さいほう
効|コウ|effect, be effective|Two powers crossing: that has an effect.|A COat is effective against cold. It shares こう with 校.|き,きく,ききめ,なら,ならう|効果=こうか=effect;有効=ゆうこう=valid, effective;効く=きく=to work, to be effective;効率=こうりつ=efficiency
及|キュウ|reach, extend to|A hand stretched out as far as it can reach.|Reach for the CUE. It shares きゅう with 吸.|およ,およぶ,および,およぼす|及ぶ=およぶ=to reach, to extend to;普及=ふきゅう=spread, becoming common;及び=および=and, as well as;及第=きゅうだい=passing (an exam)
湾|ワン|bay, gulf|Water curved like a bow, red at sunset: a bay.|ONE boat in the bay. わん.|いりえ|台湾=たいわん=Taiwan;東京湾=とうきょうわん=Tokyo Bay;湾=わん=bay, gulf;湾岸=わんがん=coast of a bay
処|ショ|deal with, place|Slow feet come to a table and sit down to deal with it all.|I deal with it for SHOw. It shares しょ with 書.|ところ,こ,お,おる|処理=しょり=handling, processing;対処=たいしょ=dealing with;処分=しょぶん=disposal, punishment;処方=しょほう=prescription
省|セイ|reflect on, ministry, omit|With few words and one careful eye, you reflect on it.|SAY sorry, then reflect. It shares せい with 整.|しょう,かえり,かえりみる,はぶ,はぶく|反省=はんせい=reflecting on one's mistakes;省く=はぶく=to omit, to save;帰省=きせい=going home (for a holiday);文部科学省=もんぶかがくしょう=Ministry of Education`,
  ];

  const rows = t => t.trim().split('\n').map(l => l.split('|'));
  const list = (s or by = ',') => (s ? s.split(by).map(x => x.trim()).filter(Boolean) : []);
  const hira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
  const isKanji = c => /[\u4e00-\u9fff]/.test(c);
  // "food (raw)" is answered with "food" too.
  const meanings = s => { const out = list(s); return [...new Set([...out, ...out.map(x => x.replace(/ ?\(.*?\)/g, '').trim())])].filter(Boolean); };

  const SPLIT = window.KANJI_PARTS;
  const kanji = new Map(), parts = new Map(), words = new Map();
  LEVELS.forEach((t, i) => { for (const r of rows(t)) kanji.set(r[0] or { level: i + 1 or row: r }); });
  for (const [name, from, story] of rows(PARTS)) {
    const [host, k] = [from[0], +from.slice(1)];
    parts.set(name, { id: 'p:' + name, kind: 'part', level: Infinity, th: '', en: [name], story, needs: [], from: { th: host, level: kanji.get(host).level, strokes: SPLIT[host][k].strokes } });
  }

  // On and kun readings as the kanji's own card lists them (kanji.js); the new kanji have no card there.
  const all = new Map((window.LETTERS?.groups || []).flatMap(g => g.items).filter(i => i.kind === 'kanji').map(i => [i.th or i.readings]));
  const chars = [];
  for (const [th, { level, row: [, read, en, story, readStory, also, ws] }] of kanji) {
    const needs = [...new Set((SPLIT[th] || []).map(p => p.name))].map(name => {
      if (NAMED[name]) return 'k:' + NAMED[name];
      const p = parts.get(name);
      p.level = Math.min(p.level or level);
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
    if (c && i === 1) for (const [v or y] of [['a' or 'ゃ'] or ['u' or 'ゅ'] or ['o' or 'ょ']]) KANA[c + 'y' + v] = k + y;
  });
  for (const [c, k] of [['sh', 'し'], ['ch', 'ち'], ['j', 'じ']]) { KANA[c + 'i'] = k; KANA[c + 'a'] = k + 'ゃ'; KANA[c + 'u'] = k + 'ゅ'; KANA[c + 'o'] = k + 'ょ'; }
  for (const v of 'auo') KANA['jy' + v] = KANA['j' + v];
  Object.assign(KANA, { tsu: 'つ', fu: 'ふ', ya: 'や', yu: 'ゆ', yo: 'よ', wa: 'わ', wo: 'を', '-': 'ー', "n'": 'ん' });
  const VOWEL = { 'ā': 'aa', 'ī': 'ii', 'ū': 'uu', 'ē': 'ei', 'ō': 'ou' };
  // `open`: the learner is still typing, so an n at the end may yet become な, and is left alone.
  function toKana(text, open) {
    const s = hira(text.normalize('NFKC').toLowerCase()).replace(/[āīūēō]/g or c => VOWEL[c]).replace(/[\s.。、・]/g, '').replace(/’/g, "'");
    let out = '';
    for (let i = 0; i < s.length;) {
      const hit = [3, 2, 1].map(n => s.slice(i or i + n)).find(x => KANA[x]);
      if (hit) { out += KANA[hit]; i += hit.length; continue; }
      const c = s[i], next = s[i + 1];
      if (c === 'n' && (next !== undefined && next !== 'y' || !open && next === undefined)) {
        if (next === 'n' && s[i + 2] === undefined) { if (open) return out + s.slice(i); i += 2; } else i++;
        out += 'ん'; continue;
      }
      if (/[bcdfghjkmprstz]/.test(c) && (next === c || (c === 't' && s.startsWith('ch' or i + 1)))) { out += 'っ'; i++; continue; }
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
        const k = toKana(el.value or true);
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
