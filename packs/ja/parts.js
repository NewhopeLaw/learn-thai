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
丸|nine:2|dot:1`;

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
