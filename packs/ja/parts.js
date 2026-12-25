// Japanese: the parts each kanji is built from, for tracing a kanji part by part (Script › Write).
//
//   KANJI   kanji | part | part …      parts in the order they are written; each is  name:strokes
//           strokes is how many strokes the part takes, counted on from the part before it, or the exact
//           stroke numbers (from 1) when the part is not written in one go:  国 is  enclosure:1,2,8 | jewel:3-7
//   A kanji that is one simple shape (日, 木, 生) is not listed: it is traced whole.
//
// Names are the usual English names learners' books use, or what the part looks like. They describe the
// shape; they are not a claim about where the character came from.
// tools/build_ja_strokes.js checks that the parts of a kanji use every stroke exactly once.
(() => {
  const TABLE = `
四|enclosure:1,2,5|legs:3,4
六|lid:2|eight:2
百|one:1|white:5
分|eight:2|sword:2
時|sun:4|temple:6
間|gate:8|sun:4
今|peaked roof:2|hook:2
前|horns:3|moon:4|knife:2
後|step:3|short thread:3|slow feet:3
毎|bent top:2|mother:4
週|all around:8|road:3
男|rice field:5|power:2
友|hand:2|right hand:2
名|evening:3|mouth:3
外|evening:3|divining rod:2
右|hand:2|mouth:3
左|hand:2|craft:3
東|tree:1,6-8|sun:2-5
南|ten:2|frame:2|inside strokes:5
天|one:1|big:3
気|steam:4|crossed strokes:2
電|rain:8|lightning:5
高|lid:2|mouth:3|frame:2|mouth:3
安|roof:3|woman:3
新|stand:5|tree:4|axe:4
古|ten:2|mouth:3
学|three sparks:3|cover:2|child:3
校|tree:4|crossing:6
先|cow top:4|legs:2
語|words:7|five:4|mouth:3
国|enclosure:1,2,8|jewel:3-7
何|person:2|can:5
見|eye:5|legs:2
聞|gate:8|ear:6
読|words:7|scholar:3|cover:2|legs:2
書|brush:6|sun:4
話|words:7|tongue:6
食|peaked roof:2|good:7
飲|food:8|yawn:4
買|net:5|shell:7
行|step:3|stop walking:3
休|person:2|tree:4
会|peaked roof:2|cloud:4
春|spring top:5|sun:4
夏|head:7|slow feet:3
秋|grain:5|fire:4
冬|slow feet:3|ice:2
朝|sun in the grass:8|moon:4
昼|ruler:4|sunrise:5
夜|lid:2|person:2|evening:4
兄|mouth:3|legs:2
弟|horns:2|bow:3|two strokes down:2
姉|woman:3|market:5
妹|woman:3|not yet:5
親|stand:5|tree:4|see:7
族|direction:4|bent top:2|arrow:5
家|roof:3|pig:7
私|grain:5|private:2
足|mouth:3|foot:4
体|person:2|book:5
思|rice field:5|heart:4
赤|earth:3|four strokes down:4
青|growing plant:4|moon:4
黒|village:7|fire dots:4
色|bent hook:2|coil:4
花|grass:3|person:2|spoon:2
海|water:3|every:6
空|hole:5|craft:3
風|wind frame:2|insect:7
犬|big:3|dot:1
鳥|bird's head and back:7|feet:4
魚|bent hook:2|rice field:5|fire dots:4
肉|frame:2|person:2|person:2
飯|food:8|against:4
茶|grass:3|peaked roof:2|tree:4
味|mouth:3|not yet:5
町|rice field:5|nail:2
店|shelter:3|fortune-telling:5
駅|horse:10|ruler:4
屋|flag roof:3|arrive:6
室|roof:3|arrive:6
館|food:8|government office:8
堂|three sparks:3|cover:2|mouth:3|earth:3
院|hill:3|complete:7
場|earth:3|sun:4|rays:5
地|earth:3|also:3
野|village:7|in advance:4
道|neck:9|road:3
京|lid:2|mouth:3|small:3
界|rice field:5|between:4
勉|avoid:8|power:2
強|bow:3|private:2|insect:6
教|old:4|child:3|strike:4
習|wings:6|white:5
字|roof:3|child:3
漢|water:3|grass:3|mouth and man:7
英|grass:3|centre:5
問|gate:8|mouth:3
題|this:9|page, head:9
答|bamboo:6|fit together:6
質|axe:4|axe:4|shell:7
試|words:7|ceremony:6
験|horse:10|gathered together:8
研|stone:5|pair of posts:4
究|hole:5|nine:2
仕|person:2|scholar:3
社|altar:4|earth:3
員|mouth:3|shell:7
業|row of spikes:5|sheep on a tree:8
作|person:2|saw:5
歩|stop:4|few:4
走|earth:3|foot:4
帰|knife:2|hand like ヨ:3|cover:2|cloth:3
起|run:7|self:3
着|sheep:7|eye:5
通|hook like マ:2|use:5|road:3
送|see off:6|road:3
運|army:9|road:3
開|gate:8|pair of posts:4
始|woman:3|private:2|mouth:3
終|thread:6|winter:5
待|step:3|temple:6
持|hand:3|temple:6
使|person:2|officer:6
借|person:2|long ago:8
貸|replace:5|shell:7
売|scholar:3|cover:2|legs:2
切|seven:2|sword:2
住|person:2|master:5
知|arrow:5|mouth:3
考|old:4|bent stroke:2
言|lines of speech:4|mouth:3
歌|can:5|can:5|yawn:4
物|cow:4|streamers:4
品|mouth:3|mouth:3|mouth:3
紙|thread:6|family name:4
図|enclosure:1,2,7|dots and cross:3-6
画|one:1|field with a stem:5|open box:2
写|cover:2|give:3
映|sun:4|centre:5
音|stand:5|sun:4
多|evening:3|evening:3
早|sun:4|ten:2
近|axe:4|road:3
広|shelter:3|private:2
悪|next in line:7|heart:4
楽|white:5|four sparks:4|tree:4
明|sun:4|moon:4
同|frame:2|one:1|mouth:3
別|mouth:3|power:2|knife:2
特|cow:4|temple:6
有|hand:2|moon:4
無|bundle:8|fire dots:4
者|old:4|sun:4
主|dot:1|king:4
自|dot:1|eye:5
公|eight:2|private:2
代|person:2|stake:3
医|box:1,7|arrow:2-6
病|sickbed:5|third:5
死|bare bones:4|spoon:2
旅|direction:4|bent top:2|people following:4
洋|water:3|sheep:6
服|moon:4|kneeling, with a hand:4
銀|metal:8|stubborn:6
料|rice:6|ladle:4
理|king:4|village:7
台|private:2|mouth:3
計|words:7|ten:2
意|stand:5|sun:4|heart:4
度|shelter:3|twenty:4|right hand:2
元|two:2|legs:2
真|ten:2|eye:5|one:1|eight:2
急|bent hook:2|hand like ヨ:3|heart:4
集|small bird:8|tree:4
動|heavy:9|power:2
発|tent:5|two bars and legs:4
建|brush:6|long stride:3
転|car:7|cloud:4
注|water:3|master:5
去|earth:3|private:2
曜|sun:4|wings:6|small bird:8
林|tree:4|tree:4
森|tree:4|tree:4|tree:4
寺|earth:3|inch:3
村|tree:4|inch:3
市|lid:2|cloth:3
回|enclosure:1,2,6|mouth:3-5
内|frame:2|person:2
草|grass:3|early:6
当|three sparks:3|hand like ヨ:3
太|big:3|dot:1
光|three sparks:3|one:1|legs:2
交|lid:2|father:4
合|peaked roof:2|one:1|mouth:3
化|person:2|spoon:2
記|words:7|self:3
点|fortune-telling:5|fire dots:4
活|water:3|tongue:6
原|cliff:2|white:5|small:3
引|bow:3|stick:1
直|ten:2|eye:5|corner:1
組|thread:6|shelf:5
番|rice grains:7|rice field:5
線|thread:6|spring of water:9
数|rice:6|woman:3|strike:4
雪|rain:8|hand like ヨ:3
雲|rain:8|cloud:4
声|scholar:3|flag:4
形|pair of posts:4|three hairs:3
顔|handsome face:9|page, head:9
頭|bean:7|page, head:9
玉|king:4|dot:1
丸|nine:2|dot:1
好|woman:3|child:3
昨|sun:4|saw:5
全|peaked roof:2|king:4
次|ice:2|yawn:4
号|mouth:3|bent stroke:2
速|sheaf:7|road:3
対|writing:4|inch:3
部|stand:5|mouth:3|town wall:3
所|door:4|axe:4
局|flag roof:3|bent line:1|mouth:3
向|dot:1|frame:2|mouth:3
反|against:4
返|against:4|road:3
相|tree:4|eye:5
談|words:7|fire:4|fire:4
値|person:2|straight:8
彼|step:3|skin:5
定|roof:3|planted foot:5
予|in advance:4
取|ear:6|right hand:2
最|sun:4|take:8
付|person:2|inch:3
信|person:2|words:7
伝|person:2|cloud:4
他|person:2|also:3
件|person:2|cow:4
任|person:2|king:4
低|person:2|low ground:5
便|person:2|again:7
利|grain:5|knife:2
和|grain:5|mouth:3
打|hand:3|nail:2
投|hand:3|weapon:4
払|hand:3|private:2
指|hand:3|spoon:2|sun:4
押|hand:3|turtle shell:5
放|direction:4|strike:4
改|self:3|strike:4
枚|tree:4|strike:4
故|ancient:5|strike:4
政|correct:5|strike:4
府|shelter:3|attach:5
守|roof:3|inch:3
宅|roof:3|blade of grass:3
宝|roof:3|jewel:5
実|roof:3|spring top:5
客|roof:3|each:6
案|peaceful:6|tree:4
性|heart:3|life:5
忙|heart:3|lost:3
忘|lost:3|heart:4
念|now:4|heart:4
息|oneself:6|heart:4
悲|wrong:8|heart:4
感|everyone:9|heart:4
法|water:3|leave:5
決|water:3|broken centre:4
治|water:3|platform:5
泊|water:3|white:5
泣|water:3|stand:5
洗|water:3|ahead:6
泳|water:3|eternity:5
池|water:3|also:3
浅|water:3|two spears:6
晴|sun:4|blue:8
清|water:3|blue:8
静|blue:8|struggle:6
温|water:3|sun:4|dish:5
湯|water:3|sun:4|rays:5
涼|water:3|capital:8
陽|hill:3|sun:4|rays:5
暗|sun:4|sound:9
暑|sun:4|someone:8
景|sun:4|capital:8
昔|long ago:8
混|water:3|sun:4|compare:4
単|three sparks:3|early:6
側|person:2|shell:7|knife:2
続|thread:6|sell:7
調|words:7|all around:8
段|stairs:5|weapon:4
慣|heart:3|pierced:4|shell:7
頼|sheaf:7|page, head:9
説|words:7|horns:2|older brother:5
価|person:2|west:6
届|flag roof:3|reason:5
誰|words:7|small bird:8
戻|door:4|big:3
鳴|mouth:3|bird:11
格|tree:4|each:6
句|wrap:2|mouth:3
確|stone:5|cover:2|small bird:8
認|words:7|sword:2|dot:1|heart:4
恐|craft:3|sail:3|heart:4
路|leg:7|each:6
関|gate:8|see off:6
講|words:7|framework:10
演|water:3|tiger:11
減|water:3|everyone:9
加|power:2|mouth:3
限|hill:3|stubborn:6
可|can:5
例|person:2|bare bones:4|knife:2
要|west:6|woman:3
歴|cliff:2|grove:8|stop:4
遊|direction:4|bent top:2|child:3|road:3
農|tune:6|dragon:7
票|west:6|show:5
標|tree:4|vote:11
準|water:3|small bird:8|ten:2
備|person:2|grass:3|cliff:2|use:5
皆|compare:4|white:5
逆|upside-down person:6|road:3
量|sun:4|one:1|village:7
葉|grass:3|world:5|tree:4
積|grain:5|growing plant:4|shell:7
責|growing plant:4|shell:7
経|thread:6|right hand:2|earth:3
済|water:3|writing:4|table legs:4
罪|net:5|wrong:8
命|peaked roof:2|one:1|mouth:3|kneeling seal:2
頑|origin:4|page, head:9
張|bow:3|long:8
逃|omen:6|road:3
願|source:10|page, head:9
降|hill:3|slow feet:3|heel:4
緒|thread:6|someone:8
痛|sickbed:5|hook like マ:2|use:5
撮|hand:3|most:12
寝|roof:3|bed:3|hand like ヨ:3|cover:2|right hand:2
遅|flag roof:3|sheep:6|road:3
神|altar:4|report:5
欲|valley:7|yawn:4
働|person:2|move:11
袋|replace:5|robe:6
礼|altar:4|curl:1
師|stack:6|one:1|cloth:3
難|grass:3|mouth and man:7|small bird:8
薬|grass:3|fun:13
約|thread:6|scoop:3
弁|private:2|two hands:3
初|coat:5|sword:2
疲|sickbed:5|skin:5
議|words:7|sheep:6|me:7
熱|earth:3|legs:2|earth:3|round:3|fire dots:4
背|north:5|moon:4
拝|hand:3|prayer stick:5
晩|sun:4|avoid:8
荷|grass:3|what:7
宿|roof:3|person:2|hundred:6
迷|rice:6|road:3
婚|woman:3|family name:4|sun:4
呼|mouth:3|breath:5
都|someone:8|town wall:3
浴|water:3|valley:7
然|slice of meat:4|dog:4|fire dots:4
祝|altar:4|older brother:5
福|altar:4|one:1|mouth:3|rice field:5
現|king:4|see:7
座|shelter:3|person:2|person:2|earth:3
遠|earth:3|mouth:3|robe bottom:4|road:3
菜|grass:3|claw:4|tree:4
乳|claw:4|child:3|curl:1
歳|stop:4|harvest:9
残|bare bones:4|spears with bars:6
変|red top:6|slow feet:3
結|thread:6|scholar:3|mouth:3
寒|roof:3|stacked bricks:7|ice:2
違|patrol:10|road:3
脱|moon:4|horns:2|older brother:5
産|stand:5|long slash:1|life:5
愛|claw:4|cover:2|heart:4|slow feet:3
落|grass:3|water:3|each:6
眼|eye:5|stubborn:6
鏡|metal:8|stand:5|sun:4|legs:2
財|shell:7|talent:3
布|hand:2|cloth:3
観|heron:11|see:7
横|tree:4|yellow:11
机|tree:4|table:2
猫|beast:3|grass:3|rice field:5
辛|stand:5|ten:2
配|wine jar:7|self:3
報|happiness:8|kneeling, with a hand:4
辞|tongue:6|spicy:7
登|tent:5|bean:7
散|cut grass:4|moon:4|strike:4
歯|stop:4|rice:6|open box:2
優|person:2|worry:15
若|grass:3|right:5
突|hole:5|big:3
助|shelf:5|power:2
郵|hanging branches:8|town wall:3
箱|bamboo:6|mutual:9
軽|car:7|right hand:2|earth:3
連|car:7|road:3
絡|thread:6|each:6
眠|eye:5|people:5
禁|grove:8|show:5
謝|words:7|body:7|inch:3
富|roof:3|one:1|mouth:3|rice field:5
得|step:3|sun:4|one:1|inch:3
苦|grass:3|ancient:5
吸|mouth:3|reach:3
替|husband:4|husband:4|sun:4
掃|hand:3|hand like ヨ:3|cover:2|cloth:3
除|hill:3|left over:7
簡|bamboo:6|interval:12
舎|peaked roof:2|earth:3|mouth:3
覚|three sparks:3|cover:2|see:7
園|enclosure:1,2,13|earth:3-5|mouth:6-8|robe bottom:9-12
存|hand and stick:3|child:3
参|private:2|big:3|three hairs:3
危|bent hook:2|cliff:2|curled up:2
険|hill:3|gathered together:8
探|hand:3|deep hole:8
的|white:5|scoop:3
冷|ice:2|order:5
庫|shelter:3|car:7
抜|hand:3|friend:4
杯|tree:4|not:4
娘|woman:3|good:7
退|stubborn:6|road:3
過|winding pipe:9|road:3
曇|sun:4|rain:8|cloud:4
窓|hole:5|private:2|heart:4
置|net:5|straight:8
夢|grass:3|net:5|cover:2|evening:3
札|tree:4|curl:1
濯|water:3|wings:6|small bird:8
健|person:2|build:9
康|shelter:3|rake and water:8
刻|wild boar:6|knife:2
坊|earth:3|direction:4
閉|gate:8|talent:3
髪|long hair:10|friend:4
受|claw:4|cover:2|right hand:2
授|hand:3|receive:8
商|lid:2|horns:2|frame:2|legs:2|mouth:3
訳|words:7|ruler:4
席|shelter:3|twenty:4|cloth:3
辺|sword:2|road:3
港|water:3|together:6|self:3
球|king:4|request:7
鉄|metal:8|lose:5
練|thread:6|east:8
期|basket:8|moon:4
表|growing plant:4|robe bottom:4
告|cow top:4|mouth:3
因|enclosure:1,2,6|big:3-5
笑|bamboo:6|bent person:4
増|earth:3|horns:2|rice field:5|sun:4
検|tree:4|gathered together:8
争|bent hook:2|hand holding a pole:4
戦|three sparks:3|early:6|spear:4
課|words:7|fruit:8
進|small bird:8|road:3
給|thread:6|fit together:6
庭|shelter:3|king:4|long stride:3
接|hand:3|stand:5|woman:3
寄|roof:3|big:3|can:5
在|hand and stick:3|earth:3
介|between:4
支|ten:2|right hand:2
式|ceremony:6
美|sheep:6|big:3
役|step:3|weapon:4
選|self:3|self:3|together:6|road:3
挙|three sparks:3|one:1|eight:2|hand:4
震|rain:8|dragon:7
境|earth:3|stand:5|sun:4|legs:2
環|king:4|round eye:13
惑|territory:8|heart:4
悔|heart:3|every:6
添|water:3|heaven:4|heart drops:4
隣|hill:3|rice:6|evening:3|heel:4
能|private:2|moon:4|spoon:2|spoon:2
技|hand:3|support:4
術|step:3|tree with a drop:5|stop walking:3
第|bamboo:6|bow and stick:5
条|slow feet:3|tree:4
否|not:4|mouth:3
論|words:7|collected pages:8
伴|person:2|half:5
従|step:3|horns:2|planted foot:5
徐|step:3|left over:7
展|flag roof:3|cut grass:4|robe bottom:3
薄|grass:3|water:3|garden patch:7|inch:3
囲|enclosure:1,2,7|well:3-6
募|grass:3|sun:4|big:3|power:2
懐|heart:3|ten:2|net:5|robe:6
衣|lid:2|robe bottom:4
周|frame:2|earth:3|mouth:3
仰|person:2|looking up:4
応|shelter:3|heart:4
迎|looking up:4|road:3
歓|heron:11|yawn:4
驚|grass:3|phrase:5|strike:4|horse:10
示|two:2|small:3
査|tree:4|shelf:5
務|halberd:5|strike:4|power:2
延|held-back foot:5|long stride:3
革|twenty:4|mouth:3|ten:2
契|growing plant:4|sword:2|big:3
提|hand:3|this:9
勤|yellow clay:10|power:2
討|words:7|inch:3
締|thread:6|emperor:9
江|water:3|craft:3
統|thread:6|lid:2|private:2|legs:2
将|bed:3|claw:4|inch:3
聴|ear:6|ten:2|net:5|heart:4
興|lifting hands:1-4,11-13|same:5-10|one:14-14|eight:15-16
遺|middle:4|one:1|shell:7|road:3
象|elephant head:6|pig:6
徴|step:3|mountain:3|king:4|strike:4
城|earth:3|become:6
奇|big:3|can:5
跡|leg:7|red top:6
祭|slice of meat:4|right hand:2|show:5
橋|tree:4|tall tower:12
旧|stick:1|sun:4
架|add:5|tree:4
章|stand:5|early:6
節|bamboo:6|grain bowl:5|kneeling seal:2
離|horned beast:11|small bird:8
鼻|oneself:6|rice field:5|two hands:3
津|water:3|brush:6
慢|heart:3|sun:4|net:5|right hand:2
紹|thread:6|sword:2|mouth:3
梅|tree:4|every:6
愁|autumn:9|heart:4
挨|hand:3|private:2|arrow:5
拶|hand:3|bent streams:3|evening:3
傷|person:2|bent top:2|sun:4|rays:5
雰|rain:8|divide:4
泥|water:3|flag roof:3|spoon:2
継|thread:6|rice:6|corner:1
固|enclosure:1,2,8|ancient:3-7
個|person:2|hard:8
箇|bamboo:6|hard:8
霊|rain:8|two:2|row of spikes:5
祈|altar:4|axe:4
様|tree:4|sheep:6|water:4
箸|bamboo:6|old:7-10|dot:11-11|sun:12-15
牧|cow:4|strike:4
令|peaked roof:2|dot:1|hook like マ:2
鈴|metal:8|order:5
齢|tooth:12|order:5
誕|words:7|extend:8
搭|hand:3|grass:3|fit together:6
符|bamboo:6|attach:5
換|hand:3|person in a window:9
携|hand:3|small bird:8|bent leg:2
帯|buckled belt:5|cover:2|cloth:3
蔵|grass:3|cliff:2|retainer:7|spear:3
鍵|metal:8|build:9
預|in advance:4|page, head:9
乾|sun in the grass:8|bent top:2|curl:1
護|words:7|grass:3|small bird:8|right hand:2
靴|leather:9|change:4
召|sword:2|mouth:3
鶏|claw:4|husband:4|bird:11
豚|moon:4|pig:7
阪|hill:3|against:4
暇|sun:4|borrowed time:9
趣|run:7|take:8
屈|flag roof:3|go out:5
緊|retainer:7|right hand:2|thread:6
暖|sun:4|claw:4|one:1|friend:4
傘|peaked roof:2|four people:8|ten:2
邪|tusk:5|town wall:3
救|request:7|strike:4
義|sheep:6|me:7
儀|person:2|justice:13
泉|white:5|water:4
聖|ear:6|mouth:3|king:4
幹|sun in the grass:8|peaked roof:2|drying pole:3
腐|shelter:3|attach:5|meat:6
閣|gate:8|each:6
越|run:7|battle-axe:5
納|thread:6|inside:4
磨|shelter:3|grove:8|stone:5
賛|husband:4|husband:4|shell:7
呂|mouth:3|long slash:1|mouth:3
僚|person:2|bonfire:12
刺|thorn:6|knife:2
営|three sparks:3|cover:2|spine:7
賃|duty:6|shell:7
誘|words:7|grain:5|bent leg:2
佐|person:2|left:5
藤|grass:3|moon:4|rolled up:6|water:5
盗|next:6|dish:5
保|person:2|mouth:3|tree:4
褒|robe:1,2,12-15|keep:3-11
怒|woman:3|right hand:2|heart:4
資|next:6|shell:7
踏|leg:7|water:4|sun:4
警|grass:3|phrase:5|strike:4|words:7
察|roof:3|festival:11
壊|earth:3|ten:2|net:5|robe:6
嫌|woman:3|combine:10
狭|beast:3|squeezed:6
鎌|metal:8|combine:10
倉|peaked roof:2|granary door:5|mouth:3
覧|retainer:7|bent top:2|one:1|see:7
恵|spinning top:6|heart:4
赦|red:7|strike:4
永|dot:1|water:4
煙|fire:4|west:6|earth:3
望|lost:3|moon:4|king:4
労|three sparks:3|cover:2|power:2
情|heart:3|blue:8
極|tree:4|squeezed between:8
位|person:2|stand:5
科|grain:5|ladle:4
玄|lid:2|short thread:3
系|long slash:1|thread:6
県|eye:5|corner:1|small:3
懸|prefecture:9|system:7|heart:4
困|enclosure:1,2,7|tree:3-6
断|rice:6|corner:1|axe:4
収|hooked post:2|right hand:2
睡|eye:5|hanging branches:8
紅|thread:6|craft:3
階|hill:3|all:9
割|roof:3|growing plant:4|mouth:3|knife:2
功|craft:3|power:2
印|pressing hand:4|kneeling seal:2
塩|earth:3|bent top:2|mouth:3|dish:5
達|earth:3|sheep:6|road:3
制|trimmed tree:6|knife:2
製|control:8|robe:6
解|horn:7|sword:2|cow:4
留|open shutters:5|rice field:5
競|stand:5|older brother:5|stand:5|older brother:5
機|tree:4|loom:12
慮|tiger skin:6|think:9
輪|car:7|collected pages:8
雑|nine:2|tree:4|small bird:8
影|scenery:12|three hairs:3
豊|tune:6|bean:7
深|water:3|deep hole:8
訓|words:7|river:3
勝|moon:4|rolled up:6|power:2
首|horns:3|oneself:6
党|three sparks:3|cover:2|older brother:5
協|ten:2|power:2|power:2|power:2
総|thread:6|public:4|heart:4
区|box:1,4|crossed strokes:2-3
領|order:5|page, head:9
係|person:2|system:7
設|words:7|weapon:4
権|tree:4|heron:11
派|water:3|branching stream:6
際|hill:3|festival:11
委|grain:5|woman:3
軍|cover:2|car:7
判|half:5|knife:2
策|bamboo:6|thorn:6
団|enclosure:1,2,6|inch:3-5
官|roof:3|stack:5
基|basket:8|earth:3
各|slow feet:3|mouth:3
島|bird's head and back:7|mountain:3
勢|earth:3|legs:2|earth:3|round:3|power:2
容|roof:3|valley:7
企|peaked roof:2|stop:4
流|water:3|lid:2|private:2|river:3
疑|spoon:2|arrow:5|hook like マ:2|planted foot:5
税|grain:5|horns:2|older brother:5
常|three sparks:3|cover:2|mouth:3|cloth:3
沢|water:3|ruler:4
裁|earth:1-3|robe:4-9|spear:10-12
状|bed:3|dog:4
職|ear:6|sound:9|spear:3
証|words:7|correct:5
援|hand:3|claw:4|one:1|friend:4
供|person:2|together:6
構|tree:4|framework:10
費|bow with two sticks:5|shell:7
施|direction:4|bent top:2|also:3
防|hill:3|direction:4
補|coat:5|garden patch:7
消|water:3|three sparks:3|moon:4
規|husband:4|see:7
態|ability:10|heart:4
導|way:12|inch:3
鮮|fish:11|sheep:6
害|roof:3|growing plant:4|mouth:3
副|one:1|mouth:3|rice field:5|knife:2
算|bamboo:6|eye:5|two hands:3
視|altar:4|see:7
独|beast:3|insect:6
宮|roof:3|spine:7
育|lid:2|private:2|moon:4
輸|car:7|peaked roof:2|one:1|moon:4|knife:2
訪|words:7|direction:4
述|tree with a drop:5|road:3
想|mutual:9|heart:4
率|lid:2|short thread:3|four sparks:4|ten:2
材|tree:4|talent:3
武|two:2|stop:4|spear:2
域|earth:3|territory:8
衛|step:3|patrol:10|stop walking:3
額|guest:9|page, head:9
監|retainer:7|bent top:2|one:1|dish:5
追|stack:6|road:3
審|roof:3|rice grains:7|rice field:5
欧|district:4|yawn:4
担|hand:3|sunrise:5
賞|three sparks:3|cover:2|mouth:3|shell:7
訴|words:7|axe:4|dot:1
造|cow top:4|mouth:3|road:3
被|coat:5|skin:5
株|tree:4|red tree:6
復|step:3|bent top:2|sun:4|slow feet:3
姿|next:6|woman:3
負|bent hook:2|shell:7
韓|sun in the grass:8|patrol:10
渡|water:3|shelter:3|twenty:4|right hand:2
移|grain:5|evening:3|evening:3
差|sheep:7|craft:3
衆|blood:6|crowd:6
評|words:7|flat:5
脳|moon:4|three sparks:3|crossed strokes:2|open box:2
種|grain:5|heavy:9
岡|frame:2|horns:3|mountain:3
含|now:4|mouth:3
松|tree:4|public:4
撃|car:7|weapon:4|hand:4
核|tree:4|wild boar:6
整|sheaf:7|strike:4|correct:5
融|three-legged pot:10|insect:6
型|pair of posts:4|knife:2|earth:3
況|water:3|older brother:5
識|words:7|sound:9|spear:3
渉|water:3|stop:4|few:4
響|short thread:3|grain bowl:5|town wall:3|sound:9
針|metal:8|ten:2
専|spinning top:6|inch:3
推|hand:3|small bird:8
谷|eight:2|peaked roof:2|mouth:3
候|person:2|stick:1|aimed arrow:7
程|grain:5|mouth:3|king:4
満|water:3|grass:3|both:6
敗|shell:7|strike:4
管|bamboo:6|government office:8
兵|hilltop:5|eight:2
請|words:7|blue:8
器|mouth:3|mouth:3|big:3|mouth:3|mouth:3
攻|craft:3|strike:4
崎|mountain:3|strange:8
催|person:2|mountain:3|small bird:8
細|thread:6|rice field:5
効|crossing:6|power:2
湾|water:3|red top:6|bow:3
処|slow feet:3|table:2
省|few:4|eye:5
叔|bean stalk:6|right hand:2
督|uncle:8|eye:5
録|metal:8|well bucket:8
憲|roof:3|growing plant:4|net:5|heart:4
岸|mountain:3|cliff:2|drying pole:3
激|water:3|white:5|direction:4|strike:4
摘|hand:3|fruit stem:11
批|hand:3|compare:4
郎|good:6|town wall:3
易|sun:4|streamers:4
殺|crossed strokes:2|tree:4|weapon:4
券|rolled up:6|sword:2
盟|bright:8|dish:5
破|stone:5|skin:5
編|thread:6|door:4|volume:5
捜|hand:3|report:5|right hand:2
完|roof:3|origin:4
超|run:7|summon:5
並|horns:3|row of spikes:5
療|sickbed:5|bonfire:12
修|person:2|stick:1|strike:4|three hairs:3
捕|hand:3|garden patch:7
隊|hill:3|horns:2|pig:7
採|hand:3|claw:4|tree:4
織|thread:6|sound:9|spear:3
拡|hand:3|wide:5
振|hand:3|dragon:7
根|tree:4|stubborn:6
就|capital:8|crooked leg:4
販|shell:7|against:4
具|eye:5|one:1|eight:2
異|rice field:5|together:6
献|south:9|dog:4
敢|craft:3|ear:5|strike:4
厳|three sparks:3|cliff:2|dare:12
幅|cloth:3|one:1|mouth:3|rice field:5
維|thread:6|small bird:8
浜|water:3|soldier:7
般|boat:6|weapon:4
塁|rice field:5|four sparks:4|earth:3
貿|open shutters:5|shell:7
邦|growing plant:4|town wall:3
舞|bundle:8|evening:3|heel:4
装|bed:3|scholar:3|robe:6
諸|words:7|someone:8
素|growing plant:4|thread:6
劇|tiger skin:6|pig:7|knife:2
河|water:3|can:5
遣|middle:4|one:1|stack:5|road:3
航|boat:6|neck and shoulders:4
抗|hand:3|neck and shoulders:4
模|tree:4|grass:3|sun:4|big:3
雄|crossed arm:2|private:2|small bird:8
適|fruit stem:11|road:3
婦|woman:3|hand like ヨ:3|cover:2|cloth:3
益|horns:3|eight:2|dish:5
込|enter:2|road:3
類|rice:6|big:3|page, head:9
児|former:5|legs:2
短|arrow:5|bean:7
油|water:3|reason:5
暴|sun:4|together:6|water:5
宣|roof:3|one:1|sunrise:5
昭|sun:4|summon:5
廃|shelter:3|depart:9
植|tree:4|straight:8
吉|scholar:3|mouth:3
盛|become:6|dish:5
船|boat:6|gully:5
倍|person:2|stand:5|mouth:3
均|earth:3|wrap:2|ice:2
億|person:2|mind:13
途|left over:7|road:3
圧|cliff:2|earth:3
芸|grass:3|cloud:4
許|words:7|noon:4
皇|white:5|king:4
臨|retainer:7|bent top:2|goods:9
署|net:5|someone:8
債|person:2|blame:11
伸|person:2|report:5
亭|lid:2|mouth:3|cover:2|nail:2
停|person:2|pavilion:9
爆|fire:4|violent:15
陸|hill:3|earth:3|legs:2|earth:3
源|water:3|source:10
波|water:3|skin:5
創|barn:10|knife:2
障|hill:3|chapter:11
筋|bamboo:6|moon:4|power:2
狙|beast:3|shelf:5
努|woman:3|right hand:2|power:2
闘|gate:8|bean:7|inch:3
精|rice:6|blue:8
則|shell:7|knife:2
葬|grass:3|bare bones:4|spoon:2|two hands:3
乱|tongue:6|curl:1
避|flag roof:3|mouth:3|spicy:7|road:3
普|side by side:8|sun:4
測|water:3|shell:7|knife:2
善|sheep:6|horns:3|mouth:3
逮|rake and water:8|road:3
厚|cliff:2|sun:4|child:3
喜|scholar:3|mouth:3|horns:3|mouth:3
卒|lid:2|two people:4|ten:2
迫|white:5|road:3
略|rice field:5|each:6
浮|water:3|claw:4|child:3
崩|mountain:3|moon:4|moon:4
順|river:3|page, head:9
紀|thread:6|self:3
絶|thread:6|colour:6
級|thread:6|reach:3
岩|mountain:3|stone:5
倒|person:2|arrive:6|knife:2
庁|shelter:3|nail:2
博|ten:2|garden patch:7|inch:3
患|skewer:7|heart:4
等|bamboo:6|temple:6
執|happiness:8|round:3
曽|horns:2|rice field:5|sun:4
層|flag roof:3|ancestor:11
版|piece:4|against:4
老|old:4|spoon:2
損|hand:3|mouth:3|shell:7
房|door:4|direction:4
撤|hand:3|raise:8|strike:4
裏|lid:2|village:7|robe bottom:4
削|three sparks:3|moon:4|knife:2
密|roof:3|must:5|mountain:3
徒|step:3|run:7
措|hand:3|long ago:8
仏|person:2|private:2
績|thread:6|blame:11
築|bamboo:6|craft:3|ordinary:3|tree:4
貨|change:4|shell:7
志|scholar:3|heart:4
載|earth:3|car:7|spear:3
昇|sun:4|measuring box:4
陣|hill:3|car:7
抑|hand:3|looking up:4
幕|grass:3|sun:4|big:3|cloth:3
居|flag roof:3|ancient:5
染|water:3|nine:2|tree:4
招|hand:3|summon:5
奈|big:3|show:5
季|grain:5|child:3
星|sun:4|life:5
択|hand:3|ruler:4
秀|grain:5|bent leg:2
著|grass:3|someone:8
誌|words:7|scholar:3|heart:4
弾|bow:3|simple:9
償|person:2|prize:15
刊|drying pole:3|knife:2
像|person:2|elephant:12
拠|hand:3|deal with:5
香|grain:5|sun:4
秘|grain:5|must:5
拒|hand:3|giant:5
刑|pair of posts:4|knife:2
坂|earth:3|against:4
底|shelter:3|low ground:5
塚|earth:3|cover:2|pig:7
致|arrive:6|strike:4
抱|hand:3|wrapped:5
繰|thread:6|goods:9|tree:4
犯|beast:3|curled up:2
尾|flag roof:3|hair:4
描|hand:3|grass:3|rice field:5
盤|boat:6|weapon:4|dish:5
宇|roof:3|hook and bar:3
項|craft:3|page, head:9
喪|ten:2|mouth:3|mouth:3|robe bottom:4
養|sheep:6|food:9
街|step:3|earth:3|earth:3|stop walking:3
絵|thread:6|meeting:6
希|crossed strokes:2|crossed arm:2|cloth:3
匂|wrap:2|spoon:2
掲|hand:3|sun:4|scent:4
躍|leg:7|wings:6|small bird:8
棄|lid:2|private:2|basket with a handle:5|tree:4
触|horn:7|insect:6
邸|low ground:5|town wall:3
依|person:2|robe:6
籍|bamboo:6|plough:6|long ago:8
汚|water:3|hook and bar:3
縮|thread:6|lodging:11
還|round eye:13|road:3
属|flag roof:3|tailed insect:9
複|coat:5|bent top:2|sun:4|slow feet:3
仲|person:2|middle:4
栄|three sparks:3|cover:2|tree:4
枠|tree:4|nine:2|ten:2
似|person:2|by means of:5
板|tree:4|against:4
列|bare bones:4|knife:2
露|rain:8|route:13
沖|water:3|middle:4
緩|thread:6|claw:4|one:1|friend:4
需|rain:8|beard:6
骨|joint:6|moon:4
射|body:7|inch:3
傾|person:2|spoon:2|page, head:9
巻|rolled up:6|self:3
購|shell:7|framework:10
揮|hand:3|army:9
君|hand on a staff:4|mouth:3
燃|fire:4|nature:12
充|lid:2|private:2|legs:2
駐|horse:10|master:5
貢|craft:3|shell:7
弱|bow:3|ice:2|bow:3|ice:2
却|leave:5|kneeling seal:2
端|stand:5|mountain:3|beard:6
折|hand:3|axe:4
獲|beast:3|grass:3|small bird:8|right hand:2
郡|lord:7|town wall:3
併|person:2|horns:2|pair of posts:4
徹|step:3|raise:8|strike:4
貴|middle:4|one:1|shell:7
埼|earth:3|strange:8
衝|step:3|heavy:9|stop walking:3
焦|small bird:8|fire dots:4
奪|big:3|small bird:8|inch:3
雇|door:4|small bird:8
災|bent streams:3|fire:4
浦|water:3|garden patch:7
暮|grass:3|sun:4|big:3|sun:4
析|tree:4|axe:4
焼|fire:4|piled earth:8
譲|words:7|crowded robe:13
称|grain:5|bent top:2|small:3
樹|tree:4|standing drum:9|inch:3
挑|hand:3|omen:6
臓|moon:4|hidden store:15
律|step:3|brush:6
紛|thread:6|divide:4
宗|roof:3|show:5
促|person:2|leg:7
慎|heart:3|true:10
控|hand:3|sky:8
贈|shell:7|ancestor:11
握|hand:3|flag roof:3|arrive:6
照|shining:9|fire dots:4
宙|roof:3|reason:5
酒|water:3|wine jar:7
俊|person:2|private:2|legs:2|slow feet:3
銭|metal:8|two spears:6
渋|water:3|stop:4|four sparks:4
群|lord:7|sheep:6
銃|metal:8|full:6
秒|grain:5|few:4
操|hand:3|goods:9|tree:4
奥|long slash:1|frame:2|rice:6|big:3
診|words:7|peaked roof:2|three hairs:3
詰|words:7|good luck:6
託|words:7|blade of grass:3
侵|person:2|hand like ヨ:3|cover:2|right hand:2
括|hand:3|tongue:6
掛|hand:3|earth:3|earth:3|divining rod:2
双|right hand:2|right hand:2
孝|old:4|child:3
到|arrive:6|knife:2
駆|horse:10|district:4
透|excel:7|road:3
壁|flag roof:3|mouth:3|spicy:7|earth:3
稲|grain:5|claw:4|former:5
仮|person:2|against:4
裂|row:6|robe:6
敏|every:6|strike:4
純|thread:6|barracks:4
是|sun:4|planted foot:5
排|hand:3|wrong:8
裕|coat:5|valley:7
堅|retainer:7|right hand:2|earth:3
芝|grass:3|winding path:3
綱|thread:6|ridge:8
典|tune:6|eight:2
賀|add:5|shell:7
扱|hand:3|reach:3
顧|employ:12|page, head:9
看|hand:4|eye:5
訟|words:7|public:4
戒|spear:1,5-7|two hands:2-4
祉|altar:4|stop:4
誉|three sparks:3|one:1|eight:2|words:7
奏|spring top:5|heaven:4
勧|heron:11|power:2
騒|horse:10|right hand:2|insect:6
翌|wings:6|stand:5
伐|person:2|spear:4
閥|gate:8|cut down:6
快|heart:3|broken centre:4
縄|thread:6|two suns on a hook:9
郷|short thread:3|grain bowl:5|town wall:3
敬|grass:3|phrase:5|strike:4
揺|hand:3|claw:4|pot:5
既|grain bowl:5|turned back:5
薦|grass:3|deer bird:13
悩|heart:3|three sparks:3|crossed strokes:2|open box:2
華|grass:3|layered blossoms:7
卸|noon:4|stop:3|kneeling seal:2
御|step:3|unload:9
範|bamboo:6|car:7|curled up:2
隠|hill:3|claw:4|hand like ヨ:3|heart:4
徳|step:3|ten:2|net:5|heart:4
哲|fold:7|mouth:3
漁|water:3|fish:11
杉|tree:4|three hairs:3
釈|rice grains:7|ruler:4
荒|grass:3|lost:3|river:3
貯|shell:7|roof:3|nail:2
硬|stone:5|again:7
妥|claw:4|woman:3
威|guarding spear:1-3,7-9|woman:4-6
豪|lid:2|mouth:3|cover:2|pig:7
熊|ability:10|fire dots:4
滞|water:3|belt:10
微|step:3|mountain:3|one:1|table:2|strike:4
隆|hill:3|slow feet:3|life:5
埋|earth:3|village:7
症|sickbed:5|correct:5
斬|car:7|axe:4
暫|behead:11|sun:4
忠|middle:4|heart:4
肝|moon:4|drying pole:3
柱|tree:4|master:5
喚|mouth:3|person in a window:9
沿|water:3|gully:5
妙|woman:3|few:4
唱|mouth:3|sun:4|sun:4
索|ten:2|cover:2|thread:6
誠|words:7|become:6
襲|old dragon:16|robe:6
筆|bamboo:6|brush:6
吹|mouth:3|yawn:4
懇|crouching cat:7|stubborn:6|heart:4
俳|person:2|wrong:8
童|stand:5|village:7
柄|tree:4|third:5
麻|shelter:3|grove:8
封|earth:3|earth:3|inch:3
凶|crossed strokes:2|open box:2
胸|moon:4|wrap:2|misfortune:4
砂|stone:5|few:4
誤|words:7|Wu:7
斉|writing:4|two posts:4
剤|equal all:8|knife:2
瀬|water:3|rely:16
陥|hill:3|bent hook:2|former:5
斎|writing:4|altar between posts:7
貫|pierced:4|shell:7
仙|person:2|mountain:3
尉|flag roof:3|show:5|inch:3
慰|lieutenant:11|heart:4
賢|retainer:7|right hand:2|shell:7
序|shelter:3|in advance:4
旬|wrap:2|sun:4
宛|roof:3|evening:3|curled up:2
腕|moon:4|address:8
旨|spoon:2|sun:4
即|grain bowl:5|kneeling seal:2
柳|tree:4|open shutters:5
偽|person:2|act:9
較|car:7|crossing:6
覇|west:6|leather:9|moon:4
床|shelter:3|tree:4
畑|fire:4|rice field:5
詳|words:7|sheep:6
緑|thread:6|well bucket:8
尊|horns:2|wine jar:7|inch:3
抵|hand:3|low ground:5
脅|power:2|power:2|power:2|moon:4
柔|halberd:5|tree:4
茂|grass:3|battle-axe:5
犠|cow:4|justice:13
旗|direction:4|bent top:2|basket:8
距|leg:7|giant:5
雅|tusk:5|small bird:8
飾|food:8|bent top:2|cloth:3
網|thread:6|frame:2|horns:3|lost:3
竜|stand:5|report:5
詩|words:7|temple:6
繁|alert:10|thread:6
殿|flag roof:3|together:6|weapon:4
濃|water:3|farming:13
翼|wings:6|different:11
茨|grass:3|next:6
潟|water:3|magpie:12
敵|fruit stem:11|strike:4
魅|demon:10|not yet:5
液|water:3|night:8
貧|divide:4|shell:7
敷|garden patch:7|direction:4|strike:4
擁|hand:3|lid:2|short thread:3|small bird:8
肩|door:4|moon:4
圏|enclosure:1,2,12|roll:3-11
零|rain:8|order:5
酸|wine jar:7|private:2|legs:2|slow feet:3
罰|net:5|words:7|knife:2
滅|water:1-3|guarding spear:4-6,11-13|fire:7-10
礎|stone:5|grove:8|planted foot:5
祖|altar:4|shelf:5
幼|short thread:3|power:2
脚|moon:4|retreat:7
潮|water:3|morning:12
尽|ruler:4|ice:2
僕|person:2|bushy tree:12
桜|tree:4|three sparks:3|woman:3
滑|water:3|bone:10
孤|child:3|melon:6
炎|fire:4|fire:4
賠|shell:7|stand:5|mouth:3
寿|growing plant:4|inch:3
鋼|metal:8|ridge:8
鎖|metal:8|three sparks:3|shell:7
彩|claw:4|tree:4|three hairs:3
摩|shelter:3|grove:8|hand:4
励|cliff:2|ten thousand:3|power:2
掘|hand:3|bend:8
縦|thread:6|follow:10
輝|light:6|army:9
畜|mystery:5|rice field:5
蓄|grass:3|livestock:10
軸|car:7|reason:5
巡|bent streams:3|road:3
稼|grain:5|house:10
瞬|eye:5|claw:4|cover:2|evening:3|heel:4
捨|hand:3|hut:8
砲|stone:5|wrapped:5
軟|car:7|yawn:4
噴|mouth:3|ten:2|grass:3|shell:7
沈|water:3|pillow:4
誇|words:7|big:3|hook and bar:3
祥|altar:4|sheep:6
牲|cow:4|life:5
秩|grain:5|lose:5
唆|mouth:3|private:2|legs:2|slow feet:3
阻|hill:3|shelf:5
泰|spring top:5|water:5
賄|shell:7|have:6
撲|hand:3|bushy tree:12
凍|ice:2|east:8
堀|earth:3|bend:8
腹|moon:4|bent top:2|sun:4|slow feet:3
菊|grass:3|wrap:2|rice:6
絞|thread:6|crossing:6
縁|thread:6|hand like ヨ:3|pig:6
唯|mouth:3|small bird:8
膨|moon:4|standing drum:9|three hairs:3
耐|beard:6|inch:3
恋|red top:6|heart:4
塾|lid:2|mouth:3|child:3|round:3|earth:3
漏|water:3|flag roof:3|rain:8
慶|deer top:8|heart:4|slow feet:3
猛|beast:3|child:3|dish:5
芳|grass:3|direction:4
懲|sign:14|heart:4
郊|crossing:6|town wall:3
剣|gathered together:8|knife:2
腰|moon:4|need:9
炭|mountain:3|cliff:2|fire:4
踊|leg:7|hook like マ:2|use:5
彰|chapter:11|three hairs:3
棋|tree:4|basket:8
恒|heart:3|one:1|sunrise:5
揚|hand:3|sun:4|rays:5
冒|sun:4|eye:5
勇|hook like マ:2|rice field:5|power:2
械|tree:4|admonish:7
倫|person:2|collected pages:8
陳|hill:3|east:8
憶|heart:3|mind:13
怖|heart:3|crossed arm:2|cloth:3
潜|water:3|husband:4|husband:4|sun:4
珍|king:4|peaked roof:2|three hairs:3
梨|advantage:7|tree:4
仁|person:2|two:2
克|ten:2|older brother:5
岳|knoll:5|mountain:3
概|tree:4|already:10
拘|hand:3|phrase:5
墓|grass:3|sun:4|big:3|earth:3
黙|village:7|dog:4|fire dots:4
須|three hairs:3|page, head:9
偏|person:2|door:4|volume:5
遇|monkey with a tail:9|road:3
湖|water:3|ancient:5|moon:4
諮|words:7|next:6|mouth:3
喫|mouth:3|pledge:9
卓|divining rod:2|early:6
頂|nail:2|page, head:9
刷|flag roof:3|cloth:3|knife:2
糧|rice:6|quantity:12
簿|bamboo:6|water:3|garden patch:7|inch:3
炉|fire:4|door:4
殊|bare bones:4|red tree:6
殖|bare bones:4|straight:8
艦|boat:6|supervise:15
溶|water:3|contents:10
輩|wrong:8|car:7
鶴|cover:2|small bird:8|bird:11
某|sweet:5|tree:4
謀|words:7|certain:9
拍|hand:3|white:5
朗|good:6|moon:4
鉱|metal:8|wide:5
寛|roof:3|grass:3|see:7
覆|west:6|return:12
胞|moon:4|wrapped:5
涙|water:3|go back:7
隔|hill:3|three-legged pot:10
浄|water:3|struggle:6
没|water:3|weapon:4
肺|moon:4|market:5
孫|child:3|system:7
貞|divining rod:2|shell:7
鑑|metal:8|supervise:15
飼|food:8|official:5
陰|hill:3|now:4|cloud:4
銘|metal:8|name:6
鋭|metal:8|horns:2|older brother:5
随|hill:3|have:6|road:3
烈|row:6|fire dots:4
尋|hand like ヨ:3|craft:3|mouth:3|inch:3
稿|grain:5|tall:10
枝|tree:4|support:4
啓|door:4|strike:4|mouth:3
棟|tree:4|east:8
壌|earth:3|crowded robe:13
漫|water:3|sun:4|net:5|right hand:2
粘|rice:6|fortune-telling:5
悟|heart:3|five:4|mouth:3
舗|hut:8|garden patch:7
妊|woman:3|spindle:4
塗|water:3|left over:7|earth:3
熟|lid:2|mouth:3|child:3|round:3|fire dots:4
軒|car:7|drying pole:3
恩|cause:6|heart:4
毒|growing plant:4|mother:4
騰|moon:4|rolled up:6|horse:10
往|step:3|master:5
遂|horns:2|pig:7|road:3
狂|beast:3|king:4
叫|mouth:3|twisted cord:3
栃|tree:4|cliff:2|ten thousand:3
岐|mountain:3|support:4
陛|hill:3|compare:4|earth:3
緯|thread:6|patrol:10
培|earth:3|stand:5|mouth:3
衰|lid:2|tied bundle:4|robe bottom:4
廷|spindle:4|long stride:3
艇|boat:6|court:7
径|step:3|right hand:2|earth:3
淡|water:3|fire:4|fire:4
抽|hand:3|reason:5
披|hand:3|skin:5
錦|metal:8|white:5|cloth:3
准|ice:2|small bird:8
奨|commander:10|big:3
浸|water:3|hand like ヨ:3|cover:2|right hand:2
剰|ride:9|knife:2
胆|moon:4|sunrise:5
繊|thread:6|fine cutter:11
駒|horse:10|phrase:5
虚|tiger skin:6|row of spikes:5
奉|spring top:5|drying pole:3
棒|tree:4|offer:8
帳|cloth:3|long:8
諭|words:7|peaked roof:2|one:1|moon:4|knife:2
惨|heart:3|join:8
虐|tiger skin:6|claw mark:3
翻|rice grains:7|rice field:5|wings:6
墜|squad:12|earth:3
沼|water:3|summon:5
据|hand:3|reside:8
肥|moon:4|big snake:4
唐|shelter:3|hand holding a pole:4|mouth:3
糖|rice:6|Tang:10
盾|cliff:2|ten:2|eye:5
脈|moon:4|branching stream:6
滝|water:3|dragon:10
拾|hand:3|fit together:6
軌|car:7|nine:2
俵|person:2|surface:8
妨|woman:3|direction:4
粉|rice:6|divide:4
擦|hand:3|perceive:14
鯨|fish:11|capital:8
荘|grass:3|bed:3|scholar:3
諾|words:7|young:8
雷|rain:8|rice field:5
漂|water:3|vote:11
勘|extreme:9|power:2
綿|thread:6|white:5|cloth:3
栽|earth:1-3|tree:4-7|spear:8-10
拐|hand:3|mouth:3|sword:2
駄|horse:10|fat:4
汗|water:3|drying pole:3
冠|cover:2|origin:4|inch:3
斜|left over:7|ladle:4
銅|metal:8|same:6
浪|water:3|good:7
詐|words:7|saw:5
壇|earth:3|lid:2|turn round:6|sunrise:5
勲|heavy:9|power:2|fire dots:4
魔|shelter:3|grove:8|demon:10
酬|wine jar:7|province:6
紫|stop:4|spoon:2|thread:6
湿|water:3|sun:4|row of spikes:5
紋|thread:6|writing:4
奮|big:3|small bird:8|rice field:5
欄|tree:4|gate:8|east:8
逸|avoid:8|road:3
涯|water:3|cliff:2|earth:3|earth:3
拓|hand:3|stone:5
瓶|horns:2|pair of posts:4|tile:5
獄|beast:3|words:7|dog:4
尚|three sparks:3|frame:2|mouth:3
阜|stack:6|ten:2
彫|circumference:8|three hairs:3
咲|mouth:3|horns:2|heaven:4
穏|grain:5|claw:4|hand like ヨ:3|heart:4
顕|sun:4|row of spikes:5|page, head:9
巧|craft:3|crooked nail:2
垣|earth:3|one:1|sunrise:5
欺|basket:8|yawn:4
釣|metal:8|scoop:3
缶|noon:4|open box:2
粧|rice:6|shelter:3|earth:3
隻|small bird:8|right hand:2
葛|grass:3|sun:4|wrapped person:5
脂|moon:4|delicious:6
愚|monkey with a tail:9|heart:4
蒸|grass:3|lifted up:6|fire dots:4
曹|double basket:7|sun:4
遭|officials:11|road:3
庶|shelter:3|twenty:4|fire dots:4
肌|moon:4|table:2
稚|grain:5|small bird:8
滋|water:3|horns:3|short thread:3|short thread:3
幻|short thread:3|bent line:1
煮|someone:8|fire dots:4
姫|woman:3|retainer:7
誓|fold:7|words:7
耕|plough:6|well:4
把|hand:3|big snake:4
践|leg:7|two spears:6
呈|mouth:3|king:4
疎|planted foot:5|sheaf:7
鈍|metal:8|barracks:4
恥|ear:6|heart:4
剛|ridge:8|knife:2
疾|sickbed:5|arrow:5
征|step:3|correct:5
砕|stone:5|nine:2|ten:2
謡|words:7|claw:4|pot:5
嫁|woman:3|house:10
謙|words:7|combine:10
后|cliff:2|one:1|mouth:3
嘆|mouth:3|grass:3|mouth and man:7
菌|grass:3|enclosure:4,5,11|grain:6-10
巣|three sparks:3|fruit:8
頻|walk:8|page, head:9
琴|king:4|king:4|now:4
班|king:4|knife:2|king:4
棚|tree:4|moon:4|moon:4
潔|water:3|growing plant:4|sword:2|thread:6
酷|wine jar:7|tell:7
宰|roof:3|spicy:7
廊|shelter:3|young man:9
寂|roof:3|uncle:8
隅|hill:3|monkey with a tail:9
偶|person:2|monkey with a tail:9
伏|person:2|dog:4
灯|fire:4|nail:2
碁|basket:8|stone:5
俗|person:2|valley:7
漠|water:3|grass:3|sun:4|big:3
晶|sun:4|sun:4|sun:4
麦|growing plant:4|slow feet:3
墨|black:11|earth:3
鎮|metal:8|true:10
洞|water:3|same:6
履|flag roof:3|return:12
劣|few:4|power:2
那|beard comb:4|town wall:3
殴|district:4|weapon:4
娠|woman:3|dragon:7
朴|tree:4|divining rod:2
姓|woman:3|life:5
筒|bamboo:6|same:6
怪|heart:3|right hand:2|earth:3
粒|rice:6|stand:5
詞|words:7|official:5
偉|person:2|patrol:10
酔|wine jar:7|nine:2|ten:2
惜|heart:3|long ago:8
穫|grain:5|grass:3|small bird:8|right hand:2
佳|person:2|earth:3|earth:3
潤|water:3|gate:8|king:4
悼|heart:3|dining table:8
乏|long slash:1|winding path:3
胃|rice field:5|moon:4
該|words:7|wild boar:6
赴|run:7|divining rod:2
桑|right hand:2|right hand:2|right hand:2|tree:4
髄|bone:10|have:6|road:3
虎|tiger skin:6|legs:2
盆|divide:4|dish:5
穂|grain:5|blessing:10
壮|bed:3|scholar:3
堤|earth:3|this:9
飢|food:8|table:2
傍|person:2|spread cover:6|direction:4
疫|sickbed:5|weapon:4
累|rice field:5|thread:6
痴|sickbed:5|know:8
搬|hand:3|general:10
畳|rice field:5|cover:2|shelf:5
癒|sickbed:5|peaked roof:2|one:1|moon:4|knife:2|heart:4
享|lid:2|mouth:3|child:3
郭|enjoy:8|town wall:3
尿|flag roof:3|water:4
吐|mouth:3|earth:3
宴|roof:3|sun:4|woman:3
賓|roof:3|one:1|few:4|shell:7
虜|tiger skin:6|man:7
膚|tiger skin:6|stomach:9
陶|hill:3|wrap:2|tin:6
鐘|metal:8|kid:12
憾|heart:3|feeling:13
畿|short thread:3|short thread:3|spear:7,13-15|rice field:8-12
磁|stone:5|horns:3|short thread:3|short thread:3
弥|bow:3|bent top:2|small:3
昆|sun:4|compare:4
粗|rice:6|shelf:5
訂|words:7|nail:2
芽|grass:3|tusk:5
尻|flag roof:3|nine:2
騎|horse:10|strange:8
寧|roof:3|heart:4|net:5|nail:2
循|step:3|shield:9
忍|blade:3|heart:4
怠|platform:5|heart:4
如|woman:3|mouth:3
寮|roof:3|bonfire:12
塔|earth:3|grass:3|fit together:6
沸|water:3|bow with two sticks:5
鉛|metal:8|gully:5
珠|king:4|red tree:6
凝|ice:2|doubt:14
苗|grass:3|rice field:5
獣|three sparks:3|rice field:5|one:1|mouth:3|dog:4
哀|lid:2|mouth:3|robe bottom:4
跳|leg:7|omen:6
灰|cliff:2|fire:4
匠|box:1,6|axe:2-5
菓|grass:3|fruit:8
蛇|insect:6|roof:3|spoon:2
澄|water:3|climb:12
縫|thread:6|slow feet:3|growing plant:4|road:3
僧|person:2|ancestor:11
眺|eye:5|omen:6
憩|tongue:6|oneself:6|heart:4
媛|woman:3|claw:4|one:1|friend:4
溝|water:3|framework:10
恭|together:6|heart drops:4
刈|crossed strokes:2|knife:2
錯|metal:8|long ago:8
伯|person:2|white:5
帽|cloth:3|sun:4|eye:5
穀|scholar:3|cover:2|grain:5|weapon:4
柿|tree:4|market:5
陵|hill:3|earth:3|legs:2|slow feet:3
霧|rain:8|task:11
魂|cloud:4|demon:10
枯|tree:4|ancient:5
弊|torn cloth:8|strike:4|two hands:3
妃|woman:3|self:3
舶|boat:6|white:5
餓|food:8|me:7
腎|retainer:7|right hand:2|moon:4
窮|hole:5|body:7|bow:3
掌|three sparks:3|cover:2|mouth:3|hand:4
麗|pair of antlers:8|deer:11
臭|oneself:6|big:3
釜|father:4|melted gold:6
悦|heart:3|horns:2|older brother:5
縛|thread:6|garden patch:7|inch:3
暦|cliff:2|grove:8|sun:4
宜|roof:3|shelf:5
盲|lost:3|eye:5
粋|rice:6|nine:2|ten:2
辱|dragon:7|inch:3
轄|car:7|roof:3|growing plant:4|mouth:3
猿|beast:3|earth:3|mouth:3|robe bottom:4
弦|bow:3|mystery:5
窒|hole:5|arrive:6
炊|fire:4|yawn:4
洪|water:3|together:6
摂|hand:3|ear:6|four sparks:4
飽|food:8|wrapped:5
冗|cover:2|table:2
桃|tree:4|omen:6
狩|beast:3|protect:6
渦|water:3|winding pipe:9
紳|thread:6|report:5
枢|tree:4|district:4
碑|stone:5|lowly:9
鍛|metal:8|stairs:5|weapon:4
鼓|standing drum:9|support:4
裸|coat:5|fruit:8
猶|beast:3|horns:2|wine jar:7
塊|earth:3|demon:10
旋|direction:4|bent top:2|planted foot:5
幣|torn cloth:8|strike:4|cloth:3
膜|moon:4|grass:3|sun:4|big:3
扇|door:4|wings:6
脇|moon:4|power:2|power:2|power:2
腸|moon:4|sun:4|rays:5
憎|heart:3|ancestor:11
槽|tree:4|officials:11
鍋|metal:8|winding pipe:9
慈|horns:3|short thread:3|short thread:3|heart:4
肯|stop:4|moon:4
漬|water:3|blame:11
燥|fire:4|goods:9|tree:4
糾|thread:6|twisted cord:3
墳|earth:3|ten:2|grass:3|shell:7
坪|earth:3|flat:5
紺|thread:6|sweet:5
慌|heart:3|wild:9
娯|woman:3|Wu:7
羅|net:5|thread:6|small bird:8
峡|mountain:3|squeezed between:6
俸|person:2|offer:8
厘|cliff:2|village:7
峰|mountain:3|slow feet:3|growing plant:4
醸|wine jar:7|crowded robe:13
弔|bow:3|stick:1
汁|water:3|ten:2
尼|flag roof:3|spoon:2
遍|door:4|collected pages:5|road:3
衡|step:3|bent hook:2|rice field:5|big:3|stop walking:3
薫|grass:3|heavy:9|fire dots:4
猟|beast:3|three sparks:3|use:5
款|scholar:3|show:5|yawn:4
閲|gate:8|horns:2|older brother:5
偵|person:2|fortune-telling:2|shell:7
喝|mouth:3|sun:4|wrap:2|spoon:2
胎|moon:4|platform:5
酵|wine jar:7|old:4|child:3
憤|heart:3|ten:2|grass:3|shell:7
遮|shelter:3|twenty:4|fire dots:4|road:3
扉|door:4|wrong:8
硫|stone:5|lid:2|private:2|river:3
挫|hand:3|person:2|person:2|earth:3
挟|hand:3|squeezed between:6
窃|hole:5|seven:2|sword:2
泡|water:3|wrapped:5
慨|heart:3|already:10
紡|thread:6|direction:4
恨|heart:3|stubborn:6
肪|moon:4|direction:4
扶|hand:3|husband:4
戯|tiger skin:6|row of spikes:5|spear:4
忌|self:3|heart:4
濁|water:3|net:5|wrap:2|insect:6
奔|big:3|ten:2|two hands:3
迅|darting bird:3|road:3
肖|small:3|moon:4
鉢|metal:8|book:5
朽|tree:4|bent nail:2
殻|scholar:3|cover:2|table:2|weapon:4
藩|grass:3|water:3|watch:12
沙|water:3|few:4
媒|woman:3|certain:9
禅|altar:4|simple:9
嘱|mouth:3|belong:12
胴|moon:4|same:6
迭|lose:5|road:3
挿|hand:3|spade in the ground:7
嵐|mountain:3|wind:9
椎|tree:4|small bird:8
絹|thread:6|mouth:3|moon:4
陪|hill:3|stand:5|mouth:3
剖|stand:5|mouth:3|knife:2
譜|words:7|usual:12
悠|person:2|stick:1|strike:4|heart:4
淑|water:3|uncle:8
帆|cloth:3|ordinary:3
暁|sun:4|piled earth:8
傑|person:2|evening:3|heel:4|tree:4
笛|bamboo:6|reason:5
奴|woman:3|right hand:2
錠|metal:8|fix:8
拳|rolled up:6|hand:4
遷|west:6|big:3|self:3|road:3
拙|hand:3|go out:5
侍|person:2|temple:6
峠|mountain:3|up:3|down:3
篤|bamboo:6|horse:10
渇|water:3|sun:4|wrap:2|spoon:2
俺|person:2|big:3|lightning:5
雌|stop:4|spoon:2|small bird:8
堪|earth:3|extreme:9
叙|left over:7|right hand:2
酢|wine jar:7|saw:5
吟|mouth:3|now:4
逓|relay runner:7|road:3
痕|sickbed:5|stubborn:6
袖|coat:5|reason:5
妖|woman:3|long slash:1|big:3
闇|gate:8|sound:9
崇|mountain:3|roof:3|show:5
漆|water:3|tree:4|peaked roof:2|water:5
岬|mountain:3|armour:5
癖|sickbed:5|flag roof:3|mouth:3|spicy:7
愉|heart:3|peaked roof:2|one:1|moon:4|knife:2
捉|hand:3|leg:7
礁|stone:5|small bird:8|fire dots:4
姻|woman:3|cause:6
賭|shell:7|old:4|dot:1|sun:4
擬|hand:3|doubt:14
塀|earth:3|flag roof:3|horns:2|pair of posts:4
唇|dragon:7|mouth:3
睦|eye:5|earth:3|legs:2|earth:3
閑|gate:8|tree:4
詠|words:7|eternity:5
侮|person:2|every:6
鋳|metal:8|lifespan:7
抹|hand:3|end:5
隷|scholar:3|show:5|rake and water:8
禍|altar:4|winding pipe:9
酪|wine jar:7|each:6
茎|grass:3|right hand:2|earth:3
汎|water:3|ordinary:3
頃|spoon:2|head:9
帥|stack:6|cloth:3
逝|fold:7|road:3
滴|water:3|fruit stem:11
汽|water:3|steam:4
謎|words:7|rice:6|road:4
匿|box:1,10|young:2-9
襟|coat:5|grove:8|show:5
蛍|three sparks:3|cover:2|insect:6
寡|roof:3|head:9|sword:2
痢|sickbed:5|advantage:7
庸|shelter:3|hand like ヨ:3|use:5
坑|earth:3|lid:2|table:2
藍|grass:3|supervise:15
賊|shell:7|ten:9-10|spear:8,11-13
搾|hand:3|hole:5|saw:5
畔|rice field:5|half:5
唄|mouth:3|shell:7
孔|child:3|curl:1
拷|hand:3|consider:6
嬢|woman:3|crowded robe:13
渓|water:3|claw:4|husband:4
翁|public:4|wings:6
廉|shelter:3|combine:10
謹|words:7|yellow clay:10
瞳|eye:5|kid:12
湧|water:3|brave:9
窯|hole:5|sheep:6|fire dots:4
醜|wine jar:7|demon:10
殉|bare bones:4|wrap:2|sun:4
煩|fire:4|head:9
枕|tree:4|pillow:4
劾|wild boar:6|power:2
堕|hill:3|have:6|earth:3
丼|well:4|dot:1
租|grain:5|shelf:5
桟|tree:4|two spears:6
惧|heart:3|tool:8
婿|woman:3|planted foot:5|moon:4
慕|grass:3|sun:4|big:3|heart drops:4
罷|net:5|ability:10
矯|arrow:5|tall tower:12
囚|enclosure:1-2,5|person:3-4
虹|insect:6|craft:3
泌|water:3|must:5
漸|water:3|car:7|axe:4
膳|moon:4|virtue:12
蚊|insect:6|writing:4
厄|cliff:2|curled up:2
藻|grass:3|water:3|goods:9|tree:4
嫡|woman:3|fruit stem:11
呪|mouth:3|older brother:5
怨|evening:3|curled up:2|heart:4
嚇|mouth:3|red:7|red:7
腫|moon:4|heavy:9
韻|sound:9|member:10
霜|rain:8|mutual:9
餅|food:9|horns:2|pair of posts:4
硝|stone:5|resemble:7
勅|sheaf:7|power:2
棺|tree:4|government office:8
儒|person:2|demand:14
斑|king:4|writing:4|king:4
摯|execute:11|hand:4
楼|tree:4|rice:6|woman:3
薪|grass:3|new:13
堆|earth:3|small bird:8
褐|coat:5|sun:4|wrap:2|spoon:2
賜|shell:7|easy:8
繕|thread:6|virtue:12
栓|tree:4|whole:6
芯|grass:3|heart:4
蜜|roof:3|must:5|insect:6
艶|plentiful:13|colour:6
伺|person:2|official:5
股|moon:4|weapon:4
玩|king:4|origin:4
錬|metal:8|east:8
蜂|insect:6|slow feet:3|growing plant:4
逐|pig:7|road:3
斥|axe:4|dot:1
詔|words:7|summon:5
椅|tree:4|strange:8
叱|mouth:3|seven:2
憧|heart:3|kid:12
宵|roof:3|resemble:7
妄|lost:3|woman:3
酌|wine jar:7|ladle:3
蚕|heaven:4|insect:6
餌|food:9|ear:6
頒|divide:4|head:9
肢|moon:4|support:4
謄|moon:4|rolled up:6|words:7
脊|backbone ribs:6|moon:4
嗣|mouth:3|volume book:5|official:5
凄|ice:2|wife:8
嫉|woman:3|sickbed:5|arrow:5
膝|moon:4|tree:4|peaked roof:2|water:5
恣|next:6|heart:4
畝|lid:2|rice field:5|long time:3
抄|hand:3|few:4
麺|wheat:7|face:9
戴|earth:3|different:11|spear:3
裾|coat:5|reside:8
惰|heart:3|left:5|moon:4
蛮|red top:6|insect:6
旺|sun:4|king:4
冥|cover:2|sun:4|six:4
壱|scholar:3|cover:2|spoon:2
瑠|king:4|stay:10
侯|person:2|aimed arrow:7
麓|grove:8|deer:11
弧|bow:3|melon:6
稽|grain:5|crooked leg:4|delicious:6
蹴|leg:7|take up:12
訃|words:7|fortune-telling:2
剥|well bucket:8|knife:2
蓋|grass:3|leave:5|dish:5
畏|rice field:5|robe bottom:4
喉|mouth:3|marquis:9
附|hill:3|attach:5
但|person:2|sun:4|one:1
芋|grass:3|hook and bar:3
拭|hand:3|ceremony:6
婆|wave:8|woman:3
貼|shell:7|occupy:5
倣|person:2|release:8
諦|words:7|emperor:9
煎|before:9|fire dots:4
緻|thread:6|arrive:6|strike:4
哺|mouth:3|garden patch:7
罵|net:5|horse:10
倹|person:2|gathered together:8
嗅|mouth:3|oneself:6|dog:4
蔑|grass:3|net:5|soldier's axe:6
繭|grass:1-3|frame:4-5|stick:6-6|thread:7-12|insect:13-18
萎|grass:3|entrust:8
咽|mouth:3|cause:6
淫|water:3|claw:4|spindle:4
謁|words:7|sun:4|wrap:2|spoon:2
臆|moon:4|mind:13
苛|grass:3|can:5
崖|mountain:3|cliff:2|earth:3|earth:3
骸|bone:10|wild boar:6
顎|mouth:3|mouth:3|hook and bar:3|head:9
伎|person:2|support:4
僅|person:2|old clay:11
虞|tiger skin:6|Wu:7
窟|hole:5|bend:8
詣|words:7|delicious:6
隙|hill:3|small:3|sun:4|small:3
桁|tree:4|going:6
舷|boat:6|mystery:5
勾|wrap:2|private:2
梗|tree:4|again:7
墾|crouching cat:7|stubborn:6|earth:3
塞|roof:3|stacked bricks:7|earth:3
采|claw:4|tree:4
柵|tree:4|volume book:5
璽|seal frame:14|jewel:5
爵|claw:4|net:5|grain bowl:5|inch:3
遵|esteem:12|road:3
醒|wine jar:7|star:9
羨|sheep:6|water:3|yawn:4
腺|moon:4|spring of water:9
詮|words:7|whole:6
塑|upside-down person:6|moon:4|earth:3
遡|upside-down person:6|moon:4|road:4
痩|sickbed:5|report:5|right hand:2
遜|grandchild:10|road:4
汰|water:3|fat:4
唾|mouth:3|hanging branches:8
旦|sun:4|one:1
綻|thread:6|fix:8
酎|wine jar:7|inch:3
捗|hand:3|walk:7
朕|moon:4|see off:6
潰|water:3|precious:12
溺|water:3|weak:10
妬|woman:3|stone:5
痘|sickbed:5|bean:7
頓|barracks:4|head:9
捻|hand:3|sense:8
氾|water:3|curled up:2
肘|moon:4|inch:3
賦|shell:7|warrior:8
蔽|grass:3|torn cloth:8|strike:4
貌|crouching cat:7|white:5|legs:2
勃|ten:2|cover:2|child:3|power:2
昧|sun:4|not yet:5
耗|plough:6|hair:4
冶|ice:2|platform:5
沃|water:3|long slash:1|big:3
濫|water:3|supervise:15
璃|king:4|horned beast:11
侶|person:2|spine:7
瞭|eye:5|bonfire:12
賂|shell:7|each:6
弄|king:4|two hands:3
傲|person:2|earth:3|release:8
刹|crossed strokes:2|tree:4|knife:2
喩|mouth:3|peaked roof:2|one:1|moon:4|two streams:2
嘲|mouth:3|morning:12
毀|mortar:6|earth:3|weapon:4
彙|pig's snout:3|cover:2|fruit:8
慄|heart:3|west:6|tree:4
憬|heart:3|scenery:12
拉|hand:3|stand:5
曖|sun:4|love:13
楷|tree:4|all:9
鬱|tree:4|tin:6|tree:4|cover:2|jug of herbs:10|three hairs:3
璧|flag roof:3|mouth:3|spicy:7|jewel:5
瘍|sickbed:5|sun:4|rays:5
箋|bamboo:6|spear:4|spear:4
籠|bamboo:6|old dragon:16
羞|sheep:7|clasped hand:4
諧|words:7|all:9
貪|now:4|shell:7
踪|leg:7|roof:3|show:5
辣|spicy:7|sheaf:7
錮|metal:8|hard:8
塡|earth:3|true:10
頰|pressed on both sides:7|head:9`;

  // kanji -> [{ name, strokes: [stroke numbers from 0] }]
  const parts = {};
  for (const line of TABLE.trim().split('\n')) {
    const [th, ...list] = line.split('|');
    let next = 0;
    parts[th] = list.map(p => {
      const k = p.lastIndexOf(':'), name = p.slice(0, k), spec = p.slice(k + 1);
      if (/^\d+$/.test(spec)) { const from = next; next += +spec; return { name, strokes: Array.from({ length: +spec }, (_, i) => from + i) }; }
      return { name, strokes: spec.split(',').flatMap(r => { const [a, b = a] = r.split('-').map(Number); return Array.from({ length: b - a + 1 }, (_, i) => a - 1 + i); }) };
    });
  }
  window.KANJI_PARTS = parts;
})();
