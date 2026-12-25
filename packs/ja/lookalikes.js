// Japanese: kana that learners mix up, for Script › Lookalikes and for the wrong answers in Script › Learn.
// One set per line:   the kana | how to tell them apart
(() => {
  const SETS = `
シツ|シ: the two short strokes lie one above the other, and the long one sweeps up from the bottom. ツ: the short strokes stand side by side, and the long one falls from the top.
ソン|ソ: the short stroke stands up, and the long one falls from the top. ン: the short stroke lies flatter, and the long one sweeps up from the bottom.
クケタ|ク is a hook. タ is ク with a short line inside. In ケ the line runs out to the right.
フワウ|フ is one stroke. ワ adds a short stroke down the left. ウ has one more on top.
コユ|コ stops at its corner, like half a box. The bottom line of ユ runs out past the side.
アマ|ア ends in a long stroke down to the left. マ ends in a short dot.
スヌ|The last stroke of ス leaves from the side. In ヌ it cuts across.
チテ|チ has a slanted top, and its long stroke cuts through the line. テ has a flat top, and its long stroke hangs under the lines.
ナメ|ナ has a level line across it. Both strokes of メ are slanted.
ルレ|レ is one stroke. ル has another stroke to its left.
オホ|オ has one stroke going down to the left. ホ has a short one on each side.
あお|お has a separate dot at the top right. あ has none, and its loop crosses the middle.
いり|The left stroke of い is the longer one. In り it is the right stroke.
きさち|き has two bars, さ has one. ち is さ facing the other way, like the number 5.
ぬめ|ぬ ends in a small loop. め does not.
ねれわ|The left side is the same. ね ends in a loop, れ flicks out to the right, わ curls in.
はほま|は has one bar on the right, ほ has two. ま has no stroke on the left.
るろ|る ends in a small loop. ろ stays open.
うつ|つ is one curve. う has a short stroke above it.
こに|に is こ with a tall stroke on the left.
けは|The right side of け ends in a plain tail. は ends in a loop.
たな|た ends in two short lines, like こ. な ends in a loop.
しも|も is し with two bars across it.
ばぱ|Two dots make b. A small circle makes p.`;
  const sets = SETS.trim().split('\n').map(l => { const [chars, tip] = l.split('|'); return { chars: [...chars], tip }; });
  window.LOOKALIKES = { sets, of: c => sets.find(s => s.chars.includes(c)) };
})();
