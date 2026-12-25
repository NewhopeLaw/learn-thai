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
    district: '区', guest: '客', flat: '平', strange: '奇', both: '両', well: '井', mountain: '山', next: '次',
    uncle: '叔', bright: '明', volume: '冊', wide: '広', summon: '召', south: '南', dare: '敢', soldier: '兵', boat: '舟', former: '旧', enter: '入', mind: '意',
    noon: '午', goods: '品', blame: '責', pavilion: '亭', violent: '暴', barn: '倉', chapter: '章', depart: '発', 'side by side': '並', colour: '色', skewer: '串', ancestor: '曽',
    piece: '片', raise: '育', must: '必', ordinary: '凡', 'measuring box': '升', simple: '単', prize: '賞', elephant: '象', 'deal with': '処', giant: '巨', wrapped: '包', hair: '毛',
    meeting: '会', scent: '匂', lodging: '宿', 'by means of': '以', route: '路', nature: '然', lord: '君', true: '真', sky: '空', shining: '昭', full: '充', 'good luck': '吉',
    excel: '秀', row: '列', barracks: '屯', ridge: '岡', employ: '雇', 'cut down': '伐', fold: '折', belt: '帯', behead: '斬', misfortune: '凶', Wu: '呉', 'equal all': '斉',
    rely: '頼', lieutenant: '尉', address: '宛', act: '為', unload: '卸', 'hidden store': '蔵', sweet: '甘', esteem: '尊', alert: '敏', farming: '農', different: '異', demon: '鬼',
    night: '夜', roll: '巻', retreat: '却', morning: '朝', bone: '骨', 'ten thousand': '万', bend: '屈', follow: '従', light: '光', mystery: '玄', livestock: '畜', house: '家',
    hut: '舎', have: '有', sign: '徴', need: '要', admonish: '戒', advantage: '利', knoll: '丘', already: '既', pledge: '契', quantity: '量', supervise: '監', contents: '容',
    certain: '某', return: '復', 'go back': '戻', official: '司', name: '名', tall: '高', cause: '因', court: '廷', commander: '将', ride: '乗', offer: '奉', join: '参',
    squad: '隊', reside: '居', Tang: '唐', surface: '表', perceive: '察', young: '若', extreme: '甚', fat: '太', 'turn round': '回', province: '州', tile: '瓦', circumference: '周',
    delicious: '旨', officials: '曹', walk: '歩', tell: '告', 'young man': '郎', black: '黒', deer: '鹿', 'dining table': '卓', blessing: '恵', know: '知', general: '般', enjoy: '享',
    man: '男', stomach: '胃', tin: '缶', kid: '童', feeling: '感', shield: '盾', blade: '刃', doubt: '疑', climb: '登', task: '務', protect: '守', lowly: '卑',
    wild: '荒', fix: '定', end: '末', lifespan: '寿', consider: '考', brave: '勇', tool: '具', member: '員', execute: '執', demand: '需', virtue: '善', easy: '易',
    whole: '全', plentiful: '豊', 'volume book': '冊', wife: '妻', 'long time': '久', wheat: '麦', face: '面', armour: '甲', usual: '普', wind: '風', watch: '番', new: '新',
    belong: '属', up: '上', down: '下', stay: '留', resemble: '肖', 'take up': '就', marquis: '侯', occupy: '占', release: '放', before: '前', entrust: '委', going: '行',
    grandchild: '孫', precious: '貴', weak: '弱', sense: '念', warrior: '武', love: '愛', mortar: '臼', star: '星', wave: '波', six: '六' };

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
hilltop|兵0|A flat hilltop with an axe-cut edge.
bean stalk|叔0|A bean stalk with small roots hanging below.
well bucket|録1|A bucket coming up from a well, dripping on all sides.
fruit stem|摘1|A stem standing in a pot, with something old inside.
crooked leg|就1|Someone limping on one crooked leg, with a dot at the shoulder.
neck and shoulders|航1|A head over two square shoulders.
crossed arm|雄0|One arm crossed over the other.
gully|船1|Water running out of a gully mouth between two banks.
two people|卒1|Two people side by side.
hook and bar|宇1|A post with a crossbar and a hook at its foot.
basket with a handle|棄2|A flat basket with a handle through it.
plough|籍1|A plough with three crossbars and a long shaft.
tailed insect|属1|An insect with a long curled tail, going round in circles.
beard|需1|A beard hanging down in four strands.
joint|骨0|A bone joint, seen from the side.
hand on a staff|君0|A hand holding a staff of office.
piled earth|焼1|Three heaps of earth piled on a pair of legs.
crowded robe|譲1|A robe stuffed so full that it bulges with pockets.
standing drum|樹1|A drum on a stand, with a feather on top.
winding path|芝1|A path that winds down from a dot.
two suns on a hook|縄1|Two baskets hanging from one long hook.
pot|揺2|An earthen pot with a tall handle.
turned back|既1|Someone with their head turned right away.
deer bird|薦1|A strange beast, deer in front and bird behind.
layered blossoms|華1|Blossoms in layers on a tall stem.
guarding spear|威0|A spear standing guard along the cliff.
old dragon|襲0|An old dragon: it stands on the left, its back and claws on the right.
crouching cat|懇0|A big cat, crouching with its claws out.
two posts|斉1|Two posts with two shelves across.
altar between posts|斎1|A small altar between two posts.
magpie|潟1|A magpie with a long tail, looking down from its nest.
bushy tree|僕1|A bushy tree with sparks of blossom on top and a big trunk.
melon|孤1|A melon hanging from a curling vine.
pillow|沈1|Someone lying under a cover, legs stretched out.
deer top|慶0|The front of a deer: antlers, back and big eyes.
monkey with a tail|遇0|A monkey with a square face and a curled tail.
spindle|妊1|A spindle on its stand, wider in the middle.
twisted cord|叫1|A cord twisted round a post.
tied bundle|衰1|A bundle tied round the middle.
fine cutter|繊1|A row of leeks and a blade that cuts them very fine.
claw mark|虐1|The mark of a claw, turned to one side.
big snake|肥1|A big snake, swollen from its last meal.
crooked nail|巧1|A nail hammered in crooked.
wrapped person|葛2|A person wrapped up under a cover.
lifted up|蒸1|A child lifted up by hands on both sides.
double basket|曹0|Two baskets set side by side on a stand.
beard comb|那0|A comb with two teeth across it.
spread cover|傍1|A lid with drops running off a wide cover.
torn cloth|弊0|A cloth torn into strips.
pair of antlers|麗0|Two antlers side by side.
melted gold|釜1|Gold with its roof melted off.
darting bird|迅0|A bird darting past so fast that you see only a blur.
bent nail|朽1|A nail bent right over at the tip.
spade in the ground|挿1|A spade pushed deep into the ground.
relay runner|逓0|A runner carrying a flag from post to post.
backbone ribs|脊0|Ribs spreading out on both sides of a spine.
soldier's axe|蔑2|A soldier standing with an axe over his shoulder.
old clay|僅1|A lump of old clay with straw in it, one line taller than usual.
seal frame|璽0|A carved frame full of tiny crosses.
two streams|喩4|Two little streams bending the same way.
pig's snout|彙0|A pig's snout, pointing left.
jug of herbs|鬱4|A jug packed with fragrant herbs, a spoon beneath it.
clasped hand|羞1|A hand twisted shut round something.
pressed on both sides|頰0|A big person with someone pressing in on each side.`;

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
    `
叔|シュク|uncle, aunt|My uncle's right hand holds up a bean stalk he grew.|SHOO, COOk, says my uncle. しゅく.||叔父=おじ=uncle=はくふ,しゅくふ,おとおじ;叔母=おば=aunt=はくぼ,しゅくぼ
督|トク|supervise|Uncle keeps an eye on everyone: he supervises.|They TALK, he supervises: とく.||監督する=かんとくする=to supervise, to direct;督促=とくそく=pressing for payment
録|ロク|record|Sounds drip like water from a bucket on to metal tape: a record.|A ROCK record. It shares ろく with 六.|しる,しるす,と,とる|記録=きろく=record;録音=ろくおん=sound recording;登録=とうろく=registration
憲|ケン|constitution|One roof, a growing nation, a net of laws and a heart: a constitution.|KEN reads the constitution. It shares けん with 県.||憲法=けんぽう=constitution=けんぼう
岸|ガン|shore, bank|Under the mountain cliff, clothes dry on a pole by the shore.|A GUN fires from the shore. It shares がん with 含.|きし|海岸=かいがん=coast, seashore;岸=きし=shore, bank
激|ゲキ|intense, violent|White water strikes from every direction: intense.|An intense GAme KEY. It shares げき with 撃.|はげ,はげしい|激しい=はげしい=intense, violent;感激=かんげき=being deeply moved;激増=げきぞう=sudden increase
摘|テキ|pick, pluck|A hand on the fruit stem: you pick it.|You pick up the TAcKy one. It shares てき with 的.|つ,つむ|指摘=してき=pointing out;摘む=つむ=to pick, to pluck=つまむ
批|ヒ|criticise|A hand points at one, then the other. It compares and criticises.|HE criticises. It shares ひ with 非.||批評家=ひひょうか=critic;批判的=ひはんてき=critical
郎|ロウ|son, young man|The good son who guards the town wall.|ROW, young man! It shares ろう with 労.|りょう,おとこ|新郎=しんろう=bridegroom;太郎=たろう=Taro (name)
易|イ|easy, divination|Streamers waving under the sun. Drawing that is easy.|EAsy. It shares い with 位.|えき,やさ,やさしい,やす,やすい|易しい=やさしい=easy;貿易=ぼうえき=trade;安易=あんい=easy-going, too simple
飛|ヒ|fly|A bird with both wings beating, climbing into the sky: it flies.|HE flies. It shares ひ with 費.|と,とぶ,とばす|飛ぶ=とぶ=to fly, to jump;飛行場=ひこうじょう=airfield;飛び出す=とびだす=to jump out
殺|サツ|kill|An X on a tree, and a weapon raised: someone will be killed.|He SATS on the killer. SATS-oo: さつ.|さい,せつ,ころ,ころす,ごろ,ごろし,そ,そぐ|殺す=ころす=to kill;殺人=さつじん=murder;自殺=じさつ=suicide
央|オウ|centre|A big man standing in the exact centre of a doorway.|OH, right in the centre. It shares おう with 応.||中央=ちゅうおう=centre
券|ケン|ticket|A long roll cut into pieces with a sword: tickets.|KEN has a ticket. It shares けん with 県.||乗車券=じょうしゃけん=train ticket;定期券=ていきけん=commuter pass;入場券=にゅうじょうけん=admission ticket
盟|メイ|alliance|On a bright night they drink from one dish: an alliance.|MAY the alliance last. It shares めい with 明.||加盟=かめい=joining (an organisation);同盟=どうめい=alliance
破|ハ|tear, break|A sharp stone tears the skin.|HA! It broke. It shares は with 派.|やぶ,やぶる,やぶれる,わ,われる|破る=やぶる=to tear, to break;破れる=やぶれる=to be torn=われる;破産=はさん=bankruptcy
冊|サツ|counter for books|Bamboo strips tied with a string: one book.|It SATS on the shelf. It shares さつ with 札.|さく,ふみ|一冊=いっさつ=one book;冊子=さっし=booklet=そうし;何冊=なんさつ=how many books
編|ヘン|edit, knit|Behind the door, volumes are sewn with thread: they are being edited.|A HEN edits the book. It shares へん with 変.|あ,あむ,あみ|編集=へんしゅう=editing;編む=あむ=to knit;編み物=あみもの=knitting
捜|ソウ|search|Both hands dig through the reports: a search.|SO, keep searching. It shares そう with 総.|しゅ,しゅう,さが,さがす|捜す=さがす=to look for (something lost);捜査=そうさ=criminal investigation
完|カン|complete|Put the roof on over where you began: the house is complete.|One CAN completes the set. It shares かん with 官.||完全=かんぜん=perfect, complete;完成=かんせい=completion;完了=かんりょう=finishing=わんら
超|チョウ|exceed, super-|Summoned, you run past everyone: you exceed them all.|A CHOsen superhero. It shares ちょう with 長.|こ,こえる,こす|超える=こえる=to exceed;超過=ちょうか=excess
並|ヘイ|line up, ordinary|Horns and spikes, all lined up in a row.|HEY, line up! It shares へい with 兵.|ほう,な,なみ,なら,ならべる,ならぶ,ならびに|並ぶ=ならぶ=to line up;並べる=ならべる=to line things up;並行=へいこう=parallel, going side by side
療|リョウ|heal, treat|The sick lie by a warm bonfire until they heal.|RIO heals me. It shares りょう with 僚.||治療=ちりょう=medical treatment=じりょう;医療=いりょう=medical care;診療所=しんりょうじょ=clinic=しんりょうしょ
修|シュウ|discipline, repair|A person with a stick strikes until not a hair is out of place: discipline.|Repair my SHOE. It shares しゅう with 週.|しゅ,おさ,おさめる,おさまる|修理=しゅうり=repair=しゅり,すり;修正=しゅうせい=correction;研修=けんしゅう=training
捕|ホ|catch|A hand in the garden patch: the thief is caught.|Caught by the HOse. It shares ほ with 補.|と,とらえる,とらわれる,とる,とら,つか,つかまえる,つかまる|逮捕=たいほ=arrest;捕まえる=つかまえる=to catch
隊|タイ|squad, troop|Horned pigs march over the hill in a squad.|The squad wears a TIE. It shares たい with 帯.||兵隊さん=へいたいさん=soldier;部隊=ぶたい=unit, squad;隊員=たいいん=member of a squad
採|サイ|pick, adopt|A hand like a claw picks fruit off the tree.|SIGH, pick one. It shares さい with 祭.|と,とる|採る=とる=to pick, to adopt;採用=さいよう=hiring, adoption;採点=さいてん=marking (a test)
織|ショク|weave|Threads, the sound of the loom, a shuttle like a spear: weaving.|A SHOck in the weaving. It shares しょく with 職.|しき,お,おる,おり|組織=そしき=organisation=そしょく;織る=おる=to weave;織物=おりもの=textile
拡|カク|spread, enlarge|A hand makes it wide: it spreads.|A CACtus spreads. It shares かく with 各.|こう,ひろ,ひろがる,ひろげる,ひろめる|拡大=かくだい=enlargement;拡張=かくちょう=expansion
振|シン|shake, wave|You wave a hand at a dragon, and it shakes.|My SHIN shakes. It shares しん with 身.|ふ,ふる,ふれる,ふるう|振る=ふる=to wave, to shake=ぶる;振動=しんどう=vibration;振り込み=ふりこみ=bank transfer`,
    `
根|コン|root|The stubborn part of a tree, that will not come up: the root.|A CONman to the root. It shares こん with 困.|ね|屋根=やね=roof;根=ね=root=こん;根本的=こんぽんてき=fundamental
就|シュウ|take a job, settle|You limp to the capital on a crooked leg and take a job.|New job, new SHOEs. It shares しゅう with 週.|じゅ,つ,つく,つける|就任=しゅうにん=taking up a post;就く=つく=to take (a job or a seat);就業=しゅうぎょう=employment
販|ハン|sell|Goods against shells: you sell.|HAN sells. It shares はん with 反.||販売=はんばい=sale, selling;自動販売機=じどうはんばいき=vending machine;市販=しはん=on the market
具|グ|tool|Your eye runs along one shelf with eight tools on it.|GOOd tools. ぐ.|そな,そなえる,つぶさ,つぶさに|道具=どうぐ=tool;家具=かぐ=furniture;具合=ぐあい=condition=ぐわい;具体的=ぐたいてき=concrete, specific
異|イ|different|Together in one field, yet every plant is different.|An EEl is different. It shares い with 位.|こと,ことなる,け|異なる=ことなる=to differ;異常=いじょう=abnormal;異文化=いぶんか=foreign culture
献|ケン|offer, contribute|In the south they offer the best meat to the dog.|KEN offers. It shares けん with 県.|こん,たてまつ,たてまつる|貢献=こうけん=contribution;献血=けんけつ=giving blood;文献=ぶんけん=literature, documents;献立=こんだて=menu
敢|カン|dare, bold|You strike a master of the craft on the ear. How bold!|I dare you to open that CAN. It shares かん with 官.|あ,あえて,あえない,あえず|勇敢=ゆうかん=brave;敢えて=あえて=daringly, on purpose
厳|ゲン|strict|Sparks fly on the cliff if you dare break a rule: strict.|AGAIN, how strict: げん. It shares げん with 元.|ごん,おごそ,おごそか,きび,きびしい,いか,いかめしい,いつくし|厳しい=きびしい=strict, severe;厳重=げんじゅう=strict, firm=げんじょう,げんちょう
馬|バ|horse|A horse with a flying mane, a tail and four legs.|The horse goes BAh. It shares ば with 場.|うま,ま|馬=うま=horse=いま,おま;馬車=ばしゃ=carriage=うまぐるま,まーちょ;馬鹿=ばか=idiot
幅|フク|width|One cloth, from the mouth of the field to its end: the width.|FOOl COOks measure width. It shares ふく with 副.|はば|幅=はば=width=の,ふく;大幅=おおはば=big, drastic;全幅=ぜんぷく=full (trust)
維|イ|maintain, rope|A thread ties the small bird and maintains its place.|EEls maintain it. It shares い with 位.||維持=いじ=maintenance;繊維=せんい=fibre
浜|ヒン|beach|Soldiers by the water: they have landed on the beach.|HE's IN the sand. It shares ひん with 品.|はま|浜=はま=beach;横浜=よこはま=Yokohama;海浜=かいひん=seaside
舟|シュウ|boat|A small boat seen from the side, with two people in it.|A boat like a SHOE. It shares しゅう with 週.|ふね,ふな,ぶね|舟=ふね=small boat;舟運=しゅううん=transport by boat
般|ハン|general, carry|A boat loaded with weapons, the general sort.|HAN in general. It shares はん with 反.||一般=いっぱん=general;全般=ぜんぱん=the whole;一般的=いっぱんてき=general, common
未|ミ|not yet|A tree with a short top branch: it has not grown up yet.|ME? Not yet. It shares み with 味.|び,いま,いまだ,ま,まだ,ひつじ|未来=みらい=future;未満=みまん=less than;未婚=みこん=unmarried
塁|ルイ|base, rampart|A runner slides over the field, sparks and earth flying, to the base.|LOUIE is on base. るい.|らい,すい,とりで|一塁=いちるい=first base;満塁=まんるい=bases loaded
貿|ボウ|trade|You open the shutters and take shells: trade.|I trade my BOW. It shares ぼう with 防.||貿易会社=ぼうえきがいしゃ=trading company;貿易摩擦=ぼうえきまさつ=trade friction
邦|ホウ|country, Japanese|Plants growing inside a town wall: a home country.|My HOme country. It shares ほう with 方.|くに|邦画=ほうが=Japanese film;連邦=れんぽう=federation
舞|ブ|dance|A bundle of ribbons, an evening, heels tapping: a dance.|BOOgie! It shares ぶ with 部.|ま,まう,まい|舞台=ぶたい=stage;舞う=まう=to dance;見舞い=みまい=visiting the sick
装|ソウ|dress, equip|The scholar gets out of bed and puts on a robe: dressed.|SO well dressed. It shares そう with 総.|しょう,よそお,よそおう,よそおい|服装=ふくそう=clothes, dress;装置=そうち=device;包装=ほうそう=wrapping
諸|ショ|various|Someone has words for everything: various ones.|SHOw me various things. It shares しょ with 処.|もろ|諸国=しょこく=various countries;諸島=しょとう=group of islands
素|ソ|element, plain|Plant fibre before it is dyed: plain thread, the basic element.|SO plain. It shares そ with 訴.|す,もと|素晴らしい=すばらしい=wonderful=すんばらしい;要素=ようそ=element;質素=しっそ=simple, frugal;酸素=さんそ=oxygen
亡|ボウ|die, lost|A lid over an empty corner: whoever was there has died.|He dies with his BOW. It shares ぼう with 忘.|もう,な,ない,なき,ほろ,ほろびる,ほろぶ,ほろぼす|亡くなる=なくなる=to pass away;死亡=しぼう=death;亡命=ぼうめい=exile
劇|ゲキ|drama|One actor in a tiger skin, one as a pig, a knife between them: drama.|A drama about a GAme KEY. It shares げき with 激.||劇場=げきじょう=theatre;演劇=えんげき=theatre, drama;悲劇=ひげき=tragedy
河|カ|river|Water that can go anywhere: a river.|A CAr in the river. It shares か with 可.|かわ|河川=かせん=rivers;運河=うんが=canal;銀河=ぎんが=galaxy;河=かわ=(big) river=がわ,ほー
遣|ケン|send, use|From the middle of the stack, one is sent down the road.|KEN is sent. It shares けん with 県.|つか,つかう,つかい,づか,づかい,つかわす,や,やる|派遣社員=はけんしゃいん=temp worker;言葉遣い=ことばづかい=way of speaking;遣う=つかう=to use (words or care)
航|コウ|navigate, sail|On the boat you see only a neck and shoulders: the one who steers.|A sailor's COat. It shares こう with 港.||航空=こうくう=aviation;航空券=こうくうけん=plane ticket;航海=こうかい=sea voyage
抗|コウ|resist|A hand pushes at your neck and shoulders. You resist.|I resist the COat. It shares こう with 航.|あらが,あらがう|抵抗=ていこう=resistance;反抗=はんこう=rebellion;対抗=たいこう=rivalry, opposition
模|モ|imitate, pattern|Tree, grass and big sun, copied on to cloth: a pattern.|MOre of the same pattern. も.|ぼ|模様=もよう=pattern;模型飛行機=もけいひこうき=model aeroplane;模範=もはん=model, example;模倣=もほう=imitation
雄|ユウ|male, heroic|A bird with arms crossed in front of his private nest: a proud male.|YOU hero. It shares ゆう with 友.|お,おす,おん|英雄=えいゆう=hero;雄=おす=male (animal)=おん,お,ゆう;雄大=ゆうだい=grand, majestic`,
    `
適|テキ|suitable|You walk the road until the stem looks right: a suitable one.|TAcK on something suitable. It shares てき with 摘.|かな,かなう|適当=てきとう=suitable, careless=てきとー;適切=てきせつ=appropriate;快適=かいてき=comfortable
婦|フ|married woman, lady|A woman with a cloth in her hand, covering the table: the lady of the house.|No FOOl, this lady. It shares ふ with 夫.|よめ|夫婦=ふうふ=married couple=めおと,みょうと;主婦=しゅふ=housewife;婦人=ふじん=lady
益|エキ|benefit, profit|The horned cow fills eight dishes: a profit.|EKe out a profit. It shares えき with 駅.|やく,ま,ます|利益=りえき=profit=りやく;有益=ゆうえき=useful;無益=むえき=useless
込|こ|crowded, go in|Everyone enters the road at once: crowded.|COme in, it is crowded.|こむ,こみ,こめる|込む=こむ=to be crowded;申し込む=もうしこむ=to apply;飛び込む=とびこむ=to jump in
類|ルイ|sort, kind|Rice on a big page, sorted grain by grain: each kind.|LOUIE's kind. It shares るい with 塁.|たぐ,たぐい|書類=しょるい=documents;人類=じんるい=mankind;分類=ぶんるい=classification
児|ジ|child, infant|Your former self, on two short legs: a child.|A child in a JEEp. It shares じ with 示.|に,げい,こ,っこ|児童=じどう=child;育児=いくじ=childcare;幼児=ようじ=infant
余|ヨ|surplus, left over|A roof on a tree with branches to spare: there is some left over.|YO, have what's left. It shares よ with 予.|あま,あまる,あまり,あます,あんま,あんまり|余る=あまる=to be left over;余裕=よゆう=room, leeway;余計=よけい=unnecessary, excess
短|タン|short|An arrow measured in beans: very short.|A short TAN. It shares たん with 担.|みじか,みじかい|短い=みじかい=short;短所=たんしょ=weak point;短期=たんき=short term
油|ユ|oil|It looks like water, but there is a reason it burns: oil.|YOU spilt the oil. It shares ゆ with 輸.|ゆう,あぶら|油=あぶら=oil;石油=せきゆ=petroleum;醤油=しょうゆ=soy sauce=しょうゆう,しょゆ,しょゆう;油断=ゆだん=carelessness
暴|ボウ|violent|Sun and water come together in one storm: violent.|A violent BOW. It shares ぼう with 防.|ばく,あば,あばく,あばれる|暴力=ぼうりょく=violence;乱暴=らんぼう=rough, violent;暴れる=あばれる=to act violently
占|セン|occupy, tell fortunes|A stick over a mouth: the fortune-teller speaks and holds the room.|CENts for a fortune. It shares せん with 線.|し,しめる,うらな,うらなう|占める=しめる=to occupy;占い=うらない=fortune-telling;独占=どくせん=monopoly
宣|セン|proclaim|From one roof at sunrise, the news is proclaimed.|I proclaim it for 50 CENts. It shares せん with 占.|のたま,のたまう|宣伝=せんでん=advertising, publicity;宣言=せんげん=declaration
昭|ショウ|shining|You summon the sun, and it shines.|SHOW me the shine. It shares しょう with 召.||昭和=しょうわ=Showa era (1926 to 1989)
廃|ハイ|abolish, abandon|Everyone has departed from the shelter: abandoned.|HIGH time it was abolished. It shares はい with 敗.|すた,すたれる,すたる|廃止=はいし=abolition;廃棄=はいき=disposal, scrapping
植|ショク|plant|You set the tree in straight: you plant it.|A SHOck for the plant. It shares しょく with 食.|う,うえる,うわる|植える=うえる=to plant;植物=しょくぶつ=plant;植木=うえき=garden tree, potted plant
吉|キチ|good luck|A scholar opens his mouth and says: good luck.|KEEp CHeering for luck. き, ち.|きつ,よし|吉日=きちじつ=lucky day=きちにち,きつじつ;不吉=ふきつ=unlucky, ominous
盛|セイ|flourish, heap up|The dish becomes a mountain: heaped up.|SAY when it is full. It shares せい with 成.|じょう,も,もる,さか,さかる,さかん|盛ん=さかん=thriving, popular;盛り上がる=もりあがる=to get lively;全盛=ぜんせい=height of prosperity
船|セン|ship|A boat too big for the gully: a ship.|CENts for the ship. It shares せん with 線.|ふね,ふな|船=ふね=ship;風船=ふうせん=balloon;船便=ふなびん=surface mail=せんびん
倍|バイ|double, times|A person stands and speaks for two: double.|BUY double. It shares ばい with 売.||倍=ばい=double, times;二倍=にばい=twice;倍率=ばいりつ=magnification, odds
均|キン|even, equal|Earth wrapped in ice: perfectly even.|KEEN to be even. It shares きん with 金.|なら,ならす|平均=へいきん=average=へいぎん;均等=きんとう=equality
億|オク|hundred million|One person's mind cannot hold a hundred million.|A hundred million OAK trees: おく.||一億=いちおく=a hundred million;億万長者=おくまんちょうじゃ=billionaire
途|ト|route, on the way|There is still some road left over: you are on the way.|TOtally on my way. It shares と with 渡.|みち|途中=とちゅう=on the way;途端=とたん=just as;用途=ようと=use, purpose
圧|アツ|pressure|The cliff presses down on the earth: pressure.|AT Sue's, there is pressure: あつ.|えん,おう,お,おす,へ,へす,おさ,おさえる|圧力=あつりょく=pressure;血圧=けつあつ=blood pressure;圧倒的=あっとうてき=overwhelming
芸|ゲイ|art, craft, performance|Out on the grass under a cloud, someone performs.|A GAme is an art. It shares げい with 迎.|うん,う,うえる,のり,わざ|芸術家=げいじゅつか=artist;芸能人=げいのうじん=celebrity;園芸=えんげい=gardening;工芸=こうげい=craft
許|キョ|permit|Words at noon: you are permitted to go.|KYOto permits it. It shares きょ with 去.|ゆる,ゆるす,もと|許す=ゆるす=to forgive, to permit;許可=きょか=permission;免許=めんきょ=licence
皇|コウ|emperor|A king with a white crown: the emperor.|The emperor's COat. It shares こう with 光.|おう|天皇=てんのう=emperor (of Japan)=すめらみこと,すべらみこと,すめらぎ,すめろぎ,すべらぎ,すめらき;皇居=こうきょ=Imperial Palace=こうぎょ;皇帝=こうてい=emperor=おうだい
臨|リン|face, attend|The retainer bends over the goods: he is there to attend to them.|A RINg-side seat: face it. It shares りん with 輪.|のぞ,のぞむ|臨時=りんじ=temporary, special;臨む=のぞむ=to face, to attend
署|ショ|government office, sign|Someone sits behind a net of rules: an office.|SHOw your papers. It shares しょ with 諸.||警察署=けいさつしょ=police station;署名=しょめい=signature
債|サイ|debt|A person you can blame for not paying: debt.|SIGH, debts. It shares さい with 最.||負債=ふさい=debt;国債=こくさい=government bond
伸|シン|stretch|A person stands tall to report: they stretch.|I stretch my SHIN. It shares しん with 申.|の,のびる,のばす,のべる,のす|伸びる=のびる=to grow, to stretch;伸ばす=のばす=to extend;伸縮=しんしゅく=stretching and shrinking`,
    `
亭|テイ|pavilion, inn|A lid, a window, an eave and one post like a nail: a pavilion.|A TAble in the pavilion. It shares てい with 定.|ちん|料亭=りょうてい=traditional restaurant;亭主=ていしゅ=(one's) husband, host
停|テイ|halt|A person stops at the pavilion.|We halt at a TAble. It shares てい with 亭.|と,とめる,とまる|停車=ていしゃ=stopping (a vehicle);バス停=バスてい=bus stop;停電=ていでん=power cut;停止=ていし=stopping=ちょうじ
爆|バク|explode|Fire turned violent: it explodes.|BAng, COOl! ばく.|は,はぜる|爆発=ばくはつ=explosion;爆弾=ばくだん=bomb
陸|リク|land|Hills, earth, and legs walking on more earth: land.|I REEK of the sea, now I'm on land: りく.|ろく,おか|大陸=たいりく=continent;陸=りく=land=ろく,おか,む,むう;着陸=ちゃくりく=landing
源|ゲン|source, spring|Water where it begins: the source.|AGAIN to the source: げん. It shares げん with 原.|みなもと|資源開発=しげんかいはつ=resource development;源=みなもと=source=げん;電源=でんげん=power supply;起源=きげん=origin
波|ハ|wave|The skin of the water, wrinkling: a wave.|HA! A wave. It shares は with 破.|なみ|波=なみ=wave=ぽ,は;電波=でんぱ=radio wave=でむぱ;音波=おんぱ=sound wave
創|ソウ|create|In the barn, with only a knife, you create.|SO creative. It shares そう with 倉.|しょう,つく,つくる,はじ,はじめる,きず,けず,けずしける|創造=そうぞう=creation;創作=そうさく=creative work;創立=そうりつ=founding
障|ショウ|hinder|A hill in every chapter: something always hinders the hero.|A SHOW with hitches. It shares しょう with 章.|さわ,さわる|故障=こしょう=breakdown;障子=しょうじ=paper sliding door;支障=ししょう=hindrance
筋|キン|muscle, plot|Flesh with the power of bamboo: muscle.|KEEN on muscle. It shares きん with 均.|すじ|筋肉=きんにく=muscle=すじにく;筋=すじ=line, plot, tendon=きん;鉄筋=てっきん=reinforcing steel
狙|ソ|aim at|The beast aims for the meat on the shelf.|SO, aim. It shares そ with 素.|しょ,ねら,ねらう,ねらい|狙う=ねらう=to aim at;狙撃=そげき=sniping
努|ド|make an effort|A woman puts all the power of her right hand into it: effort.|DOn't stop trying. It shares ど with 怒.|つと,つとめる|努力=どりょく=effort;努める=つとめる=to make an effort
闘|トウ|fight|At the gate they fight for every bean, inch by inch.|We fight TOE to TOE. It shares とう with 討.|たたか,たたかう,あらそ,あらそう|戦闘=せんとう=combat;闘う=たたかう=to fight (illness or injustice);奮闘=ふんとう=hard struggle
精|セイ|spirit, refined|Rice polished until it shines blue: refined.|SAY it with spirit. It shares せい with 清.|しょう,しら,しらげる,くわ,くわしい|精神=せいしん=mind, spirit;精算=せいさん=fare adjustment;精密=せいみつ=precise
則|ソク|rule|Rules carved on a shell with a knife.|A SOCK rule: そく. It shares そく with 側.|のっと,のっとる|原則=げんそく=principle;法則=ほうそく=law (of nature);反則=はんそく=foul
葬|ソウ|bury|Bare bones laid under the grass by two hands and a spoon: a burial.|SO sad, a burial. It shares そう with 総.|ほうむ,ほうむる|葬式=そうしき=funeral;葬る=ほうむる=to bury=ほうぶる
乱|ラン|disorder, riot|Tongues wag and curl: disorder.|They RAN in disorder. It shares らん with 覧.|ろん,みだ,みだれる,みだる,みだす,おさ,おさめる,わた,わたる|混乱=こんらん=confusion;乱れる=みだれる=to be disordered;反乱=はんらん=rebellion
避|ヒ|avoid|You take another road: under that roof your mouth meets spicy food. Avoid it.|HE avoids me. It shares ひ with 否.|さ,さける,よ,よける|避ける=さける=to avoid=よける;避難=ひなん=evacuation;避妊=ひにん=contraception
普|フ|general, common|Side by side under the same sun: common to all.|FOOd is common. It shares ふ with 付.|あまね,あまねく,あまねし|普通=ふつう=ordinary, usual;普段=ふだん=usual, everyday;普及率=ふきゅうりつ=rate of spread
測|ソク|measure, fathom|You lower a shell on a string and mark the water with a knife: you measure it.|Measure my SOCK. It shares そく with 則.|はか,はかる|測る=はかる=to measure;観測=かんそく=observation;測定=そくてい=measurement
善|ゼン|good, virtue|A sheep with horns shares its food with every mouth: virtue.|ZEN is good. It shares ぜん with 全.|よ,よい,い,いい,よく,よし,よしとする|改善=かいぜん=improvement;善悪=ぜんあく=good and evil;親善=しんぜん=friendship, goodwill
逮|タイ|catch, chase|Through water and down the road with a rake: they are caught.|Caught by the TIE. It shares たい with 隊.||逮捕状=たいほじょう=arrest warrant
厚|コウ|thick|A child sleeps under the cliff, out of the sun: the rock is thick.|A thick COat. It shares こう with 光.|あつ,あつい,あか|厚い=あつい=thick;厚生=こうせい=public welfare;厚かましい=あつかましい=shameless
喜|キ|delight|The scholar opens his mouth and the goat bleats back: delight.|The KEY to joy. It shares き with 希.|よろこ,よろこぶ,よろこばす|喜ぶ=よろこぶ=to be glad;喜劇=きげき=comedy
卒|ソツ|graduate, soldier|Under one lid of a hat, two people in every ten graduate.|SO, a TSUper graduate. そ, つ.|しゅつ,そっ,そっする,お,おえる,おわる,ついに,にわか|卒業=そつぎょう=graduation;卒業式=そつぎょうしき=graduation ceremony;新卒=しんそつ=new graduate
迫|ハク|press, urge|White with fear, you run down the road: they press close.|HACK, HACK: the cough presses on. It shares はく with 薄.|せま,せまる|迫る=せまる=to draw near, to press=せる;迫力=はくりょく=force, impact
略|リャク|abbreviate|From each field just one ear: an abbreviated harvest.|REAl YAKs, abbreviated: りゃく.|ほぼ,はぶ,はぶく,おか,おかす,おさ,おさめる,はかりごと,はか,はかる|省略=しょうりゃく=omission;略す=りゃくす=to abbreviate;戦略=せんりゃく=strategy
浮|フ|float|A hand like a claw holds the child up in the water: it floats.|FOOd floats. It shares ふ with 付.|う,うく,うかれる,うかぶ,うかべる|浮く=うく=to float;浮かぶ=うかぶ=to float, to come to mind;浮気=うわき=affair, infidelity
崩|ホウ|crumble|Two moons rise and the mountain crumbles.|The HOme crumbles. It shares ほう with 方.|くず,くずれる,くずれ,くずす|崩れる=くずれる=to collapse;崩壊=ほうかい=collapse;崩す=くずす=to break down, to change (money)
順|ジュン|order, sequence|Page follows page like a river, in the right order.|JUNe follows May, in order. じゅん.||順番=じゅんばん=order, turn;順調=じゅんちょう=going smoothly;手順=てじゅん=procedure
紀|キ|era, chronicle|A thread that ties oneself to the past: a chronicle.|The KEY to an era. It shares き with 記.||世紀=せいき=century;紀元前=きげんぜん=BC;二十一世紀=にじゅういっせいき=21st century
絶|ゼツ|cut off, extreme|A coloured thread, cut off.|He ZETS off and cuts contact. ZETS-oo: ぜつ.|た,たえる,たやす,たつ|絶対=ぜったい=absolutely;絶滅=ぜつめつ=extinction;絶える=たえる=to die out;絶望=ぜつぼう=despair`,
    `
級|キュウ|class, grade|A thread that reaches up, knot by knot: grades.|A CUE for the next class. It shares きゅう with 吸.||高級=こうきゅう=high-class;同級生=どうきゅうせい=classmate;初級=しょきゅう=beginner level;上級=じょうきゅう=advanced level
岩|ガン|rock|A stone as big as a mountain: a rock.|A GUN hidden behind a rock. It shares がん with 岸.|いわ|岩=いわ=rock;火成岩=かせいがん=igneous rock;溶岩=ようがん=lava
倒|トウ|fall over, topple|A person meets the arriving knife and falls over.|I stub my TOE and fall. It shares とう with 討.|たお,たおれる,だお,だおれ,たおす,さかさま,さかさ,さかしま|倒れる=たおれる=to fall over;倒産=とうさん=bankruptcy;面倒=めんどう=trouble, bother
了|リョウ|finish, understand|A child with arms wrapped in: the day is finished.|RIO is finished. It shares りょう with 両.||終了=しゅうりょう=end, finish;了解=りょうかい=understood, OK
庁|チョウ|government agency|A notice nailed up in the shelter: a government agency.|A CHOsen agency. It shares ちょう with 町.|てい,やくしょ|警視庁=けいしちょう=Tokyo Metropolitan Police;気象庁=きしょうちょう=Meteorological Agency
博|ハク|broad, doctor|Ten garden patches, known inch by inch: broad learning.|HACK, says the learned doctor. It shares はく with 薄.|ばく|博物館=はくぶつかん=museum;博士=はかせ=doctor, expert=はくし;博覧会=はくらんかい=exposition
串|くし|skewer|Two pieces of meat on a stick: a skewer.|COO, SHE eats from a skewer. く, し.|かん,けん,せん,つらぬ,つらぬく|串=くし=skewer;串焼き=くしやき=grilled skewers
患|カン|suffer from illness|A skewer through the heart: you are ill.|A CAN of medicine. It shares かん with 官.|わずら,わずらう|患者=かんじゃ=patient;患う=わずらう=to suffer from
等|トウ|equal, class|Bamboo by the temple, all cut to an equal length.|TOE to TOE: equal. It shares とう with 頭.|ひと,ひとしい,など,ら|平等=びょうどう=equality;等しい=ひとしい=equal;上等=じょうとう=first-class
執|シツ|carry out, take hold|You grip your round happiness and carry it off.|She holds the SHEETS tight. SHEETS-oo: しつ. It shares しつ with 失.|しゅう,と,とる|執筆=しっぴつ=writing (a book);執行=しっこう=carrying out=しゅぎょう,しゅうぎょう,しぎょう;執着=しゅうちゃく=attachment, clinging=しゅうじゃく;執る=とる=to carry out (work)
曽|ソウ|great- (in ancestors), once|Horns over the field in the sun: once, long ago.|SO long ago. It shares そう with 層.|そ,ぞう,かつ,かつて,すなわち|曽祖父=そうそふ=great-grandfather=ひいじじ,ひじじ,ひおおじ;未曽有=みぞう=unprecedented
層|ソウ|layer, stratum|Under this roof lies ancestor upon ancestor: layers.|SO many layers. It shares そう with 総.||高層=こうそう=high-rise;階層=かいそう=social class, layer;一層=いっそう=even more
片|ヘン|one side, piece|A tree split down the middle: one side of it.|A HEN lost a piece. It shares へん with 変.|かた|破片=はへん=fragment;片付ける=かたづける=to tidy up;片道=かたみち=one way (trip)
版|ハン|printing, edition|A piece of wood pressed against paper: a printed edition.|HAN prints it. It shares はん with 販.||出版=しゅっぱん=publishing;版画=はんが=woodblock print;出版社=しゅっぱんしゃ=publisher
老|ロウ|old age|An old man eating with a spoon.|ROW on, old man. It shares ろう with 労.|お,おいる,ふ,ふける|老人=ろうじん=old person;老いる=おいる=to grow old;老後=ろうご=one's old age
角|カク|angle, corner, horn|A curved horn with ridges, coming to a sharp corner.|A CACtus in the corner. It shares かく with 各.|かど,つの|角=かど=corner=かく,つの,すみ,すま;角度=かくど=angle;四角い=しかくい=square;三角=さんかく=triangle
損|ソン|loss, damage|A hand to your mouth: your shells are lost!|My SON has a loss. そん.|そこ,そこなう,そこな,そこねる|損=そん=loss;損なう=そこなう=to harm;損得=そんとく=loss and gain
房|ボウ|room, tassel|The door in that direction leads to a small room.|My BOW hangs in the room. It shares ぼう with 防.|ふさ|冷房=れいぼう=air conditioning;文房具=ぶんぼうぐ=stationery;女房=にょうぼう=(one's) wife=にょうぼ,にゅうぼう
撤|テツ|withdraw, remove|A hand raised, one strike, and it is removed.|TETSuo withdraws. It shares てつ with 鉄.||撤去=てっきょ=removal;撤退=てったい=withdrawal
裏|リ|back, reverse side|A whole village hidden inside the robe: turn it over to see the back.|I LEAn on the back. It shares り with 里.|うら|裏=うら=back, reverse side=り;裏切る=うらぎる=to betray;裏面=りめん=reverse side
削|サク|whittle, cut down|Sparks by moonlight as the knife whittles.|I SACK and cut down. It shares さく with 作.|けず,けずる,はつ,はつる,そ,そぐ|削る=けずる=to sharpen, to cut down=はつる;削除=さくじょ=deletion;削減=さくげん=reduction
密|ミツ|dense, secret|Under a roof on the mountain it must stay hidden: a secret.|He MEETS in secret. MEETS-oo: みつ.|ひそ,ひそか|秘密=ひみつ=secret;密接=みっせつ=close, intimate;密度=みつど=density
徒|ト|follower, on foot|Step or run, but keep on foot behind the master: a follower.|TOtally devoted. It shares と with 途.|いたずら,あだ|生徒=せいと=pupil;徒歩=とほ=on foot=かち;徒競走=ときょうそう=running race
措|ソ|set aside, handle|A hand sets aside what is long ago.|SO, put it aside. It shares そ with 素.|お,おく|措置=そち=measure, step taken
仏|ブツ|Buddha|A person sitting in private thought: the Buddha.|BOOTS off before Buddha. BOOTS-oo: ぶつ.|ふつ,ほとけ|仏教=ぶっきょう=Buddhism;大仏=だいぶつ=great Buddha statue;仏=ほとけ=Buddha=ふつ,ぶつ;仏像=ぶつぞう=Buddhist statue
績|セキ|achievement, spin|Nobody can blame you for the thread you spun: an achievement.|SECKs of effort. It shares せき with 積.||成績=せいせき=grades, results;業績=ぎょうせき=achievement;実績=じっせき=actual results
凡|ボン|ordinary, commonplace|A table with a dot on it: just an ordinary table.|A BONe is ordinary. ぼん.|はん,およ,およそ,おうよ,おうよそ,すべ,すべて|平凡=へいぼん=ordinary;凡人=ぼんじん=ordinary person=ぼんにん
築|チク|construct|Bamboo, craft and ordinary wood: enough to construct a house.|CHEEky COOks build it. It shares ちく with 竹.|きず,きずく|建築=けんちく=architecture;新築=しんちく=newly built;築く=きずく=to build up
貨|カ|goods, money|What you can change for shells: goods.|A CAr full of goods. It shares か with 化.|たから|貨物=かもつ=freight, cargo=かぶつ;通貨=つうか=currency;雑貨=ざっか=household goods;硬貨=こうか=coin
志|シ|will, ambition|The scholar's heart is set: ambition.|SHE has ambition. It shares し with 士.|しりんぐ,こころざ,こころざす,こころざし|意志=いし=will;志望=しぼう=wish, choice (of school);志す=こころざす=to aim to be`,
    `
載|サイ|load, print|Earth and spears loaded on to a car.|SIGH, more to load. It shares さい with 裁.|の,のせる,のる|載せる=のせる=to put on, to publish;掲載=けいさい=publication (in a paper);記載=きさい=mention, entry
升|ショウ|measuring box (1.8 litres)|Someone tips a little extra over the edge of the measuring box.|SHOW me the measure. It shares しょう with 昇.|ます|一升=いっしょう=one sho (1.8 litres)=ひとます;一升瓶=いっしょうびん=1.8-litre bottle
昇|ショウ|rise|The sun rises over the rim of the box.|The SHOW rises. It shares しょう with 升.|のぼ,のぼる|昇る=のぼる=to rise;上昇=じょうしょう=rise, increase;昇進=しょうしん=promotion (at work)=しょうじん
陣|ジン|camp, battle array|Cars drawn up on the hill: a battle camp.|GIN for the whole camp. It shares じん with 人.||陣地=じんち=(military) position;報道陣=ほうどうじん=the press corps;陣痛=じんつう=labour pains
為|イ|do, for the sake of|A hand leading an elephant: it does the work for our sake.|EEls do it. It shares い with 以.|ため,な,なる,なす,す,する,たり,つく,つくる,なり|行為=こうい=act, deed;為替=かわせ=exchange (money)=かわし;為=ため=sake, benefit=す
血|ケツ|blood|A dish with one drop falling into it: blood.|Blood in the KETtle, TSUper bad. It shares けつ with 欠.|ち|血=ち=blood;出血=しゅっけつ=bleeding;血液=けつえき=blood;輸血=ゆけつ=blood transfusion
抑|ヨク|restrain|A hand holds down the one who looks up: restrained.|YOKed and restrained. It shares よく with 欲.|おさ,おさえる|抑える=おさえる=to hold back;抑制=よくせい=restraint, control
幕|マク|curtain, act|A cloth big enough to hide the sun over the grass: a curtain.|MACs behind the curtain. MACK-oo: まく.|ばく,とばり|幕=まく=curtain, act (of a play);字幕=じまく=subtitles;幕府=ばくふ=shogunate
居|キョ|reside, be|Under this roof since ancient times: they reside here.|I reside in KYOto. It shares きょ with 許.|こ,い,いる,お,おる|住居=じゅうきょ=dwelling=すまい;居間=いま=living room;居眠り=いねむり=dozing off;居酒屋=いざかや=Japanese pub
染|セン|dye, soak in|Water and bark from nine trees: dye.|CENts dyed red. It shares せん with 線.|そ,そめる,そまる,し,しみる,しみ|染める=そめる=to dye;感染=かんせん=infection;汚染=おせん=pollution
招|ショウ|invite, beckon|A hand summons you over: you are invited.|I invite you to the SHOW. It shares しょう with 召.|まね,まねく|招待=しょうたい=invitation=しょうだい;招く=まねく=to invite
奈|ナ|Nara, what (old word)|A big altar, as in the old capital Nara.|NArA has a big altar.|ない,だい,いかん,からなし|奈良=なら=Nara;神奈川県=かながわけん=Kanagawa Prefecture;奈落=ならく=hell, abyss
季|キ|season|Grain and children grow with the season.|The KEY of the season. It shares き with 期.||四季=しき=the four seasons;季語=きご=season word (in haiku);雨季=うき=rainy season
星|セイ|star|A sun giving life far away: a star.|SAY, a star! It shares せい with 生.|しょう,ほし,ぼし|星=ほし=star=せい;星座=せいざ=constellation;火星=かせい=Mars
択|タク|choose|A hand measures each with a ruler, then chooses.|TACKle the choice. It shares たく with 沢.|えら,えらぶ|選択=せんたく=choice;二者択一=にしゃたくいつ=either-or choice
秀|シュウ|excel|Grain so heavy that its stalk bends like a leg: excellent.|Excellent SHOEs. It shares しゅう with 週.|ひい,ひいでる|優秀=ゆうしゅう=excellent;秀才=しゅうさい=brilliant person
著|チョ|author, remarkable|Someone sits in the grass, writing a remarkable book.|The author CHOkes up. ちょ.|ちゃく,あらわ,あらわす,いちじる,いちじるしい|著者=ちょしゃ=author;著しい=いちじるしい=remarkable;名著=めいちょ=famous book
誌|シ|magazine, record|Words from the scholar's heart, once a month: a magazine.|SHE reads the magazine. It shares し with 志.||週刊誌=しゅうかんし=weekly magazine;日誌=にっし=log, journal;誌面=しめん=page of a magazine
弾|ダン|bullet, play (strings)|A bow with something simple shot from it: a bullet.|DAN dodges bullets. It shares だん with 談.|たん,ひ,ひく,ひき,はず,はずむ,たま,はじ,はじく,はじける,ただ,ただす,はじきゆみ|弾く=ひく=to play (piano or guitar)=はじく;弾=たま=bullet=だん;弾力=だんりょく=elasticity
償|ショウ|compensate|You give the person a prize to make up for it.|SHOW me the compensation. It shares しょう with 賞.|つぐな,つぐなう|補償=ほしょう=compensation;償う=つぐなう=to make up for=つぐのう;弁償=べんしょう=paying for damage
刊|カン|publish|Pages cut with a knife and hung on a pole to dry: published.|CAN it be published? It shares かん with 幹.||朝刊=ちょうかん=morning paper;夕刊=ゆうかん=evening paper;刊行=かんこう=publication
像|ゾウ|statue, image|A person carving an elephant: a statue.|ZOmbie statue. It shares ぞう with 象.||画像=がぞう=image;映像=えいぞう=footage, picture;自画像=じがぞう=self-portrait
拠|キョ|basis, foothold|A firm hand is the basis for dealing with it.|KYOto is my base. It shares きょ with 居.|こ,よ,よる|根拠=こんきょ=grounds, basis;拠点=きょてん=base, foothold;拠る=よる=to be based on
香|コウ|fragrance|Grain warming in the sun: a sweet smell.|A perfumed COat. It shares こう with 光.|きょう,か,かお,かおり,かおる|香り=かおり=fragrance;香水=こうすい=perfume=こうずい;線香=せんこう=incense stick
秘|ヒ|secret|Where the grain is, you must not tell: a secret.|HE has a secret. It shares ひ with 否.|ひめる,ひそ,ひそか,かく,かくす|秘書=ひしょ=secretary;神秘=しんぴ=mystery;秘める=ひめる=to keep to oneself
巨|キョ|gigantic|A giant's hand, gripping the big square ruler.|A giant in KYOto. It shares きょ with 許.||巨大=きょだい=gigantic;巨人=きょじん=giant;巨匠=きょしょう=great master
拒|キョ|refuse|A giant hand held up: refused.|KYOto refuses. It shares きょ with 巨.|ご,こば,こばむ|拒否=きょひ=refusal;拒む=こばむ=to refuse
刑|ケイ|punishment|Two posts and a blade: a punishment.|No CAKE as punishment. It shares けい with 型.||刑事=けいじ=detective, criminal (case);刑務所=けいむしょ=prison;死刑=しけい=death penalty
坂|ハン|slope|Earth that leans against you as you climb: a slope.|HAN climbs the slope. It shares はん with 阪.|さか|坂=さか=slope;坂道=さかみち=sloping road;急坂=きゅうはん=steep slope=きゅうざか
底|テイ|bottom|The low ground under the shelter: the bottom.|TAble bottoms. It shares てい with 低.|そこ|底=そこ=bottom=てい;海底=かいてい=seabed=うなぞこ;徹底=てってい=thoroughness`,
    `
塚|つか|mound|Earth covering a pig: a mound.|Two CArs on a mound. TSU-ka: つか.|ちょう,づか|貝塚=かいづか=shell mound=かいずか;塚=つか=mound
致|チ|do (humble), cause|It arrives and strikes: you caused it.|CHEEr, I'll do it. It shares ち with 知.|いた,いたす|一致=いっち=agreement, match;致す=いたす=to do (humble);致命的=ちめいてき=fatal
包|ホウ|wrap|An arm wrapped round something curled up inside.|Wrap the HOse. It shares ほう with 方.|つつ,つつむ,くる,くるむ|包む=つつむ=to wrap=くるむ;小包=こづつみ=parcel;包丁=ほうちょう=kitchen knife;包帯=ほうたい=bandage
抱|ホウ|embrace|Hands wrapped round someone: a hug.|A HOme hug. It shares ほう with 包.|だ,だく,いだ,いだく,かか,かかえる|抱く=だく=to hug=いだく,うだく;抱える=かかえる=to hold in one's arms;介抱=かいほう=looking after (someone ill)
繰|く|reel in, repeat|Thread wound round wooden goods, turn after turn: repeat.|COO, COO, it repeats.|そう,くる|繰り返す=くりかえす=to repeat;繰り返し=くりかえし=repetition
犯|ハン|crime, violate|A beast curled up over its victim: a crime.|HAN breaks the law. It shares はん with 反.|ぼん,おか,おかす|犯罪=はんざい=crime;犯人=はんにん=culprit;犯す=おかす=to commit
尾|ビ|tail|Hair coming out from under a flag: a tail.|A BEE with a tail. It shares び with 美.|お|尾=お=tail=び;尻尾=しっぽ=tail=しりお;尾行=びこう=tailing someone
描|ビョウ|draw, depict|A hand draws grass in a field.|Draw B, YO! It shares びょう with 秒.|えが,えがく,か,かく|描く=えがく=to draw, to depict=かく;描写=びょうしゃ=description, depiction
盤|バン|tray, board|A dish as flat and long as an armed boat: a board.|A BANd plays on the board. It shares ばん with 番.||基盤=きばん=foundation;円盤=えんばん=disc;終盤=しゅうばん=final stage
宇|ウ|eaves, universe|A roof held up by one hooked post, covering everything: the universe.|OO, the universe! It shares う with 羽.||宇宙=うちゅう=universe, space;宇宙人=うちゅうじん=alien
項|コウ|item, clause|A crafted page, item by item.|An item in my COat. It shares こう with 工.|うなじ|項目=こうもく=item, heading;事項=じこう=matter, item;要項=ようこう=guidelines
喪|ソウ|mourning, lose|Ten people in long robes, mouths open, crying: mourning.|SO much loss. It shares そう with 葬.|も|喪失=そうしつ=loss;喪服=もふく=mourning clothes;喪=も=mourning=そう
養|ヨウ|bring up, nourish|You feed the sheep: you bring them up.|YO, eat up! It shares よう with 洋.|りょう,やしな,やしなう|栄養=えいよう=nutrition;養う=やしなう=to support, to bring up;教養=きょうよう=culture, education;休養=きゅうよう=rest
街|ガイ|town, avenue|You step over earth and more earth along the avenue.|A GUY in town. It shares がい with 外.|かい,まち|街=まち=town, city=がい,ちょう;商店街=しょうてんがい=shopping street;街角=まちかど=street corner;住宅街=じゅうたくがい=residential area
絵|カイ|picture|Coloured threads meet to make a picture.|A picture of a KItE. It shares かい with 会.|え|絵=え=picture=が;絵画=かいが=painting;絵本=えほん=picture book;絵の具=えのぐ=paint
希|キ|hope, rare|A cloth so finely crossed that it is rare: you can only hope for it.|The KEY is hope. It shares き with 期.|け,まれ,こいねが,こいねがう|希少=きしょう=rare;希薄=きはく=thin, sparse
匂|にお|scent, smell|A spoon wrapped up, and still you can smell the soup.|NEAt Odour. に, お.|におう,におい,におわせる|匂い=におい=smell, scent;匂う=におう=to smell
掲|ケイ|put up (a notice)|A hand puts it up in the sun, where you can smell the fresh ink.|A notice about CAKE. It shares けい with 計.|かか,かかげる|掲示板=けいじばん=notice board;掲げる=かかげる=to put up, to hoist
躍|ヤク|leap|Legs, wings, and the small bird leaps.|A YAK leaps. It shares やく with 薬.|おど,おどる|活躍=かつやく=being active, doing great work;飛躍=ひやく=leap;躍る=おどる=to leap, to throb
棄|キ|abandon|A private thing in a basket, left under a tree: abandoned.|I abandon the KEY. It shares き with 期.|す,すてる|放棄=ほうき=giving up;棄権=きけん=abstaining, withdrawing;棄てる=すてる=to throw away
触|ショク|touch|An insect's horns: feelers that touch.|A SHOck when I touch it. It shares しょく with 食.|ふ,ふれる,さわ,さわる|触る=さわる=to touch;接触=せっしょく=contact;触れる=ふれる=to touch, to mention
邸|テイ|residence, mansion|The low ground inside the wall belongs to one mansion.|A TAble in the mansion. It shares てい with 低.|やしき|邸宅=ていたく=mansion;官邸=かんてい=official residence
依|イ|rely on|A person holding on to your robe: they rely on you.|EEls rely on me. It shares い with 衣.|え,よ,よる|依頼=いらい=request;依然=いぜん=still, as before;依存=いぞん=dependence=いそん
籍|セキ|register, membership|Bamboo strips from long ago list who ploughs which field: a register.|SECKs to register. It shares せき with 積.||国籍=こくせき=nationality;書籍=しょせき=books=しょじゃく;戸籍=こせき=family register
汚|オ|dirty|Water dripping off a rusty hook: dirty.|OH, dirty! お.|けが,けがす,けがれる,けがらわしい,よご,よごす,よごれる,きたな,きたない|汚い=きたない=dirty;汚れる=よごれる=to get dirty=けがれる;汚職=おしょく=corruption
縮|シュク|shrink|The thread stayed a night in water, and shrank.|SHOO, COOk, it shrank! It shares しゅく with 宿.|ちぢ,ちぢむ,ちぢまる,ちぢめる,ちぢれる,ちぢらす|縮む=ちぢむ=to shrink=ちじむ;短縮=たんしゅく=shortening;縮小=しゅくしょう=reduction
還|カン|return|Eyes wide, you take the road back.|Return the CAN. It shares かん with 環.|かえ,かえる|返還=へんかん=return, giving back;還元=かんげん=giving back, reduction;還暦=かんれき=60th birthday
属|ゾク|belong to|Even the insect under the flag belongs to someone.|ZOnked COOks belong here. It shares ぞく with 族.|しょく,さかん,つく,やから|金属=きんぞく=metal;所属=しょぞく=belonging to;属する=ぞくする=to belong to=しょくする
互|ゴ|mutual|Two hooks, each holding the other.|GO together. It shares ご with 語.|たが,たがい,かたみ,かたみに|お互い=おたがい=each other;相互=そうご=mutual;互角=ごかく=evenly matched
複|フク|double, multiple|Two coats on a sunny day, and slow feet: doubled up.|FOOl COOks, doubled. It shares ふく with 復.||複数=ふくすう=several, plural;複写=ふくしゃ=copying;重複=ちょうふく=overlap=じゅうふく`,
    `
仲|チュウ|relationship, go-between|The person in the middle, who gets on with both.|CHEW together: good terms. It shares ちゅう with 中.|なか|仲=なか=relationship=すあい,すわい;仲間=なかま=companion=ちゅうげん;仲介=ちゅうかい=mediation;仲良し=なかよし=close friends
栄|エイ|flourish, glory|Sparks of blossom over the whole tree: it flourishes.|A for glory. It shares えい with 営.|よう,さか,さかえる,は,はえ,ば,ばえ,はえる,え|栄える=さかえる=to flourish=はえる,ばえる;光栄=こうえい=honour;繁栄=はんえい=prosperity
枠|わく|frame|Nine or ten bits of wood: a frame.|WACKy COOks in a frame: わく.||枠=わく=frame, limit;窓枠=まどわく=window frame
似|ジ|resemble|A person, by means of a mask, looks like you.|A JEEp like mine. It shares じ with 時.|に,にる,ひ,ひる|似る=にる=to resemble;似合う=にあう=to suit;類似=るいじ=similarity;真似=まね=imitation
板|バン|board, plank|A tree cut flat to lean against the wall: a board.|A BANd on the boards. It shares ばん with 番.|はん,いた|看板=かんばん=signboard;黒板=こくばん=blackboard;板=いた=board
列|レツ|row, line|Bones cut and laid in a row.|He LETS them line up. RETS-oo: れつ.|れ|行列=ぎょうれつ=queue, procession;列車=れっしゃ=train;列島=れっとう=chain of islands;一列=いちれつ=one row
露|ロ|dew, exposed|Drops like rain along the route: dew.|ROW through dew. It shares ろ with 路.|ろう,つゆ|露=つゆ=dew=ろ,あらわ;露天風呂=ろてんぶろ=open-air bath;暴露=ばくろ=exposure
沖|チュウ|open sea, offshore|Out in the middle of the water: the open sea.|CHEW on it offshore. It shares ちゅう with 中.|おき,おきつ,ちゅうする,わく|沖=おき=open sea;沖縄=おきなわ=Okinawa;沖積=ちゅうせき=alluvial (geology)
緩|カン|loose, slack|One friend lets go of the thread: it hangs loose.|A loose CAN. It shares かん with 官.|ゆる,ゆるい,ゆるやか,ゆるむ,ゆるめる|緩い=ゆるい=loose=ぬるい,ぬくい;緩やか=ゆるやか=gentle, gradual;緩和=かんわ=easing, relaxation
需|ジュ|demand, need|Rain drips off your beard: you need an umbrella.|JUice in demand. It shares じゅ with 受.||需要=じゅよう=demand;必需品=ひつじゅひん=necessity
骨|コツ|bone|A joint with flesh below it: a bone.|He COATS the bone. COTS-oo: こつ.|ほね|骨=ほね=bone=こつ;骨折=こっせつ=broken bone;骨格=こっかく=skeleton, build
射|シャ|shoot|Move your body an inch and shoot.|SHAdes on, shoot! It shares しゃ with 社.|い,いる,さ,さす,う,うつ|注射=ちゅうしゃ=injection;射る=いる=to shoot (an arrow);反射=はんしゃ=reflection;発射=はっしゃ=launch, firing
傾|ケイ|lean, incline|A person tips their head over a spoon: they lean.|The CAKE leans. It shares けい with 計.|かたむ,かたむく,かたむける,かたぶ,かたぶく,かた,かたげる,かし,かしげる|傾く=かたむく=to lean=かたぶく,かぶく;傾向=けいこう=tendency;傾斜=けいしゃ=slope
巻|カン|roll, volume|Rolled up round itself: a scroll, a volume.|Roll the CAN. It shares かん with 官.|けん,ま,まく,まき|巻く=まく=to roll, to wind;巻き込む=まきこむ=to drag in;一巻=いっかん=volume one=ひとまき,いちまき;圧巻=あっかん=highlight, the best part
購|コウ|purchase|Shells for a whole framework: a big purchase.|I purchase a COat. It shares こう with 講.||購入=こうにゅう=purchase;購読=こうどく=subscription;購買=こうばい=buying
揮|キ|wield, command|One hand moves the whole army.|The KEY to command. It shares き with 機.|ふる,ふるう|指揮者=しきしゃ=conductor (music);発揮=はっき=showing (one's ability);指揮=しき=command
君|クン|you, lord|A hand on a staff and a mouth giving orders: the lord. "You there!"|COON! You there! It shares くん with 訓.|きみ,ぎみ|君=きみ=you (familiar)=くん,ぎみ,きんじ;君主=くんしゅ=monarch;諸君=しょくん=gentlemen, everyone
燃|ネン|burn|Fire is true to its nature: it burns.|NEN: it burns in NINe seconds. It shares ねん with 然.|も,もえる,もやす,もす|燃える=もえる=to burn;燃料=ねんりょう=fuel;燃やす=もやす=to burn something=もす
充|ジュウ|fill, allot|The lid only just closes over your private things: full.|JUIce fills it. It shares じゅう with 十.|あ,あてる,み,みたす|充実=じゅうじつ=fullness, being fulfilling;充電=じゅうでん=charging (a battery);充分=じゅうぶん=enough
駐|チュウ|stop, station|The master stops his horse and stays.|CHEW while parked. It shares ちゅう with 注.||駐車場=ちゅうしゃじょう=car park;駐車=ちゅうしゃ=parking;駐在=ちゅうざい=being stationed
貢|コウ|tribute|Crafted things and shells, brought to the king: tribute.|I give my COat. It shares こう with 工.|く,みつ,みつぐ|貢ぐ=みつぐ=to give money to (a lover);年貢=ねんぐ=land tax (old)
鹿|しか|deer|A deer with antlers, a big eye and four quick legs.|SHE CArried a deer. し, か.|ろく,か|鹿=しか=deer=かせぎ,か,ろく,しし,かのしし;鹿児島=かごしま=Kagoshima
弱|ジャク|weak|Two bows covered in ice: they are weak and may snap.|JACK is weak: じゃく.|よわ,よわい,よわる,よわまる,よわめる|弱い=よわい=weak;弱点=じゃくてん=weak point;弱まる=よわまる=to weaken
却|キャク|on the contrary, retreat|You kneel, then leave: a retreat.|KICK YAKs back. It shares きゃく with 客.|かえ,かえって,しりぞ,しりぞく,しりぞける|却って=かえって=on the contrary;冷却=れいきゃく=cooling;売却=ばいきゃく=selling off;返却=へんきゃく=returning (something borrowed)
端|タン|edge, tip|You stand on the mountain's edge, beard blowing.|A TAN at the edges. It shares たん with 短.|はし,は,はた,ばた,はな|端=はし=edge, end=そば,そく,はた,はじ,はな,はした,つま,たん;極端=きょくたん=extreme;先端=せんたん=tip, cutting edge;中途半端=ちゅうとはんぱ=half-done
折|セツ|fold, break|A hand with an axe: the branch is broken.|SETS of folds. It shares せつ with 接.|しゃく,お,おる,おり,おれる|折る=おる=to fold, to break;折り紙=おりがみ=origami;挫折=ざせつ=setback, failure;右折=うせつ=right turn
獲|カク|catch, seize|In the grass the beast seizes a small bird before your right hand can.|I seize the CACtus. It shares かく with 格.|え,える|獲得=かくとく=acquisition, winning;獲物=えもの=prey, catch;獲る=とる=to catch (game or fish)=える
郡|グン|county|The land around the lord's town wall: a county.|A GUN in every county. It shares ぐん with 軍.|こおり|郡=ぐん=county, district=こおり;郡部=ぐんぶ=rural districts
併|ヘイ|join, together|Two people yoked between posts: joined together.|HEY, join us. It shares へい with 並.|あわ,あわせる|合併=がっぺい=merger;併せる=あわせる=to put together;併用=へいよう=using together
徹|テツ|penetrate, go through|Step by step, raising and striking, you go right through.|TETSuo goes through. It shares てつ with 撤.||徹夜=てつや=staying up all night;徹底的=てっていてき=thorough`,
    `
貴|キ|precious, noble|One shell kept in the middle: precious.|A precious KEY. It shares き with 期.|たっと,たっとい,とうと,とうとい,たっとぶ,とうとぶ|貴重=きちょう=precious;貴族=きぞく=nobility;貴社=きしゃ=your company (polite)
埼|さい|cape (in Saitama)|Earth with a strange shape: a cape.|I SIGH on the cape. It shares さい with 最.|き,さき,みさき|埼玉県=さいたまけん=Saitama Prefecture
衝|ショウ|collide|A heavy load in the middle of the road: you collide with it.|SHOW me the crash. It shares しょう with 障.|つ,つく|衝突=しょうとつ=collision;衝動=しょうどう=impulse
焦|ショウ|scorch, be impatient|A small bird over the fire: scorched. The cook was too impatient.|SHOW the scorch mark. It shares しょう with 小.|こ,こげる,こがす,こがれる,あせ,あせる,じ,じれる,じらす|焦る=あせる=to be impatient;焦点=しょうてん=focus;焦げる=こげる=to get burnt
奪|ダツ|snatch, rob|A big hand comes within an inch and snatches the small bird.|DATS mine! DATS-oo: だつ.|うば,うばう|奪う=うばう=to snatch, to rob;奪回=だっかい=recapture;争奪=そうだつ=struggle for possession
雇|コ|employ|A small bird at the door sings for its keep: it is employed.|I employ a COmic. It shares こ with 戸.|やと,やとう|雇う=やとう=to employ;雇用=こよう=employment;解雇=かいこ=dismissal
災|サイ|disaster|Flood above and fire below: a disaster.|SIGH, a disaster. It shares さい with 裁.|わざわ,わざわい|災害=さいがい=disaster;火災=かさい=fire;災い=わざわい=misfortune;防災=ぼうさい=disaster prevention
浦|うら|inlet, bay|Water next to the garden patch: a small inlet.|OO, RAre inlet! う, ら.|ほ|浦=うら=inlet, bay
暮|ボ|dusk, live|The big sun sinks into the grass, one sun after another: dusk.|BOats at dusk. It shares ぼ with 募.|く,くれる,くらす|暮らす=くらす=to live;暮れる=くれる=to get dark, to end (day or year);夕暮れ=ゆうぐれ=dusk;お歳暮=おせいぼ=year-end gift
析|セキ|analyse|An axe splits the tree so you can see inside: analysis.|SECKs to analyse. It shares せき with 積.||分析=ぶんせき=analysis;解析=かいせき=analysis (of data)
焼|ショウ|burn, bake|Fire inside a heap of earth: a kiln, for baking.|SHOW me the burn. It shares しょう with 小.|や,やく,やき,やける|焼く=やく=to grill, to bake;焼き鳥=やきとり=grilled chicken skewers;夕焼け=ゆうやけ=sunset glow;燃焼=ねんしょう=combustion
譲|ジョウ|hand over, yield|With kind words you hand over your bulging robe.|JOE yields. It shares じょう with 場.|ゆず,ゆずる|譲る=ゆずる=to hand over, to give up (a seat);譲歩=じょうほ=concession
称|ショウ|name, title|Even a small, bent stalk of grain has a name.|SHOW me your title. It shares しょう with 小.|たた,たたえる,とな,となえる,あ,あげる,かな,かなう,はか,はかり,はかる,ほめ,ほめる|名称=めいしょう=name;称する=しょうする=to call oneself;愛称=あいしょう=nickname
樹|ジュ|tree (standing)|A tree beside a drum: it grows an inch at each beat.|JUicy fruit on the tree. It shares じゅ with 受.|き|樹木=じゅもく=trees;果樹園=かじゅえん=orchard
挑|チョウ|challenge|A raised hand is an omen: I challenge you.|A CHOsen challenge. It shares ちょう with 長.|いど,いどむ|挑戦=ちょうせん=challenge;挑む=いどむ=to challenge
臓|ゾウ|internal organ|Flesh hidden in the store of your body: an organ.|A ZOmbie's organs. It shares ぞう with 蔵.|はらわた|心臓=しんぞう=heart;内臓=ないぞう=internal organs;臓器=ぞうき=organ
律|リツ|law, rhythm|Steps written down with a brush: the law.|RITZ law. RITS-oo: りつ.|りち,れつ|法律=ほうりつ=law;規律=きりつ=discipline;一律=いちりつ=uniform, across the board
紛|フン|get confused, distract|A thread divides into many, and you mix them up.|FUN and confusion. It shares ふん with 粉.|まぎ,まぎれる,まぎれ,まぎらす,まぎらわす,まぎらわしい|紛失=ふんしつ=losing (something);紛れる=まぎれる=to get mixed up;紛争=ふんそう=dispute, conflict
至|シ|arrive, reach|An arrow comes down and sticks in the earth: it has arrived.|SHE arrives. It shares し with 四.|いた,いたる|至る=いたる=to reach, to lead to;至急=しきゅう=urgently;夏至=げし=summer solstice
宗|シュウ|religion, sect|An altar shown under a roof: religion.|Take off your SHOES in the temple. It shares しゅう with 週.|そう,むね|宗教=しゅうきょう=religion;改宗=かいしゅう=religious conversion
促|ソク|urge, prompt|A person at your leg, pushing you on: urging.|Pull up your SOCK! It shares そく with 足.|うなが,うながす|促す=うながす=to urge;促進=そくしん=promotion, acceleration
慎|シン|prudent|A heart true to itself is careful.|Careful of your SHIN. It shares しん with 真.|つつし,つつしむ,つつ,つつましい,つつしみ|慎重=しんちょう=careful, prudent;慎む=つつしむ=to refrain, to be careful
控|コウ|hold back, waiting|A hand held up to the sky: hold back!|Hold back your COat. It shares こう with 港.|ひか,ひかえる,ひかえ|控える=ひかえる=to refrain from;控除=こうじょ=deduction;控え室=ひかえしつ=waiting room
贈|ゾウ|give, present|Shells handed down from your ancestors: a gift.|A ZOo as a gift. It shares ぞう with 増.|そう,おく,おくる|贈り物=おくりもの=gift;贈る=おくる=to give (a present);贈呈=ぞうてい=presentation (of a gift)
握|アク|grip|A hand arrives under the roof and grips the rail.|ACK! What a grip. It shares あく with 悪.|にぎ,にぎる|握手=あくしゅ=handshake;握る=にぎる=to grip;把握=はあく=grasp, understanding
照|ショウ|shine on, compare|The shining sun, and fire below: everything is lit up.|SHOW a light. It shares しょう with 昭.|て,てる,てらす,てれる|照明=しょうめい=lighting;照らす=てらす=to light up;対照=たいしょう=contrast;照れる=てれる=to feel shy
宙|チュウ|space, mid-air|The roof over everything, and the reason for it: space.|CHEW gum floating in mid-air. It shares ちゅう with 注.||宙返り=ちゅうがえり=somersault;宇宙船=うちゅうせん=spaceship
酒|シュ|alcohol, sake|The water in a wine jar: alcohol.|SHOO, no sake for you. It shares しゅ with 取.|さけ,さか|お酒=おさけ=alcohol, sake=ごしゅ;日本酒=にほんしゅ=sake;飲酒=いんしゅ=drinking alcohol=おんじゅ,おんしゅ
俊|シュン|talented, swift|A person who keeps private how those slow feet became so swift.|You SHUN the swift one. It shares しゅん with 瞬.||俊敏=しゅんびん=quick, agile;俊足=しゅんそく=fast runner
銭|セン|small change, coin|Metal beaten as thin as spears: coins.|A few CENts. It shares せん with 線.|ぜん,ぜに,すき|銭湯=せんとう=public bath;金銭=きんせん=money;小銭=こぜに=small change`,
    `
渋|ジュウ|bitter, reluctant|The water stops and splutters: it is reluctant.|Bitter JUIce. It shares じゅう with 汁.|しゅう,しぶ,しぶい,しぶる|渋滞=じゅうたい=traffic jam;渋い=しぶい=bitter, tasteful;渋々=しぶしぶ=reluctantly
群|グン|group, flock|The lord of the sheep, and his flock.|A flock of GUNs. It shares ぐん with 軍.|む,むれる,むれ,むら,むらがる|群れ=むれ=flock, group;群衆=ぐんしゅう=crowd=ぐんしゅ,ぐんじゅ;抜群=ばつぐん=outstanding=ばっくん
銃|ジュウ|gun|Metal filled with powder: a gun.|A gun full of JUIce. It shares じゅう with 充.|つつ|銃=じゅう=gun;拳銃=けんじゅう=pistol;銃声=じゅうせい=gunshot
秒|ビョウ|second (of time)|A few grains fall in the glass: a second.|One second, B, YO! It shares びょう with 病.||一秒=いちびょう=one second;秒針=びょうしん=second hand
操|ソウ|operate, handle|A hand reaches for goods in the tree with a long pole: you operate it.|SO easy to operate. It shares そう with 総.|さん,みさお,あやつ,あやつる|体操=たいそう=gymnastics;操作=そうさ=operation, handling;操る=あやつる=to manipulate
奥|オウ|inner part, wife|The rice is kept in a big frame deep inside the house.|OH, deep inside. It shares おう with 央.|おく,おくまる,くま|奥=おく=inner part, back;奥さん=おくさん=(someone's) wife;奥様=おくさま=(someone's) wife (polite)
診|シン|examine (a patient)|A few words under the roof, and a look at three hairs: a doctor's examination.|Examine my SHIN. It shares しん with 身.|み,みる|診察室=しんさつしつ=consulting room;診断=しんだん=diagnosis;診る=みる=to examine (a patient)
詰|キツ|pack, press|Words of good luck, packed into one card.|KEEp it TSUper packed: きつ. It shares きつ with 喫.|きち,つ,つめる,つめ,づ,づめ,つまる,つむ|詰める=つめる=to pack;詰まる=つまる=to be blocked, to be packed;詰問=きつもん=cross-examination;缶詰=かんづめ=tinned food
託|タク|entrust|Words as light as a blade of grass, but you entrust them to me.|TACKle what I entrust. It shares たく with 宅.|かこつ,かこつける,かこ|託す=たくす=to entrust;委託=いたく=consignment, entrusting;託児所=たくじしょ=day nursery
侵|シン|invade|A person's hand creeps under the cover: an invasion.|They invade my SHIN. It shares しん with 浸.|おか,おかす|侵入=しんにゅう=invasion, trespass;侵す=おかす=to invade;侵略=しんりゃく=invasion, aggression
括|カツ|bundle, lump together|A hand ties up every wagging tongue in one bundle.|CATS in a bundle. It shares かつ with 活.|くく,くくる|一括=いっかつ=all together, lump;括弧=かっこ=brackets
掛|か|hang|A hand hangs the divining rod over two heaps of earth.|Hang the CAr keys. This is its Japanese reading.|かい,けい,かける,かけ,が,がけ,かかる,がかる,かかり,がかり|掛ける=かける=to hang, to put on, to multiply;掛かる=かかる=to take (time or money), to hang;心掛ける=こころがける=to try to, to bear in mind
双|ソウ|pair, both|Two right hands: a pair.|SO, a pair. It shares そう with 総.|ふた,たぐい,ならぶ,ふたつ|双子=ふたご=twins=そうし;双方=そうほう=both sides;双眼鏡=そうがんきょう=binoculars
孝|コウ|filial piety|A child carries the old parent on their back: a good son or daughter.|Give Father your COat. It shares こう with 考.|きょう|親孝行=おやこうこう=being good to one's parents;孝行=こうこう=filial piety
到|トウ|arrive|It arrives as sharp as a knife: right on time.|Arrive on tipTOE. It shares とう with 倒.|いた,いたる|到着=とうちゃく=arrival;到底=とうてい=(not) possibly;殺到=さっとう=rush, flood
駆|ク|gallop, drive|A horse galloping across the district.|A COOl gallop. It shares く with 区.|か,かける,かる|駆ける=かける=to run, to gallop;先駆者=せんくしゃ=pioneer;駆使=くし=making full use of
透|トウ|transparent|You excel so clearly that the road ahead is transparent.|I see my TOE through it. It shares とう with 到.|す,すく,すかす,すける,とうる,とうす|透明=とうめい=transparent;透き通る=すきとおる=to be see-through;透ける=すける=to be see-through
壁|ヘキ|wall|Under the roof, spicy earth in every gap: a wall.|HECK, a wall! HECK-ee: へき.|かべ|壁=かべ=wall=へき;壁画=へきが=mural;壁紙=かべがみ=wallpaper
稲|トウ|rice plant|Grain picked by hand in former days: rice plants.|A rice field up to my TOES. It shares とう with 冬.|て,いね,いな|稲=いね=rice plant;稲妻=いなずま=lightning=いなづま;水稲=すいとう=paddy rice
仮|カ|temporary, supposed|A person leaning against you, just for now.|A temporary CAr. It shares か with 化.|け,かり|仮名=かな=kana=かめい,かりな,けみょう;仮定=かてい=assumption;仮に=かりに=supposing that;平仮名=ひらがな=hiragana;片仮名=かたかな=katakana
裂|レツ|split, tear|A row of cuts down the robe: it tears.|He LETS it tear. It shares れつ with 列.|さ,さく,さける,ぎ,ぎれ|破裂=はれつ=bursting;分裂=ぶんれつ=split, division;裂く=さく=to tear
敏|ビン|alert, quick|They answer every strike at once: quick.|A quick BEAN: びん.|さとい|敏感=びんかん=sensitive;過敏=かびん=over-sensitive
屯|トン|barracks|A sprout pushing up through hard ground: soldiers dug in at barracks.|A TON of soldiers. It shares とん with 豚.|たむろ|駐屯=ちゅうとん=being stationed (troops);駐屯地=ちゅうとんち=garrison
純|ジュン|pure|Plain thread, the only sort in the barracks: pure.|Pure as JUNe. It shares じゅん with 順.||単純=たんじゅん=simple;純粋=じゅんすい=pure;純情=じゅんじょう=pure-hearted
是|ゼ|right, correct|Foot planted firmly under the sun: this is right.|ZEbras are right. ぜ.|し,これ,この,ここ|是非とも=ぜひとも=by all means;是正=ぜせい=correction
排|ハイ|push out, exclude|A hand pushes out what is wrong.|HIGH time to push it out. It shares はい with 廃.||排除=はいじょ=exclusion;排気ガス=はいきガス=exhaust fumes;排水=はいすい=drainage
裕|ユウ|plenty, well off|A coat as roomy as a valley: well off.|YOU are well off. It shares ゆう with 友.||裕福=ゆうふく=wealthy;富裕=ふゆう=wealthy, affluent
堅|ケン|firm, solid|The retainer's right hand packs down the earth until it is solid.|KEN is firm. It shares けん with 県.|かた,かたい,がた,がたい|堅い=かたい=firm, solid;堅実=けんじつ=steady, reliable;中堅=ちゅうけん=mainstay, mid-level
芝|しば|lawn|Grass with a path winding through: a lawn.|SHE BArbecues on the lawn. し, ば.|し|芝生=しばふ=lawn;芝居=しばい=play, acting
綱|コウ|rope|Thread strong enough to pull you up the ridge: a rope.|Tie my COat with rope. It shares こう with 鋼.|つな|綱=つな=rope=こう;綱引き=つなひき=tug of war;要綱=ようこう=outline, guidelines`,
    `
典|テン|code, classic|Old tunes kept on an eight-legged stand: classics.|TEN classics. It shares てん with 店.|でん|辞典=じてん=dictionary=ことばてん;古典=こてん=classics;典型=てんけい=typical example;百科事典=ひゃっかじてん=encyclopaedia
賀|ガ|congratulate|You add shells to the envelope: congratulations.|A GArland of congratulations. It shares が with 画.||年賀=ねんが=New Year's greetings;祝賀=しゅくが=celebration;賀正=がしょう=Happy New Year=がせい
扱|あつか|handle, treat|A hand reaches out to handle it.|AT Sue's CAr wash they handle it well. あつか.|そう,きゅう,あつかい,あつかう,あつかる,こ,こく|扱う=あつかう=to handle, to treat;取り扱い=とりあつかい=handling;取り扱う=とりあつかう=to deal with
顧|コ|look back, client|The one you employ turns their head to look back at you.|A COmic looks back. It shares こ with 雇.|かえり,かえりみる|顧客=こきゃく=client=こかく;回顧=かいこ=looking back;顧みる=かえりみる=to look back on;顧問=こもん=adviser
看|カン|watch over|A hand held over the eye, to see better: watching over.|Watch the CAN. It shares かん with 監.|み,みる|看護=かんご=nursing;看病=かんびょう=nursing the sick;看板娘=かんばんむすめ=girl who draws customers
訟|ショウ|lawsuit|Words said in public: a lawsuit.|SHOW up in court. It shares しょう with 松.||訴訟する=そしょうする=to sue;刑事訴訟=けいじそしょう=criminal proceedings
戒|カイ|admonish, guard against|Two hands grip the spear: a warning.|A KItE of warning. It shares かい with 械.|いまし,いましめる|警戒=けいかい=caution, vigilance;戒める=いましめる=to admonish;戒律=かいりつ=religious precepts
祉|シ|welfare, happiness|You stop at the altar, and good things come.|SHE brings welfare. It shares し with 止.||福祉=ふくし=welfare=ふくち;社会福祉=しゃかいふくし=social welfare
誉|ヨ|honour|Words of praise that throw sparks in all directions: honour.|YO, Your Honour. It shares よ with 与.|ほま,ほまれ,ほ,ほめる|名誉=めいよ=honour;誉れ=ほまれ=honour, glory;栄誉=えいよ=honour, distinction
奏|ソウ|play music|Three bows stroke the strings and it sounds like heaven.|SO, play! It shares そう with 総.|かな,かなでる|演奏=えんそう=musical performance;奏でる=かなでる=to play (music);伴奏=ばんそう=accompaniment
勧|カン|recommend|The heron flaps with all its power: "Try this!"|I recommend the CAN. It shares かん with 観.|けん,すす,すすめる|勧める=すすめる=to recommend;勧告=かんこく=recommendation, advice
騒|ソウ|noisy, fuss|An insect bites the horse, a hand slaps it: what a fuss.|SO noisy. It shares そう with 総.|さわ,さわぐ,うれい,さわがしい|騒ぐ=さわぐ=to make noise;騒音=そうおん=noise;騒がしい=さわがしい=noisy;大騒ぎ=おおさわぎ=uproar
翌|ヨク|the following (day)|Wings folded, it stands till the following day.|YOKe up the next day. It shares よく with 浴.||翌日=よくじつ=the next day;翌朝=よくあさ=the next morning=よくちょう;翌年=よくねん=the next year=よくとし
伐|バツ|fell, cut down|A person with a spear: something is cut down.|BATS cut down. BATS-oo: ばつ.|はつ,か,ぼち,き,きる,そむ,そむく,う,うつ|伐採=ばっさい=felling (trees);殺伐=さつばつ=bleak, brutal
閥|バツ|clique, faction|They cut down everyone who comes to the gate: a clique.|BATS in a clique. It shares ばつ with 伐.||派閥=はばつ=faction;財閥=ざいばつ=industrial conglomerate
甲|コウ|armour, first (of a series)|A turtle's shell, with its tail showing: armour.|My COat is armour. It shares こう with 工.|かん,きのえ|甲板=かんぱん=deck (of a ship)=こうはん,こういた;甲羅=こうら=shell (of a turtle or crab);手の甲=てのこう=back of the hand
快|カイ|pleasant|The heart breaks open its box: how pleasant.|A pleasant KItE flight. It shares かい with 会.|こころよ,こころよい|快適さ=かいてきさ=comfort;愉快=ゆかい=pleasant, fun;快い=こころよい=pleasant;快速=かいそく=rapid (train)
縄|ジョウ|rope, cord|Thread strong enough to hang two baskets from a hook: rope.|JOE's rope. It shares じょう with 場.|なわ,ただ,ただす|縄=なわ=rope;縄文時代=じょうもんじだい=Jomon period;縄跳び=なわとび=skipping rope
郷|キョウ|home village|A thread of memory leads to a bowl of grain inside the old wall: home.|KYOto is home. It shares きょう with 響.|ごう,さと|故郷=ふるさと=home town=こきょう,きゅうり;郷土=きょうど=one's native place;郷里=きょうり=home town
敬|ケイ|respect|A phrase on the grass that strikes home: respect.|Respect the CAKE. It shares けい with 警.|きょう,うやま,うやまう|尊敬=そんけい=respect;敬語=けいご=honorific language;敬う=うやまう=to respect;敬意=けいい=respect
揺|ヨウ|shake, sway|A hand and a claw shake the pot.|YO-YOs sway. It shares よう with 曜.|ゆ,ゆれる,ゆる,ゆらぐ,ゆるぐ,ゆする,ゆさぶる,ゆすぶる,うご,うごく|揺れる=ゆれる=to shake, to sway;動揺=どうよう=agitation;揺らす=ゆらす=to rock, to shake
免|メン|exempt, avoid|A rabbit running off with its tail in the air: it got away.|MEN exempt. It shares めん with 面.|まぬか,まぬかれる,まぬが,まぬがれる|免税=めんぜい=tax-free;免許証=めんきょしょう=driving licence;御免=ごめん=sorry;免れる=まぬがれる=to escape, to be exempt from=まぬかれる
既|キ|already|The bowl is there, but they have turned away: they have already eaten.|The KEY is already in. It shares き with 期.|すで,すでに|既に=すでに=already=すんでに;既婚=きこん=married;既製品=きせいひん=ready-made goods
薦|セン|recommend|The deer bird points out the best grass: a recommendation.|CENts to recommend it. It shares せん with 選.|すす,すすめる|推薦状=すいせんじょう=letter of recommendation;薦める=すすめる=to recommend
悩|ノウ|worry, be troubled|Heart and head both throwing sparks: troubled.|NO, don't worry. It shares のう with 脳.|なや,なやむ,なやます,なやましい,なやみ|悩む=なやむ=to worry;悩み=なやみ=worry, trouble;苦悩=くのう=anguish
華|カ|splendid, flower|Blossom upon blossom: splendid.|A splendid CAr. It shares か with 花.|け,はな|豪華=ごうか=luxurious;華やか=はなやか=gorgeous, colourful;中華料理=ちゅうかりょうり=Chinese food;繁華街=はんかがい=busy shopping area
卸|おろし|wholesale, unload|At noon the horses stop and kneel to be unloaded.|OH, ROw SHEs of boxes! Three beats: お, ろ, し.|しゃ,おろ,おろす|卸売り=おろしうり=wholesale;卸す=おろす=to sell wholesale
御|ゴ|honourable (polite prefix)|Step up politely and help the guest unload.|GO politely. It shares ご with 語.|ぎょ,おん,お,み|御飯=ごはん=meal, cooked rice=おんいい,おまんま;御中=おんちゅう=Messrs (on envelopes)=おなか;制御=せいぎょ=control
範|ハン|example, scope|A bamboo car with a mould curled up inside: an example to copy.|HAN sets an example. It shares はん with 版.||規範=きはん=norm, standard;広範囲=こうはんい=wide range;範=はん=example
隠|イン|hide|Behind the hill, one hand over the other, over your heart: hidden.|Hidden in the INN. It shares いん with 院.|おん,かく,かくす,かくし,かくれる,かか,かかす,よ,よる|隠す=かくす=to hide something;隠れる=かくれる=to hide;隠居=いんきょ=retirement
徳|トク|virtue|Step by step, ten good deeds caught in the heart's net: virtue.|TALK of virtue. It shares とく with 得.||道徳=どうとく=morality;美徳=びとく=virtue;徳=とく=virtue`,
    `
皮|ヒ|skin, leather|A hide pulled off with a hand: skin.|HE has thick skin. It shares ひ with 彼.|かわ|皮=かわ=skin, peel;皮肉=ひにく=irony, sarcasm;皮膚=ひふ=skin
哲|テツ|philosophy|Folded words from a wise mouth: philosophy.|TETSuo the philosopher. It shares てつ with 鉄.|さとい,あきらか|哲学=てつがく=philosophy;哲学者=てつがくしゃ=philosopher
漁|ギョ|fishing|Water and fish: fishing.|A GYOza stall by the harbour. It shares ぎょ with 魚.|りょう,あさ,あさる|漁業=ぎょぎょう=fishing industry;漁師=りょうし=fisherman;漁船=ぎょせん=fishing boat
杉|すぎ|cedar|A tree with leaves as fine as hairs: a cedar.|SUE's a GEEk for cedars. す, ぎ.|さん|杉=すぎ=cedar;杉並木=すぎなみき=avenue of cedars
釈|シャク|explain|Each grain measured with a ruler and explained.|Explain the SHACK: しゃく.|せき,とく,す,すてる,ゆる,ゆるす|解釈=かいしゃく=interpretation;注釈=ちゅうしゃく=annotation;会釈=えしゃく=slight bow, nod
己|コ|self|A thread curled round itself: the self.|My self is a COmic. It shares こ with 古.|き,おのれ,つちのと,な|自己=じこ=self;己=おのれ=oneself=おれ,おらあ,おり,き,つちのと,うぬ,おら,うら,おどれ,おんどれ,な,おの,おぬ;利己的=りこてき=selfish
荒|コウ|wild, rough|Grass gone, river running loose: a wild place.|A rough COat. It shares こう with 広.|あ,あらす,あれる,あら,あらい,すさ,すさぶ,すさむ,あらし|荒い=あらい=rough;荒れる=あれる=to be rough, to be stormy;荒廃=こうはい=ruin
貯|チョ|save, store|Shells nailed up under the roof: savings.|CHOke off spending and save. It shares ちょ with 著.|た,ためる,たくわ,たくわえる|貯金=ちょきん=savings;貯める=ためる=to save;貯蔵=ちょぞう=storage
硬|コウ|hard, stiff|Stone, tapped again and again: hard.|A stiff COat. It shares こう with 更.|かた,かたい|硬い=かたい=hard;硬直=こうちょく=stiffening;強硬=きょうこう=hard-line
妥|ダ|settle, appropriate|A gentle hand on the woman's shoulder: it is settled.|DArling, let's settle. It shares だ with 打.||妥当=だとう=appropriate, valid;妥協する=だきょうする=to compromise
威|イ|authority, threaten|The woman under the spear has authority.|EEls with authority. It shares い with 医.|おど,おどす,おどし,おどかす|威張る=いばる=to act big=えばる;権威=けんい=authority;威力=いりょく=power
豪|ゴウ|grand, powerful|A tall house with its own wild pigs: grand.|GO big! It shares ごう with 号.|えら,えらい|豪華な=ごうかな=luxurious;豪雨=ごうう=torrential rain;富豪=ふごう=very rich person
熊|くま|bear|Able, on four paws as hot as fire: a bear.|COOl MAma bear. く, ま.|ゆう|熊=くま=bear;白熊=しろくま=polar bear=はぐま
滞|タイ|stagnate, stay|Water held in by a belt: it stands still.|TIEd up and stuck. It shares たい with 帯.|てい,とどこお,とどこおる|滞在=たいざい=stay;滞る=とどこおる=to be delayed, to fall behind;停滞=ていたい=stagnation
微|ビ|minute, slight|One step on a mountain, one tap on a table: a slight thing.|A minute BEE. It shares び with 美.|かす,かすか|微妙=びみょう=subtle, doubtful=びみょー,みみょう;微笑=びしょう=smile;微熱=びねつ=slight fever
隆|リュウ|rise, prosper|Life climbs the hill on slow feet: it prospers.|YOU rise: りゅう. It shares りゅう with 流.||隆盛=りゅうせい=prosperity;隆起=りゅうき=rising ground, bulge
埋|マイ|bury|Earth over a whole village: buried.|MY treasure is buried. It shares まい with 枚.|う,うめる,うまる,うもれる,うず,うずめる,うずまる,い,いける|埋める=うめる=to bury, to fill in=うずめる;埋葬=まいそう=burial;埋まる=うまる=to be buried=うずまる
症|ショウ|symptom|On the sickbed, the doctor looks for the correct sign.|SHOW me your symptoms. It shares しょう with 正.||症状=しょうじょう=symptom;重症=じゅうしょう=serious illness;炎症=えんしょう=inflammation
斬|ザン|behead, slash|A car with an axe on it: heads will fall.|ZANy axe-man. It shares ざん with 残.|さん,せん,ぜん,き,きる|斬る=きる=to slash (with a sword);斬新=ざんしん=novel, original
暫|ザン|for a while|The day is cut in two: only for a while.|ZANy for a while. It shares ざん with 斬.|しばら,しばらく|暫定=ざんてい=provisional;暫く=しばらく=for a while
忠|チュウ|loyal|Your heart is in the middle, never to one side: loyal.|CHEW loyally. It shares ちゅう with 中.||忠告=ちゅうこく=advice, warning;忠実=ちゅうじつ=faithful=まめ
肝|カン|liver, courage|Flesh hung over a pole: liver.|A CAN of liver. It shares かん with 刊.|きも|肝心=かんじん=essential;肝臓=かんぞう=liver;肝=きも=liver, courage=たん
柱|チュウ|pillar|The master tree that holds up the house: a pillar.|CHEW the pillar. It shares ちゅう with 注.|はしら|柱=はしら=pillar=ちゅう,じ,じゅう;電柱=でんちゅう=telephone pole
喚|カン|cry out, summon|A person in a window, mouth open: they cry out.|A CAN can't cry out. It shares かん with 換.|わめ,わめく|召喚=しょうかん=summons;喚起=かんき=arousing, awakening
沿|エン|run alongside|You follow the water down the gully.|Along to the END. It shares えん with 延.|そ,そう,ぞ,ぞい|沿う=そう=to run along;沿岸=えんがん=coast;沿線=えんせん=along a railway line
妙|ミョウ|strange, exquisite|Only a few women know: strange.|ME? YO, how strange: みょう.|びょう,たえ|妙=みょう=strange, odd;巧妙=こうみょう=clever, skilful
唱|ショウ|chant, advocate|A mouth chanting from one sun to the next.|SHOW us your song. It shares しょう with 小.|とな,となえる|合唱=がっしょう=chorus;唱える=となえる=to chant, to advocate;提唱=ていしょう=advocacy
索|サク|search, rope|Ten hands feel under the cover for a thread: a search.|A SACK to search. It shares さく with 作.||検索=けんさく=search (online);探索=たんさく=exploration;索引=さくいん=index
誠|セイ|sincerity|Words that become deeds: sincerity.|SAY it sincerely. It shares せい with 成.|まこと|誠実=せいじつ=sincere;誠意=せいい=sincerity;誠に=まことに=truly=しんに
襲|シュウ|attack, inherit|A dragon under a robe: a surprise attack.|It attacks my SHOE. It shares しゅう with 週.|おそ,おそう,かさ,かさね|襲う=おそう=to attack;襲撃=しゅうげき=raid;世襲=せしゅう=hereditary`,
    `
筆|ヒツ|writing brush|A bamboo handle and a hand: a writing brush.|It HITS the paper. It shares ひつ with 必.|ふで|鉛筆=えんぴつ=pencil;筆記=ひっき=note-taking;筆=ふで=writing brush=ひつ;筆者=ひっしゃ=writer
吹|スイ|blow|A mouth opened wide, as if to yawn: it blows.|SWEEt wind. It shares すい with 水.|ふ,ふく|吹く=ふく=to blow;吹奏楽=すいそうがく=wind music;吹雪=ふぶき=snowstorm
懇|コン|cordial, earnest|Even a stubborn cat has a warm heart: cordial.|A cordial CONman. It shares こん with 根.|ねんご,ねんごろ|懇談会=こんだんかい=informal meeting;懇切=こんせつ=kind, thorough
俳|ハイ|haiku, actor|A person who is not what they seem: an actor.|HIGH marks for the actor. It shares はい with 排.||俳優=はいゆう=actor;俳句=はいく=haiku
童|ドウ|child|Standing about in the village: the children.|A child with DOUGH. It shares どう with 動.|わらべ|童話=どうわ=children's story;童謡=どうよう=nursery rhyme
柄|ヘイ|handle, pattern|Three pieces of wood: a handle.|HEY, grab the handle. It shares へい with 並.|がら,え,つか|柄=がら=pattern, build=え,つか,から;人柄=ひとがら=personality;事柄=ことがら=matter;横柄=おうへい=arrogant
麻|マ|hemp, numb|Plants like a small grove, drying in the shelter: hemp.|MAma grows hemp. It shares ま with 磨.|まあ,あさ|麻薬=まやく=drugs, narcotics;麻=あさ=hemp, linen=お;麻酔=ますい=anaesthetic
封|フウ|seal, close up|Earth pressed on earth, an inch thick: sealed.|FOOL-proof seal. It shares ふう with 風.|ほう|封筒=ふうとう=envelope;封=ふう=seal;封鎖=ふうさ=blockade;封建=ほうけん=feudal
凶|キョウ|evil, bad luck|You open the box and find a cross: bad luck.|Bad luck in KYOto. It shares きょう with 胸.||凶悪=きょうあく=vicious;凶器=きょうき=(murder) weapon;凶作=きょうさく=bad harvest
胸|キョウ|chest, breast|Flesh wrapped round your misfortune: the chest.|A chest from KYOto. It shares きょう with 凶.|むね,むな|胸=むね=chest=むな;度胸=どきょう=courage, nerve
砂|サ|sand|Stones with little left of them: sand.|SAnta in the sand. It shares さ with 査.|しゃ,すな|砂糖=さとう=sugar;砂=すな=sand=いさご;砂漠=さばく=desert
呉|ゴ|Wu (old China), give|A head tipped back, laughing, over two running legs.|GO to Wu. It shares ご with 誤.|く,くれる,くれ|呉服=ごふく=kimono cloth;呉れる=くれる=to give (to me)
誤|ゴ|mistake|Words from Wu that nobody here gets right: a mistake.|GO wrong. It shares ご with 語.|あやま,あやまる|誤る=あやまる=to make a mistake;誤り=あやまり=mistake;誤算=ごさん=miscalculation
斉|セイ|all together, equal|Writing held up evenly by two posts: all equal.|All SAY it together. It shares せい with 整.|さい,そろ,そろう,ひと,ひとしい,ひとしく,あたる,はやい|一斉に=いっせいに=all at once;斉唱=せいしょう=singing in unison
剤|ザイ|medicine, dose|A knife cuts equal doses.|A dose for the ZIther player. It shares ざい with 材.|すい,せい,かる,けず,けずる|洗剤=せんざい=detergent;錠剤=じょうざい=tablet, pill;薬剤師=やくざいし=pharmacist
瀬|せ|rapids, shallows|Water you cannot rely on: rapids.|SEt off over the rapids. せ.|らい|瀬戸物=せともの=china, pottery;浅瀬=あさせ=shallows;瀬戸際=せとぎわ=brink
陥|カン|fall in, collapse|The former hill has a hole, and someone bent over has fallen in.|A CAN fell in. It shares かん with 官.|おちい,おちいる,おとしい,おとしいれる|欠陥=けっかん=defect;陥る=おちいる=to fall into;陥没=かんぼつ=cave-in
斎|サイ|purify, study room|Writing by a small altar: a quiet, pure room.|SIGH, peace at last. It shares さい with 最.|とき,つつし,つつしむ,ものいみ,い,いむ,いわ,いわう,いつ,いつく|書斎=しょさい=study (room);斎場=さいじょう=funeral hall
貫|カン|pierce, carry through|A string pierced through shells: it goes right through.|Pierce the CAN. It shares かん with 慣.|つらぬ,つらぬく,ぬ,ぬく,ぬき|貫く=つらぬく=to pierce, to carry through;一貫=いっかん=consistency;貫通=かんつう=going through
仙|セン|hermit, wizard|A person alone on a mountain: a hermit.|A hermit with no CENts. It shares せん with 線.|せんと|仙人=せんにん=mountain hermit;仙台=せんだい=Sendai
尉|イ|army officer|Under the flag, a hand shows his badge: an officer.|An EEl of an officer. It shares い with 慰.|じょう|大尉=たいい=captain, lieutenant=だいい;少尉=しょうい=second lieutenant
慰|イ|console|The lieutenant has a heart: he consoles his men.|An EEl consoles me. It shares い with 尉.|なぐさ,なぐさめる,なぐさむ|慰める=なぐさめる=to comfort;慰謝料=いしゃりょう=damages, compensation;慰安=いあん=comfort, recreation
賢|ケン|wise|The retainer keeps a firm hand on the shells: wise.|Wise old KEN. It shares けん with 堅.|かしこ,かしこい|賢い=かしこい=clever, wise;賢明=けんめい=wise, sensible
序|ジョ|order, preface|In the shelter you hear, in advance, the order of things.|JOlly good order. It shares じょ with 女.|つい,ついで|順序=じゅんじょ=order, sequence;秩序=ちつじょ=order;序文=じょぶん=preface
旬|ジュン|ten-day period|Ten suns wrapped in one parcel: ten days.|Ten days in JUNe. It shares じゅん with 順.|しゅん|上旬=じょうじゅん=first ten days of the month;下旬=げじゅん=last ten days of the month;中旬=ちゅうじゅん=middle ten days of the month;旬=しゅん=season (for food)=じゅん
宛|あ|address to|In the evening, curled up under the roof, you write an address.|AH, it's addressed to me. あ.|えん,あてる,あて,づつ,あたか,あたかも|宛名=あてな=name and address;宛先=あてさき=address;宛てる=あてる=to address (a letter)
腕|ワン|arm|The flesh that writes the address: the arm.|ONE arm. It shares わん with 湾.|うで|腕=うで=arm=かいな;腕前=うでまえ=skill;腕力=わんりょく=physical strength;腕時計=うでどけい=wristwatch
旨|シ|purport, delicious|A spoonful of sunshine: delicious. That's the point.|SHE gets the point. It shares し with 指.|むね,うま,うまい|主旨=しゅし=main point;旨い=うまい=delicious, skilful;旨=むね=effect, purport
即|ソク|at once|A bowl of grain: they kneel down at once.|Put your SOCK on, now! It shares そく with 側.|つ,つく,つける,すなわ,すなわち|即座に=そくざに=immediately;即席=そくせき=instant;即ち=すなわち=that is, namely
柳|リュウ|willow|A tree brushing against the open shutters: a willow.|YOU, willow! りゅう. It shares りゅう with 留.|やなぎ|柳=やなぎ=willow=ようりゅう,りゅう;川柳=せんりゅう=humorous short poem=かわやなぎ,かわやぎ`,
    `
偽|ギ|false, fake|A person putting on an act: fake.|A fake GEEk. It shares ぎ with 技.|か,いつわ,いつわる,にせ,いつわり|偽物=にせもの=fake=にせもん,がんぶつ,ぎぶつ;偽造=ぎぞう=forgery;偽る=いつわる=to lie, to deceive;偽善=ぎぜん=hypocrisy
較|カク|compare|Two cars at the crossing: which is faster? You compare.|Compare CACtuses. It shares かく with 格.|こう,くら,くらべる|比較=ひかく=comparison;比較的=ひかくてき=comparatively
覇|ハ|supremacy|From the west, in leather, under the moon, they conquer all.|HA! I rule. It shares は with 派.|はく,はたがしら|制覇=せいは=conquest, winning a championship;覇者=はしゃ=champion, supreme ruler
兆|チョウ|sign, trillion|Cracks spreading over a shell: a sign, and a trillion of them.|A trillion CHOsen ones. It shares ちょう with 長.|きざ,きざす,きざし|前兆=ぜんちょう=omen;一兆=いっちょう=one trillion;兆し=きざし=sign, symptom
床|ショウ|floor, bed|Wood laid under a shelter: the floor.|SHOW me the floor. It shares しょう with 小.|とこ,ゆか|床=ゆか=floor=とこ,しょう;床屋=とこや=barber;起床=きしょう=getting up
畑|はたけ|(dry) field|A field cleared with fire: a dry field for vegetables.|HAT, A KEttle: the field worker's kit. は, た, け.|はた,ばたけ|畑=はたけ=field=はた;田畑=たはた=fields and rice paddies=でんぱた,でんばた,たはたけ;花畑=はなばたけ=flower field
詳|ショウ|detailed|Words that count every hair on the sheep: detailed.|SHOW me the details. It shares しょう with 小.|くわ,くわしい,つまび,つまびらか|詳しい=くわしい=detailed;不詳=ふしょう=unknown, not clear
緑|リョク|green|Thread dipped in the mossy well bucket: green.|RYOKan gardens are green. It shares りょく with 力.|ろく,みどり|緑=みどり=green;緑茶=りょくちゃ=green tea;新緑=しんりょく=fresh spring green
尊|ソン|revere, esteem|Wine offered with a careful hand to someone you revere.|I revere my SON. It shares そん with 村.|たっと,たっとい,とうと,とうとい,たっとぶ,とうとぶ|尊重=そんちょう=respect;尊い=とうとい=precious, noble=たっとい;自尊心=じそんしん=self-respect
抵|テイ|resist|From the low ground your hand pushes back: you resist.|The TAble resists. It shares てい with 低.||大抵=たいてい=usually;抵抗力=ていこうりょく=resistance
脅|キョウ|threaten|Power on power on power over one body: a threat.|KYOto is threatened. It shares きょう with 協.|おびや,おびやかす,おど,おどす,おどかす|脅かす=おどかす=to threaten=おびやかす;脅迫=きょうはく=threat, blackmail;脅威=きょうい=menace
柔|ジュウ|soft, gentle|A halberd handle of soft, springy wood.|Soft as JUIce. It shares じゅう with 住.|にゅう,やわ,やわらか,やわらかい,やわら|柔らかい=やわらかい=soft;柔道=じゅうどう=judo;柔軟=じゅうなん=flexible
茂|モ|grow thick|Grass so thick you need a battle-axe to get through.|MOre and more grass. It shares も with 模.|しげ,しげる|茂る=しげる=to grow thick;繁茂=はんも=luxuriant growth
犠|ギ|sacrifice|A cow given up for the sake of justice: a sacrifice.|A GEEk's sacrifice. It shares ぎ with 義.|き,いけにえ|犠牲=ぎせい=sacrifice=いけにえ;犠牲者=ぎせいしゃ=victim
旗|キ|flag|Someone waves a basket to show the direction: a flag.|The KEY is on the flag. It shares き with 期.|はた|旗=はた=flag;国旗=こっき=national flag
距|キョ|distance|A giant's leg covers the distance in one step.|The distance to KYOto. It shares きょ with 巨.|へだ,へだたる,けづめ|遠距離=えんきょり=long distance;短距離=たんきょり=short distance
雅|ガ|elegant|A small bird perched on an ivory tusk: elegant.|An elegant GArden. It shares が with 芽.|みや,みやび|優雅=ゆうが=elegant;雅楽=ががく=Japanese court music
飾|ショク|decorate|A cloth laid under the food: decoration.|A SHOck of decoration. It shares しょく with 食.|かざ,かざる,かざり|飾る=かざる=to decorate;装飾=そうしょく=decoration;修飾=しゅうしょく=modifying (in grammar), embellishment
網|モウ|net|Thread in a frame. Whatever has horns gets lost in it: a net.|MOW the grass into a net. It shares もう with 毛.|あみ|網=あみ=net=もう;連絡網=れんらくもう=contact network;網戸=あみど=screen door
竜|リュウ|dragon|It stands up and its tail curls behind: a dragon.|YOU, dragon! りゅう. It shares りゅう with 流.|りょう,ろう,たつ,いせ|竜=りゅう=dragon=たつ,りょう;恐竜=きょうりゅう=dinosaur;竜巻=たつまき=tornado
詩|シ|poem|Words fit for a temple: a poem.|SHE writes a poem. It shares し with 四.|うた|詩=し=poem=うた;詩人=しじん=poet
繁|ハン|thrive, frequent|Alert hands at the thread all day: business is thriving.|HAN thrives. It shares はん with 反.|しげ,しげる,しげく|頻繁=ひんぱん=frequent;繁盛=はんじょう=prosperity (of a shop)=はんせい;繁殖=はんしょく=breeding
殿|デン|palace, lord|Under the flag, all together with weapons: the lord's palace.|The lion's DEN is a palace. It shares でん with 電.|てん,との,どの|殿様=とのさま=feudal lord;神殿=しんでん=shrine, temple;殿堂=でんどう=hall, palace
濃|ノウ|thick, strong (taste)|Water after a day of farming: thick with mud.|NO, too strong. It shares のう with 農.|こ,こい|濃い=こい=strong, dark (colour);濃度=のうど=concentration;濃厚=のうこう=rich, dense
翼|ヨク|wing|Two feathers, each different, together make a wing.|A YOKe with wings. It shares よく with 翌.|つばさ|翼=つばさ=wing=よく;右翼=うよく=right wing;尾翼=びよく=tail wing
茨|いばら|thorny shrub|One bush next to the next, all thorns.|EAt BArs? RAther not, they're thorny. い, ば, ら.|し,じ,かや,くさぶき|茨=いばら=thorny shrub;茨城県=いばらきけん=Ibaraki Prefecture=いばらぎけん
潟|かた|lagoon, tideland|Water where magpies walk at low tide: a lagoon.|A CAr TAkes a dip in the lagoon. か, た.|せき,がた|新潟=にいがた=Niigata;干潟=ひがた=tideland
敵|テキ|enemy|You strike at the root of it: the enemy.|TAcKle the enemy. It shares てき with 適.|かたき,あだ,かな,かなう|敵=てき=enemy=かたき;素敵=すてき=lovely, wonderful;強敵=きょうてき=powerful enemy
鬼|キ|demon|A horned face, two legs and a curled tail: a demon.|The KEY to the demon's door. It shares き with 期.|おに|鬼=おに=demon, ogre=き,しこ;鬼ごっこ=おにごっこ=tag (game);吸血鬼=きゅうけつき=vampire
魅|ミ|fascinate|The demon has not yet let you go: you are fascinated.|It fascinates ME. It shares み with 未.||魅力=みりょく=charm;魅力的=みりょくてき=attractive;魅了=みりょう=fascination`,
    `
液|エキ|liquid|Water that drips all night: a liquid.|EKe out the liquid. It shares えき with 駅.||液体=えきたい=liquid;血液検査=けつえきけんさ=blood test
貧|ヒン|poor|Shells divided among too many: poor.|HE's IN poverty. It shares ひん with 品.|びん,まず,まずしい|貧しい=まずしい=poor;貧乏=びんぼう=poor;貧血=ひんけつ=anaemia
敷|し|spread, lay|In the garden you strike the mat flat in every direction: you spread it out.|SHE spreads the mat. This is its Japanese reading.|ふ,しく,しき|敷く=しく=to spread, to lay;屋敷=やしき=mansion;座敷=ざしき=tatami room;敷金=しききん=deposit (on a flat)
擁|ヨウ|embrace, support|A hand covers a small bird and ties it close: an embrace.|YO, hug me. It shares よう with 様.||抱擁=ほうよう=embrace;擁護=ようご=defence, protection=おうご
肩|ケン|shoulder|The part of the body you push a door with: the shoulder.|KEN's shoulder. It shares けん with 県.|かた|肩=かた=shoulder;肩書き=かたがき=title, position;肩こり=かたこり=stiff shoulders
圏|ケン|sphere, zone|Everything rolled up inside one border: a zone.|KEN's zone. It shares けん with 券.|かこ,かこい|圏外=けんがい=out of range;首都圏=しゅとけん=Tokyo area
零|レイ|zero|It was ordered to rain, but the gauge shows zero.|X-RAYs show zero. It shares れい with 令.|ぜろ,こぼ,こぼす,こぼれる|零下=れいか=below zero;零細=れいさい=very small (business)
酸|サン|acid, sour|The wine jar was opened far too slowly: sour.|Milk in the SUN goes sour. It shares さん with 三.|す,すい|酸性=さんせい=acidity;酸っぱい=すっぱい=sour;炭酸=たんさん=carbonated (water)
罰|バツ|punishment|Caught in a net, scolded with words, threatened with a knife: punishment.|BATS as punishment. It shares ばつ with 伐.|ばち,はつ,ばっ,ばっする|罰=ばつ=punishment=ばち;罰金=ばっきん=fine;刑罰=けいばつ=criminal penalty
滅|メツ|destroy, perish|Water, spear and fire at once: everything perishes.|METS destroy them. METS-oo: めつ.|ほろ,ほろびる,ほろぶ,ほろぼす|滅びる=ほろびる=to perish;滅多に=めったに=rarely;滅亡=めつぼう=downfall
礎|ソ|cornerstone|A stone planted under the wooden pillars: the cornerstone.|SO solid. It shares そ with 素.|いしずえ|礎=いしずえ=foundation;礎石=そせき=foundation stone
祖|ソ|ancestor|A shelf by the altar, for the ones who came first: ancestors.|SO old. It shares そ with 組.||祖父=そふ=grandfather=じじ,じい,おおじ,おじ,そぶ;祖母=そぼ=grandmother=ばば,おおば,おば,うば;先祖=せんぞ=ancestor;祖国=そこく=homeland
幼|ヨウ|infant, very young|Power as thin as a thread: very young.|A YO-YO for the infant. It shares よう with 用.|おさな,おさない|幼い=おさない=very young=いとけない;幼稚園=ようちえん=kindergarten;幼児期=ようじき=early childhood
脚|キャク|leg|The part of the body you retreat on: legs.|KICK YAKs with your leg. It shares きゃく with 却.|きゃ,かく,あし|脚本=きゃくほん=script;脚=あし=leg=きゃく;三脚=さんきゃく=tripod
潮|チョウ|tide|Water that comes in the morning: the tide.|A CHOsen tide. It shares ちょう with 朝.|しお,うしお|潮=しお=tide=うしお;風潮=ふうちょう=trend;潮流=ちょうりゅう=current, tide
尽|ジン|exhaust, use up|You measure the ice with a ruler until it has all melted: used up.|The GIN is used up. It shares じん with 人.|さん,つ,つきる,つくす,つかす,づ,づく,ず,ずく,ことごと,ことごとく|尽くす=つくす=to use up, to do one's utmost;尽きる=つきる=to run out;理不尽=りふじん=unreasonable
僕|ボク|I (male), servant|A person hiding behind a bushy tree: "It's only me!"|My BOOK, says I. It shares ぼく with 木.|しもべ|僕=ぼく=I (used by men and boys)=しもべ,やつがれ,やつこ,つぶね,やつこらま;僕達=ぼくたち=we
桜|オウ|cherry tree|A tree scattering petals like sparks over a woman: cherry blossom.|OH, cherry blossom! It shares おう with 王.|よう,さくら|桜=さくら=cherry blossom;夜桜=よざくら=cherry blossom at night;桜桃=おうとう=cherry (fruit)=さくらんぼ,さくらんぼう,ゆすらうめ,ゆすら
滑|カツ|slip, smooth|Water on a bone: slippery.|CATS slip. It shares かつ with 活.|こつ,すべ,すべる,なめ,なめらか|滑る=すべる=to slip, to slide=ぬめる,なめる;滑走路=かっそうろ=runway;円滑=えんかつ=smooth=えんこつ;滑らか=なめらか=smooth=すべらか
孤|コ|lonely, orphan|A child as alone as one melon on the vine.|A lonely COmic. It shares こ with 古.||孤児=こじ=orphan=みなしご;孤立=こりつ=isolation;孤島=ことう=remote island
黄|オウ|yellow|A ripe field with grass on top and legs below: all yellow.|OH, yellow! It shares おう with 王.|こう,き,こ|黄色い=きいろい=yellow;黄金=おうごん=gold=こがね,きがね,くがね;卵黄=らんおう=egg yolk
炎|エン|flame, inflammation|Fire on fire: a flame.|In flames to the END. It shares えん with 円.|ほのお|炎=ほのお=flame=ほむら,えん;肺炎=はいえん=pneumonia;炎天下=えんてんか=under the blazing sun
賠|バイ|compensate|You stand up, say sorry and pay the shells: compensation.|BUY them a new one. It shares ばい with 倍.||賠償=ばいしょう=compensation;損害賠償=そんがいばいしょう=damages
寿|ジュ|long life|A plant that grows an inch a year: a long life.|JUIcy long life. It shares じゅ with 受.|す,しゅう,ことぶき,ことぶ,ことぶく,ことほ,ことほぐ|寿命=じゅみょう=lifespan;寿司=すし=sushi;長寿=ちょうじゅ=long life
鋼|コウ|steel|Metal as hard as a mountain ridge: steel.|A steel COat. It shares こう with 綱.|はがね|鉄鋼=てっこう=steel;鋼=はがね=steel=こう;鋼鉄=こうてつ=steel
臣|シン|retainer, subject|A wide eye, always watching over his lord: a retainer.|Kicked in the SHIN, he stays loyal. It shares しん with 新.|じん|大臣=だいじん=minister (of government)=おとど;臣下=しんか=retainer
鎖|サ|chain, close|Metal links, sparks and shells: a chain.|SAnta in chains. It shares さ with 差.|くさり,とざ,とざす|鎖=くさり=chain=じょう;鎖国=さこく=closing the country;閉鎖=へいさ=closure
彩|サイ|colouring|A hand picks leaves and brushes on their colours with three hairs.|SIGH, what colours. It shares さい with 採.|いろど,いろどる|色彩=しきさい=colour;多彩=たさい=varied, colourful;水彩画=すいさいが=watercolour
摩|マ|rub, friction|Your hand rubs hemp in the shelter: friction.|MAma rubs my back. It shares ま with 磨.|まする,さす,さする,す,する|摩擦=まさつ=friction;按摩=あんま=massage
励|レイ|encourage, diligent|On the cliff, ten thousand shout: give it your power!|A RAY of encouragement. It shares れい with 礼.|はげ,はげむ,はげます|励む=はげむ=to work hard;激励=げきれい=encouragement;励ます=はげます=to encourage;奨励=しょうれい=promotion, encouragement`,
    `
掘|クツ|dig|You bend, and dig with your hand.|COOl boots for digging. COOTS-oo: くつ. It shares くつ with 屈.|ほ,ほる|掘る=ほる=to dig;発掘=はっくつ=excavation
縦|ジュウ|vertical|A thread that follows the wall straight down: vertical.|JUIce runs down. It shares じゅう with 従.|たて|縦=たて=height, vertical=ほしいまま,よし;操縦=そうじゅう=steering, piloting;縦断=じゅうだん=running through (the length of)
輝|キ|shine, radiance|Light on a whole army's armour: it shines.|The KEY shines. It shares き with 揮.|かがや,かがやく|輝く=かがやく=to shine;輝かしい=かがやかしい=brilliant
畜|チク|livestock|Dark shapes in the field at night: the livestock.|CHEEky COws. ちく. It shares ちく with 竹.||家畜=かちく=livestock;畜産=ちくさん=stock farming;牧畜=ぼくちく=stock raising
蓄|チク|store up|Grass for the livestock, stored for winter.|CHEEky COOks store food. It shares ちく with 畜.|たくわ,たくわえる|蓄える=たくわえる=to store, to save;貯蓄=ちょちく=savings;備蓄=びちく=emergency stock
軸|ジク|axis, axle|The reason a car's wheels turn: the axle.|JEEp COOl axle. じ, く.||軸=じく=axis, axle;地軸=ちじく=the earth's axis;主軸=しゅじく=main axis, mainstay
巡|ジュン|patrol, go round|Like a stream you wind along the road, going round.|Going round in JUNe. It shares じゅん with 順.|めぐ,めぐる,めぐり|巡る=めぐる=to go round;巡回=じゅんかい=patrol, tour;お巡りさん=おまわりさん=policeman
稼|カ|earn|Grain brought home to the house: you earn.|Earn a CAr. It shares か with 家.|かせ,かせぐ|稼ぐ=かせぐ=to earn;稼働=かどう=operating (a machine);共稼ぎ=ともかせぎ=both partners working
瞬|シュン|blink, instant|Your eye covers itself for an instant and it might be evening: a blink.|You SHUN the light and blink. It shares しゅん with 春.|またた,またたく,まじろ,まじろぐ|瞬間=しゅんかん=moment;一瞬=いっしゅん=an instant;瞬く=またたく=to blink, to twinkle=まばたく,まだたく,めたたく,めばたく,しばたたく,しばたく,しばだたく
捨|シャ|throw away|A hand clears out the hut: throw it all away.|Throw away the SHAdes. It shares しゃ with 舎.|す,すてる|捨てる=すてる=to throw away;四捨五入=ししゃごにゅう=rounding off;見捨てる=みすてる=to abandon
砲|ホウ|cannon|A stone ball wrapped in powder: a cannon.|A HOme-made cannon. It shares ほう with 包.||大砲=たいほう=cannon;鉄砲=てっぽう=gun;砲撃=ほうげき=shelling
軟|ナン|soft|A car seat so soft you yawn.|A soft NAN bread. It shares なん with 難.|やわ,やわらか,やわらかい|軟弱=なんじゃく=weak, soft;軟らかい=やわらかい=soft, tender;軟骨=なんこつ=cartilage
噴|フン|spout, erupt|A mouth in the earth throws out grass and ten shells: it erupts.|FUN to watch it spout. It shares ふん with 粉.|ふ,ふく|噴火=ふんか=volcanic eruption;噴水=ふんすい=fountain;噴く=ふく=to spout
沈|チン|sink|A pillow in the water: it sinks.|In up to my CHIN. It shares ちん with 賃.|じん,しず,しずむ,しずめる|沈む=しずむ=to sink;沈黙=ちんもく=silence;沈没=ちんぼつ=sinking (of a ship)
誇|コ|boast, pride|Big words, hooked one on the other: boasting.|A boastful COmic. It shares こ with 古.|ほこ,ほこる|誇る=ほこる=to be proud of;誇り=ほこり=pride;誇張=こちょう=exaggeration
祥|ショウ|good omen|A sheep comes to the altar by itself: a good omen.|SHOW me an omen. It shares しょう with 詳.|さいわ,さいわい,きざ,きざし,よ,よい,つまび,つまびらか|発祥=はっしょう=origin;不祥事=ふしょうじ=scandal
牲|セイ|animal sacrifice|A cow gives its life: a sacrifice.|SAY a prayer for the cow. It shares せい with 生.||犠牲的=ぎせいてき=self-sacrificing
秩|チツ|order|Lose one grain and you notice: everything is in order.|He CHEATS the order. CHEETS-oo: ちつ.||秩序=ちつじょ=order;無秩序=むちつじょ=disorder, chaos
帝|テイ|emperor|A tall crown over a robe with a hanging sash: the emperor.|A TAble for the emperor. It shares てい with 締.|みかど|帝国=ていこく=empire;帝王=ていおう=emperor, sovereign
唆|サ|hint, tempt|A mouth lets a private word slip on the way out: a hint.|SAnta hints. It shares さ with 差.|そそ,そそる,そそのか,そそのかす|示唆=しさ=suggestion, hint;唆す=そそのかす=to incite, to tempt=そそなかす
阻|ソ|obstruct|A hill like a shelf across the road: it obstructs you.|SO, no way through. It shares そ with 組.|はば,はばむ|阻止=そし=prevention, blocking;阻む=はばむ=to obstruct
泰|タイ|calm, peaceful|Spring over still water: calm.|TIE up the boat, all is calm. It shares たい with 太.||安泰=あんたい=peace, security;泰然=たいぜん=calm, composed
賄|ワイ|bribe, provide|You have shells to give away, but WHY? A bribe.|WHY the bribe? わい.|まかな,まかなう|賄賂=わいろ=bribe;賄う=まかなう=to cover (costs), to provide;収賄=しゅうわい=taking bribes
撲|ボク|hit, beat|A hand beats the dust out of a bushy tree.|Hit it with a BOOK. It shares ぼく with 僕.||相撲=すもう=sumo=すまい;撲滅=ぼくめつ=eradication;打撲=だぼく=bruise
凍|トウ|freeze|Ice blown in from the east: frozen.|Frozen TOES. It shares とう with 東.|こお,こおる,こご,こごえる,こごる,い,いてる,し,しみる|冷凍=れいとう=frozen (food);凍る=こおる=to freeze;凍える=こごえる=to be frozen, to be numb with cold
堀|ほり|moat, ditch|You bend and take out earth, all round the castle: a moat.|A HOle, REALly deep. ほ, り.|くつ|堀=ほり=moat;釣り堀=つりぼり=fishing pond
腹|フク|belly|The part of the body that makes your feet slow after lunch: the belly.|FOOl COOks have bellies. It shares ふく with 復.|はら|お腹=おなか=stomach, belly;空腹=くうふく=empty stomach;腹=はら=belly;立腹=りっぷく=anger
菊|キク|chrysanthemum|A flower with petals like rice grains, wrapped in a ball: a chrysanthemum.|KEEP COOl flowers. き, く.||菊=きく=chrysanthemum;春菊=しゅんぎく=edible chrysanthemum leaves
絞|コウ|strangle, wring|Threads crossed and pulled tight: wrung out.|Wring out the COat. It shares こう with 交.|しぼ,しぼる,し,しめる,しまる|絞る=しぼる=to wring, to narrow down;絞首刑=こうしゅけい=death by hanging
縁|エン|relation, edge|A thread ties your hand to the pig: a bond you cannot choose.|Bonds to the END. It shares えん with 円.|ねん,ふち,ふちどる,ゆかり,よすが,へり,えにし|縁=えん=fate, connection=ゆかり,しょえん,えにし,えに,え,ふち,よし,よすが,よすか,へり;縁側=えんがわ=veranda;縁起=えんぎ=omen, luck=いんえん;額縁=がくぶち=picture frame`,
    `
唯|ユイ|only, sole|One small bird, one song: the only one.|YOU EAt the only one. ゆ, い.|い,ただ|唯一=ゆいいつ=only, sole=ゆいつ,ゆういつ;唯物論=ゆいぶつろん=materialism
膨|ボウ|swell|A belly as round as a drum, skin tight to the hairs: swollen.|A swollen BOW. It shares ぼう with 防.|ふく,ふくらむ,ふくれる|膨らむ=ふくらむ=to swell;膨大=ぼうだい=enormous;膨張=ぼうちょう=expansion
耐|タイ|endure|They pull your beard inch by inch, and you endure.|TIE me up, I'll endure. It shares たい with 帯.|た,たえる|耐える=たえる=to endure;忍耐=にんたい=patience;耐久=たいきゅう=durability
恋|レン|romantic love|A heart gone red to the top: in love.|LEN is in love: れん. It shares れん with 練.|こ,こう,こい,こいしい|恋=こい=(romantic) love;恋人=こいびと=boyfriend, girlfriend;恋愛=れんあい=love, romance;失恋=しつれん=broken heart
塾|ジュク|cram school|Under one lid, mouths open, children sit round on the earth floor and study.|JUIcy COOkies at cram school. じゅく.||塾=じゅく=cram school;学習塾=がくしゅうじゅく=cram school
漏|ロウ|leak|Rain comes through the roof as water: a leak.|ROW, the boat leaks! It shares ろう with 労.|も,もる,もれる,もらす|漏れる=もれる=to leak;漏らす=もらす=to let out (a secret);漏電=ろうでん=electric leak
慶|ケイ|rejoice|A heart like a deer's that dances on its feet: joy.|CAKE for joy. It shares けい with 計.|よろこ,よろこび|慶応=けいおう=Keio (era and university);慶事=けいじ=happy event
猛|モウ|fierce|A beast finds a child's dish empty: it turns fierce.|MOW it down fiercely. It shares もう with 毛.||猛烈=もうれつ=fierce, violent;猛暑=もうしょ=extreme heat;猛獣=もうじゅう=fierce animal
芳|ホウ|fragrant|From the direction of the grass comes a sweet smell.|A fragrant HOme. It shares ほう with 方.|かんば,かんばしい|芳香=ほうこう=fragrance;芳しい=かんばしい=favourable, fragrant=かぐわしい
懲|チョウ|punish, learn a lesson|A sign burnt on the heart: you have learnt your lesson.|CHOp! Punished. It shares ちょう with 徴.|こ,こりる,こらす,こらしめる|懲りる=こりる=to learn one's lesson;懲役=ちょうえき=imprisonment with labour
郊|コウ|outskirts, suburb|The crossing outside the town wall: the outskirts.|A COat for the outskirts. It shares こう with 交.||郊外=こうがい=suburbs;近郊=きんこう=outskirts
剣|ケン|sword|All the knives gathered into one: a sword.|KEN's sword. It shares けん with 険.|つるぎ|真剣=しんけん=serious;剣道=けんどう=kendo;剣=けん=sword=つるぎ
腰|ヨウ|waist, hips|The part of the body you need for every move: the waist.|A YO-YO at the waist. It shares よう with 要.|こし|腰=こし=waist, lower back=ごし,よう;腰掛ける=こしかける=to sit down;腰痛=ようつう=lower back pain
炭|タン|charcoal, coal|Under the mountain cliff lies what feeds the fire: coal.|A charcoal TAN. It shares たん with 短.|すみ|石炭=せきたん=coal=いしずみ;炭=すみ=charcoal;炭素=たんそ=carbon
踊|ヨウ|dance|You use your legs in hooks and turns: you dance.|A YO-YO dance. It shares よう with 用.|おど,おどる|踊る=おどる=to dance;踊り=おどり=dance;舞踊=ぶよう=(Japanese) dance
彰|ショウ|make clear, honour|A chapter brushed in clear strokes, to honour someone.|SHOW it clearly. It shares しょう with 章.||表彰=ひょうしょう=public recognition, award;表彰式=ひょうしょうしき=awards ceremony
棋|キ|shogi, go|Wooden pieces in a basket: a board game.|The KEY move. It shares き with 期.|ご|将棋盤=しょうぎばん=shogi board;棋士=きし=professional go or shogi player
丁|チョウ|block (of a town), counter|A nail: a stop at the end of each block.|CHOp it into blocks. It shares ちょう with 町.|てい,ちん,とう,ち,ひのと|丁寧=ていねい=polite, careful;一丁目=いっちょうめ=first block (in addresses);丁度=ちょうど=exactly, just
恒|コウ|constant|A heart as sure as each sunrise: constant.|One constant COat. It shares こう with 光.|つね,つねに|恒例=こうれい=customary;恒常=こうじょう=constancy;恒星=こうせい=fixed star
揚|ヨウ|hoist, deep-fry|A hand lifts it up to the sun's rays.|Hoist the YO-YO. It shares よう with 陽.|あ,あげる,あげ,あがる|揚げる=あげる=to deep-fry, to hoist;唐揚げ=からあげ=deep-fried chicken;抑揚=よくよう=intonation
冒|ボウ|risk, dare|You look at the sun with bare eyes: a risk.|Risk the BOW. It shares ぼう with 帽.|おか,おかす|冒険=ぼうけん=adventure;冒頭=ぼうとう=beginning, opening;冒す=おかす=to brave, to risk
勇|ユウ|courage|The power to face what hides in the field, with just a hook: courage.|YOU have courage. It shares ゆう with 友.|いさ,いさむ|勇気=ゆうき=courage;勇ましい=いさましい=brave;勇者=ゆうしゃ=hero=ゆうじゃ
械|カイ|machine, device|A wooden thing you are admonished not to touch: a machine.|A KItE-making machine. It shares かい with 戒.|かせ|器械=きかい=instrument, apparatus;機械化=きかいか=mechanisation
倫|リン|ethics|Pages on how a person should behave: ethics.|RING the bell of ethics. It shares りん with 輪.||倫理=りんり=ethics;不倫=ふりん=affair, adultery
陳|チン|display, state|On the eastern hill, all is laid out in the morning light: on display.|CHIN up for the display. It shares ちん with 沈.|ひ,ひねる|陳列=ちんれつ=display (of goods);陳述=ちんじゅつ=statement
憶|オク|remember|Held in heart and mind: remembered.|An OAK remembers. It shares おく with 億.||記憶=きおく=memory;憶測=おくそく=speculation
怖|フ|scary, afraid|A heart hiding behind a cloth, arms crossed: afraid.|FOOd scares me. It shares ふ with 布.|ほ,こわ,こわい,こわがる,お,おじる,おそ,おそれる|怖い=こわい=scary;恐怖=きょうふ=fear=くふ
潜|セン|dive, lurk|Two husbands dive under water, away from the sun.|CENts at the bottom: dive! It shares せん with 線.|ひそ,ひそむ,もぐ,もぐる,かく,かくれる,くぐ,くぐる,ひそめる|潜る=もぐる=to dive=くぐる,むぐる;潜水艦=せんすいかん=submarine;潜む=ひそむ=to lurk
珍|チン|rare|Under the king's roof, a thing with just three hairs: rare.|A rare CHIN. It shares ちん with 沈.|めずら,めずらしい,たから|珍しい=めずらしい=rare, unusual;珍味=ちんみ=delicacy;珍品=ちんぴん=rare article
梨|なし|pear|A tree that brings you an advantage every autumn: pears.|NAt SHE's pear. な, し.|り|梨=なし=pear;山梨県=やまなしけん=Yamanashi Prefecture`,
    `
仁|ジン|benevolence|What there should be between two people: kindness.|GIN and kindness. It shares じん with 人.|に,にん|仁義=じんぎ=humanity and justice, code of honour;仁愛=じんあい=benevolence
克|コク|overcome|Older brother carries ten weights on his head and overcomes them.|COCOnuts overcome. It shares こく with 国.|か,かつ|克服=こくふく=overcoming, conquering;克明=こくめい=detailed, faithful
丘|キュウ|hill, knoll|A low rise with a flat foot: a hill.|A CUE on the hill. It shares きゅう with 九.|おか|丘=おか=hill=つかさ;砂丘=さきゅう=sand dune=しゃきゅう;丘陵=きゅうりょう=hills
岳|ガク|high mountain|A hill on top of a mountain: a high peak.|A peak of GAs to COOk with. It shares がく with 学.|たけ|山岳=さんがく=mountains;岳父=がくふ=father-in-law
概|ガイ|outline, approximate|You can already see the shape of the tree: the outline.|A GUY in outline. It shares がい with 外.|おおむ,おおむね|概念=がいねん=concept;大概=たいがい=mostly;概要=がいよう=outline, summary
拘|コウ|seize, cling to|A hand clings to each phrase.|I cling to my COat. It shares こう with 工.|かか,かかわる|拘束=こうそく=restraint;拘る=こだわる=to be particular about=かかわる;拘置所=こうちしょ=detention centre
墓|ボ|grave|Grass over earth, under a big sun: a grave.|BOnes in the grave. It shares ぼ with 暮.|はか|墓=はか=grave;お墓参り=おはかまいり=visiting a grave;墓地=ぼち=cemetery=はかち
黙|モク|silent|In the village by the fire even the dog is silent.|MOCK silence. It shares もく with 木.|ぼく,だま,だまる,もだ,もだす|黙る=だまる=to be silent;黙認=もくにん=tacit approval
須|ス|necessary|Three hairs on a head: they are necessary, all of them.|SOUp is necessary. す.|しゅ,すべから,すべからく,すべし,ひげ,まつ,もち,もちいる,もと,もとめる|必須=ひっす=essential=ひっしゅ,ひっすう
偏|ヘン|lean to one side, biased|A person at the door reads only one volume: biased.|A biased HEN. It shares へん with 編.|かたよ,かたよる|偏見=へんけん=prejudice;偏る=かたよる=to be biased, to be one-sided;偏食=へんしょく=unbalanced diet
遇|グウ|meet by chance, treat|You meet a monkey on the road, by chance.|GOO on the road. It shares ぐう with 偶.|あ,あう|待遇=たいぐう=treatment, pay and conditions;境遇=きょうぐう=circumstances;遭遇=そうぐう=encounter
湖|コ|lake|Ancient water with the moon in it: a lake.|COcoa by the lake. It shares こ with 古.|みずうみ|湖=みずうみ=lake=こ;琵琶湖=びわこ=Lake Biwa;湖畔=こはん=lakeside
諮|シ|consult|Words go to the next mouth: you consult.|SHE consults me. It shares し with 資.|はか,はかる|諮問=しもん=consultation;諮る=はかる=to consult
喫|キツ|consume, smoke|The mouth broke its pledge: it is smoking again.|KEEp TSUgar out of it: きつ. It shares きつ with 詰.|の,のむ|喫茶店=きっさてん=coffee shop=きっちゃてん;喫煙所=きつえんじょ=smoking area=きつえんしょ;満喫=まんきつ=enjoying to the full
卓|タク|table, eminent|The rod stands on the table early in the morning.|TACKle the table. It shares たく with 宅.||卓球=たっきゅう=table tennis;食卓=しょくたく=dining table;電卓=でんたく=calculator
干|カン|dry|A pole with two crossbars, for drying clothes.|A CAN hung up to dry. It shares かん with 刊.|ほ,ほす,ほし,ぼ,ぼし,ひ,ひる|干す=ほす=to dry, to hang out;干潮=かんちょう=low tide=ひしお;若干=じゃっかん=some, a few=そこばく,そくばく,そこば
頂|チョウ|summit, receive|A nail on the very top of the head: the summit.|A CHOsen summit. It shares ちょう with 町.|いただ,いただく,いただき|頂上=ちょうじょう=summit;頂く=いただく=to receive (humble);山頂=さんちょう=mountain top;頂戴=ちょうだい=please give me
刷|サツ|print|Under the flag, cloth and blade press out pages: printing.|It SATS in the printer. It shares さつ with 札.|す,する,ず,ずり,は,はく|刷る=する=to print;刷新=さっしん=reform, renewal;印刷所=いんさつじょ=printing works=いんさつしょ
亀|かめ|tortoise|Head up, shell in the middle, tail curling out: a tortoise.|CAMEl? No, a tortoise. か, め.|き,きゅう,きん|亀=かめ=tortoise, turtle;亀裂=きれつ=crack
糧|リョウ|provisions, food|A quantity of rice: provisions.|RIO has provisions. It shares りょう with 量.|ろう,かて|食糧=しょくりょう=food supplies;糧=かて=food, nourishment=りょう,かりて
簿|ボ|register, notebook|Bamboo strips listing every inch of the watered garden: a register.|BOring registers. It shares ぼ with 母.||名簿=めいぼ=list of names=みょうぶ;家計簿=かけいぼ=household account book;帳簿=ちょうぼ=account book
炉|ロ|furnace, hearth|Fire behind a door: a furnace.|ROast it in the hearth. It shares ろ with 路.|いろり|暖炉=だんろ=fireplace;原子炉=げんしろ=nuclear reactor
殊|シュ|especially|Bare bones by a red tree: an especially strange sight.|SHOO, especially you. It shares しゅ with 取.|こと|特殊=とくしゅ=special, particular;殊に=ことに=especially
殖|ショク|multiply, increase|From old bones, plants come straight up and multiply.|A SHOck: they multiply. It shares しょく with 植.|ふ,ふえる,ふやす|増殖=ぞうしょく=multiplication;殖える=ふえる=to multiply, to breed;養殖=ようしょく=(fish) farming
艦|カン|warship|A boat that keeps watch over the sea: a warship.|A warship is a big CAN. It shares かん with 監.||軍艦=ぐんかん=warship;艦隊=かんたい=fleet
溶|ヨウ|melt, dissolve|The contents turn to water: they melt.|My YO-YO melted. It shares よう with 容.|と,とける,とかす,とく|溶ける=とける=to melt, to dissolve;溶岩流=ようがんりゅう=lava flow;溶液=ようえき=solution (liquid)
輩|ハイ|fellow, colleague|You got in the wrong car, and met a fellow like you.|HI, fellow! It shares はい with 配.|ばら,やから,やかい,ともがら|先輩=せんぱい=senior (at school or work);後輩=こうはい=junior (at school or work);年輩=ねんぱい=elderly
穴|ケツ|hole|A roof over an opening with two sides: a hole in the ground.|A KETtle in the hole, TSUper deep. It shares けつ with 結.|あな|穴=あな=hole=けつ;洞穴=ほらあな=cave=どうけつ;墓穴=ぼけつ=grave=はかあな
鶴|つる|crane|A bird that spreads its wings like a cover over the small ones: a crane.|TSUper bird, says LOU. つ, る.|かく|鶴=つる=crane (bird)=たず;千羽鶴=せんばづる=thousand paper cranes
某|ボウ|a certain (person)|A certain sweet tree. I won't say which.|A certain BOW. It shares ぼう with 防.|それがし,なにがし|某=ぼう=a certain (person or place)=それがし,なにがし,なにぼう;某所=ぼうしょ=a certain place
謀|ボウ|plot, scheme|Words with a certain someone: a plot.|A plot with a BOW. It shares ぼう with 某.|む,はか,はかる,たばか,たばかる,はかりごと|陰謀=いんぼう=conspiracy;無謀=むぼう=reckless;謀る=はかる=to plot=たばかる`,
    `
拍|ハク|clap, beat|Clap until your hands go white.|HACK, clap, HACK, clap. It shares はく with 白.|ひょう|拍手=はくしゅ=applause=かしわで;拍子=ひょうし=rhythm, beat;脈拍=みゃくはく=pulse
朗|ロウ|cheerful, clear|A good moon: a clear, cheerful night.|ROW cheerfully. It shares ろう with 郎.|ほが,ほがらか,あき,あきらか|朗らか=ほがらか=cheerful;朗読=ろうどく=reading aloud;明朗=めいろう=bright, cheerful
鉱|コウ|mineral, ore|Metal spread wide under the ground: ore.|A COat for the mine. It shares こう with 広.|あらがね|鉱山=こうざん=mine;鉱物=こうぶつ=mineral;炭鉱=たんこう=coal mine
寛|カン|tolerant, lenient|From your roof you see them on the grass, and let them be: tolerant.|A tolerant CAN. It shares かん with 官.|くつろ,くつろぐ,ひろ,ひろい,ゆる,ゆるやか|寛容=かんよう=tolerance;寛大=かんだい=generous, lenient
覆|フク|cover, overturn|The west wind returns and turns everything over.|FOOl COOks cover pots. It shares ふく with 復.|おお,おおう,くつがえ,くつがえす,くつがえる|覆う=おおう=to cover;覆面=ふくめん=mask;転覆=てんぷく=capsizing;覆す=くつがえす=to overturn
胞|ホウ|cell, womb|Flesh wrapped in a skin: a cell.|The cell's HOme. It shares ほう with 包.||同胞=どうほう=fellow countrymen=どうぼう,はらから;胞子=ほうし=spore
涙|ルイ|tears|Water you cannot make go back: tears.|LOUIE's tears. It shares るい with 類.|れい,なみだ|涙=なみだ=tears=なだ,なんだ;感涙=かんるい=tears of gratitude
隔|カク|separate, interval|A hill stands between you and the pot: you are kept apart.|CACtuses keep us apart. It shares かく with 各.|へだ,へだてる,へだたる|間隔=かんかく=interval, space;隔てる=へだてる=to separate;隔離=かくり=isolation
浄|ジョウ|clean, pure|Water struggles with the dirt and wins: clean.|JOE is clean. It shares じょう with 場.|せい,きよ,きよめる,きよい|浄化=じょうか=purification;洗浄=せんじょう=washing, cleansing;不浄=ふじょう=unclean
没|ボツ|sink, die|A weapon dropped in the water sinks.|BOATS sink. BOTS-oo: ぼつ.|もつ,おぼ,おぼれる,しず,しずむ,ない|日没=にちぼつ=sunset;没頭=ぼっとう=being absorbed in;没収=ぼっしゅう=confiscation
肺|ハイ|lungs|The part of the body that shouts in the market: lungs.|HI! from deep in the lungs. It shares はい with 配.||肺=はい=lung;肺がん=はいがん=lung cancer;肺活量=はいかつりょう=lung capacity
孫|ソン|grandchild|The child at the end of the family thread: a grandchild.|My SON's child. It shares そん with 村.|まご|孫=まご=grandchild=そん;子孫=しそん=descendant
貞|テイ|chaste, faithful|The rod touches the shell, and it stays shut: faithful.|Faithful at TAble. It shares てい with 低.|じょう,ただし,ただしい,さだ|貞操=ていそう=chastity;不貞=ふてい=unfaithfulness
鑑|カン|model, take warning|Polished metal in which you watch yourself: a mirror to learn from.|Look in the CAN's lid. It shares かん with 監.|かんが,かんがみる,かがみ|鑑賞=かんしょう=appreciation (of art);印鑑=いんかん=seal, stamp;図鑑=ずかん=illustrated reference book
飼|シ|raise (animals)|The official in charge of the food keeps the animals.|SHE keeps a pet. It shares し with 司.|か,かう|飼う=かう=to keep (a pet);飼育=しいく=breeding, raising;飼い主=かいぬし=pet owner
陰|イン|shade, yin|The hill, and now a cloud: shade.|An INN in the shade. It shares いん with 院.|かげ,かげる|陰=かげ=shade=いん,ほと;日陰=ひかげ=shade (from the sun);陰気=いんき=gloomy
銘|メイ|inscription, brand|A name cut in metal: an inscription.|MAY I read the inscription? It shares めい with 名.||銘柄=めいがら=brand;感銘=かんめい=deep impression
鋭|エイ|sharp|Older brother has horns of metal: sharp.|A sharp A. It shares えい with 英.|するど,するどい|鋭い=するどい=sharp;鋭角=えいかく=acute angle;新鋭=しんえい=up-and-coming
随|ズイ|follow, at will|You have a hill and a road, and follow them where you like.|He follows the ZOO EEls: ずい.|まにま,まにまに,したが,したがう|随分=ずいぶん=quite, very;随筆=ずいひつ=essay;随時=ずいじ=at any time
烈|レツ|fierce, violent|A row of fires: fierce.|It LETS rip. It shares れつ with 列.|はげ,はげしい|強烈=きょうれつ=intense;熱烈=ねつれつ=passionate;激烈=げきれつ=fierce
尋|ジン|inquire, search|Hand, tool and mouth, inch by inch: you search and ask.|Ask for GIN. It shares じん with 人.|たず,たずねる,ひろ|尋ねる=たずねる=to ask, to inquire;尋常=じんじょう=ordinary;尋問=じんもん=questioning
稿|コウ|draft, manuscript|A pile as tall as the straw: all your drafts.|A draft in my COat. It shares こう with 高.|わら,したがき|原稿=げんこう=manuscript;投稿=とうこう=post, contribution
枝|シ|branch|What a tree uses to support its leaves: a branch.|SHE sits on a branch. It shares し with 支.|えだ|枝=えだ=branch=し;枝豆=えだまめ=green soybeans;小枝=こえだ=twig
丹|タン|red, red earth|A pit in the ground with a dot of red earth in it.|A red TAN. It shares たん with 担.|に|牡丹=ぼたん=peony;丹念=たんねん=careful, painstaking
啓|ケイ|enlighten, open|A knock at the door, a word from a mouth: you are enlightened.|Open the CAKE tin. It shares けい with 計.|ひら,ひらく,さと,さとす|拝啓=はいけい=Dear Sir or Madam;啓発=けいはつ=enlightenment
棟|トウ|building, ridge of a roof|A wooden beam running east: the ridge of the roof.|I stand on my TOES on the roof. It shares とう with 東.|むね,むな|病棟=びょうとう=hospital ward;別棟=べつむね=separate building=べっとう
壌|ジョウ|soil|Earth crowded with living things: good soil.|JOE's soil. It shares じょう with 譲.|つち|土壌=どじょう=soil
漫|マン|aimless, comic|Drifting on the water in the sun, one hand in a net: aimless.|A comic MAN. It shares まん with 慢.|みだり,みだりに,そぞ,そぞろ|漫画=まんが=manga, comics;漫才=まんざい=comic double act;散漫=さんまん=scattered, distracted
粘|ネン|sticky|The fortune-teller reads the rice that stuck to the pot.|A sticky NENdo toy. It shares ねん with 念.|ねば,ねばる|粘る=ねばる=to be sticky, to persevere;粘土=ねんど=clay=ねばつち,へなつち,へな
悟|ゴ|realise, enlightenment|Your heart hears what five mouths say, and you realise.|GO and realise. It shares ご with 語.|さと,さとる|覚悟=かくご=resolution, being prepared;悟る=さとる=to realise;悟り=さとり=enlightenment`,
    `
舗|ホ|shop, pave|A hut by the garden patch, selling greens: a shop.|A shop with a HOse. It shares ほ with 補.||店舗=てんぽ=shop;舗装=ほそう=paving;老舗=しにせ=long-established shop=ろうほ
妊|ニン|pregnant|A woman as round in the middle as a spindle: pregnant.|A NINja is pregnant. It shares にん with 任.|じん,はら,はらむ,みごも,みごもる|妊娠=にんしん=pregnancy;妊婦=にんぷ=pregnant woman
塗|ト|paint, smear|Water and left-over earth: you smear it on the wall.|TOtally painted. It shares と with 途.|ぬ,ぬる,ぬり,まみ,まみれる|塗る=ぬる=to paint, to spread;塗料=とりょう=paint
熟|ジュク|ripe, mature|A round pot over the fire, a child waiting open-mouthed: it is ready, ripe.|JUIcy COOked fruit. It shares じゅく with 塾.|う,うれる|未熟=みじゅく=immature, unripe;成熟=せいじゅく=maturity;熟語=じゅくご=kanji compound
軒|ケン|eaves, counter for houses|Park the car under the eaves, by the drying pole.|KEN's house. It shares けん with 県.|のき|一軒=いっけん=one house;軒=のき=eaves=けん;一軒家=いっけんや=detached house
恩|オン|kindness, debt of gratitude|The cause of a warm heart: someone's kindness.|I OWN up to a debt. It shares おん with 音.||恩=おん=kindness, debt of gratitude;恩人=おんじん=benefactor;恩返し=おんがえし=repaying a kindness
毒|ドク|poison|A plant that every mother warns you about: poison.|Poison at the DOCK. It shares どく with 独.||毒=どく=poison;気の毒=きのどく=pitiful;消毒=しょうどく=disinfection;中毒=ちゅうどく=poisoning, addiction
騰|トウ|leap up, rise (prices)|A horse leaps up, hooves rolled up, over the moon.|Up on your TOES. It shares とう with 藤.|あが,あがる,のぼ,のぼる|高騰=こうとう=steep rise (in price);沸騰=ふっとう=boiling;急騰=きゅうとう=sudden rise
往|オウ|go, past|The master steps out: off he goes.|OH, off we go. It shares おう with 応.|い,いく,いにしえ,さき,さきに,ゆ,ゆく|往来=おうらい=coming and going, traffic;往診=おうしん=doctor's house call;立ち往生=たちおうじょう=coming to a standstill
遂|スイ|accomplish|The horned pig gets to the end of the road: accomplished.|SWEEt success. It shares すい with 水.|と,とげる,つい,ついに|遂げる=とげる=to accomplish;遂に=ついに=finally;遂行=すいこう=carrying out
狂|キョウ|go mad|A beast that thinks it is king: mad.|KYOto went mad. It shares きょう with 京.|くる,くるう,くるおしい,くるお|狂う=くるう=to go mad, to go wrong;熱狂=ねっきょう=wild enthusiasm;狂気=きょうき=madness
叫|キョウ|shout|Tangled in a cord, you open your mouth and shout.|KYOto! they shout. It shares きょう with 京.|さけ,さけぶ|叫ぶ=さけぶ=to shout;絶叫=ぜっきょう=scream
栃|とち|horse chestnut|A tree on the cliff with ten thousand nuts: a horse chestnut.|TOtally CHEap nuts. と, ち.||栃木県=とちぎけん=Tochigi Prefecture;栃の木=とちのき=horse chestnut tree=とち
岐|キ|fork (in a road)|The mountain splits the road: which branch will support you?|The KEY is at the fork. It shares き with 期.|ぎ|分岐=ぶんき=branching;岐路=きろ=fork in the road=えだみち
陛|ヘイ|Majesty|Steps of earth up the hill to the throne: Your Majesty.|HEY, Majesty! It shares へい with 並.||陛下=へいか=His or Her Majesty
緯|イ|latitude, weft|A thread that patrols from side to side: the weft, lines of latitude.|EEls at every latitude. It shares い with 違.|よこいと,ぬき|緯度=いど=latitude;経緯=けいい=details, how it came about=いきさつ,たてぬき,たてよこ;北緯=ほくい=north latitude
培|バイ|cultivate|You stand on the earth and talk to your plants.|BUY plants to grow. It shares ばい with 倍.|つちか,つちかう|栽培=さいばい=cultivation;培養=ばいよう=culture (of cells);培う=つちかう=to cultivate, to foster
衰|スイ|decline, weaken|A robe tied round the middle because you are so thin: you weaken.|SWEEt youth declines. It shares すい with 水.|おとろ,おとろえる|衰える=おとろえる=to decline;老衰=ろうすい=infirmity of old age;衰弱=すいじゃく=weakness
廷|テイ|(law) court|With long strides you enter and stand straight as a spindle: in court.|A TAble in court. It shares てい with 庭.||法廷=ほうてい=law court;宮廷=きゅうてい=imperial court
艇|テイ|small boat|The boat the court rows for pleasure.|A TAble in the boat. It shares てい with 廷.||競艇=きょうてい=motorboat racing;救命艇=きゅうめいてい=lifeboat
径|ケイ|path, diameter|You step across the earth, hand held out: the diameter.|Cut the CAKE across. It shares けい with 経.|みち,こみち,さしわたし,ただちに|直径=ちょっけい=diameter;半径=はんけい=radius
淡|タン|faint, light|Water poured on fire after fire: only a faint glow is left.|A faint TAN. It shares たん with 短.|あわ,あわい|冷淡=れいたん=cold, indifferent;淡い=あわい=faint, pale;淡々=たんたん=matter-of-fact
抽|チュウ|draw out|A hand draws out the reason.|CHEW, then draw it out. It shares ちゅう with 宙.|ひき|抽象的=ちゅうしょうてき=abstract;抽選=ちゅうせん=lottery, draw;抽出=ちゅうしゅつ=extraction
披|ヒ|open, reveal|A hand peels back the skin and reveals what is inside.|HE reveals it. It shares ひ with 皮.||披露=ひろう=presentation, showing;披露宴=ひろうえん=wedding reception
錦|キン|brocade|White cloth with gold thread: brocade.|KEEN on brocade. It shares きん with 金.|にしき|錦=にしき=brocade;錦絵=にしきえ=colour woodblock print
准|ジュン|semi-, associate|A small bird on thin ice: not quite safe, not quite there.|JUNe is semi-summer. It shares じゅん with 準.||准教授=じゅんきょうじゅ=associate professor;批准=ひじゅん=ratification
奨|ショウ|encourage|The commander says: think big! He encourages you.|SHOW some encouragement. It shares しょう with 将.|そう,すす,すすめる|奨学金=しょうがくきん=scholarship;推奨=すいしょう=recommendation
浸|シン|soak|Hands under water, up to the cover: soaked.|I soak my SHIN. It shares しん with 侵.|ひた,ひたす,ひたる,つ,つかる|浸す=ひたす=to soak;浸水=しんすい=flooding;浸透=しんとう=penetration, spread
剰|ジョウ|surplus|Cut off with a knife whatever is too much for the ride.|JOE has a surplus. It shares じょう with 乗.|あまつさえ,あま,あまり,あまる|過剰=かじょう=excess;余剰=よじょう=surplus
胆|タン|gall bladder, courage|The part of the body that gets up at sunrise: courage.|TAN and brave. It shares たん with 担.|きも|大胆=だいたん=bold;落胆=らくたん=disappointment;胆石=たんせき=gallstone`,
    `
氷|ヒョウ|ice|Water with one drop frozen on to it: ice.|HE, YO, on ice! It shares ひょう with 表.|こおり,ひ,こお,こおる|氷=こおり=ice=ひ,つらら,ひょうちゅう;氷山=ひょうざん=iceberg;かき氷=かきごおり=shaved ice
繊|セン|fine, slender|Thread cut finer and finer: slender.|Not worth two CENts, so fine. It shares せん with 線.||繊細=せんさい=delicate;化学繊維=かがくせんい=synthetic fibre
駒|ク|pony, game piece|A horse as small as a phrase: a pony.|A COOl pony. It shares く with 句.|こま|駒=こま=shogi piece, chess piece;駒込=こまごめ=Komagome (in Tokyo)
虚|キョ|empty, false|A tiger skin propped on spikes: there is nothing inside.|KYOto is empty. It shares きょ with 居.|こ,むな,むなしい,うつ,うつろ|虚偽=きょぎ=falsehood=こぎ;謙虚=けんきょ=modest;虚しい=むなしい=empty, vain
奉|ホウ|offer, serve|Two hands hold up a bundle on a pole: an offering.|HOme service. It shares ほう with 方.|ぶ,たてまつ,たてまつる,まつ,まつる,ほうずる|奉仕=ほうし=service;奉公=ほうこう=(domestic) service;信奉=しんぽう=belief, faith
棒|ボウ|stick, pole|A piece of wood offered to lean on: a stick.|A BOW is a bent stick. It shares ぼう with 防.||棒=ぼう=stick, pole;鉄棒=てつぼう=iron bar=かなぼう;相棒=あいぼう=partner
帳|チョウ|notebook, curtain|A long piece of cloth, folded: a notebook, a curtain.|A CHOsen notebook. It shares ちょう with 長.|とばり|手帳=てちょう=pocket diary;電話帳=でんわちょう=phone book;几帳面=きちょうめん=methodical
諭|ユ|admonish, advise|Words under one roof by moonlight, sharp as a knife but kindly meant.|YOU need advice. It shares ゆ with 輸.|さと,さとす|諭す=さとす=to admonish;教諭=きょうゆ=(licensed) teacher
惨|サン|cruel, wretched|A heart joined to misery: wretched.|No SUN, how wretched. It shares さん with 参.|ざん,みじ,みじめ,いた,いたむ,むご,むごい|悲惨=ひさん=wretched, tragic;惨め=みじめ=miserable;惨敗=ざんぱい=crushing defeat=さんぱい
虐|ギャク|cruel, oppress|The tiger leaves its claw mark: cruel.|A cruel GYAng of COOks. It shares ぎゃく with 逆.|しいた,しいたげる|虐待=ぎゃくたい=abuse;虐殺=ぎゃくさつ=massacre;虐げる=しいたげる=to oppress
翻|ホン|flip, translate|Wings beat over the field and flip every leaf.|HONk, and flip over. It shares ほん with 本.|はん,ひるがえ,ひるがえる,ひるがえす|翻訳=ほんやく=translation;翻す=ひるがえす=to turn over, to change (one's mind)=こぼす
墜|ツイ|crash, fall|A whole squad falls to earth: a crash.|TWO EEls crash. It shares つい with 追.|お,おちる,おつ|墜落=ついらく=crash (of a plane);撃墜=げきつい=shooting down
沼|ショウ|swamp|The water summons you, and you sink: a swamp.|SHOW me the swamp. It shares しょう with 召.|ぬま|沼=ぬま=swamp, pond;沼地=ぬまち=marshland=しょうち
据|す|set in place|A hand puts it where it will reside.|SUE sets it in place. This is its Japanese reading.|きょ,すえる,すわる|据える=すえる=to set in place;据え置き=すえおき=leaving unchanged, deferment
肥|ヒ|fatten, fertiliser|A body like a big snake after dinner: fat.|HE gets fat. It shares ひ with 皮.|こ,こえる,こえ,こやす,こやし,ふと,ふとる|肥料=ひりょう=fertiliser;肥満=ひまん=obesity;肥える=こえる=to grow fat, to become fertile
唐|トウ|Tang China|In a shelter someone pounds rice and calls out in Chinese: Tang.|From TOE to top in Tang silk. It shares とう with 糖.|から|唐突=とうとつ=abrupt;唐辛子=とうがらし=chilli pepper=とんがらし,ばんしょう;遣唐使=けんとうし=envoy to Tang China
糖|トウ|sugar|White as rice, brought from Tang China: sugar.|Sugar on my TOE. It shares とう with 唐.||糖分=とうぶん=sugar content;果糖=かとう=fructose
盾|ジュン|shield|An eye peeps out from behind a wall: a shield.|A shield for JUNe. It shares じゅん with 順.|たて|矛盾=むじゅん=contradiction;盾=たて=shield;後ろ盾=うしろだて=backing, support
脈|ミャク|vein, pulse|Streams that branch through the body: veins.|ME? YAK, my pulse! みゃく.|すじ|山脈=さんみゃく=mountain range=やまなみ;脈=みゃく=pulse, vein;文脈=ぶんみゃく=context;人脈=じんみゃく=personal connections
滝|たき|waterfall|Water that falls like a white dragon: a waterfall.|TAcK EEls to the falls. た, き.|ろう,そう|滝=たき=waterfall
拾|シュウ|pick up|Your hand picks it up: it fits.|I pick up a SHOE. It shares しゅう with 週.|じゅう,ひろ,ひろう|拾う=ひろう=to pick up;収拾=しゅうしゅう=getting under control;拾い物=ひろいもの=a find, a bargain
軌|キ|rut, track|Nine cars went by and left a track.|The KEY to the track. It shares き with 期.||軌道=きどう=orbit, track;軌跡=きせき=trace, path
俵|ヒョウ|straw bag|A person rolls the straw into a bag, smooth side on the surface.|HE, YO, a straw bag! It shares ひょう with 表.|たわら|土俵=どひょう=sumo ring;一俵=いっぴょう=one straw bag (of rice)
妨|ボウ|hinder|The woman stands in the direction you want to go: she hinders you.|A BOW hinders. It shares ぼう with 防.|さまた,さまたげる|妨害=ぼうがい=obstruction;妨げる=さまたげる=to hinder
粉|フン|powder, flour|Rice divided as finely as can be: flour.|FUN with flour. It shares ふん with 紛.|でしめーとる,こ,こな|粉=こな=powder=こ;粉末=ふんまつ=powder;小麦粉=こむぎこ=wheat flour;花粉=かふん=pollen;花粉症=かふんしょう=hay fever
擦|サツ|rub, scrape|You rub with your hand until you perceive a shine.|He SATS and rubs. It shares さつ with 察.|す,する,すれる,ず,ずれ,こす,こする,こすれる|擦る=こする=to rub=さする,する,かする,なする;擦れ違う=すれちがう=to pass each other
鯨|ゲイ|whale|A fish as big as the capital: a whale.|A GAme whale. It shares げい with 芸.|くじら|鯨=くじら=whale;捕鯨=ほげい=whaling
荘|ソウ|villa, solemn|Out in the grass the scholar has a bed: his villa.|SO nice, a villa. It shares そう with 装.|しょう,ちゃん,ほうき,おごそ,おごそか|別荘=べっそう=holiday home;荘厳=そうごん=solemn, majestic=しょうごん
諾|ダク|consent|The young one says the words: "I do."|A DUCK consents: だく.||承諾=しょうだく=consent;許諾=きょだく=permission
雷|ライ|thunder, lightning|Rain over the field, and then: thunder.|LIghtning! It shares らい with 頼.|かみなり,いかずち,いかづち|雷=かみなり=thunder=いかずち,いかづち,らい,なるかみ;地雷=じらい=landmine;雷雨=らいう=thunderstorm`,
    `
漂|ヒョウ|drift|Votes thrown in the water drift away.|HE, YO, drifts. It shares ひょう with 票.|ただよ,ただよう|漂う=ただよう=to drift;漂流=ひょうりゅう=drifting;漂白剤=ひょうはくざい=bleach
甚|ジン|extreme|A basket piled up on two legs, far beyond what it can hold.|Extreme GIN. It shares じん with 人.|はなは,はなはだ,はなはだしい|甚だしい=はなはだしい=extreme, gross;甚大=じんだい=very great (damage)
勘|カン|intuition, investigate|Extreme power of sensing things: intuition.|I sense a CAN. It shares かん with 官.||勘定=かんじょう=bill, calculation;勘違い=かんちがい=misunderstanding;勘弁=かんべん=pardon, forgiving;勘=かん=intuition
綿|メン|cotton|White thread for cloth: cotton.|MEN in cotton. It shares めん with 面.|わた|木綿=もめん=cotton=きわた,ゆう;綿=わた=cotton wool=めん;綿密=めんみつ=detailed, careful
栽|サイ|planting|Earth dug with a spear, and a tree set in it: planting.|SIGH, so much planting. It shares さい with 裁.||盆栽=ぼんさい=bonsai
拐|カイ|kidnap|A hand over the mouth and a blade: a kidnapping.|The kidnapper's KItE. It shares かい with 会.||誘拐=ゆうかい=kidnapping
駄|ダ|no good, pack horse|A horse too fat to run: no good.|DArn, no good. It shares だ with 打.|た|駄目=だめ=no good;無駄=むだ=useless, waste;下駄=げた=wooden sandals;無駄遣い=むだづかい=wasting money
汗|カン|sweat|Water you have to hang out to dry: sweat.|I sweat a CAN. It shares かん with 刊.|あせ|汗=あせ=sweat=かん;発汗=はっかん=sweating
冠|カン|crown|A cover for the top, set on by a careful hand: a crown.|A crown made from a CAN. It shares かん with 完.|かんむり|冠=かんむり=crown=かん,かむり,かんぶり,かぶり,こうぶり,かうぶり,かがふり;冠詞=かんし=article (in grammar);栄冠=えいかん=crown of victory
斜|シャ|slanting|What is left over runs down the slanting ladle.|SHAdes on a slant. It shares しゃ with 社.|なな,ななめ,はす|斜め=ななめ=diagonal=なのめ;斜面=しゃめん=slope
銅|ドウ|copper|A metal made into coins that are all the same: copper.|DOUGH in copper. It shares どう with 同.|あかがね|銅=どう=copper=かね,かな,あか,あかがね;青銅=せいどう=bronze;銅像=どうぞう=bronze statue
浪|ロウ|wave, wander|Good water for wandering: wave after wave.|ROW over the waves. It shares ろう with 郎.||浪費=ろうひ=waste;放浪=ほうろう=wandering;浪人=ろうにん=masterless samurai, student between schools
亜|ア|sub-, Asia|Two walls facing across a courtyard: the building next to the main one.|AH, second best. あ.|つ,つぐ|亜熱帯=あねったい=subtropics;亜鉛=あえん=zinc
詐|サ|deceive|Words that saw through your purse: you are deceived.|SAnta deceives you. It shares さ with 作.|いつわ,いつわる|詐欺=さぎ=fraud;詐欺師=さぎし=swindler;詐称=さしょう=false statement (of name)
壇|ダン|platform, stage|You go up on the earth mound at sunrise and turn round: a platform.|DAN on the platform. It shares だん with 段.|たん|花壇=かだん=flower bed;壇上=だんじょう=on the platform;仏壇=ぶつだん=household Buddhist altar
勲|クン|meritorious deed|Heavy work, all your power, through fire: a great deed.|A COON with a medal. It shares くん with 訓.|いさお|勲章=くんしょう=medal, decoration;殊勲=しゅくん=distinguished service
魔|マ|demon, magic|In the grove, in a shelter, lives a demon with magic.|MAma's magic. It shares ま with 麻.||魔法=まほう=magic;悪魔=あくま=devil;魔女=まじょ=witch;邪魔者=じゃまもの=nuisance, person in the way
酬|シュウ|repay, reward|A jar of wine for the whole province: a reward.|A SHOE as a reward. It shares しゅう with 州.|しゅ,とう,むく,むくいる|報酬=ほうしゅう=reward, pay;応酬=おうしゅう=exchange (of words)
紫|シ|purple|Stop! One spoon of that dye turns all the thread purple.|SHE wears purple. It shares し with 止.|むらさき|紫=むらさき=purple;紫外線=しがいせん=ultraviolet rays
湿|シツ|damp|Water steaming in the sun off a row of plants: damp.|Damp SHEETS. It shares しつ with 室.|しゅう,しめ,しめる,しめす,うるお,うるおう,うるおす|湿気=しっけ=humidity=しっき;湿度=しつど=humidity;湿る=しめる=to become damp=しとる;湿布=しっぷ=compress, pain patch
紋|モン|crest, pattern|Writing sewn in thread: the family crest.|MONkeys on the crest. It shares もん with 門.||指紋=しもん=fingerprint;家紋=かもん=family crest;波紋=はもん=ripple
奮|フン|be stirred up|A big flap, and the small bird bursts up out of the field: stirred up.|FUN and excited. It shares ふん with 粉.|ふる,ふるう|興奮する=こうふんする=to get excited;奮発=ふんぱつ=splashing out;奮う=ふるう=to be stirred up
欄|ラン|column, railing|A wooden rail beside the east gate.|I RAN down the column. It shares らん with 覧.|てすり|空欄=くうらん=blank space (on a form);欄=らん=column (in a form or newspaper)=おばしま;欄干=らんかん=railing
逸|イツ|escape, deviate|You avoid the road, and escape.|EATS and runs. EETS-oo: いつ.|そ,それる,そらす,はぐ,はぐれる|逸脱=いつだつ=deviation;逸話=いつわ=anecdote;逸らす=そらす=to divert
涯|ガイ|shore, limit|Water, cliff, earth, more earth: the furthest shore.|A GUY on the shore. It shares がい with 外.|はて|生涯=しょうがい=one's whole life;天涯=てんがい=far-off land
拓|タク|clear land, open up|Hands carry off the stones: new land is opened up.|TACKle the stones. It shares たく with 宅.|ひら,ひらく|開拓=かいたく=reclaiming land, pioneering;干拓=かんたく=draining (land)
瓦|ガ|roof tile|A curved tile hooked over its neighbour.|A GArage with tiles. It shares が with 画.|かわら,ぐらむ|瓦=かわら=roof tile=ぐらむ;瓦解=がかい=collapse;煉瓦=れんが=brick
瓶|ビン|bottle|Clay, like a tile, with two handles like posts: a bottle.|BEANs in a bottle. It shares びん with 便.|かめ,へい|瓶=びん=bottle=かめ,へい;花瓶=かびん=vase=はながめ,かへい,けびょう;瓶詰め=びんづめ=bottled (food)
獄|ゴク|prison|A beast and a dog guard you, and no words help: prison.|GO, COOk, to prison. ごく.||地獄=じごく=hell;監獄=かんごく=prison
尚|ショウ|still, esteem|Incense still smokes at the high window: something held in esteem.|SHOW some esteem. It shares しょう with 小.|なお|尚=なお=furthermore, still;高尚=こうしょう=refined, high-minded;尚更=なおさら=all the more`,
    `
阜|フ|mound (in Gifu)|Ten layers stacked up: a mound.|FOOd piled in a mound. It shares ふ with 付.|ふう|岐阜=ぎふ=Gifu;岐阜県=ぎふけん=Gifu Prefecture
彫|チョウ|carve|All the way round, lines as fine as hairs: carved.|CHOp and carve. It shares ちょう with 調.|ほ,ほる,ぼ,ぼり|彫刻=ちょうこく=sculpture;彫る=ほる=to carve=える;木彫り=きぼり=wood carving
咲|さ|bloom|Flowers open their mouths to heaven: they bloom.|SAlvia blooms. This is its Japanese reading.|しょう,さく,ざき|咲く=さく=to bloom;遅咲き=おそざき=late-blooming
穏|オン|calm|Grain in both hands, heart at rest: calm.|On my OWN, calm. It shares おん with 恩.|おだ,おだやか|穏やか=おだやか=calm, gentle;平穏=へいおん=calm, peaceful;穏健=おんけん=moderate
顕|ケン|evident|The sun shines on every head and spike: all is evident.|KEN is evident. It shares けん with 県.|あきらか,あらわ,あらわれる|顕著=けんちょ=striking, remarkable;顕微鏡=けんびきょう=microscope
巧|コウ|skilful|A craftsman straightens even a crooked nail: skilful.|A skilful COat. It shares こう with 工.|たく,たくみ,たくむ,うま,うまい|巧み=たくみ=skilful;技巧=ぎこう=technique
矛|ム|spear, halberd|A long pole with a hooked blade: a halberd.|The halberd MOOves. It shares む with 務.|ぼう,ほこ|矛先=ほこさき=point of a spear, brunt (of an attack);矛=ほこ=halberd=とかり
垣|かき|hedge, fence|From the earth it rises as straight as each sunrise: a fence.|CAr KEys on the fence. か, き.|えん|垣根=かきね=hedge, fence;石垣=いしがき=stone wall=いしがけ
欺|ギ|deceive|The basket is as empty as a yawn: you were deceived.|A GEEk deceives. It shares ぎ with 技.|あざむ,あざむく|欺く=あざむく=to deceive
釣|チョウ|fishing (with a rod)|A bit of metal bent like a scoop: a fish hook.|A CHOsen fish. It shares ちょう with 長.|つ,つる,つり|釣り=つり=fishing, change (money);釣る=つる=to fish;お釣り=おつり=change (money);釣り合い=つりあい=balance
缶|カン|can, tin|At noon you open the box: a tin of lunch.|A CAN is a かん. It shares かん with 官.|かま|缶=かん=can, tin=かま,ほとぎ;空き缶=あきかん=empty can;缶切り=かんきり=tin opener;缶コーヒー=かんコーヒー=canned coffee
粧|ショウ|make-up|Rice powder and coloured earth, put on in private: make-up.|SHOW me the make-up. It shares しょう with 床.||化粧=けしょう=make-up=けわい,けそう;化粧品=けしょうひん=cosmetics
隻|セキ|counter for ships|One small bird in one right hand: just one of a pair.|SECKs of ships. It shares せき with 席.||一隻=いっせき=one ship;数隻=すうせき=several ships
葛|カツ|arrowroot, entangle|A vine that wraps a person up in one sunny day.|CATS in the vines. It shares かつ with 活.|かち,つづら,くず|葛=くず=arrowroot, kudzu=つづら,かずら;葛飾=かつしか=Katsushika (in Tokyo)
脂|シ|fat, grease|The delicious part of the meat: the fat.|SHE eats the fat. It shares し with 旨.|あぶら|脂=あぶら=(animal) fat=やに;脂肪=しぼう=fat;油脂=ゆし=fats and oils
粛|シュク|solemn, hush|A hand holds a brush over rows of quiet lines: solemn.|SHOO, COOk, hush! It shares しゅく with 宿.|すく,つつし,つつしむ|自粛=じしゅく=self-restraint;厳粛=げんしゅく=solemn;静粛=せいしゅく=silence
愚|グ|foolish|The heart of a monkey: foolish.|GOO for brains: foolish. It shares ぐ with 具.|おろ,おろか|愚痴=ぐち=complaint, grumble;愚か=おろか=foolish;愚問=ぐもん=silly question
蒸|ジョウ|steam|Greens lifted up over the fire: steamed.|JOE steams. It shares じょう with 上.|せい,む,むす,むれる,むらす|蒸す=むす=to steam=ふかす;蒸し暑い=むしあつい=hot and humid;水蒸気=すいじょうき=water vapour;蒸発=じょうはつ=evaporation, disappearing
曹|ソウ|officials, sergeant|Two baskets of papers to get through each day: the officials.|SO many officials. It shares そう with 総.|ぞう|法曹=ほうそう=legal profession;軍曹=ぐんそう=sergeant
遭|ソウ|meet with (misfortune)|You meet the officials on the road: bad luck.|SO unlucky. It shares そう with 曹.|あ,あう,あわせる|遭難=そうなん=accident, being lost (at sea or on a mountain);遭う=あう=to meet with (an accident)
庶|ショ|common people, various|Twenty round one fire in a shelter: the common people.|SHOw me the people. It shares しょ with 書.||庶民=しょみん=common people;庶務=しょむ=general affairs
肌|キ|skin|The body is as smooth as a table: skin.|The KEY to good skin. It shares き with 机.|はだ|肌=はだ=skin=はだえ;肌着=はだぎ=underwear=はだぎぬ;素肌=すはだ=bare skin
稚|チ|childish, young|A small bird pecking at young grain.|CHEEky child. It shares ち with 知.|じ,いとけない,おさない,おくて,おでる|幼稚=ようち=childish;稚魚=ちぎょ=young fish
滋|ジ|nourish|Water runs along two roots like threads and feeds the plant.|A JEEp of nourishing food. It shares じ with 時.|し|滋養=じよう=nourishment;滋賀県=しがけん=Shiga Prefecture
幻|ゲン|illusion, phantom|Something hanging by a thread that vanishes when you look: an illusion.|AGAIN the phantom: げん. It shares げん with 玄.|まぼろし|幻=まぼろし=phantom, illusion;幻想=げんそう=fantasy;幻覚=げんかく=hallucination
煮|シャ|boil, simmer|Someone by the fire: stew is simmering.|The SHAdes steam up. It shares しゃ with 者.|に,にる,にえる,にやす|煮る=にる=to simmer;煮物=にもの=simmered dish;煮える=にえる=to be cooked
姫|ひめ|princess|A woman with her own retainer: a princess.|HE MEt a princess. ひ, め.|き|姫=ひめ=princess;姫路城=ひめじじょう=Himeji Castle
誓|セイ|vow|Words folded away and kept: a vow.|SAY your vow. It shares せい with 生.|ちか,ちかう|誓う=ちかう=to vow;宣誓=せんせい=oath;誓約書=せいやくしょ=written pledge
耕|コウ|plough, till|The plough cuts a grid like the frame of a well.|Plough in a COat. It shares こう with 工.|たがや,たがやす|耕す=たがやす=to plough;農耕=のうこう=farming;耕地=こうち=arable land
把|ハ|grasp, bundle|A hand grasps a big snake.|HA! Got it. It shares は with 波.|わ|大雑把=おおざっぱ=rough, sketchy`,
    `
践|セン|step on, practise|Your legs dance between two spears: you put it into practice.|CENts for practice. It shares せん with 銭.|ふ,ふむ|実践=じっせん=practice (not theory)
呈|テイ|present, show|You say a word and present it to the king.|A TAble presented. It shares てい with 程.||進呈=しんてい=presentation (of a gift);露呈=ろてい=exposure
疎|ソ|distant, neglect|Your foot is planted far from the sheaf: neglected.|SO distant. It shares そ with 素.|しょ,うと,うとい,うとむ,まば,まばら|過疎=かそ=depopulation;疎か=おろそか=neglectful=おろか;疎遠=そえん=estrangement
鈍|ドン|dull, slow|Metal left lying about the barracks: dull.|DON'T be dull. どん.|にぶ,にぶい,にぶる,なま,なまる,なまく,なまくら|鈍い=にぶい=dull, slow=おそい,のろい;鈍感=どんかん=insensitive;鈍器=どんき=blunt instrument
恥|チ|shame|Your ears burn and your heart sinks: shame.|CHEEks burn with shame. It shares ち with 知.|は,はじる,はじ,はじらう,はずかしい|恥ずかしい=はずかしい=embarrassed;恥=はじ=shame=じょく;羞恥心=しゅうちしん=sense of shame
剛|ゴウ|strong, sturdy|A ridge no knife can cut: sturdy.|GO strong. It shares ごう with 合.||金剛=こんごう=diamond (hardness);剛健=ごうけん=sturdy
疾|シツ|illness, swift|An arrow brings you to your sickbed: a swift illness.|Ill between the SHEETS. It shares しつ with 室.|はや,はやい|疾患=しっかん=disease;疾走=しっそう=dash, sprint
征|セイ|conquer, expedition|They step out to put things "correct": a conquest.|SAY we conquered. It shares せい with 正.||征服=せいふく=conquest;遠征=えんせい=expedition, away game
砕|サイ|smash|A stone in nine or ten pieces: smashed.|SIGH, smashed. It shares さい with 最.|くだ,くだく,くだける|砕く=くだく=to smash;粉砕=ふんさい=pulverising;砕ける=くだける=to break into pieces
謡|ヨウ|song, chant|Words sung while a hand beats time on a pot: a song.|YO-YO song. It shares よう with 揺.|うた,うたい,うたう|民謡=みんよう=folk song;歌謡曲=かようきょく=popular song
嫁|カ|bride, marry|A woman joining the house: the bride.|The bride's CAr. It shares か with 家.|よめ,とつ,とつぐ,い,いく,ゆ,ゆく|花嫁=はなよめ=bride;嫁=よめ=wife, daughter-in-law;転嫁=てんか=shifting (blame)
謙|ケン|humble|Words that combine respect and modesty.|Humble KEN. It shares けん with 兼.|へりくだ,へりくだる|謙遜=けんそん=modesty;謙譲語=けんじょうご=humble language
后|コウ|empress|One mouth speaks from the high seat: the empress.|The empress's COat. It shares こう with 工.|ご,きさき|皇后=こうごう=empress;皇太后=こうたいごう=empress dowager=こうたいこう
嘆|タン|sigh, lament|A big man in the grass, sighing with his mouth.|A sigh for my TAN. It shares たん with 短.|なげ,なげく,なげかわしい|嘆く=なげく=to lament;感嘆=かんたん=admiration;嘆願=たんがん=entreaty
菌|キン|germ, fungus|Grain shut in a box grows a green fur like grass: a fungus.|KEEN germs. It shares きん with 金.||細菌=さいきん=bacteria;菌=きん=germ=きのこ,たけ;殺菌=さっきん=sterilisation
巣|ソウ|nest|Three little heads peep out of the fruit tree: a nest.|SO cosy, a nest. It shares そう with 総.|す,すくう|巣=す=nest;巣立つ=すだつ=to leave the nest;卵巣=らんそう=ovary
頻|ヒン|frequent|You walk with bent head, turning the same thing over again and again.|HE's IN here often. It shares ひん with 品.|しき,しきりに|頻度=ひんど=frequency;頻発=ひんぱつ=frequent occurrence
琴|キン|koto (Japanese harp)|Two kings listen now to the harp.|KEEN on the harp. It shares きん with 金.|ごん,こと|琴=こと=koto=そう,きん;木琴=もっきん=xylophone;心の琴線=こころのきんせん=heartstrings
班|ハン|squad, group|A knife between two jewels: one for each group.|HAN's squad. It shares はん with 般.||班=はん=group, squad;班長=はんちょう=group leader
棚|ホウ|shelf|Wooden boards like two moons, one over the other: shelves.|HOme shelves. It shares ほう with 崩.|たな,だな|棚=たな=shelf;本棚=ほんだな=bookshelf;戸棚=とだな=cupboard;棚上げ=たなあげ=shelving (a plan)
潔|ケツ|pure, clean|Plants cut, thread washed in water: pure.|A clean KETtle, TSUper clean. It shares けつ with 結.|いさぎよ,いさぎよい|清潔=せいけつ=clean;潔白=けっぱく=innocence;潔い=いさぎよい=manly, gracious (in defeat);不潔=ふけつ=dirty
酷|コク|cruel, harsh|Wine makes them tell you harsh things.|Cruel COCOnuts. It shares こく with 告.|ひど,ひどい|残酷=ざんこく=cruel;酷い=ひどい=cruel, awful=むごい;過酷=かこく=harsh
宰|サイ|preside, manage|Under the roof, the one with the sharp tongue is in charge.|The manager SIGHs. It shares さい with 最.||主宰=しゅさい=chairing, running;宰相=さいしょう=prime minister
廊|ロウ|corridor|A young man waits in a covered passage: a corridor.|ROW down the corridor. It shares ろう with 郎.||廊下=ろうか=corridor;画廊=がろう=art gallery
寂|ジャク|lonely|Uncle under his roof, all alone: lonely.|JACK is lonely. It shares じゃく with 弱.|せき,さび,さびしい,さびれる,さみ,さみしい|寂しい=さびしい=lonely=さみしい;静寂=せいじゃく=silence=しじま;寂れる=さびれる=to decline (of a town)
隅|グウ|corner, nook|The monkey hides at the corner of the hill.|GOO in the corner. It shares ぐう with 遇.|すみ|隅=すみ=corner=すま;片隅=かたすみ=corner, nook;一隅=いちぐう=a corner=ひとすみ
偶|グウ|by chance, even (number)|A person and a monkey meet by chance: a pair.|GOO, by chance. It shares ぐう with 遇.|たま|偶然=ぐうぜん=by chance;偶数=ぐうすう=even number;配偶者=はいぐうしゃ=spouse;偶に=たまに=occasionally
伏|フク|lie face down|A person lying down like a dog.|FOOl COOks lie down. It shares ふく with 服.|ふ,ふせる,ふす|降伏=こうふく=surrender;伏せる=ふせる=to lie face down;起伏=きふく=ups and downs
灯|トウ|lamp, light|Fire hung on a nail: a lamp.|A light on my TOE. It shares とう with 登.|ひ,ほ,ともしび,とも,ともす,あかり|電灯=でんとう=electric light;灯油=とうゆ=kerosene;蛍光灯=けいこうとう=fluorescent lamp;灯台=とうだい=lighthouse
碁|ゴ|go (board game)|Stones kept in a basket: the game of go.|GO is a game. It shares ご with 語.||囲碁=いご=go (the game);碁盤=ごばん=go board
俗|ゾク|customs, vulgar|The people of the valley and their ways: customs.|ZOnked COOks have customs. It shares ぞく with 族.||風俗=ふうぞく=manners and customs=ふーぞく;民俗=みんぞく=folk customs;俗語=ぞくご=slang`,
    `
漠|バク|vast, desert|No water, no grass, just a big sun: a desert.|BAcK to the desert. It shares ばく with 爆.||砂漠化=さばくか=desertification;漠然=ばくぜん=vague
晶|ショウ|crystal, sparkle|Three suns in one stone: a crystal.|SHOW me the crystal. It shares しょう with 昭.||結晶=けっしょう=crystal;水晶=すいしょう=rock crystal;液晶=えきしょう=liquid crystal
麦|バク|barley, wheat|A plant that grows on slow feet all winter: wheat.|BAcK to the wheat. It shares ばく with 爆.|むぎ|小麦=こむぎ=wheat;麦茶=むぎちゃ=barley tea;麦芽=ばくが=malt
墨|ボク|black ink|Black earth pressed in a stick: ink.|A BOOK in ink. It shares ぼく with 木.|すみ|墨=すみ=ink stick, ink=ぼく;水墨画=すいぼくが=ink painting
鎮|チン|calm, quell|True metal, heavy enough to hold things down: calm.|Keep your CHIN calm. It shares ちん with 珍.|しず,しずめる,しずまる,おさえ|鎮静=ちんせい=calming down;鎮痛剤=ちんつうざい=painkiller;鎮める=しずめる=to calm, to quell
洞|ドウ|cave|The same water, dripping for ages, made a cave.|DOUGH in a cave. It shares どう with 同.|ほら|洞窟=どうくつ=cave;洞察力=どうさつりょく=insight;空洞=くうどう=hollow
履|リ|wear (on the feet), carry out|Before you return under this roof, mind what you wear on your feet.|LEAther shoes to wear. It shares り with 理.|は,はく|履く=はく=to wear (shoes or trousers);履歴書=りれきしょ=CV, resume;草履=ぞうり=Japanese sandals=じょうり
劣|レツ|inferior|With few powers: inferior.|He LETS me feel inferior. It shares れつ with 列.|おと,おとる|劣る=おとる=to be inferior;劣等感=れっとうかん=inferiority complex
那|ナ|what (in old names)|A comb left by the town wall. What is it doing there?|NAme that town. It shares な with 奈.|だ,なに,なんぞ,いかん|旦那=だんな=husband, master;刹那=せつな=moment, instant
殴|オウ|punch|A weapon swung in a back street of the district: a punch.|OH! A punch. It shares おう with 欧.|なぐ,なぐる|殴る=なぐる=to punch, to hit;殴打=おうだ=assault, blow
娠|シン|pregnant|A woman with a little dragon kicking inside.|It kicks my SHIN. It shares しん with 振.||妊娠中=にんしんちゅう=during pregnancy
憂|ユウ|worry, melancholy|A heavy head over a heart, dragging its feet: worry.|YOU worry. It shares ゆう with 優.|うれ,うれえる,うれい,う,うい,うき|憂鬱=ゆううつ=depression, gloom;憂える=うれえる=to worry about
朴|ボク|simple, plain|A stick cut from a tree and nothing more: plain.|A plain BOOK. It shares ぼく with 木.|ほう,ほお,えのき|素朴=そぼく=simple, unsophisticated;純朴=じゅんぼく=simple and honest
姓|セイ|family name|The name a woman gave to each life she bore.|SAY your family name. It shares せい with 性.|しょう|姓=せい=surname=しょう,そう,かばね;姓名=せいめい=full name;百姓=ひゃくしょう=farmer=ひゃくせい,おおみたから
筒|トウ|tube, cylinder|Bamboo cut into lengths, all the same: tubes.|A tube for each TOE. It shares とう with 等.|つつ|水筒=すいとう=water bottle, flask;筒=つつ=tube=ぴん
怪|カイ|suspicious, mysterious|Your heart jumps: a hand comes up out of the earth.|A mysterious KItE. It shares かい with 会.|け,あや,あやしい,あやしむ|怪しい=あやしい=suspicious;妖怪=ようかい=ghost, monster;怪物=かいぶつ=monster
粒|リュウ|grain, drop|Rice so firm that each grain can stand.|YOU, little grain! りゅう. It shares りゅう with 流.|つぶ|粒=つぶ=grain, drop=りゅう,つび,つぼ;粒子=りゅうし=particle
詞|シ|part of speech, words|The official names for kinds of words.|SHE learns the words. It shares し with 司.|ことば|名詞=めいし=noun=なことば;動詞=どうし=verb;歌詞=かし=lyrics=うたことば;形容詞=けいようし=adjective
偉|イ|great, eminent|A person with a patrol of guards all round: someone great.|A great EEl. It shares い with 違.|えら,えらい|偉い=えらい=great, admirable;偉大=いだい=great, grand;偉人=いじん=great person
酔|スイ|drunk|Nine or ten jars of wine: drunk.|SWEEt wine makes you drunk. It shares すい with 水.|よ,よう,よい|酔う=よう=to get drunk=えう;酔っ払い=よっぱらい=drunk person;二日酔い=ふつかよい=hangover;泥酔=でいすい=being dead drunk
惜|セキ|regret, spare|A heart that clings to long ago: regret.|SECKs of regret. It shares せき with 昔.|お,おしい,おしむ|惜しい=おしい=regrettable, so close;惜しむ=おしむ=to begrudge, to regret;惜敗=せきはい=narrow defeat
穫|カク|harvest|Your hand gathers the grain before the small bird in the grass gets it.|Harvest a CACtus. It shares かく with 獲.||収穫=しゅうかく=harvest
佳|カ|excellent, beautiful|A person of two good plots of land: an excellent match.|An excellent CAr. It shares か with 加.||佳作=かさく=fine work, honourable mention
潤|ジュン|moisten, profit|Water flows to the king at the gate: he grows moist and rich.|A wet JUNe. It shares じゅん with 順.|うるお,うるおう,うるおす,うる,うるむ|利潤=りじゅん=profit;潤う=うるおう=to be moist, to profit;潤す=うるおす=to moisten;湿潤=しつじゅん=damp
悼|トウ|mourn|A heart before an empty place at the table: mourning.|I mourn my TOE. It shares とう with 到.|いた,いたむ|追悼=ついとう=mourning, memorial;悼む=いたむ=to mourn;哀悼=あいとう=condolence
乏|ボウ|scarce, poor|A slash across the path: nothing gets through, all is scarce.|A poor BOW. It shares ぼう with 防.|とぼ,とぼしい,とも,ともしい|乏しい=とぼしい=scarce=ともしい;欠乏=けつぼう=shortage
胃|イ|stomach|The part of the body where the field ends up: the stomach.|EEls in my stomach. It shares い with 位.||胃=い=stomach;胃腸=いちょう=stomach and bowels;胃薬=いぐすり=stomach medicine
該|ガイ|the said, applicable|The words fit: this is the very boar they meant.|The said GUY. It shares がい with 害.||該当=がいとう=corresponding to;当該=とうがい=the said, the relevant
赴|フ|go to, proceed|You run where the rod points.|FOOd! I go to it. It shares ふ with 付.|おもむ,おもむく|赴く=おもむく=to go, to proceed=おもぶく;赴任=ふにん=going to a new post;単身赴任=たんしんふにん=working away from one's family
桑|ソウ|mulberry|Three hands picking leaves off one tree: a mulberry, for the silkworms.|SO many mulberries. It shares そう with 総.|くわ|桑=くわ=mulberry;桑畑=くわばたけ=mulberry field=くわばた`,
    `
髄|ズイ|marrow|What the bones have running down the middle: marrow.|ZOO EEls have marrow. It shares ずい with 随.||骨髄=こつずい=bone marrow;脳髄=のうずい=brain;真髄=しんずい=essence
虎|コ|tiger|A tiger skin that got up on its legs: a tiger.|A COmic tiger. It shares こ with 戸.|とら|虎=とら=tiger;猛虎=もうこ=fierce tiger
盆|ボン|tray, Bon festival|A dish from which food is divided: a tray.|A BONe on a tray. It shares ぼん with 凡.||お盆=おぼん=Bon festival, tray;盆地=ぼんち=basin (land)
穂|スイ|ear (of grain)|Grain with its blessing: a full ear.|SWEEt ears of corn. It shares すい with 水.|ほ|稲穂=いなほ=ear of rice;穂=ほ=ear (of a plant);出穂=しゅっすい=coming into ear
壮|ソウ|robust, grand|The scholar jumps out of bed: robust.|SO robust. It shares そう with 装.|さかん|壮大=そうだい=grand, magnificent;壮観=そうかん=spectacular view;悲壮=ひそう=tragic but brave
堤|テイ|embankment|This is the earth that holds back the river: an embankment.|A TAble on the embankment. It shares てい with 提.|つつみ|堤防=ていぼう=embankment;防波堤=ぼうはてい=breakwater;堤=つつみ=bank, dyke
飢|キ|starve|Only a bare table where the food should be: hunger.|The KEY to the pantry! I'm starving. It shares き with 机.|う,うえる|飢える=うえる=to starve=かつえる;飢餓=きが=starvation;飢饉=ききん=famine
傍|ボウ|beside|A person spreads a cover and lets you sit beside them.|A BOW beside me. It shares ぼう with 防.|かたわ,かたわら,わき,おか,はた,そば|傍ら=かたわら=beside, while;傍観=ぼうかん=looking on;路傍=ろぼう=roadside
疫|エキ|epidemic|A sickness that strikes like a weapon: an epidemic.|EKe out the medicine: an epidemic! It shares えき with 役.|やく|免疫=めんえき=immunity;疫病=えきびょう=plague=やくびょう;検疫=けんえき=quarantine
累|ルイ|accumulate|Field after field, tied on one thread: they accumulate.|LOUIE's debts pile up. It shares るい with 類.||累計=るいけい=running total;累積=るいせき=accumulation
痴|チ|foolish|What you know has fallen sick: foolish.|CHEEky and foolish. It shares ち with 知.|し,しれる,おろか|痴漢=ちかん=groper;音痴=おんち=tone-deaf;痴呆=ちほう=dementia (older word)
搬|ハン|transport|Hands carry general goods: transport.|HAN transports it. It shares はん with 般.||運搬=うんぱん=transport;搬送=はんそう=conveyance;搬入=はんにゅう=bringing in
畳|ジョウ|tatami mat, fold|Straw from the field covers the floor in layers: tatami.|JOE's tatami. It shares じょう with 場.|ちょう,たた,たたむ,たたみ,かさ,かさなる|畳=たたみ=tatami=じょう,たとう;六畳=ろくじょう=six-mat (room);畳む=たたむ=to fold
癒|ユ|heal|On the sickbed under one roof, a month after the knife, body and heart heal.|YOU will heal. It shares ゆ with 輸.|い,いえる,いや,いやす|癒す=いやす=to heal;治癒=ちゆ=healing;癒着=ゆちゃく=adhesion, cosy ties
寸|スン|inch, measure|A hand and a dot, one inch above the wrist.|SUNny inch. すん.||寸法=すんぽう=measurements;寸前=すんぜん=just before;一寸=いっすん=one sun (3 cm)=ちょっと,ちょと,ちょいと
享|キョウ|enjoy, receive|A child under a good roof with enough to eat: enjoyment.|Enjoy KYOto. It shares きょう with 京.|こう,う,うける|享受=きょうじゅ=enjoying (rights);享年=きょうねん=one's age at death;享楽=きょうらく=pleasure
郭|カク|enclosure, outline|Enjoy the safety inside the town wall: an enclosure.|A CACtus fence. It shares かく with 各.|くるわ|輪郭=りんかく=outline;城郭=じょうかく=castle walls
尿|ニョウ|urine|Water from under a person's tail: urine.|NYO! Not here! にょう.|ゆばり,いばり,しと|尿=にょう=urine=ゆばり,いばり,ゆまり,ばり,しい,しし,しと;排尿=はいにょう=urination;夜尿症=やにょうしょう=bed-wetting
吐|ト|vomit, spit out|From the mouth to the earth: you spit it out.|TOtally sick. It shares と with 土.|は,はく,つ,つく|吐く=はく=to vomit, to breathe out=つく;吐き気=はきけ=nausea;吐露=とろ=laying bare (one's feelings)
宴|エン|banquet|Under one roof, women dance till the sun is up: a banquet.|A feast to the END. It shares えん with 円.|うたげ|宴会=えんかい=banquet, party;祝宴=しゅくえん=celebration feast
賓|ヒン|honoured guest|Only a few come under this roof, each with a shell: honoured guests.|HE's IN: the guest. It shares ひん with 品.||来賓=らいひん=guest of honour;賓客=ひんきゃく=honoured guest=ひんかく
虜|リョ|captive|A man in the tiger's grip: a captive.|A captive at a RYOkan. It shares りょ with 旅.|ろ,とりこ,とりく|捕虜=ほりょ=prisoner of war;虜=とりこ=captive (of love)=りょ
膚|フ|skin|A tiger's stripes over your stomach: skin.|FOOd for the skin. It shares ふ with 付.|はだ|皮膚科=ひふか=dermatology;完膚=かんぷ=unhurt skin
陶|トウ|pottery|Clay from the hill, wrapped round a tin: pottery.|A clay TOE. It shares とう with 登.|すえ|陶器=とうき=pottery=すえき;陶芸=とうげい=ceramic art;陶酔=とうすい=intoxication, rapture
鐘|ショウ|bell|Metal that calls the kids to school: a bell.|SHOW me the bell. It shares しょう with 小.|かね|鐘=かね=(temple) bell;警鐘=けいしょう=alarm bell
憾|カン|regret|A heart with too much feeling: regret.|I regret the CAN. It shares かん with 感.|うら,うらむ|遺憾=いかん=regrettable
畿|キ|the capital region|Fields tied to the capital by threads, guarded with spears.|The KEY to the capital. It shares き with 機.|みやこ|近畿=きんき=Kinki (region of Osaka and Kyoto)
磁|ジ|magnet, porcelain|A stone that pulls horns and threads: a magnet.|A JEEp magnet. It shares じ with 滋.||磁石=じしゃく=magnet=じせき;磁気=じき=magnetism;磁器=じき=porcelain
弥|や|all the more|A bow drawn back a small bit more, and more.|YAwn, still more. It shares や with 夜.|み,び,いや,いよ,いよいよ,わた,わたる|弥生時代=やよいじだい=Yayoi period
昆|コン|insect, multitude|Under the sun, so many that you can only compare them: insects.|A CONman among insects. It shares こん with 今.||昆虫=こんちゅう=insect;昆布=こんぶ=kelp=こぶ`,
    `
粗|ソ|coarse, rough|Rice straight from the shelf, not polished: coarse.|SO rough. It shares そ with 組.|あら,あらい|粗末=そまつ=crude, shabby;粗い=あらい=coarse;粗大ゴミ=そだいゴミ=bulky rubbish
訂|テイ|revise, correct|Words nailed down properly: corrected.|TAme the text. It shares てい with 停.|ただ,ただす|訂正=ていせい=correction;改訂=かいてい=revision
芽|ガ|bud, sprout|Grass poking up like a tusk: a sprout.|A GArden of sprouts. It shares が with 雅.|め|芽=め=bud, sprout;発芽=はつが=germination;芽生える=めばえる=to sprout
尻|しり|buttocks|What is under the flag, at the end of nine bones: the bottom.|SHE REAlly fell on her bottom. し, り.|こう|お尻=おしり=bottom, buttocks;目尻=めじり=outer corner of the eye
騎|キ|ride a horse|A strange figure on a horse: a rider.|The rider's KEY. It shares き with 奇.||騎士=きし=knight;騎手=きしゅ=jockey;騎馬=きば=on horseback
寧|ネイ|peaceful, polite|Under the roof, heart safe, net hung on its nail: peaceful.|NAY, be polite. ねい.|むし,むしろ|安寧=あんねい=public peace;丁寧語=ていねいご=polite language
循|ジュン|circulate|You step round and round behind your shield.|Round and round in JUNe. It shares じゅん with 盾.||循環=じゅんかん=circulation;悪循環=あくじゅんかん=vicious circle
刃|ジン|blade|A knife with a dot to mark the sharp side: the blade.|GIN on the blade. It shares じん with 人.|にん,は,やいば,き,きる|刃物=はもの=knife, cutlery;刃=は=blade=やいば;凶刃=きょうじん=assassin's blade
忍|ニン|endure, sneak|A blade over the heart, and you do not make a sound: you endure.|A NINja endures. It shares にん with 人.|しの,しのぶ,しのばせる|忍者=にんじゃ=ninja;忍ぶ=しのぶ=to endure, to conceal oneself;残忍=ざんにん=brutal
怠|タイ|lazy, neglect|The heart sits on its platform and does nothing: lazy.|Too lazy to TIE my shoes. It shares たい with 台.|おこた,おこたる,なま,なまける|怠ける=なまける=to be lazy;怠る=おこたる=to neglect;怠慢=たいまん=negligence;倦怠感=けんたいかん=weariness
如|ジョ|as if, like|The woman says it, and it is just as if she were there.|JOlly like it. It shares じょ with 女.|にょ,ごと,ごとし|突如=とつじょ=suddenly;欠如=けつじょ=lack;如何=いかが=how=どう,いかん
寮|リョウ|dormitory|A roof with one big bonfire for all: a dormitory.|A dorm in RIO. It shares りょう with 療.||寮=りょう=dormitory=つかさ;学生寮=がくせいりょう=student dormitory
塔|トウ|tower|Earth and straw fitted together higher and higher: a tower.|A tower on TOES. It shares とう with 搭.||塔=とう=tower, pagoda;五重塔=ごじゅうのとう=five-storey pagoda;管制塔=かんせいとう=control tower
沸|フツ|boil|Water dances like sticks shot from a bow: it boils.|It boils over my FOOTS. FOOTS-oo: ふつ.|わ,わく,わかす|沸く=わく=to boil;沸かす=わかす=to boil (water);沸点=ふってん=boiling point
鉛|エン|lead (metal)|Metal so soft it runs down the gully: lead.|Lead at the END. It shares えん with 沿.|なまり|鉛=なまり=lead (metal);色鉛筆=いろえんぴつ=coloured pencil
珠|シュ|pearl|A king's jewel, glowing on a red tree: a pearl.|SHOO, my pearl! It shares しゅ with 殊.|たま|真珠=しんじゅ=pearl;珠算=しゅざん=abacus calculation=たまざん
凝|ギョウ|freeze solid, be absorbed|Frozen by doubt, you stare: absorbed.|GYOza frozen solid. It shares ぎょう with 業.|こ,こる,こらす,こご,こごらす,こごらせる,こごる|凝る=こる=to be absorbed in, to get stiff=こごる,しこる;凝縮=ぎょうしゅく=condensation;凝視=ぎょうし=staring
苗|ビョウ|seedling|Little blades of grass in the field: seedlings.|A seedling: B, YO! It shares びょう with 描.|みょう,なえ,なわ|苗=なえ=seedling=みゃお,びょう;苗字=みょうじ=surname;種苗=しゅびょう=seeds and seedlings
獣|ジュウ|beast|Sparks in its eyes, one mouth open, it runs like a dog over the field: a beast.|The beast drinks JUIce. It shares じゅう with 十.|けもの,けだもの|獣=けもの=beast=けだもの,じゅう,しし;怪獣=かいじゅう=monster (in films);獣医=じゅうい=vet
哀|アイ|sorrow, pity|A mouth crying inside a robe: sorrow.|My EYE weeps. It shares あい with 愛.|あわ,あわれ,あわれむ,かな,かなしい|哀れ=あわれ=pitiful=あはれ;悲哀=ひあい=sorrow;哀しい=かなしい=sad
跳|チョウ|jump, leap|A leg twitches: an omen that it will jump.|A CHOsen jump. It shares ちょう with 兆.|は,はねる,と,とぶ,とび|跳ぶ=とぶ=to jump;跳ねる=はねる=to hop, to splash;跳躍=ちょうやく=jump, leap
灰|カイ|ash|What fire leaves at the foot of the cliff: ash.|A KItE in the ashes. It shares かい with 会.|はい|灰皿=はいざら=ashtray;灰色=はいいろ=grey=かいしょく;石灰=せっかい=lime (mineral)=いしばい
匠|ショウ|artisan, master|An axe kept in its own box: the tool of a master.|SHOW me, master. It shares しょう with 小.|たくみ|師匠=ししょう=master, teacher;意匠=いしょう=design
菓|カ|sweets, cake|Fruit from under the leaves: the first sweets.|A CAr full of sweets. It shares か with 果.||お菓子=おかし=sweets, snacks;和菓子=わがし=Japanese sweets;製菓=せいか=confectionery
垂|スイ|hang down, drip|Branches hanging down on both sides of a trunk.|SWEEt sap drips. It shares すい with 睡.|た,たれる,たらす,たれ,なんなんと,なんなんとす|垂直=すいちょく=vertical;垂れる=たれる=to hang down, to drip=しだれる;雨垂れ=あまだれ=raindrops from the eaves
蛇|ジャ|snake|A thing like a worm lives under the roof, curved like a spoon: a snake.|A snake called JAck. It shares じゃ with 邪.|だ,い,や,へび|蛇=へび=snake=じゃ,くちなわ,へみ;蛇口=じゃぐち=tap;大蛇=だいじゃ=huge snake=おろち
澄|チョウ|clear, transparent|Climb to where the water starts: it is clear.|CHOsen for its clearness. It shares ちょう with 頂.|す,すむ,すます|澄む=すむ=to become clear;清澄=せいちょう=clear;澄ます=すます=to look unconcerned, to listen hard
縫|ホウ|sew|The thread goes on slow feet down its road, stitch by stitch: sewing.|Sew at HOme. It shares ほう with 方.|ぬ,ぬう|縫う=ぬう=to sew;裁縫箱=さいほうばこ=sewing box;縫合=ほうごう=suture, stitches
僧|ソウ|monk|A person who prays for your ancestors: a monk.|SO calm, a monk. It shares そう with 層.||僧侶=そうりょ=monk, priest;僧=そう=monk
幾|キ|how many, some|Threads hanging from a loom: how many are there?|The KEY question: how many? It shares き with 機.|いく,いくつ,いくら|幾つ=いくつ=how many, how old;幾ら=いくら=how much;幾何学=きかがく=geometry`,
    `
眺|チョウ|gaze, view|Your eye looks far off for an omen: you gaze.|A CHOsen view. It shares ちょう with 兆.|なが,ながめる|眺める=ながめる=to gaze at;眺望=ちょうぼう=view;眺め=ながめ=view
憩|ケイ|rest|Tongue, self and heart all stop: a rest.|CAKE at rest time. It shares けい with 計.|いこ,いこい,いこう|休憩=きゅうけい=break, rest;憩い=いこい=rest, relaxation
媛|エン|beautiful lady|A woman whose hand every friend hopes to hold: a beautiful lady.|A lady to the END. It shares えん with 援.|ひめ|才媛=さいえん=talented woman;愛媛県=えひめけん=Ehime Prefecture
溝|コウ|ditch, gutter|A framework for water to run in: a ditch.|My COat fell in the ditch. It shares こう with 構.|みぞ|溝=みぞ=ditch, gap=こう,どぶ;排水溝=はいすいこう=drain
恭|キョウ|respectful|Hands together, heart bowed low: respectful.|Bow in KYOto. It shares きょう with 共.|うやうや,うやうやしい|恭しい=うやうやしい=respectful;恭賀新年=きょうがしんねん=Happy New Year
刈|か|mow, reap|A knife crossing the grass: you mow.|A CAr that mows. This is its Japanese reading.|がい,かい,かる|刈る=かる=to mow, to cut (hair);稲刈り=いねかり=rice reaping
錯|サク|mixed up, illusion|Metal from long ago, layers all mixed up.|A mixed SACK. It shares さく with 昨.|しゃく|錯覚=さっかく=illusion;錯誤=さくご=error;交錯=こうさく=intertwining
伯|ハク|count, eldest|A person with white hair: the eldest.|HACK, says the count. It shares はく with 白.||画伯=がはく=great painter;伯父=おじ=uncle=はくふ,しゅくふ,えおじ;伯母=おば=aunt=はくぼ,しゅくぼ;伯爵=はくしゃく=count, earl
帽|ボウ|hat|Cloth that keeps the sun out of your eyes: a hat.|A hat with a BOW. It shares ぼう with 冒.|もう,ずきん,おお,おおう|帽子=ぼうし=hat;脱帽=だつぼう=taking off one's hat
穀|コク|cereal, grain|The scholar covers the grain and beats it: cereals.|COCOnuts and grain. It shares こく with 国.||穀物=こくもつ=cereals, grain;穀類=こくるい=grains;脱穀=だっこく=threshing
柿|かき|persimmon|A tree whose fruit goes to market: persimmon.|CAr KEys for a persimmon. It shares かき with 垣.|し|柿=かき=persimmon=こけら;渋柿=しぶがき=bitter persimmon
陵|リョウ|imperial tomb, hill|Slow feet climb the earth steps of the hill: an emperor's tomb.|A tomb in RIO. It shares りょう with 良.|みささぎ|丘陵地=きゅうりょうち=hilly land;陵墓=りょうぼ=imperial tomb;陵=みささぎ=imperial tomb=みはか,りょう
霧|ム|fog|Rain so fine that seeing is a task: fog.|MOOve slowly in fog. It shares む with 務.|ぼう,ぶ,きり|霧=きり=fog;濃霧=のうむ=dense fog;霧雨=きりさめ=drizzle
魂|コン|soul|A demon light as a cloud: the soul.|A CONman's soul. It shares こん with 今.|たましい,たま|魂=たましい=soul=だましい,たま,こん;霊魂=れいこん=soul, spirit
枯|コ|wither|An ancient tree: it withers.|COcoa trees wither. It shares こ with 古.|か,かれる,からす|枯れる=かれる=to wither;枯れ葉=かれは=dead leaf;枯渇=こかつ=running dry
弊|ヘイ|evil, my humble|Two hands hold up a torn cloth: this humble thing is mine.|HEY, it's torn. It shares へい with 並.||弊社=へいしゃ=our company (humble);弊害=へいがい=bad effect;疲弊=ひへい=exhaustion
妃|ヒ|princess, queen consort|A woman who holds herself like a queen.|HE married a princess. It shares ひ with 皮.|きさき|王妃=おうひ=queen;妃殿下=ひでんか=Her Royal Highness
舶|ハク|ocean-going ship|A boat with white sails: a big ship.|HACK, seasick on the ship. It shares はく with 白.||船舶=せんぱく=ship, vessel;舶来=はくらい=imported
餓|ガ|starve|Food! Give it to me! I am starving.|GAh, I'm starving. It shares が with 我.|う,うえる|餓死=がし=starving to death=がしん;飢餓状態=きがじょうたい=state of starvation
腎|ジン|kidney|The body's loyal retainer, always washing up: the kidney.|GIN is bad for kidneys. It shares じん with 人.||腎臓=じんぞう=kidney;肝腎=かんじん=essential
窮|キュウ|be stuck, extreme|A body bent like a bow, stuck in a hole.|A CUE stuck in a hole. It shares きゅう with 究.|きょう,きわ,きわめる,きわまる,きわまり,きわみ|窮屈=きゅうくつ=cramped, tight;窮地=きゅうち=difficult situation;困窮=こんきゅう=poverty
掌|ショウ|palm, administer|The part of the hand that covers the mouth: the palm.|SHOW me your palm. It shares しょう with 賞.|てのひら,たなごころ|車掌=しゃしょう=conductor (on a train);掌=てのひら=palm (of the hand)=たなごころ,しょう;掌握=しょうあく=taking control
麗|レイ|lovely, graceful|A deer with a perfect pair of antlers: graceful.|A RAY of beauty. It shares れい with 礼.|うるわ,うるわしい,うら,うららか|綺麗=きれい=beautiful, clean;華麗=かれい=splendid;麗しい=うるわしい=lovely
臭|シュウ|stink|A big smell, and it comes from oneself: stink.|A SHOE that stinks. It shares しゅう with 週.|くさ,くさい,にお,におう,におい|臭い=くさい=stinking=におい;悪臭=あくしゅう=bad smell;消臭剤=しょうしゅうざい=deodoriser
釜|かま|iron pot|Father's pot, cast from melted metal.|KArate MAster's pot. It shares かま with 鎌.|ふ|釜=かま=iron pot;釜飯=かまめし=rice cooked in a small pot
悦|エツ|joy, ecstasy|The heart jumps like a brother with horns: joy.|It gETS you overjoyed. It shares えつ with 越.|よろこ,よろこぶ,よろこばす|喜悦=きえつ=joy;悦に入る=えつにいる=to be pleased with oneself
縛|バク|bind, tie up|Thread pulled tight, inch by inch, round the garden patch: bound.|Tied BAcK. It shares ばく with 爆.|しば,しばる|縛る=しばる=to tie up;束縛=そくばく=restraint;呪縛=じゅばく=spell (that binds one)
暦|レキ|calendar|How the sun moves over the cliff and the grove: a calendar.|I RECKon the days: れき. It shares れき with 歴.|りゃく,こよみ|西暦=せいれき=Western calendar (AD);暦=こよみ=calendar=れき;旧暦=きゅうれき=old lunar calendar
宜|ギ|good, all right|A roof and a full shelf: all is well.|A GEEk says all right. It shares ぎ with 技.|よろ,よろしい,よろしく|便宜=べんぎ=convenience=びんぎ;適宜=てきぎ=as appropriate;宜しい=よろしい=good, all right (polite)
盲|モウ|blind|An eye that has lost its sight.|MOW blind. It shares もう with 毛.|めくら|盲目=もうもく=blindness;盲点=もうてん=blind spot;盲導犬=もうどうけん=guide dog`,
    `
粋|スイ|stylish, essence|Of ninety grains of rice, only the finest: the essence.|SWEEt style. It shares すい with 酔.|いき|純粋な=じゅんすいな=pure;粋=いき=stylish, chic=すい;抜粋=ばっすい=extract
辱|ジョク|humiliate|A dragon made to crawl by inches: humiliated.|A JOke at COOk's cost. じょく.|はずかし,はずかしめる|侮辱=ぶじょく=insult;辱める=はずかしめる=to humiliate;雪辱=せつじょく=getting even
轄|カツ|control, jurisdiction|The car cannot leave from under this roof without a word from him: control.|CATS in control. It shares かつ with 割.|くさび|管轄=かんかつ=jurisdiction;直轄=ちょっかつ=direct control
猿|エン|monkey|A beast with a mouth like ours, sitting on the earth in its robe of fur.|A monkey to the END. It shares えん with 園.|さる|猿=さる=monkey=ましら,まし;類人猿=るいじんえん=ape
弦|ゲン|bowstring|A bow with a mysterious hum: its string.|AGAIN the string hums: げん. It shares げん with 玄.|つる|弦=つる=bowstring=げん;弦楽器=げんがっき=stringed instrument;管弦楽=かんげんがく=orchestral music
窒|チツ|block up, nitrogen|Something arrives in the hole and blocks it.|He CHEATS by blocking it. CHEETS-oo: ちつ. It shares ちつ with 秩.||窒息=ちっそく=suffocation;窒素=ちっそ=nitrogen
炊|スイ|cook (rice)|You blow on the fire with a yawn: the rice is cooking.|SWEEt rice. It shares すい with 吹.|た,たく,だ,だき|炊く=たく=to cook (rice);炊飯器=すいはんき=rice cooker;自炊=じすい=cooking for oneself
洪|コウ|flood|All the waters come together: a flood.|My COat got flooded. It shares こう with 港.||洪水=こうずい=flood
摂|セツ|take in, act for|A hand to the ear: you take in every drop.|SETS of vitamins. It shares せつ with 接.|しょう,おさ,おさめる,かね,かねる,と,とる|摂取=せっしゅ=intake;摂氏=せっし=Celsius;摂理=せつり=providence
飽|ホウ|be tired of, have enough|Food wrapped inside you: you have had enough.|Enough, go HOme. It shares ほう with 包.|あ,あきる,あかす,あく|飽きる=あきる=to get tired of;飽和=ほうわ=saturation;飽くまで=あくまで=to the end, persistently
冗|ジョウ|superfluous|A cover on a table nobody uses: not needed.|JOE's jokes are superfluous. It shares じょう with 上.||冗談=じょうだん=joke=ぎだん,げだん;冗長=じょうちょう=long-winded
桃|トウ|peach|A tree that brings good omens: the peach.|A peach on my TOE. It shares とう with 逃.|もも|桃=もも=peach;桃色=ももいろ=pink;白桃=はくとう=white peach
狩|シュ|hunt|You protect yourself from the beast: you hunt it.|SHOO the beast! It shares しゅ with 守.|か,かる,かり,が,がり|狩り=かり=hunting;狩猟=しゅりょう=hunting;潮干狩り=しおひがり=clam digging
朱|シュ|vermilion|A tree with a cut across it, red inside.|SHOO, wet red paint! It shares しゅ with 珠.|あけ|朱色=しゅいろ=vermilion;朱肉=しゅにく=red ink pad;朱印=しゅいん=red seal
渦|カ|whirlpool|Water winding round and round: a whirlpool.|A CAr in a whirlpool. It shares か with 過.|うず|渦=うず=whirlpool;渦巻き=うずまき=spiral;渦中=かちゅう=in the middle of (a scandal)
紳|シン|gentleman|He comes to report with a thread of silk at his waist: a gentleman.|A gentleman's SHIN. It shares しん with 申.||紳士=しんし=gentleman;紳士服=しんしふく=menswear
枢|スウ|pivot, centre|The wooden post on which the whole district turns: the pivot.|SUE is the pivot. It shares すう with 数.|しゅ,とぼそ,からくり|中枢=ちゅうすう=centre, core;枢軸=すうじく=axis, pivot
卑|ヒ|lowly, mean|A head bowed so low that the hand hangs down: lowly.|HE is lowly. It shares ひ with 皮.|いや,いやしい,いやしむ,いやしめる|卑怯=ひきょう=cowardly;卑しい=いやしい=vulgar, humble;卑屈=ひくつ=servile;卑劣=ひれつ=mean, dirty
碑|ヒ|stone monument|Even for the lowly, a stone remembers: a monument.|HE has a monument. It shares ひ with 卑.|いしぶみ|石碑=せきひ=stone monument;記念碑=きねんひ=memorial
鍛|タン|forge, train|Metal hammered step by step into a weapon: forged.|TAN from the forge. It shares たん with 短.|きた,きたえる|鍛える=きたえる=to train, to forge;鍛錬=たんれん=training, discipline;鍛冶屋=かじや=blacksmith
鼓|コ|drum|A standing drum, and a stick in the hand: beat it.|COmic drum. It shares こ with 古.|つづみ|太鼓=たいこ=drum;鼓動=こどう=heartbeat;鼓膜=こまく=eardrum;鼓=つづみ=hand drum
裸|ラ|naked|A coat off, bare as a peeled fruit: naked.|RA! Naked! ら.|はだか|裸=はだか=naked;裸足=はだし=barefoot=せんそく;裸体=らたい=naked body
猶|ユウ|delay, still|The beast sniffs at the jar and hesitates: a delay.|YOU delay. It shares ゆう with 由.|ゆ,なお|猶予=ゆうよ=postponement, grace;執行猶予=しっこうゆうよ=suspended sentence
塊|カイ|lump, mass|A demon made of earth: just a lump.|A lump on a KItE. It shares かい with 会.|け,かたまり,つちくれ|塊=かたまり=lump;金塊=きんかい=gold bar;団塊=だんかい=mass (as in baby boomers)
旋|セン|revolve|One foot planted, you turn in every direction.|CENts spinning round. It shares せん with 線.|め,めぐる,いばり|旋回=せんかい=turning, circling;旋律=せんりつ=melody;斡旋=あっせん=mediation
幣|ヘイ|money, offering|Cloth so old it is torn was once used as money.|HEY, money! It shares へい with 弊.|ぬさ|紙幣=しへい=paper money;貨幣=かへい=money, currency
膜|マク|membrane|Skin so thin that the big sun over the grass shines through.|MACK-oo the membrane. It shares まく with 幕.||膜=まく=membrane;粘膜=ねんまく=mucous membrane
扇|セン|fan|Wings that open like a door: a fan.|A fan for two CENts. It shares せん with 線.|おうぎ|扇子=せんす=folding fan;扇風機=せんぷうき=electric fan;扇=おうぎ=folding fan=おおぎ
脇|わき|armpit, side|The part of the body where three powers meet: under the arm.|WACKy armpits. わ, き.|きょう,わけ|脇=わき=side, armpit=かたわら;脇役=わきやく=supporting role;両脇=りょうわき=both sides
腸|チョウ|intestines|The part of the body that winds in rays round the middle: the bowels.|CHOp through the bowels. It shares ちょう with 長.|はらわた,わた|大腸=だいちょう=large intestine=おおわた;盲腸=もうちょう=appendix;浣腸=かんちょう=enema`,
    `
憎|ゾウ|hate|A heart still angry with an ancestor: hate.|I hate ZOmbies. It shares ぞう with 贈.|にく,にくむ,にくい,にくらしい,にくしみ|憎む=にくむ=to hate;憎い=にくい=hateful;愛憎=あいぞう=love and hate;憎しみ=にくしみ=hatred
槽|ソウ|tank, tub|A wooden tub, big enough for all the officials.|SO big a tub. It shares そう with 曹.|ふね|水槽=すいそう=water tank;浴槽=よくそう=bathtub
鍋|なべ|cooking pot|Metal bent round into a pot.|NAn BEcomes soup in the pot. な, べ.|か|鍋=なべ=pot, hotpot;鍋物=なべもの=hotpot dish
慈|ジ|mercy|Threads from heart to heart: mercy.|JEEp of mercy. It shares じ with 滋.|いつく,いつくしむ|慈善=じぜん=charity;慈悲=じひ=mercy;慈しむ=いつくしむ=to love tenderly
肯|コウ|agree, consent|You stop, and your body nods: agreed.|COat? Yes. It shares こう with 工.|がえんじ,がえんじる|肯定=こうてい=affirmation;肯定的=こうていてき=affirmative, positive
漬|つ|pickle, soak|Left in water, and you can blame no one: pickled.|TWO pickles. TSU: a Japanese reading.|し,つける,つかる,づ,づけ|漬物=つけもの=pickles;漬ける=つける=to pickle, to soak;一夜漬け=いちやづけ=cramming overnight
燥|ソウ|dry up|Fire near goods stacked under a tree: they dry up.|SO dry. It shares そう with 操.|はしゃ,はしゃぐ|乾燥機=かんそうき=drier;焦燥=しょうそう=impatience;高燥=こうそう=high and dry
糾|キュウ|twist, investigate|Threads twisted together. You pick them apart: an investigation.|A CUE to investigate. It shares きゅう with 級.|ただ,ただす|糾弾=きゅうだん=denunciation;紛糾=ふんきゅう=complication
墳|フン|burial mound|Earth over ten shells, grown with grass: a mound.|No FUN in a tomb. It shares ふん with 噴.||古墳=こふん=ancient burial mound;墳墓=ふんぼ=tomb
坪|つぼ|unit of area (3.3 square metres)|A bit of flat earth: about two mats.|TWO BOats on one plot. TSU-bo: つぼ.|へい|坪=つぼ=tsubo (3.3 square metres);建坪=たてつぼ=floor area
紺|コン|navy blue|Thread as dark as sweet berries: navy blue.|A CONman in navy blue. It shares こん with 困.||紺色=こんいろ=navy blue;濃紺=のうこん=dark navy
慌|コウ|panic, be flustered|A heart gone wild: panic.|I panic without my COat. It shares こう with 荒.|あわ,あわてる,あわただしい|慌てる=あわてる=to be flustered;恐慌=きょうこう=panic;慌ただしい=あわただしい=hurried, busy
娯|ゴ|amusement|A lady of Wu, singing and dancing: amusement.|GO have fun. It shares ご with 誤.||娯楽=ごらく=entertainment
舌|ゼツ|tongue|A tongue sticking out of an open mouth.|My tongue says ZETS! ZETS-oo: ぜつ. It shares ぜつ with 絶.|した|舌=した=tongue;毒舌=どくぜつ=sharp tongue
羅|ラ|gauze, spread out|A net of fine thread spread out for small birds: gauze.|RA! The net is out. It shares ら with 裸.|うすもの|羅列=られつ=listing one after another;網羅=もうら=covering everything
峡|キョウ|gorge|Water squeezed between mountains: a gorge.|A gorge near KYOto. It shares きょう with 狭.|こう,はざま|海峡=かいきょう=strait;峡谷=きょうこく=gorge, canyon
俸|ホウ|salary|What a person is offered for their work: a salary.|Bring the salary HOme. It shares ほう with 奉.||年俸=ねんぽう=annual salary;俸給=ほうきゅう=salary
厘|リン|tiny amount|A village at the foot of a huge cliff looks tiny.|A tiny RINg. It shares りん with 林.||一分一厘=いちぶいちりん=a tiny bit;九分九厘=くぶくりん=almost certainly
峰|ホウ|peak|Slow feet climb the mountain to where the last plant grows: the peak.|The peak is HOme. It shares ほう with 縫.|みね,ね|峰=みね=peak, ridge;連峰=れんぽう=mountain range;最高峰=さいこうほう=highest peak
醸|ジョウ|brew|A jar stuffed as full as a bulging robe, bubbling away: it brews.|JOE brews. It shares じょう with 嬢.|かも,かもす|醸造=じょうぞう=brewing;醸し出す=かもしだす=to create (an atmosphere)
弔|チョウ|mourn|A bow leaned on a stick, put down for good: you mourn.|A CHOsen day to mourn. It shares ちょう with 丁.|とむら,とむらう,とぶら,とぶらう|弔う=とむらう=to mourn=とぶらう;弔問=ちょうもん=visit of condolence;慶弔=けいちょう=celebrations and funerals
乙|オツ|second, stylish|A swan with a curved neck, second in line.|OATS come second. OATS-oo: おつ.|いつ,おと,きのと|甲乙=こうおつ=first and second, better and worse;乙女=おとめ=maiden=しょうじょ
汁|ジュウ|juice, soup|Water boiled ten times with bones: soup.|JUIce! It shares じゅう with 十.|しる,つゆ|味噌汁=みそしる=miso soup;汁=しる=juice, soup=つゆ;果汁=かじゅう=fruit juice
尼|ニ|nun|Under a plain roof with only a spoon to her name: a nun.|A nun on her KNEEs. It shares に with 二.|あま|尼=あま=nun=に;尼僧=にそう=nun
遍|ヘン|all over, times|Pages carried from door to door along every road: all over.|A HEN goes all over. It shares へん with 編.|あまね,あまねく|普遍=ふへん=universal;普遍的=ふへんてき=universal;一遍=いっぺん=once
衡|コウ|balance|A big load hooked on both sides of the road: it has to balance.|My COat keeps its balance. It shares こう with 行.||均衡=きんこう=balance;平衡=へいこう=equilibrium;度量衡=どりょうこう=weights and measures
薫|クン|fragrant|Grass burning slowly, its scent hanging heavy: fragrant.|A fragrant COON. It shares くん with 勲.|かお,かおる|薫る=かおる=to be fragrant;薫製=くんせい=smoked food
猟|リョウ|hunting|You use every spark of wit against the beast: hunting.|Hunting in RIO. It shares りょう with 漁.|かり,か,かる|猟師=りょうし=hunter;猟犬=りょうけん=hunting dog=かりいぬ;密猟=みつりょう=poaching
款|カン|clause, goodwill|The scholar shows you clause after clause until you yawn.|CAN you read each clause? It shares かん with 歓.||定款=ていかん=articles of association;約款=やっかん=terms of an agreement;借款=しゃっかん=loan (between states)
閲|エツ|inspect, review|A brother with horns stands at the gate and inspects all who pass.|He gETS to inspect. It shares えつ with 悦.|けみ,けみする|閲覧=えつらん=reading, browsing;検閲=けんえつ=censorship;校閲=こうえつ=proofreading`,
    `
偵|テイ|spy|A person who reads your fortune and your purse: a spy.|A spy under the TAble. It shares てい with 貞.||探偵=たんてい=detective;偵察=ていさつ=scouting
喝|カツ|shout, scold|A mouth hot as the sun lets fly: a shout.|He shouts at CATS. It shares かつ with 渇.||恐喝=きょうかつ=blackmail;一喝=いっかつ=one loud scolding;喝采=かっさい=applause
胎|タイ|womb|The part of the body that is a platform for new life: the womb.|TIEd to the womb. It shares たい with 怠.||胎児=たいじ=foetus;母胎=ぼたい=mother's womb;胎動=たいどう=foetal movement, first signs
酵|コウ|ferment|The jar sits from childhood to old age: it ferments.|COcoa beans ferment. It shares こう with 孝.||発酵=はっこう=fermentation;酵母=こうぼ=yeast;酵素=こうそ=enzyme
憤|フン|indignant|A heart like a dry grass fire ten feet high: indignant.|No FUN: I'm indignant. It shares ふん with 墳.|いきどお,いきどおる|憤慨=ふんがい=indignation;憤る=いきどおる=to be indignant=むずかる;義憤=ぎふん=righteous anger
遮|シャ|block, interrupt|Twenty people camped round a fire on the road: it is blocked.|A SHArk blocks the road. It shares しゃ with 車.|さえぎ,さえぎる|遮断=しゃだん=cutting off;遮る=さえぎる=to block, to interrupt=さいぎる;遮光=しゃこう=shading from light
扉|ヒ|door|You pushed the wrong way: it is that kind of door.|HE is at the door. It shares ひ with 非.|とびら|扉=とびら=door;門扉=もんぴ=gate door
硫|リュウ|sulphur|Stone that melts and flows like a river from the volcano: sulphur.|YOU smell sulphur. It shares りゅう with 流.||硫酸=りゅうさん=sulphuric acid;硫黄=いおう=sulphur=ゆおう
挫|ザ|crush, sprain|Two people fall to the earth, and one hand is crushed.|ZAp! Crushed. It shares ざ with 座.|さ,くじ,くじく,くじける|挫折=ざせつ=setback, failure;捻挫=ねんざ=sprain;挫く=くじく=to sprain, to crush
挟|キョウ|put between, pinch|A hand holds something squeezed between two sides.|Pinched in KYOto. It shares きょう with 峡.|しょう,はさ,はさむ,はさまる,わきばさ,わきばさむ,さしはさ,さしはさむ|挟む=はさむ=to put between=さしはさむ;挟撃=きょうげき=attack from both sides
窃|セツ|steal|Seven swords gone through a hole in the wall: stolen.|He stole two SETS. SETS-oo: せつ. It shares せつ with 切.|ぬす,ぬすむ,ひそ,ひそか|窃盗=せっとう=theft;剽窃=ひょうせつ=plagiarism
泡|ホウ|bubble, foam|Air wrapped in water: a bubble.|HOme-made bubbles. It shares ほう with 包.|あわ|泡=あわ=bubble, foam=あぶく;気泡=きほう=air bubble;発泡=はっぽう=foaming
又|ユウ|again, or also|A right hand reaching out, once again.|This one is usually read in Japanese: また. Its old reading is ゆう, as in 友.|また,またの|又=また=again, also;又は=または=or
慨|ガイ|lament|The heart sees it is already too late: it laments.|A sad GUY laments. It shares がい with 概.||感慨=かんがい=deep emotion;感慨深い=かんがいぶかい=deeply moving
紡|ボウ|spin (thread)|Pull the thread in one direction and it spins.|Spin a BOW. It shares ぼう with 坊.|つむ,つむぐ|紡績=ぼうせき=spinning;紡ぐ=つむぐ=to spin (thread);混紡=こんぼう=mixed yarn
恨|コン|grudge, resent|A stubborn heart that will not forgive: a grudge.|A grudge against a CONman. It shares こん with 根.|うら,うらむ,うらめしい|恨む=うらむ=to resent;痛恨=つうこん=deep regret;恨み=うらみ=grudge
肪|ボウ|animal fat|The body spreads in every direction: fat.|Fat BOY-oh! It shares ぼう with 坊.||脂肪=しぼう=fat;体脂肪=たいしぼう=body fat
扶|フ|aid, support|A husband holds out his hand: support.|FOOd support. It shares ふ with 夫.|たす,たすける|扶養=ふよう=supporting (a family);扶助=ふじょ=aid
戯|ギ|play, frolic|A man in a tiger skin leaps over spikes with a spear: it is a play.|GHEE, what a play! It shares ぎ with 技.|げ,たわむ,たわむれる,ざ,ざれる,じゃ,じゃれる|戯れる=たわむれる=to play, to frolic=ざれる,じゃれる;遊戯=ゆうぎ=game, play;戯曲=ぎきょく=play (drama)
忌|キ|mourning, detest|The heart turns in on itself: mourning.|KEYs locked away in mourning. It shares き with 己.|い,いむ,いみ,いまわしい|忌まわしい=いまわしい=abominable;忌避=きひ=evasion;禁忌=きんき=taboo
濁|ダク|muddy|Water full of nets and insects: muddy.|A muddy DUCK. DUCK-oo: だく.|じょく,にご,にごる,にごす|濁る=にごる=to become muddy;濁流=だくりゅう=muddy stream;汚濁=おだく=pollution
奔|ホン|run, gallop|Ten big men running, hands pumping: a gallop.|HONk and run. It shares ほん with 本.|はし,はしる|奔走=ほんそう=running about=ほんそ;奔放=ほんぽう=wild, unrestrained;奔流=ほんりゅう=torrent
斗|ト|dipper, 18 litres|A dipper with two drops falling from it.|TOss in a dipper. It shares と with 図.|とう|北斗七星=ほくとしちせい=Big Dipper;一斗=いっと=one to (18 litres)
迅|ジン|swift|A darting bird crosses the road: swift.|Swift GIN. It shares じん with 人.||迅速=じんそく=quick, prompt;奮迅=ふんじん=furious energy
肖|ショウ|resemble|A small body, just like its parent: it resembles.|SHOW me who you resemble. It shares しょう with 小.|あやか,あやかる|肖像=しょうぞう=portrait;肖像画=しょうぞうが=portrait painting;不肖=ふしょう=unworthy
鉢|ハチ|bowl, pot|A metal thing the shape of an open book: a bowl.|A bowl with a HATCH. HATCH-ee: はち. It shares はち with 八.|はつ|鉢=はち=bowl, pot;植木鉢=うえきばち=plant pot;火鉢=ひばち=charcoal brazier
朽|キュウ|rot, decay|A tree that a nail bends out of, soft with rot.|A rotten CUE. It shares きゅう with 究.|く,くちる|朽ちる=くちる=to rot;不朽=ふきゅう=immortal;老朽化=ろうきゅうか=ageing (of buildings)
殻|カク|shell, husk|The scholar on the table hides from the weapon under a cover: his shell.|A CACtus shell. It shares かく with 格.|こく,ばい,から,がら|殻=から=shell, husk=がら,かく,かい,かいご;地殻=ちかく=earth's crust;貝殻=かいがら=seashell
藩|ハン|feudal domain|Watch over the grass and the water: this is the lord's domain.|HAN rules the domain. It shares はん with 半.||藩=はん=feudal domain;藩主=はんしゅ=lord of a domain
沙|サ|sand|Where the water is few, there is sand.|SAnd. It shares さ with 砂.|しゃ,すな,よなげる|沙汰=さた=news, affair;音沙汰=おとさた=news (from someone);沙漠=さばく=desert (older spelling)
媒|バイ|go-between, medium|A woman who knows a certain man for you: a go-between.|BUY from a go-between. It shares ばい with 買.|なこうど|媒体=ばいたい=medium;媒介=ばいかい=mediation;触媒=しょくばい=catalyst`,
    `
禅|ゼン|Zen|A simple life before the altar: Zen.|ZEN is ぜん. It shares ぜん with 善.|せん,しずか,ゆず,ゆずる|禅=ぜん=Zen;座禅=ざぜん=Zen meditation;禅寺=ぜんでら=Zen temple
嘱|ショク|entrust, request|By word of mouth it now belongs to you: entrusted.|A SHOCK of a request. It shares しょく with 食.|しょくする,たの,たのむ|嘱託=しょくたく=part-time contract employee;委嘱=いしょく=commissioning
胴|ドウ|torso|The part of the body that is the same all the way down: the torso.|DOUGH round the torso. It shares どう with 銅.||胴=どう=torso;胴体=どうたい=torso, fuselage;胴上げ=どうあげ=tossing someone in the air
迭|テツ|replace, rotate|Lose your post and take the road: you are replaced.|He gETS replaced: TETS-oo, てつ. It shares てつ with 鉄.||更迭=こうてつ=reshuffle, dismissal
挿|ソウ|insert|A hand pushes the spade into the ground: it is inserted.|SO, insert it. It shares そう with 送.|さ,さす,はさ,はさむ|挿入=そうにゅう=insertion;挿絵=さしえ=illustration;挿す=さす=to insert
嵐|あらし|storm|Wind roaring down the mountain: a storm.|A RAsh SHEep in the storm. あ, ら, し.|らん|嵐=あらし=storm;砂嵐=すなあらし=sandstorm
椎|ツイ|vertebra, chinquapin tree|Small birds perch along the tree like bones along a spine.|TWEEt from the spine: つい. It shares つい with 追.|すい,つち,う,うつ|脊椎=せきつい=spine;椎間板=ついかんばん=spinal disc;椎=しい=chinquapin tree
絹|ケン|silk|Thread from the mouth of a soft-bodied worm: silk.|KEN wears silk. It shares けん with 県.|きぬ|絹=きぬ=silk;絹糸=きぬいと=silk thread=けんし;正絹=しょうけん=pure silk;人絹=じんけん=rayon
陪|バイ|accompany|I stand on the hill beside you and speak when asked: I accompany.|BUY one, bring one along. It shares ばい with 倍.||陪審=ばいしん=jury;陪審員=ばいしんいん=juror
剖|ボウ|dissect|They stand round, mouths open, while the knife goes in: a dissection.|Dissect a BOW. It shares ぼう with 某.||解剖=かいぼう=dissection, autopsy;解剖学=かいぼうがく=anatomy
譜|フ|musical score, genealogy|Words are the usual way, but this writes down notes: a score.|A score for a FOOl. It shares ふ with 普.||楽譜=がくふ=musical score;系譜=けいふ=genealogy;年譜=ねんぷ=chronological record
悠|ユウ|leisurely, distant|A person taps a stick, heart at ease: leisurely.|YOU take it easy. It shares ゆう with 友.||悠々=ゆうゆう=calm, leisurely;悠長=ゆうちょう=slow, easygoing;悠久=ゆうきゅう=eternal
淑|シュク|graceful, ladylike|Uncle's wife moves like water: ladylike.|SHUCKs, how ladylike! SHOOK: しゅく. It shares しゅく with 宿.|しと,しとやか|淑女=しゅくじょ=lady;貞淑=ていしゅく=chaste, virtuous
帆|ハン|sail|An ordinary cloth that catches the wind: a sail.|HAN sets sail. It shares はん with 半.|ほ|帆=ほ=sail;帆船=はんせん=sailing ship=ほぶね;出帆=しゅっぱん=setting sail
暁|ギョウ|dawn|The sun climbs over the piled earth: dawn.|GYOza at dawn. It shares ぎょう with 業.|きょう,あかつき,さと,さとる|暁=あかつき=dawn=あかとき;今暁=こんぎょう=early this morning
傑|ケツ|outstanding|A person who, one evening, stands with both heels on the treetop: outstanding.|KETch up with him! KETS-oo: けつ. It shares けつ with 決.|すぐ,すぐれる|傑作=けっさく=masterpiece;豪傑=ごうけつ=hero, bold man;傑出=けっしゅつ=standing out
笛|テキ|flute, whistle|Bamboo with a reason for its holes: a flute.|A TECH flute. TECK-ee: てき. It shares てき with 的.|ふえ|笛=ふえ=flute, whistle=ちゃく;警笛=けいてき=horn, alarm whistle;口笛=くちぶえ=whistling;汽笛=きてき=steam whistle
奴|ド|slave, fellow|A hand grips the woman: a slave.|DOn't make slaves. It shares ど with 土.|やつ,やっこ|奴隷=どれい=slave;奴=やつ=guy, fellow=やっこ,しゃつ,め,やつこ,つぶね,やつこらま;守銭奴=しゅせんど=miser
錠|ジョウ|lock, tablet|Metal that fixes the door: a lock.|JOE locks up. It shares じょう with 定.||錠剤=じょうざい=tablet, pill;手錠=てじょう=handcuffs;錠前=じょうまえ=lock
拳|ケン|fist|A hand rolled up: a fist.|KEN's fist. It shares けん with 券.|げん,こぶし|拳=こぶし=fist=けん;拳銃=けんじゅう=pistol;太極拳=たいきょくけん=tai chi
遷|セン|move, transition|You take your big self down the west road: you move.|It costs CENts to move. It shares せん with 千.|うつ,うつる,うつす,みやこがえ|変遷=へんせん=changes, transition;遷都=せんと=moving the capital;左遷=させん=demotion
拙|セツ|clumsy|The hand goes out and knocks over the glass: clumsy.|Clumsy with SETS. It shares せつ with 切.|つたな,つたない|拙い=つたない=clumsy, poor=まずい;稚拙=ちせつ=childish, crude;巧拙=こうせつ=skill or lack of it
侍|ジ|samurai, attend on|A person who guards the temple: a samurai.|A samurai in a JEEp. It shares じ with 時.|し,さむらい,はべ,はべる|侍=さむらい=samurai=さぶらい;侍従=じじゅう=chamberlain;侍医=じい=court doctor
尺|シャク|measure, about 30 cm|A hand opened wide to measure a length.|SHACKs are measured. SHACK-oo: しゃく. It shares しゃく with 釈.||尺度=しゃくど=measure, standard;縮尺=しゅくしゃく=scale (of a map);巻き尺=まきじゃく=tape measure
峠|とうげ|mountain pass|On the mountain, where up turns into down: the pass.|TOE GEts sore on the pass. とう, げ.||峠=とうげ=mountain pass;峠道=とうげみち=road over a pass
篤|トク|earnest, serious|A bamboo horse, ridden with all his heart: earnest.|He TALKs earnestly. TOCK-oo: とく. It shares とく with 特.|あつ,あつい|危篤=きとく=critical condition;篤志=とくし=charity;温厚篤実=おんこうとくじつ=gentle and sincere
渇|カツ|thirst|Water dried by the sun, not a spoonful left: thirst.|Thirsty CATS. It shares かつ with 割.|かわ,かわく|渇く=かわく=to be thirsty;枯渇=こかつ=running dry;渇望=かつぼう=craving
俺|おれ|I (rough or male)|A big person who strikes like lightning: that's me.|OH, REd-hot me! お, れ.|えん,われ|俺=おれ=I, me (rough)=おらあ,おり;俺達=おれたち=we, us (rough)
雌|シ|female (animal)|The small bird that stops to feed her young with a spoon: the female.|SHE is female. It shares し with 紫.|め,めす,めん|雌=めす=female (animal)=めん,め;雌雄=しゆう=male and female;雌犬=めすいぬ=female dog=めいぬ
堪|カン|endure|Even in extreme weather the earth endures.|I CAN endure. It shares かん with 勘.|たん,た,たえる,たま,たまる,こら,こらえる,こた,こたえる|堪える=たえる=to endure=こらえる,こたえる;堪忍=かんにん=patience, forgiveness;堪能=たんのう=enjoying fully, skilled=かんのう`,
    `
叙|ジョ|narrate, confer|The hand writes down whatever is left over: it narrates.|JOhn narrates. It shares じょ with 序.|つい,ついず,ついで|叙述=じょじゅつ=description;叙勲=じょくん=conferring of decorations;叙情=じょじょう=lyricism
酢|サク|vinegar|You saw open an old jar of wine: vinegar.|A SACK of vinegar. It shares さく with 作.|す|酢=す=vinegar;酢の物=すのもの=vinegared dish;酢酸=さくさん=acetic acid
吟|ギン|recite, chant|Open your mouth now: recite!|GIN again? It's GHEEn: ぎん. It shares ぎん with 銀.||吟味=ぎんみ=close examination;詩吟=しぎん=chanting of poems
逓|テイ|relay, in turn|A runner on the road passes the flag on: a relay.|Relay round the TAble. It shares てい with 帝.|かわ,かわる,たがいに|逓減=ていげん=gradual decrease;逓信=ていしん=communications (old word)
痕|コン|trace, scar|The sickness has gone, but a stubborn mark stays: a scar.|A CONman's trace. It shares こん with 根.|あと|痕跡=こんせき=trace;血痕=けっこん=bloodstain;傷痕=きずあと=scar=しょうこん
袖|シュウ|sleeve|The part of the coat your arm comes out of, for good reason: the sleeve.|A SHOE up my sleeve. It shares しゅう with 秋.|そで|袖=そで=sleeve;半袖=はんそで=short sleeves;長袖=ながそで=long sleeves;領袖=りょうしゅう=leader
妖|ヨウ|bewitching|A woman with her big head tilted: bewitching.|YO, bewitching! It shares よう with 要.|あや,あやしい,なま,なまめく,わざわ,わざわい|妖精=ようせい=fairy;妖艶=ようえん=bewitching;妖しい=あやしい=bewitching
闇|アン|darkness|A gate shut in the night. You can only hear a sound: darkness.|I AM ANxious in the dark. It shares あん with 暗.|おん,やみ,くら,くらい|闇=やみ=darkness;暗闇=くらやみ=darkness;闇夜=やみよ=dark night=あんや;諒闇=りょうあん=court mourning
崇|スウ|revere|A shrine showing under its roof on top of the mountain: you revere it.|SUE reveres it. It shares すう with 数.|あが,あがめる|崇拝=すうはい=worship;崇高=すうこう=lofty, sublime
漆|シツ|lacquer|Sap drips from the tree like water off a roof: lacquer.|Lacquered SHEETS. SHEETS-oo: しつ. It shares しつ with 質.|うるし|漆=うるし=lacquer=しち,なな,ひち,な;漆器=しっき=lacquerware;漆黒=しっこく=jet black
岬|みさき|cape|A mountain in armour, pushing out to sea: a cape.|MISS A KEY at the cape. み, さ, き.|こう|岬=みさき=cape=さき
癖|ヘキ|habit, bad habit|Under his roof he always eats spicy food in bed: a bad habit.|HECK, a bad habit! HECK-ee: へき. It shares へき with 壁.|くせ,くせに|癖=くせ=habit=へき;潔癖=けっぺき=fastidious;口癖=くちぐせ=pet phrase
愉|ユ|pleasant|The heart sails like a little boat under the moon: pleasant.|YOU are pleasant. It shares ゆ with 輸.|たの,たのしい,たのしむ|愉快=ゆかい=pleasant, fun;不愉快=ふゆかい=unpleasant;愉悦=ゆえつ=joy
捉|ソク|catch, grasp|A hand grabs the leg: caught.|Caught by my SOCK. It shares そく with 足.|さく,とら,とらえる|捉える=とらえる=to catch, to grasp;捕捉=ほそく=capture
礁|ショウ|reef|Stones where small birds dry their feet: a reef.|SHOW me the reef. It shares しょう with 焦.||岩礁=がんしょう=reef;暗礁=あんしょう=hidden reef, deadlock
姻|イン|marriage|A woman is the cause: a marriage.|IN marriage. It shares いん with 因.||婚姻=こんいん=marriage;姻戚=いんせき=relative by marriage
賭|ト|gamble|An old man bets his last shell, day after day: gambling.|TOss a coin and gamble. It shares と with 都.|か,かける,かけ|賭ける=かける=to bet;賭博=とばく=gambling;賭け=かけ=bet
擬|ギ|imitate|A hand made so well that you doubt which is real: an imitation.|A GEEk imitates. It shares ぎ with 疑.|まが,まがい,もど,もどき|模擬=もぎ=mock, simulated;擬人化=ぎじんか=personification;擬音=ぎおん=imitated sound
塀|ヘイ|wall, fence|Earth packed between posts with a little roof on top: a wall.|HEY, a wall! It shares へい with 並.|べい|塀=へい=wall, fence;板塀=いたべい=wooden fence
唇|シン|lips|The edge of the dragon's mouth: its lips.|Lips on my SHIN. It shares しん with 振.|くちびる|唇=くちびる=lips;口唇=こうしん=lips
睦|ボク|friendly, harmonious|Eyes that meet across the land: friendly.|A friendly BOOK. It shares ぼく with 木.|もく,むつ,むつまじい,むつむ,むつぶ|親睦=しんぼく=friendship;和睦=わぼく=peace;睦まじい=むつまじい=harmonious
閑|カン|quiet, leisure|A tree grows in the gateway: nobody has come for years. Quiet.|A quiet CAN. It shares かん with 間.||閑静=かんせい=quiet;閑散=かんさん=deserted, quiet;森閑=しんかん=silence
幽|ユウ|faint, ghostly|Two thin threads lost in the folds of a mountain: faint, like a ghost.|YOU ghost! It shares ゆう with 友.|ふか,ふかい,かす,かすか,くら,くらい,しろ,しろい|幽霊=ゆうれい=ghost;幽玄=ゆうげん=subtle depth
詠|エイ|compose a poem, recite|Words made to last for eternity: a poem.|ACE a poem. It shares えい with 永.|よ,よむ,うた,うたう|詠む=よむ=to compose (a poem);詠嘆=えいたん=exclamation;朗詠=ろうえい=recitation
侮|ブ|despise, make light of|A person who sneers every time: they despise you.|BOO! He despises me. It shares ぶ with 武.|あなど,あなどる,あなず,あなずる|侮る=あなどる=to make light of=あなずる;侮蔑=ぶべつ=contempt;軽侮=けいぶ=scorn
鋳|チュウ|cast (metal)|Metal given a new lifespan in a mould: it is cast.|CHEW-proof cast iron. It shares ちゅう with 中.|い,しゅ,しゅう,いる|鋳造=ちゅうぞう=casting;鋳る=いる=to cast;鋳物=いもの=cast metal
抹|マツ|rub out, powder|The hand rubs until it comes to an end: gone.|He rubs MATS. MATS-oo: まつ. It shares まつ with 末.||抹茶=まっちゃ=powdered green tea;抹消=まっしょう=erasure;一抹=いちまつ=a touch of
隷|レイ|slave, subordinate|The scholar shows him the rake and the bucket: get to work, servant.|A RAY of hope for slaves. It shares れい with 礼.|したが,したがう,しもべ|隷属=れいぞく=subordination;奴隷制=どれいせい=slavery
禍|カ|disaster|You pray at the altar as the whirlwind winds closer: disaster.|A CAr disaster. It shares か with 過.|わざわい|災禍=さいか=disaster;禍根=かこん=root of evil;惨禍=さんか=terrible disaster
酪|ラク|dairy|Each cow fills a jar: dairy.|I LACK milk. LACK-oo: らく. It shares らく with 落.||酪農=らくのう=dairy farming;酪農家=らくのうか=dairy farmer`,
    `
茎|ケイ|stem, stalk|What your hand grips to pull the grass out of the earth: the stem.|CAKE with a stem. It shares けい with 径.|きょう,くき|茎=くき=stem=なかご;地下茎=ちかけい=underground stem
汎|ハン|wide, pan-|Water over all the ordinary land, far and wide.|HAN's wide world. It shares はん with 帆.|ぶ,ふう,ほう,ほん,ただよ,ただよう,ひろ,ひろい|汎用=はんよう=general purpose;汎用性=はんようせい=versatility
頃|ころ|around (a time)|Head bent toward the spoon: it is around dinner time.|A COld ROll around noon. こ, ろ.|けい,きょう,ごろ,しばら,しばらく|頃=ころ=time, around=ごろ,けい,ころおい;子供の頃=こどものころ=in one's childhood;近頃=ちかごろ=recently;日頃=ひごろ=usually
帥|スイ|commander|A stack of men behind one cloth banner: the commander's.|SWEEt commander. It shares すい with 推.||元帥=げんすい=field marshal;総帥=そうすい=supreme commander
逝|セイ|pass away|Hands folded, gone down the last road: passed away.|SAY goodbye. It shares せい with 誓.|ゆ,ゆく,い,いく|逝去=せいきょ=passing away;急逝=きゅうせい=sudden death;逝く=いく=to pass away=ゆく
滴|テキ|drop, drip|Water running down a fruit stem: a drop.|A TECH drop. It shares てき with 敵.|しずく,したた,したたる|水滴=すいてき=drop of water;滴る=したたる=to drip;点滴=てんてき=intravenous drip
汽|キ|steam|Water going up in vapour: steam.|The KEY to the steam engine. It shares き with 気.||汽車=きしゃ=steam train;汽船=きせん=steamship;汽笛=きてき=steam whistle
謎|メイ|riddle, mystery|Words that lead you down a road strewn with rice grains, going nowhere: a riddle.|A riddle for a MAId. It shares めい with 迷.|べい,なぞ|謎=なぞ=riddle, mystery;謎めく=なぞめく=to be mysterious
匿|トク|hide, conceal|A young one in a box: hidden.|Don't TALK, hide! It shares とく with 特.|かくま,かくまう|匿名=とくめい=anonymity;隠匿=いんとく=concealment;秘匿=ひとく=keeping secret
爪|つめ|nail, claw|Three sharp claws and a paw.|TWO MEn with claws. TSU-meh: つめ.|そう,つま|爪=つめ=nail, claw;爪切り=つめきり=nail clippers;爪先=つまさき=tiptoe
襟|キン|collar|The part of the coat that shows, straight as a row of trees: the collar.|The KING's collar. It shares きん with 禁.|えり|襟=えり=collar;襟巻き=えりまき=scarf;胸襟=きょうきん=one's heart, bosom
蛍|ケイ|firefly|An insect with sparks on its back: a firefly.|CAKE for fireflies. It shares けい with 軽.|ほたる|蛍=ほたる=firefly;蛍光灯=けいこうとう=fluorescent lamp
寡|カ|few, widow|One head left under the roof, the rest cut off: few.|A CAr for a few. It shares か with 過.||寡黙=かもく=quiet, of few words;多寡=たか=quantity;寡占=かせん=oligopoly
痢|リ|diarrhoea|A sickness that takes advantage of you: diarrhoea.|LEAking. It shares り with 利.||下痢=げり=diarrhoea;赤痢=せきり=dysentery
庸|ヨウ|ordinary, mediocre|Under the shelter, a hand for everyday use: ordinary.|YO, ordinary! It shares よう with 用.||中庸=ちゅうよう=moderation;凡庸=ぼんよう=mediocre
坑|コウ|pit, mine|Lift the lid off the earth: a pit.|COal pit. It shares こう with 抗.||炭坑=たんこう=coal mine;坑道=こうどう=mine tunnel;坑内=こうない=inside a mine
藍|ラン|indigo|Grass you must supervise for weeks in the vat: indigo.|He RAN, dyed blue. It shares らん with 覧.|あい|藍=あい=indigo;藍色=あいいろ=indigo blue=らんしょく;出藍=しゅつらん=surpassing one's teacher
賊|ゾク|bandit|Ten men with spears after your shells: bandits.|A ZOnked COOk was a bandit. It shares ぞく with 族.||海賊=かいぞく=pirate;盗賊=とうぞく=robber;海賊版=かいぞくばん=pirated edition
搾|サク|squeeze|A hand works like a saw in the hole till the juice comes: you squeeze.|Squeeze the SACK. It shares さく with 作.|しぼ,しぼる|搾る=しぼる=to squeeze;搾取=さくしゅ=exploitation;圧搾=あっさく=compression
臼|キュウ|mortar|A bowl with teeth inside for grinding.|A CUE in a mortar. It shares きゅう with 級.|ぐ,うす,うすづ,うすづく|臼=うす=mortar;石臼=いしうす=stone mortar;臼歯=きゅうし=molar=うすば;脱臼=だっきゅう=dislocation
畔|ハン|bank, edge of water|Half field, half water: the bank.|HAN on the bank. It shares はん with 半.|あぜ,くろ,ほとり|湖畔=こはん=lakeside;河畔=かはん=riverside
唄|うた|song|A mouth singing into a shell: an old song.|OOh, TAp out a song. う, た.|ばい,うたう|小唄=こうた=short ballad;長唄=ながうた=long epic song;子守唄=こもりうた=lullaby
孔|コウ|hole|A child curls a finger into it: a hole.|A COat with a hole. It shares こう with 口.|く,あな|気孔=きこう=pore;瞳孔=どうこう=pupil;鼻孔=びこう=nostril;孔子=こうし=Confucius=くじ
拷|ゴウ|torture|A hand raised, and they tell you to consider your answer: torture.|GO away, torturer! It shares ごう with 号.||拷問=ごうもん=torture
嬢|ジョウ|young lady|A young woman in a robe full of frills: a young lady.|JOE meets a young lady. It shares じょう with 譲.|むすめ|お嬢さん=おじょうさん=young lady, (your) daughter;令嬢=れいじょう=daughter of a good family
渓|ケイ|mountain stream|Water claws its way down past the husband fishing: a mountain stream.|CAKE by the stream. It shares けい with 鶏.|たに,たにがわ|渓谷=けいこく=valley, ravine;渓流=けいりゅう=mountain stream
翁|オウ|old man|His white beard spreads like wings, and all the public knows him: a venerable old man.|OH, old man! It shares おう with 王.|おきな|老翁=ろうおう=old man=おじ;翁=おきな=old man=おう
廉|レン|honest, cheap|Goods combined under one roof, sold at an honest price: cheap.|RENt that is cheap. It shares れん with 練.||廉価=れんか=low price;清廉=せいれん=honest, upright;破廉恥=はれんち=shameless
牙|ガ|tusk, fang|A curved tusk with sharp edges.|GAh, fangs! It shares が with 芽.|げ,きば,は|牙=きば=tusk, fang=き,げ;象牙=ぞうげ=ivory;歯牙=しが=teeth and fangs
謹|キン|respectful, careful|Words shaped with care, like clay: respectful.|Be respectful to the KING. It shares きん with 勤.|つつし,つつしむ|謹慎=きんしん=being on best behaviour;謹む=つつしむ=to be respectful;謹賀新年=きんがしんねん=Happy New Year`,
    `
瞳|ドウ|pupil (of the eye)|Look into an eye and see a tiny kid there: the pupil.|DOUGH in my eye. It shares どう with 童.|とう,ひとみ|瞳=ひとみ=pupil (of the eye);瞳孔=どうこう=pupil
湧|ユウ|gush, well up|Brave water that pushes up out of the ground: it gushes.|YOU gush. It shares ゆう with 勇.|よう,ゆ,わ,わく|湧く=わく=to well up;湧水=ゆうすい=spring water
窯|ヨウ|kiln|A hole over a fire, big enough for a sheep: a kiln.|YO, hot kiln! It shares よう with 羊.|かま|窯=かま=kiln;窯業=ようぎょう=ceramics industry
醜|シュウ|ugly|A demon who has drunk the whole jar: ugly.|An ugly SHOE. It shares しゅう with 秋.|みにく,みにくい,しこ|醜い=みにくい=ugly;醜聞=しゅうぶん=scandal;美醜=びしゅう=beauty or ugliness
殉|ジュン|die for a cause|Only bones are left, wrapped in sunlight: they died for a cause.|A martyr in JUNe. It shares じゅん with 旬.||殉職=じゅんしょく=dying at one's post;殉教=じゅんきょう=martyrdom
煩|ハン|troublesome, worry|A head on fire: worry.|HAN worries. It shares はん with 半.|ぼん,わずら,わずらう,わずらわす,うるさ,うるさがる,うるさい|煩わしい=わずらわしい=troublesome;煩雑=はんざつ=complicated;煩悩=ぼんのう=worldly desires;煩う=わずらう=to worry
枕|シン|pillow|A block of wood under a sleeping head: a pillow.|A pillow under my SHIN. It shares しん with 真.|ちん,まくら|枕=まくら=pillow;枕元=まくらもと=bedside
劾|ガイ|impeach|The wild boar is brought down by power: impeached.|Impeach that GUY. It shares がい with 該.||弾劾=だんがい=impeachment
堕|ダ|fall, degenerate|All you have rolls down the hill to the earth: you fall.|DArn, I fell. It shares だ with 惰.|お,おちる,くず,くずす,くずれる|堕落=だらく=corruption, decline;堕胎=だたい=abortion
丼|どんぶり|rice bowl dish|Something dropped in a deep well: the food in a big bowl.|DON'T BURY your face in the bowl. どんぶり.|とん,たん,しょう,せい|丼=どんぶり=big bowl, rice bowl dish=どん;牛丼=ぎゅうどん=beef bowl;天丼=てんどん=tempura bowl
租|ソ|tax, rent|Grain from the shelf, handed over each year: tax.|SO much tax. It shares そ with 組.||租税=そぜい=taxes;地租=ちそ=land tax;租借=そしゃく=lease (of land)
桟|サン|jetty, frame|Planks from a tree, long as two spears: a jetty.|SAND under the jetty. It shares さん with 三.|せん,かけはし|桟橋=さんばし=pier, jetty=さんきょう
惧|グ|fear|The heart that sees the tools laid out at the dentist: fear.|GOOd grief, I fear it. It shares ぐ with 具.|く,おそ,おそれる|危惧=きぐ=fear, misgivings;絶滅危惧種=ぜつめつきぐしゅ=endangered species
婿|セイ|son-in-law|He plants his foot beside the woman under the moon: the son-in-law.|SAY hello, son-in-law. It shares せい with 青.|むこ|花婿=はなむこ=bridegroom;娘婿=むすめむこ=son-in-law;婿=むこ=son-in-law
慕|ボ|yearn for, adore|The big sun sinks in the grass and the heart drips: you yearn for someone.|A BOy yearns. It shares ぼ with 墓.|した,したう|慕う=したう=to yearn for, to adore;思慕=しぼ=longing;敬慕=けいぼ=love and respect
罷|ヒ|quit, dismiss|All your ability is caught in a net: you quit.|HE quits. It shares ひ with 非.|まか,まかり,や,やめる|罷免=ひめん=dismissal;罷業=ひぎょう=strike
矯|キョウ|correct, straighten|An arrow must be made as straight as a tall tower: you correct it.|Straightened in KYOto. It shares きょう with 橋.|た,ためる|矯正=きょうせい=correction;矯める=ためる=to straighten;奇矯=ききょう=eccentric
囚|シュウ|prisoner|A person inside four walls: a prisoner.|A prisoner's SHOE. It shares しゅう with 収.|とら,とらわれる|囚人=しゅうじん=prisoner=めしゅうど,めしうど;死刑囚=しけいしゅう=prisoner on death row
虹|にじ|rainbow|A giant insect crafted out of light, arching over the sky: a rainbow.|My KNEE in a JEEp under the rainbow. に, じ.|こう|虹=にじ=rainbow;虹色=にじいろ=rainbow colours
泌|ヒツ|secrete|Water that must come out: it is secreted.|HE eaTS: HEETS-oo, ひつ. It shares ひつ with 必.|ひ|泌尿器=ひにょうき=urinary organs=ひつにょうき;分泌=ぶんぴつ=secretion=ぶんぴ;内分泌=ないぶんぴつ=internal secretion=ないぶんぴ
漸|ゼン|gradually|Water wears down even a car and an axe: gradually.|ZEN comes gradually. It shares ぜん with 全.|ようや,ようやく,やや,ようよ,ようよう,すす,すすむ|漸次=ぜんじ=gradually;漸進=ぜんしん=gradual progress
膳|ゼン|small table, tray|Meat set out with virtue and care: a tray of food.|A ZEN tray. It shares ぜん with 善.|せん,かしわ,すす,すすめる,そな,そなえる|お膳=おぜん=small dining table, tray;配膳=はいぜん=serving meals;食膳=しょくぜん=dining table
蚊|か|mosquito|An insect that writes its name on your skin: a mosquito.|CAreful, a mosquito! か. This is its Japanese reading.|ぶん|蚊=か=mosquito;蚊取り線香=かとりせんこう=mosquito coil
厄|ヤク|misfortune|Curled up at the foot of a cliff: misfortune.|A YAK's misfortune. YAK-oo: やく. It shares やく with 役.||厄介=やっかい=trouble, nuisance;災厄=さいやく=calamity;厄年=やくどし=unlucky year
藻|ソウ|waterweed|Grass in the water, piled like goods on a tree: waterweed.|SO much weed. It shares そう with 操.|も|藻=も=waterweed;海藻=かいそう=seaweed
嫡|チャク|legitimate (heir)|The woman's fruit, straight from the stem: the rightful heir.|CHUCK, the heir. CHACK-oo: ちゃく. It shares ちゃく with 着.|てき|嫡子=ちゃくし=legitimate child;嫡流=ちゃくりゅう=direct line (of a family);廃嫡=はいちゃく=disinheriting
呪|ジュ|curse|A word from my older brother's mouth: a curse.|JUdas! A curse. It shares じゅ with 受.|しゅ,しゅう,ず,まじな,まじなう,のろ,のろい,まじない,のろう|呪う=のろう=to curse=まじなう;呪文=じゅもん=spell, magic words
怨|エン|grudge|All evening the heart lies curled up round it: a grudge.|A grudge to the END. It shares えん with 円.|おん,うん,うら,うらむ,うらみ,うらめしい|怨念=おんねん=deep grudge;怨恨=えんこん=grudge;怨霊=おんりょう=vengeful ghost
嚇|カク|threaten|A mouth shouts, the face goes red, then redder: a threat.|A CACtus threat. It shares かく with 格.|おど,おどす|威嚇=いかく=threat;威嚇射撃=いかくしゃげき=warning shot
凸|トツ|convex, sticking out|A block with a bump sticking up in the middle.|TOTS stick out. TOTS-oo: とつ. It shares とつ with 突.|でこ|凸レンズ=とつレンズ=convex lens;凹凸=おうとつ=unevenness;凸凹=でこぼこ=bumpy=とつおう,だくぼく`,
    `
腫|シュ|swelling, tumour|A part of the body that has grown heavy: a swelling.|SHOO, swelling! It shares しゅ with 種.|しょう,は,はれる,はれ,はらす,はれもの|腫瘍=しゅよう=tumour;腫れる=はれる=to swell
韻|イン|rhyme|Sounds that are members of one family: they rhyme.|IN rhyme. It shares いん with 員.||余韻=よいん=lingering sound, afterglow;音韻=おんいん=phoneme;韻律=いんりつ=metre, rhythm
霜|ソウ|frost|Rain and cold meet each other in the night: frost.|SO much frost. It shares そう with 相.|しも|霜=しも=frost;初霜=はつしも=first frost;霜害=そうがい=frost damage
餅|ヘイ|rice cake|Food pounded between two posts: rice cake.|HEY, rice cakes! It shares へい with 塀.|ひょう,もち,もちい|餅=もち=rice cake=もちい,かちん,あも,あんもち,あんも;焼き餅=やきもち=grilled rice cake, jealousy;煎餅=せんべい=rice cracker
硝|ショウ|saltpetre|A white crust that resembles salt on the stone: saltpetre.|SHOW me the saltpetre. It shares しょう with 消.||硝酸=しょうさん=nitric acid;硝煙=しょうえん=gunpowder smoke
勅|チョク|imperial order|A sheaf of papers with power behind it: an imperial order.|A CHOKE of an order. CHOCK-oo: ちょく. It shares ちょく with 直.|いまし,いましめる,みことのり|勅語=ちょくご=imperial message;勅命=ちょくめい=imperial command
棺|カン|coffin|Even an official ends in a wooden box: a coffin.|You CAN't take it with you in the coffin. It shares かん with 官.||棺=かん=coffin=ひつぎ,きゅう;石棺=せっかん=stone coffin=せきかん;出棺=しゅっかん=departure of a coffin
儒|ジュ|Confucianism|A person whose teaching is always in demand: Confucius.|JUdge Confucius. It shares じゅ with 需.||儒教=じゅきょう=Confucianism;儒学=じゅがく=Confucian studies
斑|ハン|spot, speckle|Writing between two kings: spots of ink everywhere.|HAN has spots. It shares はん with 班.|ふ,まだら|斑点=はんてん=spot, speck
摯|シ|sincere, earnest|What the hand carries out with care: sincere.|SHE is sincere. It shares し with 止.|いた,いたる|真摯=しんし=sincere
楼|ロウ|tower, tall building|A woman looks down from her wooden tower over the rice.|ROW past the tower. It shares ろう with 労.|たかどの|楼閣=ろうかく=tall building, castle;鐘楼=しょうろう=bell tower=しゅろう;摩天楼=まてんろう=skyscraper
眉|ビ|eyebrow|A line of hair bending over an eye: an eyebrow.|BEE on my eyebrow. It shares び with 美.|み,まゆ|眉=まゆ=eyebrow=まみえ;眉毛=まゆげ=eyebrow;焦眉=しょうび=urgent;眉間=みけん=between the eyebrows
薪|シン|firewood|Grass and newly cut sticks for the fire: firewood.|Firewood on my SHIN. It shares しん with 新.|たきぎ,まき|薪=たきぎ=firewood=まき;薪水=しんすい=firewood and water
堆|タイ|piled high|Earth heaped up till the small bird can perch on it: piled high.|TIE up the pile. It shares たい with 対.|つい,うずたか,うずたかい|堆積=たいせき=accumulation, sediment;堆肥=たいひ=compost
褐|カツ|brown|A coat left in the sun: brown.|Brown CATS. It shares かつ with 喝.||褐色=かっしょく=brown=かちいろ,かついろ,かちんいろ;茶褐色=ちゃかっしょく=dark brown
賜|シ|grant, bestow|A gift of shells comes easily from a king: he bestows it.|SHE grants it. It shares し with 仕.|たまわ,たまわる,たま,たまう,たも,たもう|賜る=たまわる=to be granted;恩賜=おんし=imperial gift;賜物=たまもの=gift, result
繕|ゼン|mend|A virtuous hand with thread: it mends.|A ZEN mender. It shares ぜん with 善.|つくろ,つくろう|修繕=しゅうぜん=repair;繕う=つくろう=to mend;営繕=えいぜん=building and repairs
栓|セン|stopper, plug|A piece of wood that keeps the whole bottle in: a stopper.|A stopper for a CENt. It shares せん with 線.||栓=せん=stopper, plug;栓抜き=せんぬき=bottle opener;消火栓=しょうかせん=fire hydrant;耳栓=みみせん=earplug=じせん
芯|シン|core, wick|The heart of a plant: its core.|SHIN to the core. It shares しん with 心.||芯=しん=core, pencil lead, wick
蜜|ミツ|honey|What insects must bring home under their roof: honey.|MEETS honey: みつ. It shares みつ with 密.|びつ|蜂蜜=はちみつ=honey=はつみつ;蜜=みつ=honey, nectar=みち;蜜月=みつげつ=honeymoon
凹|オウ|concave, dent|A block with a dent in the top.|OH, a dent! It shares おう with 央.|くぼ,くぼむ,へこ,へこむ,ぼこ|凹む=へこむ=to be dented, to feel down=くぼむ;凹レンズ=おうレンズ=concave lens
艶|エン|glossy, charming|Plenty of colour: glossy.|Glossy to the END. It shares えん with 園.|つや,なま,なまめかしい,あで,あでやか,つやめく,なまめく|艶=つや=gloss=えん;妖艶=ようえん=bewitching;艶やか=つややか=glossy=あでやか
伺|シ|visit, ask (humble)|A person bows before an official: may I ask?|SHE asks. It shares し with 司.|うかが,うかがう|伺う=うかがう=to visit, to ask (humble);伺候=しこう=waiting on (a lord)
股|コ|crotch, thigh|The part of the body where the weapon hangs: the thigh.|COme on, stretch! It shares こ with 古.|また,もも|股=また=crotch=もも;股間=こかん=crotch;大股=おおまた=long stride;股関節=こかんせつ=hip joint
玩|ガン|toy, play with|The king goes back to his origins: he plays with toys.|A toy GUN. It shares がん with 元.|もちあそ,もちあそぶ,もてあそ,もてあそぶ|玩具=がんぐ=toy=おもちゃ;愛玩=あいがん=being fond of (a pet)
錬|レン|refine metal, train|Metal glowing like the eastern sky: it is being refined.|RENt a forge. It shares れん with 練.|ね,ねる|錬金術=れんきんじゅつ=alchemy;精錬=せいれん=refining;修錬=しゅうれん=training
蜂|ホウ|bee|An insect that walks slowly over the plant: a bee.|The bee flies HOme. It shares ほう with 峰.|はち|蜂=はち=bee;蜂起=ほうき=uprising;養蜂=ようほう=beekeeping
衷|チュウ|inner feelings|A robe with something in the middle, kept close: inner feelings.|CHEW over your feelings. It shares ちゅう with 中.||折衷=せっちゅう=compromise, blend;苦衷=くちゅう=painful position
逐|チク|drive away, one by one|You drive the pigs down the road, one by one.|CHEEKy pigs. CHEEK-oo: ちく. It shares ちく with 畜.||逐一=ちくいち=one by one, in detail=ちくいつ;駆逐=くちく=driving out;逐次=ちくじ=one after another
斥|セキ|repel, reject|An axe with blood on it: they were driven back.|SECKs, rejected! It shares せき with 石.|しりぞ,しりぞける|排斥=はいせき=rejection, boycott;斥候=せっこう=scout`,
    `
詔|ショウ|imperial edict|Words that summon the whole country: an imperial edict.|SHOW me the edict. It shares しょう with 召.|みことのり|詔書=しょうしょ=imperial edict;詔=みことのり=imperial edict=ちょく,しょう
椅|イ|chair|A strange tree with four legs: a chair.|EEls on a chair. It shares い with 位.||椅子=いす=chair=いし;車椅子=くるまいす=wheelchair
叱|シツ|scold|The mouth says it seven times: a scolding.|SHEETS! I scold. SHEETS-oo: しつ. It shares しつ with 失.|しち,しか,しかる|叱る=しかる=to scold;叱責=しっせき=reprimand
憧|ドウ|yearn, admire|The heart of a kid who looks up at a hero: it admires.|I DOte on you. It shares どう with 童.|しょう,とう,あこが,あこがれる|憧れる=あこがれる=to admire, to yearn for;憧憬=しょうけい=longing=どうけい;憧れ=あこがれ=admiration
宵|ショウ|early evening|Under the roof it is dim. It resembles night: early evening.|The evening SHOW. It shares しょう with 消.|よい|宵=よい=early evening;今宵=こよい=this evening;徹宵=てっしょう=all night long
妄|モウ|reckless, delusion|He has lost his mind over a woman: delusion.|MOWing in a delusion. It shares もう with 盲.|ぼう,みだ,みだりに|妄想=もうそう=delusion=ぼうそう;妄信=もうしん=blind belief=ぼうしん;被害妄想=ひがいもうそう=persecution complex
酌|シャク|pour sake|A ladle by the jar: you pour.|Pour in the SHACK. SHACK-oo: しゃく. It shares しゃく with 釈.|く,くむ|晩酌=ばんしゃく=evening drink;酌量=しゃくりょう=taking into consideration;酌む=くむ=to pour, to consider
蚕|サン|silkworm|A heavenly insect that spins silk: the silkworm.|SANdy silkworm. It shares さん with 三.|てん,かいこ,こ|蚕=かいこ=silkworm;養蚕=ようさん=silk farming
餌|ジ|feed, bait|Food shaken near its ear: come and eat your feed.|JEEp full of feed. It shares じ with 耳.|に,え,えば,えさ,もち|餌=えさ=feed, bait=え;好餌=こうじ=easy prey, bait;餌食=えじき=prey
頒|ハン|distribute|Divided out by the head: distributed.|HAN hands it out. It shares はん with 半.|わ,わかつ,わける|頒布=はんぷ=distribution
肢|シ|limb|The parts of the body that support you: the limbs.|SHE stretches her limbs. It shares し with 支.||選択肢=せんたくし=choices, options;四肢=しし=arms and legs;下肢=かし=lower limbs
謄|トウ|copy, transcribe|By moonlight you unroll the scroll and copy its words.|Copy my TOE print. It shares とう with 騰.||謄本=とうほん=certified copy;謄写=とうしゃ=copying
脊|セキ|backbone|Ribs on both sides, running down the body: the backbone.|SECKs to the spine. It shares せき with 席.|せ,せい|脊髄=せきずい=spinal cord;脊柱=せきちゅう=spinal column
嗣|シ|heir|An official reads the name out of the book: the heir.|SHE is the heir. It shares し with 司.||嗣子=しし=heir;後嗣=こうし=heir
凄|セイ|amazing, terrible|My wife's icy stare: terrible.|SAY, that's amazing! It shares せい with 生.|さい,さむ,さむい,すご,すごい,すさ,すさまじい|凄い=すごい=amazing, terrible;凄惨=せいさん=gruesome;凄まじい=すさまじい=tremendous
嫉|シツ|jealous|Struck by an arrow and sick over a woman: jealous.|Jealous of her SHEETS. SHEETS-oo: しつ. It shares しつ with 疾.|そね,そねむ,ねた,ねたむ,にく,にくむ|嫉妬=しっと=jealousy
膝|シツ|knee|The part of the body that bends like a tree in the rain: the knee.|Knees under the SHEETS. SHEETS-oo: しつ. It shares しつ with 漆.|ひざ|膝=ひざ=knee;膝頭=ひざがしら=kneecap;膝下=ひざした=below the knee=ひざもと,しっか
恣|シ|arbitrary, selfish|What will my heart want next? I do as I please.|SHE does as she likes. It shares し with 仕.|ほしいまま|恣意=しい=arbitrariness;恣意的=しいてき=arbitrary
畝|うね|ridge in a field|Earth lidded up in long rows across the field: ridges.|OOh, NEt weight of ridges. う, ね.|ぼう,ほ,も,む,せ|畝=うね=ridge (in a field)=せ,ほ
抄|ショウ|excerpt|The hand copies out just a few lines: an excerpt.|SHOW me an excerpt. It shares しょう with 少.||抄本=しょうほん=abridged copy;抄録=しょうろく=summary=すぐき;抄訳=しょうやく=abridged translation
麺|メン|noodles|Wheat in your bowl, your face right over it: noodles.|MEN eat noodles. It shares めん with 面.|べん,むぎこ|麺=めん=noodles;麺類=めんるい=noodles (as a group)
戴|タイ|receive (humble), crown|He kneels on the earth, different things piled on his head, a spear beside him: he receives a crown.|TIE on the crown. It shares たい with 隊.|いただ,いただく|頂戴=ちょうだい=please give me;戴冠式=たいかんしき=coronation
爽|ソウ|refreshing|A big person with a breeze blowing in through four windows.|SO refreshing! It shares そう with 早.|あき,あきらか,さわ,さわやか,たがう|爽やか=さわやか=refreshing;爽快=そうかい=refreshing, exhilarating
裾|すそ|hem|The part of the coat that resides near the floor: the hem.|SUE SOws a hem. す, そ.|きょ,こ|裾=すそ=hem;裾野=すその=foot of a mountain
惰|ダ|lazy|A heart that lets the moon slip by: lazy.|DArn lazy. It shares だ with 堕.||惰性=だせい=inertia, habit;怠惰=たいだ=lazy;惰眠=だみん=idle sleep
蛮|バン|barbarian|They come with red hats and eat insects: barbarians.|BAN the barbarians. It shares ばん with 番.|えびす|野蛮=やばん=barbaric;野蛮人=やばんじん=barbarian;蛮行=ばんこう=act of brutality
旺|オウ|vigorous|A king bright as the sun: vigorous.|OH, vigorous! It shares おう with 王.|きょう,ごう,かがや,かがやき,うつくし,うつくしい,さかん|旺盛=おうせい=vigorous, hearty
冥|メイ|dark, the other world|The sun is covered by six: dark.|A MAId in the dark. It shares めい with 命.|みょう,くら,くらい|冥福=めいふく=happiness after death=みょうふく;冥土=めいど=the other world;冥利=みょうり=good fortune
壱|イチ|one (in documents)|The scholar covers the spoon and leaves just one.|EACH one: いち. It shares いち with 一.|いつ,ひとつ|壱万円=いちまんえん=ten thousand yen (on documents)
瑠|ル|lapis lazuli|The king's blue stone stays in his crown: lapis lazuli.|A RUby? No, lapis.|りゅう|浄瑠璃=じょうるり=puppet theatre narration`,
    `
侯|コウ|marquis, lord|A person good at aiming arrows: they made him a marquis.|The marquis' COat. It shares こう with 候.||諸侯=しょこう=feudal lords;侯爵=こうしゃく=marquis;王侯=おうこう=kings and princes
麓|ロク|foot of a mountain|Where the grove begins and the deer graze: the foot of the mountain.|ROCK at the foot. ROCK-oo: ろく. It shares ろく with 録.|ふもと|麓=ふもと=foot of a mountain;山麓=さんろく=foot of a mountain
弧|コ|arc|A bow bent round like a melon: an arc.|COmpass arc. It shares こ with 孤.||弧=こ=arc;括弧=かっこ=brackets;円弧=えんこ=arc of a circle
稽|ケイ|train, consider|Work the grain on a sore leg until it is delicious: training.|Practise for CAKE. It shares けい with 計.|かんが,かんがえる,とど,とどめる|稽古=けいこ=practice, lesson;滑稽=こっけい=funny
蹴|シュウ|kick|Take up your place and use your leg: kick!|Kick off your SHOE. It shares しゅう with 就.|しゅく,け,ける|蹴る=ける=to kick;一蹴=いっしゅう=rejecting flatly;蹴球=しゅうきゅう=football
訃|フ|news of a death|Words the fortune-teller feared: news of a death.|FOOl, he's dead. It shares ふ with 赴.|しらせ|訃報=ふほう=news of a death
剥|ハク|peel, strip|A knife takes the bark off the bucket: peeled.|HACK it off. It shares はく with 白.|ほく,へ,へぐ,へず,へずる,む,むく,むける,は,はがれる,はぐ,はげる,はがす|剥奪=はくだつ=stripping, deprivation;剥ぐ=はぐ=to peel off=へぐ;剥製=はくせい=stuffed animal;剥がす=はがす=to peel off=へがす
蓋|ガイ|lid, cover|When you leave the dish, put some grass on top: a lid.|A GUY with a lid. It shares がい with 害.|かい,こう,ふた,けだ,けだし,おお,おおう,かさ,かこう|蓋=ふた=lid;頭蓋骨=ずがいこつ=skull=とうがいこつ
畏|イ|fear, awe|A demon with a face like a field and a trailing robe: awe.|EEk! It shares い with 位.|おそ,おそれる,かしこま,かしこまる,かしこ,かしこし|畏敬=いけい=awe, reverence;畏れる=おそれる=to be in awe of;畏怖=いふ=awe, fear
喉|コウ|throat|The marquis clears it before he opens his mouth: the throat.|My COat covers my throat. It shares こう with 侯.|のど|喉=のど=throat=のんど,のみと,のみど,こん,こう;咽喉=いんこう=throat;喉元=のどもと=throat;喉頭=こうとう=larynx
附|フ|attach|A house attached to the side of the hill.|A FOOt attached. It shares ふ with 付.|つ,つける,つく|附属=ふぞく=attached, affiliated (formal spelling);寄附=きふ=donation (formal spelling)
但|ただし|however, provided that|A person at sunrise raises one finger: however...|TAckle DAd, SHE said, however... た, だ, し.|たん,ただ|但し=ただし=however, provided that;但し書き=ただしがき=proviso
芋|いも|potato|Grass above, and hooked roots below: potatoes.|EAt MOre potatoes. い, も.|う|芋=いも=potato;焼き芋=やきいも=baked sweet potato;里芋=さといも=taro
拭|ショク|wipe|Before the ceremony, a hand wipes everything clean.|A SHOCK to wipe. It shares しょく with 食.|しき,ぬぐ,ぬぐう,ふ,ふく|拭く=ふく=to wipe;払拭=ふっしょく=wiping out, dispelling=ふっしき;拭う=ぬぐう=to wipe
婆|バ|old woman|A woman with skin wrinkled in waves: an old woman.|BAh, says the old woman. It shares ば with 馬.|ばば,ばあ|産婆=さんば=midwife (old word);老婆=ろうば=old woman;お婆さん=おばあさん=old woman=おばーさん
貼|チョウ|stick, paste|A shell label that occupies the lid: it is stuck on.|A CHOsen sticker. It shares ちょう with 頂.|てん,は,はる,つ,つく|貼る=はる=to stick, to paste;貼付=ちょうふ=attaching, sticking on=てんぷ
倣|ホウ|imitate|A person lets go of their own way and copies yours: they imitate.|Imitate at HOme. It shares ほう with 放.|なら,ならう|模倣=もほう=imitation;倣う=ならう=to imitate
諦|テイ|give up|The emperor's words are final: you give up.|Give up the TAble. It shares てい with 帝.|たい,あきら,あきらめる,つまびらか,まこと|諦める=あきらめる=to give up;諦観=ていかん=resignation;要諦=ようてい=key point
煎|セン|roast, infuse|Set before the fire: roasted.|Roasted for a CENt. It shares せん with 線.|せんじる,い,いる,に,にる|煎茶=せんちゃ=green tea;煎る=いる=to roast;煎餅=せんべい=rice cracker
緻|チ|fine, minute|Thread beaten till it arrives at perfect fineness.|CHEEp, fine work! It shares ち with 致.|こまか,こまかい|緻密=ちみつ=precise, minute;精緻=せいち=fine, detailed
哺|ホ|suckle, feed|A small mouth feeds in its own little garden: suckling.|HOld the baby and feed it. It shares ほ with 補.|はぐく,はぐくむ,ふく,ふくむ|哺乳類=ほにゅうるい=mammal;哺乳瓶=ほにゅうびん=baby's bottle
罵|バ|abuse, curse at|A horse caught in a net, and its owner's language: abuse.|BAh! It shares ば with 馬.|ののし,ののしる|罵声=ばせい=jeers, boos;罵る=ののしる=to abuse verbally;罵倒=ばとう=abuse
乞|こう|beg|A bent figure on its knees, holding out a bowl.|This one is read in Japanese: COat, please! こう, to beg.|こつ,きつ,き,きけ,こち,こ|命乞い=いのちごい=begging for one's life;乞う=こう=to beg;雨乞い=あまごい=praying for rain
倹|ケン|thrifty|A person who keeps everything gathered together and wastes nothing: thrifty.|KEN is thrifty. It shares けん with 険.|つま,つましい,つづまやか|倹約=けんやく=thrift;節倹=せっけん=frugality
嗅|キュウ|smell, sniff|A dog pokes itself forward, mouth first: it sniffs.|A CUE to sniff. It shares きゅう with 求.|か,かぐ|嗅ぐ=かぐ=to smell;嗅覚=きゅうかく=sense of smell
蔑|ベツ|despise|Grass in his hair, a net on his head, yet the soldier looks down on you: he despises you.|He BETS you're nothing. BETS-oo: べつ. It shares べつ with 別.|ないがしろ,なみ,なみする,くらい,さげす,さげすむ|軽蔑=けいべつ=contempt;蔑む=さげすむ=to despise;侮蔑=ぶべつ=contempt
繭|ケン|cocoon|Under the leaves, a frame with thread on one side and an insect on the other: a cocoon.|KEN in a cocoon. It shares けん with 絹.|まゆ,きぬ|繭=まゆ=cocoon
萎|イ|wither|Grass entrusted to someone who forgot it: it withers.|EEk, it withered. It shares い with 委.|な,しお,しおれる,しな,しなびる,しぼ,しぼむ,なえる|萎縮=いしゅく=shrinking, being daunted;萎える=なえる=to wither, to lose heart
咽|イン|throat|The mouth's cause: where the voice begins, the throat.|IN the throat. It shares いん with 因.|えん,えつ,むせ,むせぶ,むせる,のど,の,のむ|咽喉=いんこう=throat;咽頭=いんとう=pharynx
淫|イン|lewd|Wet hands that will not keep still: lewd.|IN lewd company. It shares いん with 引.|ひた,ひたす,ほしいまま,みだ,みだら,みだれる,みだり|淫行=いんこう=sexual misconduct;淫乱=いんらん=lewd
謁|エツ|audience (with a ruler)|Words spoken before a ruler who shines like the sun: an audience.|The king gETS visitors. It shares えつ with 閲.||謁見=えっけん=audience (with a ruler);拝謁=はいえつ=having an audience with`,
    `
臆|オク|timid, conjecture|The body listens to the mind and holds back: timid.|OAK trees make me timid. OAK-oo: おく. It shares おく with 億.|よく,むね,おくする|臆病=おくびょう=cowardly;臆する=おくする=to be timid;臆説=おくせつ=conjecture
苛|カ|severe, torment|Even the grass can be made to suffer: severe.|A CAr in a severe crash. It shares か with 可.|いじ,いじめる,さいな,さいなむ,いらだ,いらだつ,からい,こまかい|苛酷=かこく=severe, harsh;苛烈=かれつ=fierce
崖|ガイ|cliff|The side of the mountain, earth upon earth: a cliff.|A GUY on a cliff. It shares がい with 街.|げ,ぎ,がけ,きし,はて|崖=がけ=cliff;断崖=だんがい=precipice;崖っぷち=がけっぷち=edge of a cliff=がけぷち,がけぶち
骸|ガイ|corpse, remains|The bones of a wild boar: remains.|That GUY is a skeleton. It shares がい with 該.|かい,むくろ|残骸=ざんがい=wreckage;死骸=しがい=corpse;形骸化=けいがいか=becoming a mere shell
顎|ガク|jaw|Two mouths hinged on a hook, at the bottom of the head: the jaw.|GACK, my jaw! It shares がく with 学.|あご,あぎと|顎=あご=jaw, chin=がく,あぎと;顎関節=がくかんせつ=jaw joint
且|かつ|besides, also|Shelves one above the other: and another, and another.|CATS, and also dogs: かつ. This is its Japanese reading.|しょ,そ,しょう,か|且つ=かつ=besides, and also
伎|キ|skill, performer|A person whom others hold up on stage: a performer.|The performer's KEY. It shares き with 岐.|ぎ,わざ,わざおぎ|歌舞伎=かぶき=kabuki
僅|キン|slight, few|A person with only a lump of old clay to their name: so little.|The KING has little. It shares きん with 勤.|ごん,わず,わずか|僅か=わずか=only a little;僅差=きんさ=narrow margin;僅少=きんしょう=a few
巾|キン|cloth|A cloth hanging down from a rail.|The KING's cloth. It shares きん with 近.|ふく,おお,おおい,ちきり,きれ|雑巾=ぞうきん=cleaning cloth;布巾=ふきん=dishcloth;頭巾=ずきん=hood=ときん
斤|キン|loaf, 600 grams|An axe that cuts the bread into loaves.|The KING's loaf. It shares きん with 近.||一斤=いっきん=one loaf (of bread);斤量=きんりょう=weight
虞|おそれ|fear, risk|A tiger loose in Wu: there is a risk.|OH, SO REckless! お, そ, れ.|ぐ,おもんぱか,おもんぱかる,はか,はかる,うれ,うれえる,あざむ,あざむく,あやま,あやまる,のぞ,のぞむ,たの,たのしむ|虞=おそれ=fear, risk (in legal texts)
窟|クツ|cave, den|A hole you must bend to enter: a cave.|COOTS in a cave. COOTS-oo: くつ. It shares くつ with 屈.|こつ,いわや,いはや,あな|洞窟=どうくつ=cave;巣窟=そうくつ=den, haunt
詣|ケイ|visit a shrine|You bring words of thanks and something delicious: a visit to the shrine.|CAKE at the shrine. It shares けい with 稽.|げい,けいする,まい,まいる,いた,いたる,もう,もうでる|初詣=はつもうで=first shrine visit of the year;参詣=さんけい=visit to a temple or shrine;造詣=ぞうけい=deep knowledge;詣でる=もうでる=to visit (a shrine)
隙|ゲキ|gap, chance|Small bits of sun come through above and below the hill: a gap.|GET KEYs through the gap: げき. It shares げき with 激.|きゃく,けき,すき,す,すく,すかす,ひま|隙間=すきま=gap;隙=すき=gap, opening=げき,ひま,すきけ;間隙=かんげき=gap
桁|けた|digit, beam|A tree trunk going across the posts: a beam.|KEpt TAlly of the digits. け, た.|こう|桁=けた=digit, beam;桁違い=けたちがい=on a different scale;二桁=ふたけた=two digits
舷|ゲン|side of a ship|The part of the boat over which you look into the mystery of the sea.|Over the side AGAIN: げん. It shares げん with 弦.|ふなばた,ふなべり|右舷=うげん=starboard;左舷=さげん=port side
勾|コウ|slope, bent|An arm wrapped round something private, bent at the elbow.|A COat on a slope. It shares こう with 口.|く,かぎ,ま,まがる|勾配=こうばい=slope;勾留=こうりゅう=detention
梗|コウ|block, outline|The tree has fallen across the road again: blocked.|COal blocks the pipe. It shares こう with 硬.|きょう,ふさぐ,やまにれ,おおむね|心筋梗塞=しんきんこうそく=heart attack;脳梗塞=のうこうそく=stroke
墾|コン|cultivate|You crouch like a cat over stubborn earth: you cultivate it.|A CONman's farm. It shares こん with 懇.|は,はる,ひら,ひらく|開墾=かいこん=clearing land for farming;墾田=こんでん=new rice land
塞|サイ|block, fortress|Bricks stacked up and packed with earth under a roof: blocked.|A SIgh behind the wall. It shares さい with 際.|そく,ふさ,ふさぐ,とりで,み,みちる|要塞=ようさい=fortress;塞ぐ=ふさぐ=to block;閉塞=へいそく=blockage;塞がる=ふさがる=to be blocked=ふたがる
采|サイ|dice, pick|A hand picks from a tree.|SIgh and throw the dice. It shares さい with 採.|と,とる,いろどり|采配=さいはい=command, direction;喝采=かっさい=applause;風采=ふうさい=appearance
柵|サク|fence|Wooden slats tied like the strips of an old book: a fence.|A SACK on the fence. It shares さく with 作.|さん,しがら,しがらむ,しがらみ,とりで,やらい|柵=さく=fence=しがらみ,き;鉄柵=てっさく=iron fence
璽|ジ|imperial seal|A carved frame pressed on a jewel: the emperor's seal.|The seal in the JEEp. It shares じ with 磁.||国璽=こくじ=seal of state;御璽=ぎょじ=imperial seal
爵|シャク|title of nobility|A hand lifts a cup, a net and a bowl, inch by inch: the feast for a new noble.|A duke in a SHACK. It shares しゃく with 酌.||伯爵=はくしゃく=count, earl;男爵=だんしゃく=baron;爵位=しゃくい=peerage
遵|ジュン|obey, observe|You follow the road of those you esteem: you obey.|Obey in JUNe. It shares じゅん with 準.||遵守=じゅんしゅ=observance (of the law);遵法=じゅんぽう=law-abiding
醒|セイ|wake up, sober|After the wine you see stars, and then you wake up sober.|SAY, wake up! It shares せい with 星.|さ,さます,さめる|覚醒=かくせい=awakening;覚醒剤=かくせいざい=stimulant drug;醒める=さめる=to wake up, to sober up
戚|セキ|relatives|An axe hung over small beans on the family wall: relatives.|SECKs of relatives. It shares せき with 席.|そく,いた,いたむ,うれ,うれえる,みうち|親戚=しんせき=relatives
羨|セン|envy|Your mouth waters and hangs open at the neighbour's sheep: envy.|I envy your CENts. It shares せん with 先.|えん,うらや,うらやむ,あまり|羨ましい=うらやましい=envious;羨望=せんぼう=envy;羨む=うらやむ=to envy
腺|セン|gland|A spring of water in the body: a gland.|A gland for a CENt. It shares せん with 線.||前立腺=ぜんりつせん=prostate;涙腺=るいせん=tear gland;汗腺=かんせん=sweat gland
詮|セン|after all, discuss|Words that go through the whole matter: discussed, after all.|My two CENts, after all. It shares せん with 栓.|せんずる,かい,あき,あきらか|所詮=しょせん=after all=そせん;詮索=せんさく=prying`,
    `
塑|ソ|model in clay|Earth turned upside down till it is a body: a clay model.|SO, model it. It shares そ with 素.|でく|塑像=そぞう=clay figure;彫塑=ちょうそ=carving and modelling;可塑性=かそせい=plasticity
遡|ソ|go upstream, go back|Upside down, following the moon, the wrong way up the road: you go back.|SO go back. It shares そ with 塑.|さく,さかのぼ,さかのぼる|遡る=さかのぼる=to go back, to go upstream;遡及=そきゅう=going back (to an earlier date)=さっきゅう
痩|ソウ|get thin|Sick in bed, he reports how thin his hand is.|SO thin! It shares そう with 捜.|ちゅう,しゅう,しゅ,や,やせる|痩せる=やせる=to get thin;痩身=そうしん=slim figure
遜|ソン|humble|Even a grandchild may go down the road first: I am humble.|A humble SON. It shares そん with 孫.|したが,したがう,へりくだ,へりくだる,ゆず,ゆずる|謙遜=けんそん=modesty;遜色=そんしょく=inferiority;不遜=ふそん=arrogant
汰|タ|select, weed out|Water washes away the fat and leaves the best: selection.|TAke the best. It shares た with 多.|たい,おご,おごる,にご,にごる,よな,よなげる|沙汰=さた=news, affair;淘汰=とうた=weeding out;表沙汰=おもてざた=becoming public
唾|ダ|saliva, spit|What hangs down from the mouth: spit.|DArn, spit! It shares だ with 打.|た,つば,つばき|唾=つば=spit, saliva=つばき,つわき,つわ,つ,つわっぱ;唾液=だえき=saliva;唾棄=だき=despising
旦|タン|dawn, morning|The sun just above the line of the horizon: dawn.|A TAN by morning. It shares たん with 短.|だん,あき,あきらか,あきら,ただし,あさ,あした|元旦=がんたん=New Year's Day;一旦=いったん=once, for a moment;旦那=だんな=husband, master
綻|タン|come apart at the seams|Thread that needs to be fixed: the seam has come apart.|TAN trousers, torn. It shares たん with 短.|ほころ,ほころびる|破綻=はたん=collapse, bankruptcy;綻びる=ほころびる=to come apart at the seams
酎|チュウ|distilled liquor|One inch from the jar is enough: strong liquor.|CHEW after that drink. It shares ちゅう with 中.|ちゅ,かも,かもす|焼酎=しょうちゅう=Japanese distilled spirit
捗|チョク|make progress|Hands and feet both busy: progress.|A CHOCK-full day of progress. CHOCK-oo: ちょく. It shares ちょく with 直.|ほ,はかど,はかどる|進捗=しんちょく=progress
朕|チン|I (the emperor)|The moon itself sees me off, said the emperor.|CHIN up, says the emperor. It shares ちん with 珍.||朕=ちん=I (used by the emperor)
潰|カイ|crush, be ruined|Water gets into the precious things: ruined.|Crushed like a KItE. It shares かい with 会.|え,つぶ,つぶす,つぶれる,つい,ついえる|潰す=つぶす=to crush;潰れる=つぶれる=to be crushed;潰瘍=かいよう=ulcer
溺|デキ|drown, be addicted|Weak in the water: you drown.|DECK EEls drown. DECK-ee: でき.|じょう,にょう,いばり,おぼ,おぼれる|溺れる=おぼれる=to drown;溺愛=できあい=doting on;溺死=できし=death by drowning
妬|ト|jealous|A woman with a stone in her hand: jealous.|TOtally jealous. It shares と with 都.|つ,ねた,ねたむ,そね,そねむ,つも,つもる,ふさ,ふさぐ|嫉妬=しっと=jealousy;妬む=ねたむ=to be jealous=そねむ;妬ましい=ねたましい=jealous
痘|トウ|smallpox|A sickness with spots like beans: smallpox.|Spots on my TOE. It shares とう with 豆.||天然痘=てんねんとう=smallpox;種痘=しゅとう=smallpox vaccination;水痘=すいとう=chickenpox
頓|トン|suddenly, tidy|Heads drop on the pillows in the barracks: suddenly it is quiet and tidy.|TONs to tidy. It shares とん with 豚.|とつ,にわか,にわかに,とんと,つまず,つまずく,とみ,とみに,ぬかずく|整頓=せいとん=tidying up;整理整頓=せいりせいとん=keeping things tidy;無頓着=むとんちゃく=indifferent=むとんじゃく
弐|ニ|two (in documents)|A peg with two lines on it: two.|A KNEE for two. It shares に with 二.|じ,ふた,ふたつ,そえ|弐万円=にまんえん=twenty thousand yen (on documents)
捻|ネン|twist|Your hand senses the right way and twists.|A twist of NENs: say NEN. It shares ねん with 念.|じょう,ね,ねじる,ねじ,ひね,ひねくる,ひねる|捻挫=ねんざ=sprain;捻出=ねんしゅつ=managing to raise (money);捻る=ひねる=to twist=ねじる,よじる,もじる
氾|ハン|overflow|The water uncurls over its banks: a flood.|HAN floods the house. It shares はん with 犯.|ひろ,ひろがる|氾濫=はんらん=flooding, overflow
肘|ひじ|elbow|The part of the body a few inches above the wrist: the elbow.|HE's in a JEEp, elbow out. ひ, じ.|ちゅう|肘=ひじ=elbow;肘掛け=ひじかけ=armrest
賦|フ|instalment, ode|The warrior pays his shells in instalments.|FOOd on instalments. It shares ふ with 負.|ぶ|月賦=げっぷ=monthly instalment;天賦=てんぷ=natural gift;賦課=ふか=levy
丙|ヘイ|third (class)|A table with a person under it: third in line for a seat.|HEY, third again! It shares へい with 並.|ひのえ|甲乙丙=こうおつへい=first, second and third
蔽|ヘイ|cover, hide|Grass over a torn cloth: it is hidden.|HEY, who hid it? It shares へい with 弊.|へつ,ふつ,おお,おおう,おおい|隠蔽=いんぺい=concealment;遮蔽=しゃへい=shielding
貌|ボウ|appearance|A cat with a white face, up on its legs: what an appearance!|A BOW and a fine look. It shares ぼう with 帽.|ばく,かたち,かたどる|変貌=へんぼう=transformation;美貌=びぼう=good looks;全貌=ぜんぼう=the whole picture
勃|ボツ|sudden rise|Ten covers cannot hold the child: such power, rising suddenly.|BOATS rise suddenly. BOATS-oo: ぼつ. It shares ぼつ with 没.|ほつ,おこ,おこる,にわかに|勃発=ぼっぱつ=outbreak;勃興=ぼっこう=sudden rise
昧|マイ|dark, absorbed|The sun is not yet up: it is dark.|MY, it's dark. It shares まい with 妹.|ばい,くら,くらい,むさぼ,むさぼる|曖昧=あいまい=vague;三昧=ざんまい=being absorbed in=さんまい
耗|モウ|wear out|The plough is worn thin as a hair.|MOWing wears you out. It shares もう with 毛.|こう|消耗=しょうもう=consumption, wear=しょうこう;摩耗=まもう=abrasion;消耗品=しょうもうひん=consumables
冶|ヤ|melt metal|It melts like ice on the platform: metal in the forge.|YAnk it from the forge. It shares や with 野.|い,いる|冶金=やきん=metallurgy;陶冶=とうや=training, cultivation;鍛冶=かじ=smithing=たんや,かぬち
沃|ヨク|fertile|Water makes the big plants bend with fruit: fertile.|A YOKe of oxen on fertile land. YOCK-oo: よく. It shares よく with 浴.|よう,おく,そそ,そそぐ|肥沃=ひよく=fertile;沃土=よくど=fertile soil
濫|ラン|excessive, overflow|Water that nobody supervises: it overflows.|It RAN over. It shares らん with 藍.|みだ,みだりに,みだりがましい|氾濫=はんらん=flooding, overflow;濫伐=らんばつ=reckless felling of trees;濫獲=らんかく=overfishing`,
    `
吏|リ|official|An official, holding a rod through a mouth-shaped badge.|LEAve it to the official. It shares り with 利.||官吏=かんり=government official;吏員=りいん=official
璃|リ|glassy stone|The king keeps a horned beast carved in glass.|A gLEAming stone. It shares り with 離.||瑠璃=るり=lapis lazuli;浄瑠璃=じょうるり=puppet theatre narration
侶|リョ|companion|A person who stands by you like your own spine: a companion.|A companion at the RYOkan. It shares りょ with 旅.|ろ,とも|伴侶=はんりょ=companion, partner=ばんりょ;僧侶=そうりょ=monk, priest
瞭|リョウ|clear|A bonfire, and the eye sees everything: clear.|Clear in RIO. It shares りょう with 療.|あきらか|明瞭=めいりょう=clear;一目瞭然=いちもくりょうぜん=obvious at a glance
賂|ロ|bribe|Shells for each of them: bribes.|A bribe in a ROw. It shares ろ with 路.|まいな,まいない,まいなう|賄賂=わいろ=bribe
弄|ロウ|play with, tease|Two hands toss the king's jewel about: they play with it.|ROW and play. It shares ろう with 労.|る,いじく,いじくる,ろうする,いじ,いじる,ひねく,ひねくる,たわむ,たわむれる,もてあそ,もてあそぶ|弄ぶ=もてあそぶ=to play with;翻弄=ほんろう=toying with;愚弄=ぐろう=mockery
傲|ゴウ|arrogant|A person who owns the earth and lets everybody know: arrogant.|GO away, arrogant man. It shares ごう with 号.|おご,おごる,あなど,あなどる|傲慢=ごうまん=arrogant;傲然=ごうぜん=haughty
刹|サツ|temple, instant|A knife crosses the tree: done in an instant.|It SATS there for an instant. It shares さつ with 殺.|せち,せつ|刹那=せつな=moment, instant;古刹=こさつ=old temple;名刹=めいさつ=famous temple
喩|ユ|metaphor|The mouth calls the moon a boat with one roof, drifting down two streams: a metaphor.|YOU are a metaphor. It shares ゆ with 愉.|たと,たとえる,さと,さとす|比喩=ひゆ=metaphor=けいゆ;隠喩=いんゆ=metaphor
嘲|チョウ|ridicule|A mouth that starts mocking first thing in the morning: ridicule.|The CHOsen fool. It shares ちょう with 朝.|とう,あざけ,あざける|嘲笑=ちょうしょう=scornful laughter;嘲る=あざける=to ridicule;自嘲=じちょう=laughing at oneself
毀|キ|damage, slander|The mortar on the ground, smashed with a weapon: damaged.|The KEY is damaged. It shares き with 機.|こぼ,こぼつ,こわ,こわす,こぼれる,こわれる,そし,そしる,やぶ,やぶる|毀損=きそん=damage;名誉毀損=めいよきそん=defamation;毀誉=きよ=praise and blame
彙|イ|gather, same kind|A pig pushes its snout under the cover and gathers the fruit.|EEls gather. It shares い with 囲.|はりねずみ|語彙=ごい=vocabulary
慄|リツ|shudder|The heart shakes like a tree in the west wind: a shudder.|REETS! I shudder. It shares りつ with 立.|ふる,ふるえる,おそ,おそれる,おのの,おののく|戦慄=せんりつ=shudder;慄然=りつぜん=horrified
憬|ケイ|yearn|The heart sees far-off scenery and longs for it.|I yearn for CAKE. It shares けい with 景.|あこが,あこがれる|憧憬=しょうけい=longing=どうけい
拉|ラ|drag, abduct|A hand grabs someone who was just standing there: abducted.|RA! Dragged away. It shares ら with 裸.|らつ,ろう,らっ,らっする,ひし,ひしぐ,くだ,くだく|拉致=らち=abduction=らっち
曖|アイ|unclear|Love in strong sunlight: you cannot see clearly.|My EYE sees it unclear. It shares あい with 愛.|くら,くらい|曖昧=あいまい=vague
楷|カイ|square style (of writing)|Straight as a tree, so that all can read it: the square style.|Write KItE neatly. It shares かい with 階.||楷書=かいしょ=square style of writing
鬱|ウツ|gloom, depression|A tin lost between two trees, a cover over a jug of herbs, everything overgrown: gloom.|OOTS! Gloom. OOTS-oo: うつ.|うっ,うっする,ふさ,ふさぐ,しげ,しげる|憂鬱=ゆううつ=depression, gloom;鬱病=うつびょう=depression (illness)
璧|ヘキ|perfect jewel|Under his roof he shows off a jewel without a flaw.|HECK, a perfect jewel! It shares へき with 壁.|たま|完璧=かんぺき=perfect=かんべき;双璧=そうへき=the two greatest
瘍|ヨウ|boil, tumour|A sickness that spreads out like rays: a tumour.|YO, see a doctor. It shares よう with 陽.|かさ|腫瘍=しゅよう=tumour;潰瘍=かいよう=ulcer
箋|セン|slip of paper|Strips of bamboo thin as spears: slips to write on.|A slip for a CENt. It shares せん with 浅.|ふだ|処方箋=しょほうせん=prescription;便箋=びんせん=letter paper;付箋=ふせん=sticky note
籠|ロウ|basket, stay inside|Bamboo woven round a dragon: a basket.|ROW home and stay in. It shares ろう with 労.|る,かご,こ,こめる,こも,こもる,こむ|籠=かご=basket=ろう;籠もる=こもる=to stay inside;籠城=ろうじょう=holding a castle
羞|シュウ|shame, shy|A sheep hides behind a clasped hand: shy.|Hide in a SHOE for shame. It shares しゅう with 秋.|はじ,はじる,すすめ,すすめる,は,はずかしい|羞恥心=しゅうちしん=sense of shame;含羞=がんしゅう=shyness=はにかみ
諧|カイ|harmony|Words that suit all: harmony.|A KItE in harmony. It shares かい with 階.|かな,かなう,やわ,やわらぐ|俳諧=はいかい=haikai poetry
貪|ドン|greedy|Shells, and I want them now: greedy.|DON'T be greedy. It shares どん with 鈍.|たん,とん,むさぼ,むさぼる|貪欲=どんよく=greedy=とんよく,たんよく;貪る=むさぼる=to devour, to be greedy
踪|ソウ|trace, whereabouts|Legs left the house and show no more than footprints: a trace.|SO, no trace. It shares そう with 送.|しょう,あと|失踪=しっそう=disappearance
辣|ラツ|spicy, harsh|A whole sheaf of spicy peppers: harsh.|RATS, that's spicy! RATS-oo: らつ.|から,からい|辛辣=しんらつ=bitter, harsh;辣腕=らつわん=shrewd, very able
錮|コ|imprison|Hard metal all round: imprisoned.|COld prison. It shares こ with 固.|ふさ,ふさぐ|禁錮=きんこ=imprisonment
塡|テン|fill in|Earth put in until the ground is true again: filled.|TEN sacks to fill it. It shares てん with 点.|ちん,はま,はまる,うず,うずめる,は,はめる,ふさ,ふさぐ|補塡=ほてん=making up (a loss);装塡=そうてん=loading
頰|キョウ|cheek|What you press on both sides of the head: the cheeks.|This one is usually read in Japanese: ほお. Its other reading, きょう, is as in 峡.|ほお,ほほ|頰=ほお=cheek=ほほ;頰張る=ほおばる=to stuff one's mouth`,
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
    parts.set(name, { id: 'p:' + name, kind: 'part', level: Infinity, th: '', en: [name], story, needs: [], from: { th: host, level: kanji.get(host).level, strokes: SPLIT[host][k].strokes } });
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
    // Spoken from its kana: a voice given the bare kanji picks any of its readings.
    chars.push({ id: 'k:' + th, kind: 'char', level, th, say: hira(read), en: meanings(en), read: [hira(read)], readLabel: read === hira(read) ? 'kun reading' : 'on reading', story, readStory, needs, other: list(also),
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
    more: `The ${LEVELS.length} levels teach all ${kanji.size.toLocaleString('en')} jōyō kanji, the ones Japanese schools teach.`,
    items: [...[...parts.values()].filter(p => p.level < Infinity), ...chars, ...words.values()],
  };
})();
