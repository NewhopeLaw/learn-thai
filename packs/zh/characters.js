// Chinese characters for the Characters tab (the Letters tab, renamed for this pack in app/langs.js).
//
// One line per character, in the order they are learned:
//   character | pinyin | meaning | word=pinyin=meaning | word=pinyin=meaning …
// The first word is the card's example, and every word on the line uses the character. Characters
// with more than one common reading list the others after the meaning: 还|hái|still · also huán, to return
//
// The characters are those of HSK levels 1 and 2 (the standard beginner lists), grouped by theme, most
// of them met first by ear in Words. Simplified characters.
(() => {
  const GROUPS = [
    ['HSK 1', 'People and greetings', `
我|wǒ|I, me|我们=wǒmen=we
你|nǐ|you|你好=nǐ hǎo=hello
他|tā|he, him|他们=tāmen=they
她|tā|she, her|她的=tā de=her, hers
好|hǎo|good|很好=hěn hǎo=very good
人|rén|person|中国人=Zhōngguó rén=Chinese person
们|men|(more than one person)|你们=nǐmen=you (all)
大|dà|big|大家=dàjiā=everyone`],
    ['HSK 1', 'Numbers', `
一|yī|one|一个=yí ge=one (of something)
二|èr|two|二十=èrshí=twenty
三|sān|three|三天=sān tiān=three days
四|sì|four|四十=sìshí=forty
五|wǔ|five|五块=wǔ kuài=five yuan
六|liù|six|六点=liù diǎn=six o'clock
七|qī|seven|七月=qīyuè=July
八|bā|eight|八百=bābǎi=eight hundred`],
    ['HSK 1', 'Numbers and money', `
九|jiǔ|nine|九十九=jiǔshíjiǔ=ninety-nine
十|shí|ten|十一=shíyī=eleven
百|bǎi|hundred|一百=yìbǎi=one hundred
千|qiān|thousand|一千=yìqiān=one thousand
钱|qián|money|多少钱=duōshao qián=how much is it
块|kuài|yuan (spoken); piece|十块=shí kuài=ten yuan
零|líng|zero|二零二六=èr líng èr liù=2026
两|liǎng|two (of something)|两个=liǎng ge=two (of something)`],
    ['HSK 1', 'Questions', `
什|shén|(in "what")|什么=shénme=what
么|me|(ending of what, how)|怎么=zěnme=how
谁|shéi|who|是谁=shì shéi=who is it
哪|nǎ|which, where|哪儿=nǎr=where
吗|ma|(yes or no question)|好吗=hǎo ma=OK?
呢|ne|and…? (question back)|你呢=nǐ ne=and you?
几|jǐ|how many|几个=jǐ ge=how many
多|duō|many, much|多少=duōshao=how much, how many`],
    ['HSK 1', 'Small words', `
是|shì|to be|不是=bú shì=is not
不|bù|not|不要=bú yào=don't want
没|méi|not (have)|没有=méiyǒu=don't have
有|yǒu|to have; there is|有空=yǒu kòng=to be free
的|de|('s, of)|我的=wǒ de=my, mine
了|le|(done; a change) · also liǎo|好了=hǎo le=done, ready
很|hěn|very|很忙=hěn máng=very busy
也|yě|also, too|我也是=wǒ yě shì=me too`],
    ['HSK 1', 'This and that', `
这|zhè|this|这个=zhège=this one
那|nà|that|那个=nàge=that one
个|gè|(counting word)|这个=zhège=this one
都|dōu|all, both|都好=dōu hǎo=all fine
和|hé|and|我和你=wǒ hé nǐ=you and me
在|zài|at, in; (doing now)|在家=zài jiā=at home
儿|ér|child; (r ending)|这儿=zhèr=here
些|xiē|some|一些=yìxiē=some`],
    ['HSK 1', 'Doing things', `
去|qù|to go|去哪儿=qù nǎr=go where
来|lái|to come|回来=huílai=to come back
吃|chī|to eat|吃饭=chī fàn=to have a meal
喝|hē|to drink|喝茶=hē chá=to drink tea
看|kàn|to look, to watch, to read|看书=kàn shū=to read
听|tīng|to listen|听懂=tīng dǒng=to understand (by ear)
说|shuō|to speak|说话=shuōhuà=to talk
做|zuò|to do, to make|做饭=zuò fàn=to cook`],
    ['HSK 1', 'Wanting and knowing', `
要|yào|to want; will|不要=bú yào=don't want
想|xiǎng|to want to; to miss; to think|我想去=wǒ xiǎng qù=I'd like to go
会|huì|can (skill); will|会说=huì shuō=can speak
能|néng|can, able to|能来=néng lái=can come
叫|jiào|to be called; to call|我叫=wǒ jiào=my name is
认|rèn|to recognise|认识=rènshi=to know (a person)
识|shí|to know|认识=rènshi=to know (a person)
喜|xǐ|to like; joy|喜欢=xǐhuan=to like`],
    ['HSK 1', 'Family and home', `
爸|bà|dad|爸爸=bàba=dad
妈|mā|mum|妈妈=māma=mum
哥|gē|older brother|哥哥=gēge=older brother
女|nǚ|woman, female|女儿=nǚ'ér=daughter
子|zǐ|child; (ending of many nouns)|孩子=háizi=child
家|jiā|home, family|回家=huí jiā=to go home
朋|péng|friend|朋友=péngyou=friend
友|yǒu|friend|好友=hǎoyǒu=good friend`],
    ['HSK 1', 'Countries and languages', `
中|zhōng|middle|中国=Zhōngguó=China
国|guó|country|美国=Měiguó=America
美|měi|beautiful; America|美国人=Měiguó rén=American
文|wén|language, writing|中文=Zhōngwén=Chinese (language)
汉|hàn|Chinese (Han)|汉字=Hànzì=Chinese characters
字|zì|character, written word|名字=míngzi=name
名|míng|name|名字=míngzi=name
英|yīng|hero; England|英文=Yīngwén=English (language)`],
    ['HSK 1', 'Time', `
天|tiān|day; sky|今天=jīntiān=today
今|jīn|now, this|今年=jīnnián=this year
明|míng|bright; next|明天=míngtiān=tomorrow
昨|zuó|yesterday|昨天=zuótiān=yesterday
年|nián|year|明年=míngnián=next year
月|yuè|moon; month|一月=yīyuè=January
日|rì|day; sun|生日=shēngrì=birthday
号|hào|number; date|几号=jǐ hào=what date`],
    ['HSK 1', 'Clock and week', `
点|diǎn|o'clock; a little|一点=yìdiǎn=a little
分|fēn|minute; cent|十分=shí fēn=ten minutes (past)
现|xiàn|now; appear|现在=xiànzài=now
时|shí|time|时候=shíhou=time, moment
候|hòu|time; wait|什么时候=shénme shíhou=when
星|xīng|star|星期=xīngqī=week
期|qī|period|星期天=xīngqī tiān=Sunday
上|shàng|up, on; last, previous|上午=shàngwǔ=morning`],
    ['HSK 1', 'Parts of the day', `
下|xià|down, under; next|下午=xiàwǔ=afternoon
午|wǔ|noon|中午=zhōngwǔ=noon
早|zǎo|early; morning|早上=zǎoshang=morning
晚|wǎn|late; evening|晚上=wǎnshang=evening
前|qián|before, in front|以前=yǐqián=before
后|hòu|after, behind|以后=yǐhòu=after, later
半|bàn|half|三点半=sān diǎn bàn=half past three
再|zài|again|再见=zàijiàn=goodbye`],
    ['HSK 1', 'Food and drink', `
饭|fàn|meal; cooked rice|米饭=mǐfàn=rice
米|mǐ|rice (grain); metre|米饭=mǐfàn=rice
菜|cài|dish; vegetable|点菜=diǎn cài=to order food
茶|chá|tea|喝茶=hē chá=to drink tea
水|shuǐ|water|热水=rè shuǐ=hot water
果|guǒ|fruit|水果=shuǐguǒ=fruit
杯|bēi|cup, glass|一杯茶=yì bēi chá=a cup of tea
面|miàn|noodles; face|面条=miàntiáo=noodles`],
    ['HSK 1', 'Shopping', `
买|mǎi|to buy|买票=mǎi piào=to buy a ticket
卖|mài|to sell|卖完了=mài wán le=sold out
东|dōng|east|东西=dōngxi=thing, stuff
西|xī|west|东西=dōngxi=thing, stuff
商|shāng|trade|商店=shāngdiàn=shop
店|diàn|shop|饭店=fàndiàn=restaurant
衣|yī|clothes|衣服=yīfu=clothes
服|fú|clothes; serve|服务员=fúwùyuán=waiter`],
    ['HSK 1', 'Places', `
里|lǐ|inside|这里=zhèlǐ=here
学|xué|to learn, to study|学生=xuésheng=student
校|xiào|school|学校=xuéxiào=school
医|yī|medicine, doctor|医生=yīshēng=doctor
院|yuàn|courtyard; institution|医院=yīyuàn=hospital
生|shēng|to be born; life|学生=xuésheng=student
车|chē|vehicle, car|出租车=chūzūchē=taxi
站|zhàn|station; to stand|车站=chēzhàn=station`],
    ['HSK 1', 'Things around you', `
书|shū|book|看书=kàn shū=to read
电|diàn|electricity|电话=diànhuà=telephone
话|huà|words, speech|说话=shuōhuà=to talk
视|shì|to look at|电视=diànshì=television
脑|nǎo|brain|电脑=diànnǎo=computer
影|yǐng|shadow, image|电影=diànyǐng=film
椅|yǐ|chair|椅子=yǐzi=chair
桌|zhuō|table|桌子=zhuōzi=table`],
    ['HSK 1', 'Describing', `
小|xiǎo|small|小心=xiǎoxīn=be careful
少|shǎo|few, little|多少=duōshao=how many
热|rè|hot|热水=rè shuǐ=hot water
冷|lěng|cold|很冷=hěn lěng=very cold
高|gāo|tall, high|高兴=gāoxìng=happy, glad
兴|xìng|interest; joy|高兴=gāoxìng=happy, glad
太|tài|too, extremely|太好了=tài hǎo le=great!
漂|piào|(in "pretty")|漂亮=piàoliang=pretty`],
    ['HSK 1', 'Thanks and sorry', `
谢|xiè|to thank|谢谢=xièxie=thank you
客|kè|guest|不客气=bú kèqi=you're welcome
气|qì|air; manner|天气=tiānqì=weather
对|duì|right, correct; towards|对不起=duìbuqǐ=sorry
起|qǐ|to rise|起床=qǐchuáng=to get up
关|guān|to close; connection|没关系=méi guānxi=it's all right
系|xì|system; to tie|关系=guānxi=relationship
请|qǐng|please; to invite|请问=qǐngwèn=excuse me, may I ask`],
    ['HSK 1', 'Living and working', `
住|zhù|to live, to stay|住在=zhù zài=to live in
工|gōng|work|工作=gōngzuò=work, job
作|zuò|to do; work|工作=gōngzuò=work, job
老|lǎo|old|老师=lǎoshī=teacher
师|shī|teacher, master|老师=lǎoshī=teacher
开|kāi|to open; to drive|开车=kāichē=to drive
睡|shuì|to sleep|睡觉=shuìjiào=to sleep
觉|jiào|sleep · also jué, to feel|睡觉=shuìjiào=to sleep`],
    ['HSK 1', 'Rain, animals, feelings', `
雨|yǔ|rain|下雨=xià yǔ=to rain
猫|māo|cat|小猫=xiǎo māo=kitten
狗|gǒu|dog|小狗=xiǎo gǒu=puppy
爱|ài|to love|我爱你=wǒ ài nǐ=I love you
欢|huān|happy|喜欢=xǐhuan=to like
怎|zěn|how|怎么样=zěnmeyàng=how is it
样|yàng|kind, way|一样=yíyàng=the same
飞|fēi|to fly|飞机=fēijī=plane`],
    ['HSK 2', 'Getting around', `
路|lù|road|走路=zǒulù=to walk
走|zǒu|to walk, to leave|走了=zǒu le=left, gone
远|yuǎn|far|不远=bù yuǎn=not far
近|jìn|near|附近=fùjìn=nearby
左|zuǒ|left|左边=zuǒbian=the left side
右|yòu|right|右边=yòubian=the right side
旁|páng|side|旁边=pángbiān=next to
边|biān|side|旁边=pángbiān=next to`],
    ['HSK 2', 'Travel', `
机|jī|machine|手机=shǒujī=mobile phone
场|chǎng|field, place|机场=jīchǎng=airport
票|piào|ticket|车票=chēpiào=ticket (bus, train)
船|chuán|boat|坐船=zuò chuán=to go by boat
火|huǒ|fire|火车=huǒchē=train
旅|lǚ|to travel|旅游=lǚyóu=to tour
游|yóu|to swim; to tour|游泳=yóuyǒng=to swim
到|dào|to arrive|到了=dào le=we're here`],
    ['HSK 2', 'Body and health', `
身|shēn|body|身体=shēntǐ=body, health
体|tǐ|body|身体=shēntǐ=body, health
病|bìng|illness|生病=shēngbìng=to fall ill
药|yào|medicine|吃药=chī yào=to take medicine
疼|téng|to hurt|头疼=tóu téng=headache
眼|yǎn|eye|眼睛=yǎnjing=eye
手|shǒu|hand|手机=shǒujī=mobile phone
累|lèi|tired|很累=hěn lèi=very tired`],
    ['HSK 2', 'Colours and things', `
红|hóng|red|红色=hóngsè=red
白|bái|white|白色=báisè=white
黑|hēi|black|黑色=hēisè=black
色|sè|colour|颜色=yánsè=colour
新|xīn|new|新年=xīnnián=New Year
贵|guì|expensive|太贵了=tài guì le=too expensive
便|pián|(in "cheap") · also biàn, convenient|便宜=piányi=cheap
宜|yí|suitable|便宜=piányi=cheap`],
    ['HSK 2', 'Time words', `
已|yǐ|already|已经=yǐjīng=already
经|jīng|to pass through|已经=yǐjīng=already
还|hái|still, also · also huán, to return|还没=hái méi=not yet
就|jiù|then, right away|我就来=wǒ jiù lái=I'm coming
正|zhèng|just, right|正在=zhèngzài=in the middle of
次|cì|time (once, twice)|一次=yí cì=once
每|měi|every|每天=měitiān=every day
过|guò|to pass; (have done)|去过=qù guo=have been`],
    ['HSK 2', 'Joining ideas', `
因|yīn|cause|因为=yīnwèi=because
为|wèi|for · also wéi, to be|为什么=wèishénme=why
所|suǒ|place; so|所以=suǒyǐ=so
以|yǐ|by means of|可以=kěyǐ=may, can
可|kě|can; but|可是=kěshì=but
但|dàn|but|但是=dànshì=but
如|rú|if; like|如果=rúguǒ=if
虽|suī|although|虽然=suīrán=although`],
    ['HSK 2', 'Thinking and feeling', `
忘|wàng|to forget|忘了=wàng le=forgot
得|de|(how well) · also děi, must|觉得=juéde=to think, to feel|说得好=shuō de hǎo=well said
知|zhī|to know|知道=zhīdào=to know
道|dào|road; way|知道=zhīdào=to know
意|yì|meaning; idea|意思=yìsi=meaning
思|sī|to think|意思=yìsi=meaning
希|xī|to hope|希望=xīwàng=to hope
望|wàng|to look towards; to hope|希望=xīwàng=to hope`],
    ['HSK 2', 'Faith', `
耶|yē|(in "Jesus")|耶稣=Yēsū=Jesus
帝|dì|emperor|上帝=Shàngdì=God
主|zhǔ|lord, master|感谢主=gǎnxiè Zhǔ=thank the Lord
神|shén|god, spirit|神爱世人=Shén ài shìrén=God loves the world
圣|shèng|holy|圣经=Shèngjīng=the Bible
教|jiào|to teach; religion|教会=jiàohuì=church
祷|dǎo|to pray|祷告=dǎogào=to pray
福|fú|blessing, good fortune|祝福=zhùfú=to bless`],
  ];

  const groups = [], seen = new Set(), count = {};
  for (const [level, name, table] of GROUPS) {
    const n = count[level] = (count[level] || 0) + 1;
    const items = [];
    for (const line of table.trim().split('\n')) {
      const [th, rom, meaning, ...ws] = line.split('|');
      const [en, other] = meaning.split(' · also ');
      const words = ws.map(x => { const [wth, wrom, wen] = x.split('='); return { th: wth, rom: wrom, en: wen }; });
      // A character met again in a later group (儿, 上, 觉) is a new card only the first time.
      if (seen.has(th)) continue;
      seen.add(th);
      items.push({ id: 'Z:' + th, th, name: th, rom, kind: 'character', en,
        say: `It means: ${en}`, readings: other ? `also ${other}` : '', example: words[0], words });
    }
    groups.push({ key: `${level}-${n}`.replace(/\s/g, '').toLowerCase(), title: `${level} · ${name}`, items });
  }
  window.LETTERS = { groups };
})();
