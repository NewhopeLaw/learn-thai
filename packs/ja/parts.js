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
省|few:4|eye:5`;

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
