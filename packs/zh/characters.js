// Chinese characters for the Characters tab (the Letters tab, renamed for this pack in app/langs.js).
//
// One line per character, in the order they are learned:
//   character | pinyin | meaning | word=pinyin=meaning | word=pinyin=meaning …
// The first word is the card's example, and every word on the line uses the character. Characters
// with more than one common reading list the others after the meaning: 还|hái|still · also huán, to return
//
// The characters are those of HSK levels 1 to 5 (the standard lists, A1 to B2), grouped by theme, most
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
    // HSK 1–3 characters added with the A2 units, in the order the course first uses them.
    ['HSK 1', 'Greetings', `
见|jiàn|to see, to meet|再见=zàijiàn=goodbye
先|xiān|first|先生=xiānsheng=Mr; sir
姐|jiě|older sister|姐姐=jiějie=older sister
写|xiě|to write|写字=xiě zì=to write characters
苹|píng|(in "apple")|苹果=píngguǒ=apple
习|xí|to practise|学习=xuéxí=to study
打|dǎ|to hit; to play; to make (a call)|打电话=dǎ diànhuà=to make a phone call
喂|wéi|hello? (on the phone) · also wèi, to feed|喂=wéi=hello? (on the phone)`],
    ['HSK 1', 'Airport and immigration', `
出|chū|to go out|出租车=chūzūchē=taxi
租|zū|to rent|出租车=chūzūchē=taxi
回|huí|to go back, to return|回家=huí jiā=to go home
岁|suì|years old|我三十岁=wǒ sānshí suì=I'm thirty
同|tóng|same, together|同学=tóngxué=classmate
钟|zhōng|clock; o'clock|五分钟=wǔ fēnzhōng=five minutes
北|běi|north|北京=Běijīng=Beijing
京|jīng|capital city|北京=Běijīng=Beijing`],
    ['HSK 1', 'Doing it right now', `
坐|zuò|to sit; to go by (bus, train)|请坐=qǐng zuò=please sit down
本|běn|(for books); root|一本书=yì běn shū=a book
亮|liàng|bright|月亮=yuèliang=the moon
读|dú|to read aloud; to study|读书=dú shū=to read, to study
语|yǔ|language|汉语=Hànyǔ=Chinese (the language)`],
    ['HSK 2', 'Greetings', `
您|nín|you (polite)|您好=nín hǎo=hello (polite)
帮|bāng|to help|帮助=bāngzhù=to help
助|zhù|to help|帮助=bāngzhù=to help
等|děng|to wait|等一下=děng yíxià=wait a moment
懂|dǒng|to understand|我懂了=wǒ dǒng le=I understand
告|gào|to tell|告诉=gàosu=to tell
诉|sù|to tell|告诉=gàosu=to tell
慢|màn|slow|慢一点=màn yìdiǎn=a bit slower`],
    ['HSK 2', 'Getting by', `
问|wèn|to ask|问题=wèntí=question, problem
吧|ba|(suggests: let's…, …right?)|走吧=zǒu ba=let's go
找|zhǎo|to look for|找钱=zhǎo qián=to give change
咖|kā|(in "coffee")|咖啡=kāfēi=coffee
啡|fēi|(in "coffee")|咖啡=kāfēi=coffee
牛|niú|cow, ox|牛奶=niúnǎi=milk
奶|nǎi|milk|牛奶=niúnǎi=milk
瓜|guā|melon|西瓜=xīguā=watermelon`],
    ['HSK 2', 'Want, have, can', `
让|ràng|to let|让我看看=ràng wǒ kànkan=let me see
事|shì|matter, thing|没事=méi shì=it's nothing
情|qíng|feeling|事情=shìqing=thing, matter
间|jiān|between; room|房间=fángjiān=room
洗|xǐ|to wash|洗手间=xǐshǒujiān=toilet
唱|chàng|to sing|唱歌=chàng gē=to sing
歌|gē|song|唱歌=chàng gē=to sing
进|jìn|to enter|请进=qǐng jìn=come in, please`],
    ['HSK 2', 'Everyday verbs and joining words', `
始|shǐ|to begin|开始=kāishǐ=to start
送|sòng|to give (a gift); to see off|送你=sòng nǐ=it's for you (a gift)
它|tā|it|它们=tāmen=they (things, animals)
准|zhǔn|accurate; to allow|准备=zhǔnbèi=to get ready
备|bèi|to prepare|准备=zhǔnbèi=to get ready
别|bié|don't; other|别的=biéde=other
快|kuài|fast; soon|快乐=kuàilè=happy
给|gěi|to give; for|给我=gěi wǒ=give me`],
    ['HSK 2', 'Phone and internet', `
息|xī|breath; rest; news|休息=xiūxi=to rest
从|cóng|from|从哪儿=cóng nǎr=from where
班|bān|class; shift|上班=shàngbān=to go to work
长|zhǎng|to grow; head (of) · also cháng, long|长大=zhǎngdà=to grow up
公|gōng|public|公园=gōngyuán=park
共|gòng|together, shared|公共汽车=gōnggòng qìchē=bus
汽|qì|steam, gas|汽车=qìchē=car
离|lí|away from|离这儿远吗=lí zhèr yuǎn ma=is it far from here?`],
    ['HSK 2', 'Getting around', `
往|wǎng|towards|往左拐=wǎng zuǒ guǎi=turn left
宾|bīn|guest|宾馆=bīnguǎn=hotel
馆|guǎn|building (hotel, restaurant)|饭馆=fànguǎn=restaurant
房|fáng|house, room|房间=fángjiān=room
条|tiáo|(for long thin things)|面条=miàntiáo=noodles
务|wù|business, affairs|服务员=fúwùyuán=waiter
员|yuán|person (in a job)|服务员=fúwùyuán=waiter
肉|ròu|meat|牛肉=niúròu=beef`],
    ['HSK 2', 'Chinese dishes', `
鸡|jī|chicken|鸡蛋=jīdàn=egg
蛋|dàn|egg|鸡蛋=jīdàn=egg
羊|yáng|sheep|羊肉=yángròu=lamb
鱼|yú|fish|吃鱼=chī yú=to eat fish
穿|chuān|to wear|穿衣服=chuān yīfu=to get dressed
试|shì|to try|试试=shìshi=give it a try
表|biǎo|watch; form; to show|手表=shǒubiǎo=wristwatch
颜|yán|face; colour|颜色=yánsè=colour`],
    ['HSK 2', 'About you', `
答|dá|to answer|回答=huídá=to answer
室|shì|room|教室=jiàoshì=classroom
课|kè|lesson|上课=shàngkè=to have class
男|nán|male|男人=nánrén=man
铅|qiān|lead (the metal)|铅笔=qiānbǐ=pencil
笔|bǐ|pen|铅笔=qiānbǐ=pencil
姓|xìng|surname|你姓什么=nǐ xìng shénme=what's your surname?
弟|dì|younger brother|弟弟=dìdi=younger brother`],
    ['HSK 2', 'Family', `
孩|hái|child|孩子=háizi=child
妹|mèi|younger sister|妹妹=mèimei=younger sister
妻|qī|wife|妻子=qīzi=wife
丈|zhàng|husband|丈夫=zhàngfu=husband
夫|fū|man, husband|丈夫=zhàngfu=husband
篮|lán|basket|篮球=lánqiú=basketball
球|qiú|ball|打球=dǎ qiú=to play ball
迎|yíng|to welcome|欢迎=huānyíng=welcome!`],
    ['HSK 2', 'Making friends', `
介|jiè|between; to introduce|介绍=jièshào=to introduce
绍|shào|to introduce|介绍=jièshào=to introduce
踢|tī|to kick|踢足球=tī zúqiú=to play football
足|zú|foot; enough|足球=zúqiú=football
跳|tiào|to jump|跳舞=tiàowǔ=to dance
舞|wǔ|to dance|跳舞=tiàowǔ=to dance
玩|wán|to play, to have fun|好玩=hǎowán=fun
运|yùn|to move; luck|运动=yùndòng=sport, exercise`],
    ['HSK 2', 'Making friends 2', `
动|dòng|to move|运动=yùndòng=sport, exercise
忙|máng|busy|我很忙=wǒ hěn máng=I'm busy
最|zuì|most|最好=zuì hǎo=the best
错|cuò|wrong|不错=búcuò=not bad
非|fēi|not|非常=fēicháng=very, extremely
常|cháng|often, usual|常常=chángcháng=often
然|rán|so, like that|当然=dāngrán=of course
题|tí|question, topic|问题=wèntí=question, problem`],
    ['HSK 2', 'Reactions', `
笑|xiào|to laugh, to smile|别笑=bié xiào=don't laugh
真|zhēn|real, really|真的=zhēn de=really
晴|qíng|sunny|晴天=qíngtiān=sunny day
雪|xuě|snow|下雪=xià xuě=to snow
阴|yīn|cloudy; shade|阴天=yīntiān=cloudy day
报|bào|newspaper; to report|报纸=bàozhǐ=newspaper
乐|lè|happy · also yuè, music|快乐=kuàilè=happy
完|wán|to finish|做完=zuò wán=to finish doing`],
    ['HSK 2', 'Doing it right now', `
门|mén|door|开门=kāi mén=to open the door
外|wài|outside|外面=wàimiàn=outside
着|zhe|(ongoing state: -ing) · also zháo|门开着=mén kāi zhe=the door is open
第|dì|(before numbers: -th)|第一=dì yī=first
泳|yǒng|to swim|游泳=yóuyǒng=to swim
比|bǐ|than; to compare|比赛=bǐsài=match, competition
件|jiàn|(for clothes, matters)|一件衣服=yí jiàn yīfu=a piece of clothing
跑|pǎo|to run|跑步=pǎobù=to go running`],
    ['HSK 2', 'Daily routine', `
步|bù|step|跑步=pǎobù=to go running
床|chuáng|bed|起床=qǐchuáng=to get up
司|sī|to manage|公司=gōngsī=company
休|xiū|to rest|休息=xiūxi=to rest
考|kǎo|to test|考试=kǎoshì=exam
睛|jīng|eye|眼睛=yǎnjing=eye
纸|zhǐ|paper|报纸=bàozhǐ=newspaper`],
    ['HSK 3', 'Greetings', `
安|ān|peaceful, safe|安静=ānjìng=quiet
愿|yuàn|to wish; willing|愿意=yuànyì=to be willing
祝|zhù|to wish|祝你好运=zhù nǐ hǎo yùn=good luck!
用|yòng|to use|不用=bú yòng=no need
万|wàn|ten thousand|一万=yíwàn=ten thousand
扫|sǎo|to sweep|打扫=dǎsǎo=to clean
行|xíng|OK; to go · also háng, row; bank|不行=bù xíng=no, that won't do
信|xìn|letter; to believe|相信=xiāngxìn=to believe`],
    ['HSK 3', 'Money and bargaining', `
卡|kǎ|card|银行卡=yínhángkǎ=bank card
银|yín|silver|银行=yínháng=bank
只|zhī|(for animals) · also zhǐ, only|一只猫=yì zhī māo=a cat
包|bāo|bag; to wrap|面包=miànbāo=bread
超|chāo|to pass; super-|超市=chāoshì=supermarket
市|shì|market; city|超市=chāoshì=supermarket
需|xū|to need|需要=xūyào=to need
刚|gāng|just (now)|刚才=gāngcái=just now`],
    ['HSK 3', 'Done, now, will, must', `
才|cái|only then; just|刚才=gāngcái=just now
加|jiā|to add|参加=cānjiā=to take part
发|fā|to send; to happen · also fà, hair|发烧=fāshāo=to have a fever
清|qīng|clear|清楚=qīngchu=clear
楚|chǔ|clear|清楚=qīngchu=clear
办|bàn|to do, to handle|办公室=bàngōngshì=office
差|chà|poor; short of · also chāi, errand|差不多=chàbuduō=about the same
护|hù|to protect|护照=hùzhào=passport`],
    ['HSK 3', 'Airport and immigration', `
照|zhào|to shine; photo|照片=zhàopiàn=photo
口|kǒu|mouth|出口=chūkǒu=exit
李|lǐ|plum; (a surname)|行李=xíngli=luggage
地|dì|ground, place · also de, (-ly)|地铁=dìtiě=metro
铁|tiě|iron|地铁=dìtiě=metro
换|huàn|to change|换钱=huàn qián=to change money
直|zhí|straight|一直=yìzhí=straight on; all along
附|fù|near; attached|附近=fùjìn=nearby`],
    ['HSK 3', 'Places', `
园|yuán|garden|公园=gōngyuán=park
酒|jiǔ|alcohol|喝酒=hē jiǔ=to drink (alcohol)
静|jìng|quiet|安静=ānjìng=quiet
干|gān|dry · also gàn, to do|干净=gānjìng=clean
净|jìng|clean|干净=gānjìng=clean
坏|huài|bad; broken|坏了=huài le=it's broken
空|kōng|empty; sky · also kòng, free time|空调=kōngtiáo=air conditioning
调|tiáo|to adjust · also diào, tone|空调=kōngtiáo=air conditioning`],
    ['HSK 3', 'Ordering food', `
饱|bǎo|full (after eating)|吃饱了=chī bǎo le=I'm full
单|dān|single; list|菜单=càidān=menu
筷|kuài|chopstick|筷子=kuàizi=chopsticks
汁|zhī|juice|果汁=guǒzhī=juice
啤|pí|(in "beer")|啤酒=píjiǔ=beer
黄|huáng|yellow|黄色=huángsè=yellow
裤|kù|trousers|裤子=kùzi=trousers
蓝|lán|blue|蓝色=lánsè=blue`],
    ['HSK 3', 'Clothes, colors and sizes', `
绿|lǜ|green|绿色=lǜsè=green
结|jié|knot; to tie|结婚=jiéhūn=to get married
婚|hūn|marriage|结婚=jiéhūn=to get married
爷|yé|grandpa|爷爷=yéye=grandpa (father's father)
啊|a|(softens or exclaims)|好啊=hǎo a=sure!
久|jiǔ|a long time|好久不见=hǎo jiǔ bú jiàn=long time no see
难|nán|hard, difficult|很难=hěn nán=very hard
容|róng|to hold; face|容易=róngyì=easy`],
    ['HSK 3', 'Small talk', `
易|yì|easy; to change|容易=róngyì=easy
算|suàn|to count; to plan|打算=dǎsuàn=to plan
担|dān|to carry; to bear|担心=dānxīn=to worry
心|xīn|heart|小心=xiǎoxīn=be careful!
糕|gāo|cake|蛋糕=dàngāo=cake
当|dāng|to serve as; when|当然=dāngrán=of course
害|hài|harm|害怕=hàipà=to be afraid
饿|è|hungry|我饿了=wǒ è le=I'm hungry`],
    ['HSK 3', 'Feelings', `
感|gǎn|to feel|感冒=gǎnmào=a cold
渴|kě|thirsty|我渴了=wǒ kě le=I'm thirsty
张|zhāng|(for flat things); (a surname)|一张票=yì zhāng piào=a ticket
周|zhōu|week|周末=zhōumò=weekend
末|mò|end|周末=zhōumò=weekend
刻|kè|quarter hour|一刻=yí kè=a quarter of an hour
春|chūn|spring|春天=chūntiān=spring
冬|dōng|winter|冬天=dōngtiān=winter`],
    ['HSK 3', 'Weather and seasons', `
风|fēng|wind|刮风=guā fēng=windy
秋|qiū|autumn|秋天=qiūtiān=autumn
伞|sǎn|umbrella|雨伞=yǔsǎn=umbrella
夏|xià|summer|夏天=xiàtiān=summer
烧|shāo|to burn; fever|发烧=fāshāo=to have a fever
冒|mào|to give off; to risk|感冒=gǎnmào=a cold
舒|shū|comfortable|舒服=shūfu=comfortable
头|tóu|head|头疼=tóuténg=headache`],
    ['HSK 3', 'Festivals and customs', `
物|wù|thing|礼物=lǐwù=gift
放|fàng|to put; to let go|放心=fàngxīn=don't worry
复|fù|again|复习=fùxí=to review
花|huā|flower; to spend|花钱=huā qián=to spend money
节|jié|festival; section|节日=jiérì=festival
健|jiàn|healthy|健康=jiànkāng=healthy
康|kāng|healthy|健康=jiànkāng=healthy
礼|lǐ|gift; courtesy|礼物=lǐwù=gift`],
    ['HSK 3', 'Faith and church', `
阿|ā|(before names and family words)|阿姨=āyí=auntie
典|diǎn|standard; classic|词典=cídiǎn=dictionary
平|píng|flat, even|平安=píng'ān=safe, at peace
记|jì|to remember|记得=jìde=to remember
定|dìng|to fix, to decide|一定=yídìng=surely, definitely
马|mǎ|horse|马上=mǎshàng=right away
城|chéng|city; wall|城市=chéngshì=city
爬|pá|to climb|爬山=páshān=to hike`],
    ['HSK 3', 'Want, like, prefer', `
较|jiào|comparatively|比较=bǐjiào=rather; to compare
趣|qù|interest|有趣=yǒuqù=interesting
更|gèng|more, even more|更好=gèng hǎo=even better
决|jué|to decide|决定=juédìng=to decide
辆|liàng|(for vehicles)|一辆车=yí liàng chē=a car
碗|wǎn|bowl|一碗饭=yì wǎn fàn=a bowl of rice
位|wèi|(polite, for people); place|几位=jǐ wèi=how many people?
或|huò|or|或者=huòzhě=or`],
    ['HSK 3', 'But, because, so, if', `
者|zhě|(one who…)|或者=huòzhě=or
理|lǐ|reason; to manage|经理=jīnglǐ=manager
实|shí|real, true|其实=qíshí=actually
重|zhòng|heavy · also chóng, again|重要=zhòngyào=important
矮|ǎi|short (height)|很矮=hěn ǎi=short
聪|cōng|clever|聪明=cōngming=clever
轻|qīng|light|年轻=niánqīng=young
努|nǔ|to strive|努力=nǔlì=to work hard`],
    ['HSK 3', 'Describing people', `
力|lì|strength|努力=nǔlì=to work hard
像|xiàng|to look like|很像=hěn xiàng=very alike
跟|gēn|with; to follow|跟我来=gēn wǒ lái=come with me
旧|jiù|old (things)|旧的=jiù de=the old one
越|yuè|to cross; the more…|越来越好=yuè lái yuè hǎo=better and better
澡|zǎo|bath|洗澡=xǐzǎo=to shower, to bathe
般|bān|kind, sort|一般=yìbān=usually; ordinary
总|zǒng|always; total|总是=zǒngshì=always`],
    ['HSK 3', 'Work', `
板|bǎn|board|黑板=hēibǎn=blackboard
议|yì|to discuss|会议=huìyì=meeting
片|piàn|slice; piece|照片=zhàopiàn=photo
词|cí|word|生词=shēngcí=new words
练|liàn|to practise|练习=liànxí=to practise
声|shēng|sound|声音=shēngyīn=sound, voice
音|yīn|sound|音乐=yīnyuè=music
业|yè|work; trade|作业=zuòyè=homework`],
    ['HSK 3', 'Plans and the weekend', `
街|jiē|street|上街=shàng jiē=to go into town
山|shān|mountain|上山=shàng shān=to go up the mountain
特|tè|special|特别=tèbié=especially
戏|xì|play, show|游戏=yóuxì=game
耳|ěr|ear|耳朵=ěrduo=ear
朵|duǒ|(for flowers)|一朵花=yì duǒ huā=a flower
脚|jiǎo|foot|左脚=zuǒ jiǎo=left foot
搬|bān|to move (something heavy)|搬家=bānjiā=to move house`],
    ['HSK 3', 'Housing and renting', `
梯|tī|ladder, stairs|电梯=diàntī=lift, elevator
邻|lín|neighbour|邻居=línjū=neighbour
居|jū|to live|邻居=línjū=neighbour
楼|lóu|building; floor|楼上=lóu shàng=upstairs
带|dài|to bring; belt|带你去=dài nǐ qù=take you there
突|tū|sudden|突然=tūrán=suddenly
方|fāng|square; side; direction|地方=dìfang=place
层|céng|floor, layer|三层=sān céng=third floor`],
    ['HSK 3', 'Where things are: far, near, between', `
图|tú|picture, map|地图=dìtú=map
南|nán|south|南方=nánfāng=the south
把|bǎ|(puts the object first); handle|把门关上=bǎ mén guān shang=close the door
冰|bīng|ice|冰箱=bīngxiāng=fridge
箱|xiāng|box|冰箱=bīngxiāng=fridge
灯|dēng|light, lamp|开灯=kāi dēng=to turn on the light
拿|ná|to take, to hold|拿来=ná lái=bring it here
盘|pán|plate|盘子=pánzi=plate`],
    ['HSK 3', 'Things that happened to you: 被', `
被|bèi|(something was done to it); quilt|被吃了=bèi chī le=got eaten
怕|pà|to fear|我怕狗=wǒ pà gǒu=I'm afraid of dogs
借|jiè|to borrow, to lend|借书=jiè shū=to borrow a book
成|chéng|to become|完成=wánchéng=to complete
绩|jì|achievement|成绩=chéngjì=grades, results
句|jù|sentence|句子=jùzi=sentence
历|lì|to go through; calendar|历史=lìshǐ=history
史|shǐ|history|历史=lìshǐ=history`],
    ['HSK 3', 'School and studying', `
级|jí|level, grade|年级=niánjí=year (at school)
普|pǔ|general|普通话=pǔtōnghuà=Mandarin
通|tōng|to go through|普通话=pǔtōnghuà=Mandarin
数|shù|number · also shǔ, to count|数学=shùxué=maths
提|tí|to lift; to raise|提高=tígāo=to improve
育|yù|to raise, to educate|体育=tǐyù=PE, sport
赛|sài|contest|比赛=bǐsài=match
参|cān|to join|参加=cānjiā=to take part`],
    ['HSK 3', 'Sport, music and hobbies', `
锻|duàn|to forge|锻炼=duànliàn=to exercise
炼|liàn|to refine|锻炼=duànliàn=to exercise
画|huà|to draw; picture|画画儿=huà huàr=to draw, to paint
目|mù|eye; item|节目=jiémù=programme, show
骑|qí|to ride|骑车=qí chē=to ride a bike
自|zì|self; from|自己=zìjǐ=oneself
草|cǎo|grass|草地=cǎodì=lawn
刮|guā|to blow; to scrape|刮风=guā fēng=windy`],
    ['HSK 3', 'Animals and nature', `
河|hé|river|河边=hé biān=riverside
环|huán|ring; around|环境=huánjìng=environment
境|jìng|area, border|环境=huánjìng=environment
季|jì|season|季节=jìjié=season
鸟|niǎo|bird|小鸟=xiǎo niǎo=little bird
世|shì|world; generation|世界=shìjiè=world
界|jiè|boundary|世界=shìjiè=world
树|shù|tree|大树=dà shù=big tree`],
    ['HSK 3', 'Animals and nature 2', `
阳|yáng|sun|太阳=tàiyáng=the sun
熊|xióng|bear|熊猫=xióngmāo=panda
衬|chèn|lining|衬衫=chènshān=shirt
衫|shān|shirt|衬衫=chènshān=shirt
斤|jīn|half a kilo|一斤=yì jīn=half a kilo
角|jiǎo|corner; ten cents|一角=yì jiǎo=ten cents
满|mǎn|full|满意=mǎnyì=satisfied
帽|mào|hat|帽子=màozi=hat`],
    ['HSK 3', 'More shopping', `
葡|pú|(in "grape")|葡萄=pútao=grapes
萄|táo|(in "grape")|葡萄=pútao=grapes
裙|qún|skirt|裙子=qúnzi=skirt
刷|shuā|to brush|刷牙=shuāyá=to brush your teeth
双|shuāng|pair|一双鞋=yì shuāng xié=a pair of shoes
甜|tián|sweet|很甜=hěn tián=very sweet
香|xiāng|fragrant|香蕉=xiāngjiāo=banana
蕉|jiāo|(in "banana")|香蕉=xiāngjiāo=banana`],
    ['HSK 3', 'More shopping 2', `
鲜|xiān|fresh|新鲜=xīnxiān=fresh
选|xuǎn|to choose|选择=xuǎnzé=to choose
择|zé|to choose|选择=xuǎnzé=to choose
饮|yǐn|to drink|饮料=yǐnliào=drinks
料|liào|material|饮料=yǐnliào=drinks
元|yuán|yuan (written)|十元=shí yuán=ten yuan
种|zhǒng|kind, type · also zhòng, to plant|这种=zhè zhǒng=this kind
鼻|bí|nose|鼻子=bízi=nose`],
    ['HSK 3', 'Body and looks', `
短|duǎn|short (length)|很短=hěn duǎn=very short
脸|liǎn|face|洗脸=xǐ liǎn=to wash your face
胖|pàng|fat|胖了=pàng le=put on weight
瘦|shòu|thin|瘦了=shòu le=lost weight
牙|yá|tooth|刷牙=shuāyá=to brush your teeth
腿|tuǐ|leg|大腿=dàtuǐ=thigh
姨|yí|aunt|阿姨=āyí=auntie
解|jiě|to untie; to explain|解决=jiějué=to solve`],
    ['HSK 3', 'People in your life', `
叔|shū|uncle|叔叔=shūshu=uncle
相|xiāng|each other · also xiàng, photo|相信=xiāngxìn=to believe
向|xiàng|towards|向前走=xiàng qián zǒu=go forward
遇|yù|to meet by chance|遇到=yùdào=to run into
顾|gù|to look after|照顾=zhàogù=to look after
己|jǐ|self|自己=zìjǐ=oneself
必|bì|must|必须=bìxū=must
须|xū|must|必须=bìxū=must`],
    ['HSK 3', 'Should, must, in order to', `
求|qiú|to ask for|要求=yāoqiú=to require
应|yīng|should|应该=yīnggāi=should
该|gāi|should|应该=yīnggāi=should
注|zhù|to pour; to note|注意=zhùyì=pay attention
法|fǎ|method; law|办法=bànfǎ=way, method
而|ér|and, but|而且=érqiě=and also
且|qiě|moreover|而且=érqiě=and also
除|chú|except; to remove|除了=chúle=apart from`],
    ['HSK 3', 'Not only, besides, while', `
根|gēn|root|根据=gēnjù=according to
据|jù|according to|根据=gēnjù=according to
于|yú|at, in|终于=zhōngyú=at last
乎|hū|(in "almost")|几乎=jīhū=almost
其|qí|its, that|其他=qítā=other
又|yòu|again|又来了=yòu lái le=here it is again
变|biàn|to change|变化=biànhuà=change
化|huà|to change|变化=biànhuà=change`],
    ['HSK 3', 'Changes, habits, solving problems', `
简|jiǎn|simple|简单=jiǎndān=simple
束|shù|bundle; to tie|结束=jiéshù=to end
奇|qí|strange|奇怪=qíguài=strange
怪|guài|strange|奇怪=qíguài=strange
惯|guàn|habit|习惯=xíguàn=habit; used to
响|xiǎng|sound; loud|影响=yǐngxiǎng=to affect
终|zhōng|end|终于=zhōngyú=at last
迟|chí|late|迟到=chídào=to be late`],
    ['HSK 3', 'Travel, photos and culture', `
检|jiǎn|to check|检查=jiǎnchá=to check
查|chá|to check|检查=jiǎnchá=to check
接|jiē|to receive; to meet|接电话=jiē diànhuà=to answer the phone
举|jǔ|to raise|举手=jǔ shǒu=to raise your hand
邮|yóu|post, mail|邮件=yóujiàn=email
段|duàn|section|一段=yí duàn=a piece, a stretch
故|gù|old; cause|故事=gùshi=story
讲|jiǎng|to tell, to speak|讲故事=jiǎng gùshi=to tell a story`],
    ['HSK 3', 'News, email and the internet', `
网|wǎng|net|上网=shàngwǎng=to go online
闻|wén|to hear; to smell|新闻=xīnwén=news
极|jí|extremely|好极了=hǎo jí le=excellent
哭|kū|to cry|别哭=bié kū=don't cry`],
    // HSK 4 (B1) characters, in the order the course first uses them.
    ['HSK 4', 'Getting by', `
遍|biàn|a time (once through); all over|一遍=yí biàn=once (through)
金|jīn|gold; money|奖金=jiǎngjīn=bonus
毛|máo|hair, fur; ten cents|毛巾=máojīn=towel
微|wēi|tiny|稍微=shāowēi=a little bit
优|yōu|excellent|优点=yōudiǎn=strong point
袋|dài|bag|塑料袋=sùliàodài=plastic bag
码|mǎ|code, number|电话号码=diànhuà hàomǎ=phone number
密|mì|secret; dense|密码=mìmǎ=password`],
    ['HSK 4', 'Phone and internet', `
消|xiāo|to disappear; news|消息=xiāoxi=news, message
证|zhèng|certificate; to prove|证明=zhèngmíng=to prove
航|háng|to sail, to fly|航班=hángbān=flight
续|xù|to continue|继续=jìxù=continue
签|qiān|to sign|签证=qiānzhèng=visa
取|qǔ|to take, to fetch|取钱=qǔ qián=to withdraw money
误|wù|mistake|误会=wùhuì=to misunderstand
乘|chéng|to ride|乘坐=chéngzuò=to travel by (plane, train)`],
    ['HSK 4', 'Taxis, metro and trains', `
交|jiāo|to hand over; to make (friends)|交朋友=jiāo péngyou=to make friends
停|tíng|to stop|停车=tíngchē=to park
寄|jì|to send by post|寄信=jì xìn=to post a letter
巾|jīn|cloth, towel|毛巾=máojīn=towel
入|rù|to enter|入口=rùkǒu=entrance
预|yù|in advance|预习=yùxí=prepare for the lesson
辣|là|spicy|很辣=hěn là=very spicy
推|tuī|to push|推迟=tuīchí=to postpone`],
    ['HSK 4', 'Chinese dishes', `
保|bǎo|to protect, to keep|保护=bǎohù=to protect
饺|jiǎo|dumpling|饺子=jiǎozi=dumplings
汤|tāng|soup|喝汤=hē tāng=to have soup
猪|zhū|pig|猪肉=zhūròu=pork
海|hǎi|sea|大海=dàhǎi=the sea
持|chí|to hold|坚持=jiānchí=to keep at it
联|lián|to connect|联系=liánxì=to contact
油|yóu|oil|加油=jiāyóu=come on! (literally, add oil)`],
    ['HSK 4', 'Reactions', `
厉|lì|severe|厉害=lìhai=amazing; fierce
紧|jǐn|tight|紧张=jǐnzhāng=nervous
困|kùn|sleepy; hard-pressed|困难=kùnnan=difficulty
聊|liáo|to chat|聊天=liáotiān=to chat
无|wú|without, no|无聊=wúliáo=bored, boring
度|dù|degree|温度=wēndù=temperature
丢|diū|to lose|丢了=diū le=lost
肚|dù|belly|肚子=dùzi=belly`],
    ['HSK 4', 'Health and help', `
警|jǐng|alert; police|警察=jǐngchá=police
命|mìng|life; fate|生命=shēngmìng=life (being alive)
饼|bǐng|cake, biscuit|饼干=bǐnggān=biscuit
烟|yān|smoke; cigarette|抽烟=chōuyān=to smoke
假|jià|holiday · also jiǎ, fake|放假=fàngjià=to have a holiday
活|huó|to live; lively|生活=shēnghuó=life
基|jī|base|基础=jīchǔ=foundation
将|jiāng|will, going to|将来=jiānglái=in the future`],
    ['HSK 4', 'Will, going to, maybe', `
况|kuàng|situation|情况=qíngkuàng=situation
确|què|sure, true|正确=zhèngquè=correct
抽|chōu|to draw out; to smoke|抽烟=chōuyān=to smoke
禁|jìn|to forbid|禁止=jìnzhǐ=forbidden
止|zhǐ|to stop|停止=tíngzhǐ=stop
吸|xī|to breathe in|吸烟=xīyān=to smoke
随|suí|to follow|随便=suíbiàn=as you like
瓶|píng|bottle|瓶子=píngzi=bottle`],
    ['HSK 4', 'But, because, so, if', `
使|shǐ|to make, to use|使用=shǐyòng=to use
即|jí|even if; at once|即使=jíshǐ=even if
戴|dài|to wear (glasses, a hat)|戴眼镜=dài yǎnjìng=wears glasses
羞|xiū|shy|害羞=hàixiū=shy
镜|jìng|mirror; lens|眼镜=yǎnjìng=glasses
帅|shuài|handsome|他很帅=tā hěn shuài=he is handsome
幽|yōu|quiet, deep|幽默=yōumò=humorous
默|mò|silent|幽默=yōumò=humorous`],
    ['HSK 4', 'Work', `
律|lǜ|law|法律=fǎlǜ=law
资|zī|money, capital|工资=gōngzī=salary
程|chéng|journey; process|过程=guòchéng=process
逛|guàng|to stroll|逛街=guàngjiē=to go shopping
咳|ké|to cough|咳嗽=késou=to cough
嗽|sòu|to cough|咳嗽=késou=to cough
嘴|zuǐ|mouth|嘴=zuǐ=mouth
修|xiū|to repair|修车=xiū chē=to fix a car`],
    ['HSK 4', 'Invitations and saying no', `
改|gǎi|to change|改变=gǎibiàn=to change
惜|xī|to cherish; pity|可惜=kěxī=unfortunately
首|shǒu|head; first; (for songs)|首都=shǒudū=capital city
幸|xìng|lucky|幸福=xìngfú=happy
麻|má|hemp; numb|麻烦=máfan=trouble
躺|tǎng|to lie down|躺下=tǎng xià=to lie down
破|pò|broken|杯子被打破了=bēizi bèi dǎ pò le=the cup was broken
输|shū|to lose|我们输了=wǒmen shū le=we lost`],
    ['HSK 4', 'Sport, music and hobbies', `
赢|yíng|to win|谁赢了=shéi yíng le=who won?
沙|shā|sand|沙发=shāfā=sofa
钥|yào|key|钥匙=yàoshi=key
匙|shi|(in "key") · also chí, spoon|钥匙=yàoshi=key
软|ruǎn|soft|软件=ruǎnjiàn=app
惊|jīng|to startle|吃惊=chījīng=surprised
烦|fán|annoyed|麻烦=máfan=trouble
恼|nǎo|annoyed|我很烦恼=wǒ hěn fánnǎo=I'm worried about it`],
    ['HSK 4', 'How you really feel', `
孤|gū|alone|孤单=gūdān=lonely
悔|huǐ|to regret|后悔=hòuhuǐ=to regret
激|jī|to stir up|激动=jīdòng=excited, moved
流|liú|to flow|流利=liúlì=fluent
骄|jiāo|proud|骄傲=jiāo'ào=proud
傲|ào|proud|骄傲=jiāo'ào=proud
受|shòu|to receive; to bear|接受=jiēshòu=to accept
苦|kǔ|bitter|辛苦=xīnkǔ=hard, tiring`],
    ['HSK 4', 'How you really feel 2', `
泪|lèi|tear|流泪=liúlèi=to shed tears
松|sōng|loose; pine|轻松=qīngsōng=relaxed
伤|shāng|wound; to hurt|伤心=shāngxīn=sad
失|shī|to lose|失望=shīwàng=disappointed
讨|tǎo|to discuss; to ask for|讨论=tǎolùn=to discuss
厌|yàn|to dislike|讨厌=tǎoyàn=to hate
羡|xiàn|to envy|羡慕=xiànmù=to envy
慕|mù|to admire|羡慕=xiànmù=to envy`],
    ['HSK 4', 'How you really feel 3', `
辛|xīn|hard; spicy|辛苦=xīnkǔ=hard, tiring
奋|fèn|to strive|兴奋=xīngfèn=excited
压|yā|to press|压力=yālì=pressure
愉|yú|pleasant|愉快=yúkuài=happy, pleasant
笨|bèn|stupid|我真笨=wǒ zhēn bèn=I'm so stupid!
格|gé|pattern; standard|性格=xìnggé=personality
熟|shú|ripe; familiar|熟悉=shúxī=familiar
诚|chéng|honest|诚实=chéngshí=honest`],
    ['HSK 4', 'Personality', `
粗|cū|thick; rough|粗心=cūxīn=careless
泼|pō|to splash|活泼=huópo=lively, outgoing
积|jī|to build up|积极=jījí=positive, keen
懒|lǎn|lazy|懒=lǎn=lazy
虎|hǔ|tiger|老虎=lǎohǔ=tiger
貌|mào|looks|礼貌=lǐmào=polite
耐|nài|to endure|耐心=nàixīn=patience
脾|pí|spleen; temper|脾气=píqi=temper`],
    ['HSK 4', 'Personality 2', `
缺|quē|to lack|缺点=quēdiǎn=weak point
性|xìng|nature; sex|性格=xìnggé=personality
严|yán|strict|严格=yángé=strict
勇|yǒng|brave|勇敢=yǒnggǎn=brave
敢|gǎn|to dare|不敢=bù gǎn=not dare
秀|xiù|elegant; excellent|优秀=yōuxiù=excellent, outstanding
管|guǎn|tube; to manage|不管=bùguǎn=no matter
功|gōng|merit|成功=chénggōng=success`],
    ['HSK 4', 'Finding a job', `
负|fù|to bear|负责=fùzé=to be in charge
责|zé|duty|责任=zérèn=responsibility
具|jù|tool|工具=gōngjù=tool
技|jì|skill|技术=jìshù=technology, skill
术|shù|art, skill|艺术=yìshù=art
奖|jiǎng|prize|奖金=jiǎngjīn=bonus
验|yàn|to test|经验=jīngyàn=experience
竞|jìng|to compete|竞争=jìngzhēng=competition`],
    ['HSK 4', 'Finding a job 2', `
争|zhēng|to compete|竞争=jìngzhēng=competition
任|rèn|to appoint; any|任务=rènwu=task
申|shēn|to state|申请=shēnqǐng=to apply
败|bài|to be defeated|失败=shībài=failure
傅|fù|teacher, master|师傅=shīfu=master (craftsman); driver
收|shōu|to receive|收到=shōu dào=to receive
售|shòu|to sell|售货员=shòuhuòyuán=shop assistant
货|huò|goods|售货员=shòuhuòyuán=shop assistant`],
    ['HSK 4', 'Finding a job 3', `
招|zhāo|to beckon; to recruit|我们在招聘=wǒmen zài zhāopìn=we're hiring
聘|pìn|to hire|招聘=zhāopìn=to recruit
职|zhí|job, post|职业=zhíyè=profession
专|zhuān|special|专业=zhuānyè=major, speciality
赚|zhuàn|to earn|赚钱=zhuàn qián=to earn money
毕|bì|to finish|毕业=bìyè=to graduate
标|biāo|mark|标准=biāozhǔn=standard
博|bó|broad; learned|博士=bóshì=doctorate, PhD`],
    ['HSK 4', 'Studying abroad', `
士|shì|scholar|博士=bóshì=doctorate, PhD
案|àn|case; table|答案=dá'àn=answer
翻|fān|to turn over|翻译=fānyì=to translate
译|yì|to translate|翻译=fānyì=to translate
合|hé|to join; to fit|合适=héshì=suitable
杂|zá|mixed|杂志=zázhì=magazine
础|chǔ|foundation stone|基础=jīchǔ=foundation
授|shòu|to teach; to give|教授=jiàoshòu=professor`],
    ['HSK 4', 'Studying abroad 2', `
究|jiū|to look into|研究生=yánjiūshēng=postgraduate
科|kē|subject; department|科学=kēxué=science
利|lì|benefit; sharp|顺利=shùnlì=smooth
留|liú|to stay; to keep|留学=liúxué=to study abroad
篇|piān|(for articles)|一篇文章=yì piān wénzhāng=an article
硕|shuò|large|硕士=shuòshì=master's degree
填|tián|to fill in|填空=tiánkòng=fill in the blanks
章|zhāng|chapter|文章=wénzhāng=article, essay`],
    ['HSK 4', 'Studying abroad 3', `
研|yán|to research|研究生=yánjiūshēng=postgraduate student
页|yè|page|第十页=dì shí yè=page ten
言|yán|speech|语言=yǔyán=language
阅|yuè|to read|阅读=yuèdú=reading
志|zhì|will; record|杂志=zázhì=magazine
达|dá|to reach|表达=biǎodá=to express
概|gài|general|大概=dàgài=probably
约|yuē|to arrange; about|约会=yuēhuì=date`],
    ['HSK 4', 'Opinions and discussion', `
断|duàn|to break|判断=pànduàn=to judge
反|fǎn|opposite|反对=fǎnduì=to oppose
映|yìng|to reflect|反映=fǎnyìng=to reflect, to report
估|gū|to estimate|估计=gūjì=to reckon
计|jì|to count; to plan|计划=jìhuà=plan
怀|huái|bosom; to keep in mind|怀疑=huáiyí=to doubt
疑|yí|to doubt|怀疑=huáiyí=to doubt
释|shì|to explain|解释=jiěshì=to explain`],
    ['HSK 4', 'Opinions and discussion 2', `
虑|lǜ|to think over|考虑=kǎolǜ=to consider
肯|kěn|willing|肯定=kěndìng=definitely
恐|kǒng|fear|恐怕=kǒngpà=I'm afraid
判|pàn|to judge|判断=pànduàn=to judge
量|liàng|amount · also liáng, to measure|质量=zhìliàng=quality
谈|tán|to talk|我们谈谈=wǒmen tántan=let's talk about it
论|lùn|to discuss|讨论=tǎolùn=to discuss
许|xǔ|to allow; maybe|也许=yěxǔ=maybe`],
    ['HSK 4', 'Opinions and discussion 3', `
支|zhī|to support; (for pens, songs)|支持=zhīchí=to support
按|àn|to press; according to|按时=ànshí=on time
括|kuò|to include|包括=bāokuò=including
并|bìng|and; side by side|并且=bìngqiě=and also
仅|jǐn|only|不仅=bùjǐn=not only
底|dǐ|bottom|到底=dàodǐ=what exactly?
否|fǒu|no, not|否则=fǒuzé=otherwise
则|zé|rule; then|否则=fǒuzé=otherwise`],
    ['HSK 4', 'Linking ideas: although, no matter, since', `
划|huà|to plan · also huá, to row|计划=jìhuà=plan
既|jì|since|既然=jìrán=since
尽|jǐn|as much as possible · also jìn, to the end|尽管=jǐnguǎn=although
竟|jìng|unexpectedly|竟然=jìngrán=unexpectedly
例|lì|example|例如=lìrú=for example
连|lián|to connect; even|连他都知道=lián tā dōu zhīdao=even he knows
另|lìng|other|另外=lìngwài=besides
却|què|but, yet|却=què=but, yet`],
    ['HSK 4', 'Linking ideas: although, no matter, since 2', `
甚|shèn|very|甚至=shènzhì=even
至|zhì|to; until|至少=zhìshǎo=at least
此|cǐ|this|因此=yīncǐ=therefore
尤|yóu|especially|尤其=yóuqí=especially
由|yóu|from; by|由于=yóuyú=due to
全|quán|whole|完全=wánquán=completely
忽|hū|suddenly|忽然=hūrán=suddenly
互|hù|mutual|互相=hùxiāng=each other`],
    ['HSK 4', 'Time words: on time, in advance, suddenly', `
及|jí|to reach; in time|及时=jíshí=in time
偶|ǒu|by chance|偶尔=ǒu'ěr=occasionally
尔|ěr|you (old word)|偶尔=ǒu'ěr=occasionally
仍|réng|still|仍然=réngrán=still
稍|shāo|slightly|稍微=shāowēi=a little
顺|shùn|smooth; along|顺便=shùnbiàn=by the way
挺|tǐng|quite; straight|挺好=tǐng hǎo=pretty good
永|yǒng|forever|永远=yǒngyuǎn=forever`],
    ['HSK 4', 'Time words: on time, in advance, suddenly 2', `
原|yuán|original|原来=yuánlái=so it was…
暂|zàn|for now|暂时=zànshí=for now
逐|zhú|to chase; one by one|逐渐=zhújiàn=gradually
渐|jiàn|gradually|逐渐=zhújiàn=gradually
观|guān|to look at|参观=cānguān=to visit (a place)
导|dǎo|to guide|导游=dǎoyóu=tour guide
处|chù|place · also chǔ, to deal with|到处=dàochù=everywhere
址|zhǐ|site|地址=dìzhǐ=address`],
    ['HSK 4', 'Sightseeing and getting there', `
堵|dǔ|to block|堵车=dǔchē=traffic jam
围|wéi|to surround|周围=zhōuwéi=around
访|fǎng|to visit|访问=fǎngwèn=to visit
景|jǐng|view|风景=fēngjǐng=scenery
际|jì|border; between|国际=guójì=international
洋|yáng|ocean; foreign|海洋=hǎiyáng=ocean
距|jù|distance|距离=jùlí=distance
桥|qiáo|bridge|大桥=dà qiáo=big bridge`],
    ['HSK 4', 'Sightseeing and getting there 2', `
森|sēn|forest|森林=sēnlín=forest
林|lín|woods|森林=sēnlín=forest
趟|tàng|(for trips)|一趟=yí tàng=a trip, one time (there and back)
亚|yà|Asia; second|亚洲=Yàzhōu=Asia
洲|zhōu|continent|亚洲=Yàzhōu=Asia
江|jiāng|river|长江=Cháng Jiāng=the Yangtze River
著|zhù|famous; to write|著名=zhùmíng=famous
座|zuò|seat; (for mountains, buildings)|座位=zuòwèi=seat`],
    ['HSK 4', 'Prices, saving and wasting', `
倍|bèi|times (×)|两倍=liǎng bèi=twice as much
折|zhé|to fold; discount|打折=dǎzhé=discount
之|zhī|of (formal)|之一=zhī yī=one of…
份|fèn|portion; copy|一份=yí fèn=a portion, a copy
富|fù|rich|丰富=fēngfù=rich, plentiful
购|gòu|to buy|购物=gòuwù=shopping
够|gòu|enough|不够=bú gòu=not enough
盒|hé|box|盒子=hézi=box`],
    ['HSK 4', 'Prices, saving and wasting 2', `
价|jià|price|价格=jiàgé=price
浪|làng|wave|浪费=làngfèi=to waste
费|fèi|fee; to spend|免费=miǎnfèi=free
免|miǎn|to spare; free|免费=miǎnfèi=free
民|mín|people|人民=rénmín=the people
穷|qióng|poor|穷=qióng=poor
币|bì|currency|人民币=rénmínbì=renminbi
省|shěng|to save; province|省钱=shěng qián=to save money`],
    ['HSK 4', 'Prices, saving and wasting 3', `
剩|shèng|to be left over|剩下=shèngxia=left over
塑|sù|to mould; plastic|塑料袋=sùliàodài=plastic bag
袜|wà|sock|袜子=wàzi=socks
膏|gāo|paste|牙膏=yágāo=toothpaste
亿|yì|hundred million|一亿=yí yì=a hundred million
质|zhì|quality; matter|质量=zhìliàng=quality
尝|cháng|to taste|尝尝=chángchang=have a taste
刀|dāo|knife|刀=dāo=knife`],
    ['HSK 4', 'Taste and cooking', `
顿|dùn|(for meals); to pause|一顿饭=yí dùn fàn=a meal
巧|qiǎo|clever; by chance|巧克力=qiǎokèlì=chocolate
克|kè|gram; to overcome|巧克力=qiǎokèlì=chocolate
深|shēn|deep|很深=hěn shēn=very deep
食|shí|food|食品=shípǐn=food, foodstuff
品|pǐn|product|食品=shípǐn=food, foodstuff
酸|suān|sour|酸=suān=sour
味|wèi|taste|味道=wèidao=taste`],
    ['HSK 4', 'Taste and cooking 2', `
柿|shì|persimmon|西红柿=xīhóngshì=tomato
咸|xián|salty|太咸了=tài xián le=too salty
盐|yán|salt|盐=yán=salt
针|zhēn|needle; injection|打针=dǎzhēn=to have an injection
汗|hàn|sweat|我出汗了=wǒ chū hàn le=I'm sweating
减|jiǎn|to reduce|减肥=jiǎnféi=to lose weight
肥|féi|fat|减肥=jiǎnféi=to lose weight
精|jīng|essence; spirit|精彩=jīngcǎi=wonderful`],
    ['HSK 4', 'Health and safety', `
察|chá|to examine|警察=jǐngchá=police
梦|mèng|dream|做梦=zuò mèng=to dream
皮|pí|skin|皮肤=pífū=skin
肤|fū|skin|皮肤=pífū=skin
散|sàn|to scatter|散步=sànbù=to take a walk
死|sǐ|to die|死=sǐ=to die
醒|xǐng|to wake up|我醒了=wǒ xǐng le=I woke up
危|wēi|danger|危险=wēixiǎn=dangerous`],
    ['HSK 4', 'Health and safety 2', `
险|xiǎn|danger|危险=wēixiǎn=dangerous
血|xuè|blood|血=xuè=blood
暗|àn|dark|暗=àn=dark
擦|cā|to wipe|擦桌子=cā zhuōzi=wipe the table
窗|chuāng|window|窗户=chuānghu=window
户|hù|door; household|窗户=chuānghu=window
掉|diào|to fall; (away)|扔掉=rēng diào=throw it away
挂|guà|to hang|挂起来=guà qǐlai=hang it up`],
    ['HSK 4', 'Housework and things at home', `
光|guāng|light|阳光=yángguāng=sunshine
厚|hòu|thick|很厚=hěn hòu=thick
宽|kuān|wide|很宽=hěn kuān=wide
垃|lā|(in "rubbish")|垃圾=lājī=rubbish
圾|jī|(in "rubbish")|垃圾=lājī=rubbish
桶|tǒng|bucket, bin|垃圾桶=lājītǒng=rubbish bin
乱|luàn|messy|太乱了=tài luàn le=it's a mess
弄|nòng|to do, to handle|谁弄的=shéi nòng de=who did this?`],
    ['HSK 4', 'Housework and things at home 2', `
墙|qiáng|wall|墙上=qiáng shang=on the wall
敲|qiāo|to knock|敲门=qiāo mén=knock on the door
扔|rēng|to throw|扔掉=rēng diào=throw it away
拾|shí|to pick up|收拾=shōushi=to tidy up
台|tái|platform; (for machines)|一台电视=yì tái diànshì=a TV (set)
硬|yìng|hard|很硬=hěn yìng=hard
圆|yuán|round|圆=yuán=round
脏|zāng|dirty · also zàng, organ|脏=zāng=dirty`],
    ['HSK 4', 'Housework and things at home 3', `
窄|zhǎi|narrow|很窄=hěn zhǎi=narrow
整|zhěng|whole; neat|整理=zhěnglǐ=to sort out
齐|qí|even, neat|整齐=zhěngqí=neat
燥|zào|dry|干燥=gānzào=dry
猴|hóu|monkey|猴子=hóuzi=monkey
棵|kē|(for trees)|一棵树=yì kē shù=a tree
凉|liáng|cool|凉快=liángkuai=cool
暖|nuǎn|warm|暖和=nuǎnhuo=warm`],
    ['HSK 4', 'Climate, plants and animals', `
群|qún|group, crowd|一群人=yì qún rén=a group of people
狮|shī|lion|狮子=shīzi=lion
湿|shī|wet|湿润=shīrùn=humid, moist
润|rùn|moist|湿润=shīrùn=humid, moist
温|wēn|warm|温度=wēndù=temperature
污|wū|dirty|污染=wūrǎn=pollution
染|rǎn|to dye; to catch|污染=wūrǎn=pollution
叶|yè|leaf|叶子=yèzi=leaf`],
    ['HSK 4', 'Climate, plants and animals 2', `
植|zhí|to plant|植物=zhíwù=plant
传|chuán|to pass on|传真=chuánzhēn=fax
印|yìn|to print; mark|打印=dǎyìn=to print
代|dài|era; to replace|现代=xiàndài=modern
展|zhǎn|to unfold|发展=fāzhǎn=development
广|guǎng|wide|广告=guǎnggào=advert
播|bō|to broadcast|广播=guǎngbō=broadcast
降|jiàng|to fall|降低=jiàngdī=to lower`],
    ['HSK 4', 'Society and the news', `
低|dī|low|降低=jiàngdī=to lower
剧|jù|play, drama|京剧=jīngjù=Beijing opera
济|jì|to help|经济=jīngjì=economy
扩|kuò|to expand|扩大=kuòdà=to expand
族|zú|clan; ethnic group|民族=mínzú=ethnic group
农|nóng|farming|农村=nóngcūn=countryside
村|cūn|village|农村=nóngcūn=countryside
社|shè|society|社会=shèhuì=society`],
    ['HSK 4', 'Society and the news 2', `
纪|jì|period; record|世纪=shìjì=century
制|zhì|to make; system|制造=zhìzào=to make
艺|yì|art; skill|艺术=yìshù=art
增|zēng|to increase|增加=zēngjiā=to increase
造|zào|to make|制造=zhìzào=to make
组|zǔ|group|组织=zǔzhī=organisation
织|zhī|to weave|组织=zǔzhī=organisation
抱|bào|to hug|抱一下=bào yíxià=give me a hug`],
    ['HSK 4', 'Friends, family and manners', `
歉|qiàn|apology|道歉=dàoqiàn=to apologise
扰|rǎo|to disturb|打扰=dǎrǎo=to disturb
童|tóng|child|儿童=értóng=children
父|fù|father|父亲=fùqīn=father
亲|qīn|relative; dear|母亲=mǔqīn=mother
鼓|gǔ|drum; to encourage|鼓励=gǔlì=to encourage
掌|zhǎng|palm|鼓掌=gǔzhǎng=to applaud
漫|màn|overflowing|浪漫=làngmàn=romantic`],
    ['HSK 4', 'Friends, family and manners 2', `
俩|liǎ|two (people)|我们俩=wǒmen liǎ=the two of us
母|mǔ|mother|母亲=mǔqīn=mother
龄|líng|age|年龄=niánlíng=age
陪|péi|to keep company|我陪你去=wǒ péi nǐ qù=I'll go with you
戚|qī|relative|亲戚=qīnqi=relatives
孙|sūn|grandchild|孙子=sūnzi=grandson
握|wò|to grip|握手=wòshǒu=to shake hands
邀|yāo|to invite|邀请=yāoqǐng=to invite`],
    ['HSK 4', 'Friends, family and manners 3', `
谊|yì|friendship|友谊=yǒuyì=friendship
谅|liàng|to forgive|原谅=yuánliàng=to forgive
咱|zán|we (you and I)|咱们=zánmen=we
贺|hè|to congratulate|祝贺=zhùhè=congratulations
尊|zūn|to respect|尊重=zūnzhòng=to respect
暑|shǔ|summer heat|暑假=shǔjià=summer holidays
众|zhòng|crowd|观众=guānzhòng=audience
寒|hán|cold|寒假=hánjià=winter holidays`],
    ['HSK 4', 'Events, shows and sport', `
集|jí|to gather|集合=jíhé=to gather
彩|cǎi|colour|精彩=jīngcǎi=wonderful
乒|pīng|(in "ping-pong")|乒乓球=pīngpāngqiú=table tennis
乓|pāng|(in "ping-pong")|乒乓球=pīngpāngqiú=table tennis
闹|nào|noisy|热闹=rènao=lively
引|yǐn|to lead; to pull|吸引=xīyǐn=to attract
效|xiào|effect|效果=xiàoguǒ=effect, result
演|yǎn|to perform|演员=yǎnyuán=actor`],
    ['HSK 4', 'Events, shows and sport 2', `
象|xiàng|elephant; image|印象=yìnxiàng=impression
羽|yǔ|feather|羽毛球=yǔmáoqiú=badminton
排|pái|row; to line up|排队=páiduì=to queue
扬|yáng|to raise|表扬=biǎoyáng=to praise
弃|qì|to throw away|放弃=fàngqì=to give up
符|fú|symbol; to match|符合=fúhé=to meet (the requirements)
励|lì|to encourage|鼓励=gǔlì=to encourage
键|jiàn|key (on a keyboard)|关键=guānjiàn=the key`],
    ['HSK 4', 'Problems, rules and decisions', `
规|guī|rule|规定=guīdìng=rule
适|shì|suitable|适合=shìhé=to suit
获|huò|to get|获得=huòdé=to win, to obtain
继|jì|to continue|继续=jìxù=to continue
坚|jiān|firm|坚持=jiānchí=to keep at it
拒|jù|to refuse|拒绝=jùjué=to refuse
绝|jué|to cut off; absolutely|拒绝=jùjué=to refuse
批|pī|to criticise; batch|批评=pīpíng=to criticise`],
    ['HSK 4', 'Problems, rules and decisions 2', `
评|píng|to judge|批评=pīpíng=to criticise
供|gōng|to supply|提供=tígōng=to provide
限|xiàn|limit|限制=xiànzhì=limit
允|yǔn|to allow|允许=yǔnxǔ=to allow
值|zhí|value|值得=zhíde=it's worth it
部|bù|part; department|部分=bùfen=part
范|fàn|model; range|范围=fànwéi=range, scope
丰|fēng|abundant|丰富=fēngfù=rich, plentiful`],
    ['HSK 4', 'Describing things exactly', `
内|nèi|inside|内容=nèiróng=content
列|liè|row; to list|排列=páiliè=to arrange in order
区|qū|area|有什么区别=yǒu shénme qūbié=what's the difference?
何|hé|what (formal)|任何=rènhé=any
序|xù|order|顺序=shùnxù=order, sequence
详|xiáng|detailed|详细=xiángxì=detailed
细|xì|thin; fine|仔细=zǐxì=careful
切|qiè|all · also qiē, to cut|一切=yíqiè=everything`],
    ['HSK 4', 'Describing things exactly 2', `
式|shì|style|正式=zhèngshì=formal
仔|zǐ|careful; young|仔细=zǐxì=careful
速|sù|fast|速度=sùdù=speed
态|tài|attitude; state|态度=tàidu=attitude
与|yǔ|and, with|与=yǔ=and, with (formal)
猜|cāi|to guess|你猜=nǐ cāi=guess!
吵|chǎo|noisy; to argue|吵架=chǎojià=to quarrel
扮|bàn|to dress up as|打扮=dǎban=to dress up`],
    ['HSK 4', 'Everyday actions', `
弹|tán|to play (piano, guitar) · also dàn, bullet|弹钢琴=tán gāngqín=to play (an instrument)
忆|yì|to remember|回忆=huíyì=memories
拉|lā|to pull|拉=lā=to pull
骗|piàn|to cheat|别骗我=bié piàn wǒ=don't lie to me
抬|tái|to lift|抬=tái=to lift
脱|tuō|to take off|脱鞋=tuō xié=take off your shoes
呀|ya|(like 啊)|呀=ya=oh!
指|zhǐ|finger; to point|手指=shǒuzhǐ=finger`],
    ['HSK 4', 'Everyday actions 2', `
撞|zhuàng|to bump|撞=zhuàng=to bump into
材|cái|material|材料=cáiliào=materials, documents
替|tì|to replace; for|代替=dàitì=to replace
各|gè|each|各个国家=gè ge guójiā=every country
怜|lián|to pity|可怜=kělián=pitiful
丽|lì|beautiful|美丽=měilì=beautiful
悉|xī|to know|熟悉=shúxī=familiar
养|yǎng|to raise|养成习惯=yǎngchéng xíguàn=to form a habit`],
    ['HSK 5', 'Money and bargaining', `
付|fù|to pay|付款=fùkuǎn=to pay
惠|huì|benefit, discount|有优惠吗=yǒu yōuhuì ma=is there a discount?
充|chōng|to fill, to supply|充分=chōngfèn=full, ample
登|dēng|to climb; to record|登记=dēngjì=to register
延|yán|to defer, to delay|延长=yáncháng=to extend
线|xiàn|line, thread|占线=zhànxiàn=the line is busy
拐|guǎi|to turn; to kidnap|拐弯=guǎiwān=to turn a corner
迷|mí|to be lost; fan|球迷=qiúmí=(sports) fan`],
    ['HSK 5', 'Places', `
派|pài|clique, faction|派出所=pàichūsuǒ=police station
含|hán|to contain|包含=bāohán=to contain
存|cún|to keep, to save|保存=bǎocún=to save, to keep
餐|cān|to eat, to dine|餐厅=cāntīng=restaurant, dining hall
退|tuì|to retreat, to step back|退休=tuìxiū=to retire
订|dìng|to book, to order|预订=yùdìng=to book
素|sù|plain|因素=yīnsù=factor
荐|jiàn|to recommend|推荐=tuījiàn=to recommend`],
    ['HSK 5', 'Chinese dishes', `
炒|chǎo|to stir-fry|炒饭=chǎofàn=fried rice
丁|dīng|small cube; (a surname)|宫保鸡丁=gōngbǎo jīdīng=kung pao chicken
豆|dòu|beans, peas|豆腐=dòufu=tofu
腐|fu|(in "tofu"); to rot|豆腐=dòufu=tofu
锅|guō|cooking-pot, saucepan|火锅=huǒguō=hotpot
蔬|shū|vegetables, greens|蔬菜=shūcài=vegetables
尺|chǐ|ruler, tape-measure|尺子=chǐzi=ruler
鞋|xié|shoes, footwear in general|皮鞋=píxié=leather shoes`],
    ['HSK 5', 'Reactions', `
糟|zāo|messy, bad|糟糕=zāogāo=oh no!
敏|mǐn|quick, sharp|我对…过敏=wǒ duì… guòmǐn=I'm allergic to…
救|jiù|aid, help|救命=jiùmìng=help!
财|cái|riches, wealth|财产=cáichǎn=property
拜|bài|to bow, to salute|礼拜天=lǐbàitiān=Sunday
兄|xiōng|elder brother|兄弟=xiōngdì=brothers
待|dài|to treat; to wait|期待=qīdài=to look forward to
谓|wèi|to call, to say|所谓=suǒwèi=so-called`],
    ['HSK 5', 'The body and the doctor', `
背|bèi|back; to memorize · also bēi, to carry|背=bèi=back
嗓|sǎng|throat|嗓子=sǎngzi=throat
晕|yūn|dizzy, faint|我头晕=wǒ tóu yūn=I'm dizzy
厅|tīng|hall, central room|客厅=kètīng=living room
递|dì|to deliver, to hand over|传递=chuándì=to pass on
寓|yù|residence, lodge|公寓=gōngyù=apartment
卧|wò|to crouch|卧室=wòshì=bedroom
骂|mà|to accuse, to blame|骂=mà=to scold`],
    ['HSK 5', 'Things that happened to you: 被', `
偷|tōu|to steal|小偷=xiǎotōu=thief
频|pín|frequency|频道=píndào=channel
载|zài|to carry · also zǎi, to record|下载=xiàzài=to download
钢|gāng|steel|钢铁=gāngtiě=steel
慰|wèi|to calm, to comfort|安慰=ānwèi=to comfort
悲|bēi|sorrow, sadness|悲观=bēiguān=pessimistic
惭|cán|ashamed, humiliated|惭愧=cánkuì=ashamed
愧|kuì|ashamed, regretful|惭愧=cánkuì=ashamed`],
    ['HSK 5', 'Feelings, deeper', `
操|cāo|to exercise; to manage|操场=cāochǎng=sports ground
愁|chóu|anxious, worried|发愁=fāchóu=to worry
荣|róng|glory, honor|荣幸=róngxìng=honoured
愤|fèn|anger, indignation|愤怒=fènnù=angry
怒|nù|anger, passion|愤怒=fènnù=angry
疯|fēng|crazy, insane|疯狂=fēngkuáng=crazy
狂|kuáng|insane, mad|疯狂=fēngkuáng=crazy
念|niàn|to think of, to recall|念=niàn=to read aloud`],
    ['HSK 5', 'Feelings, deeper 2', `
豪|háo|brave, heroic|自豪=zìháo=proud
恨|hèn|to dislike, to hate|恨=hèn=to hate
慌|huāng|frantic, nervous|慌张=huāngzhāng=flustered
灰|huī|ash; grey|灰=huī=grey; ash
寂|jì|still, silent|寂寞=jìmò=lonely
寞|mò|silent, still|寂寞=jìmò=lonely
怖|bù|frightened, terrified|恐怖=kǒngbù=terrifying
盼|pàn|to look forward to|盼望=pànwàng=to look forward to`],
    ['HSK 5', 'Feelings, deeper 3', `
绪|xù|mental state|情绪=qíngxù=mood
忍|rěn|to endure, to bear|忍不住=rěnbuzhù=can't help (doing)
舍|shè|house · also shě, to give up|宿舍=sùshè=dormitory
痛|tòng|ache, pain|痛苦=tòngkǔ=pain; painful
委|wěi|to entrust|委屈=wěiqu=to feel wronged
屈|qū|to bend; wronged|委屈=wěiqu=to feel wronged
奈|nài|(in "helpless")|无奈=wúnài=helpless
吓|xià|to scare|吓了一跳=xià le yí tiào=gave me a fright`],
    ['HSK 5', 'Feelings, deeper 4', `
遗|yí|to leave behind|遗憾=yíhàn=a pity
憾|hàn|regret, remorse|遗憾=yíhàn=pity, regret
犹|yóu|still; as if|犹豫=yóuyù=to hesitate
豫|yù|hesitant|犹豫=yóuyù=to hesitate
恳|kěn|sincere, earnest|诚恳=chéngkěn=sincere
纯|chún|pure, clean|单纯=dānchún=simple, pure
胆|dǎn|courage; gall bladder|胆小=dǎnxiǎo=timid
鬼|guǐ|ghost|胆小鬼=dǎnxiǎoguǐ=coward`],
    ['HSK 5', 'Character and behaviour', `
善|shàn|good, virtuous|善良=shànliáng=kind-hearted
乖|guāi|obedient, well-behaved|乖=guāi=good, well-behaved
糊|hú|paste; muddled|糊涂=hútu=muddled
涂|tú|to smear|糊涂=hútu=muddled
率|shuài|frank; to lead · also lǜ, rate|坦率=tǎnshuài=frank
强|qiáng|strong · also qiǎng, to force|坚强=jiānqiáng=strong (inside)
狡|jiǎo|cunning, deceitful|狡猾=jiǎohuá=cunning
猾|huá|crafty, cunning|狡猾=jiǎohuá=cunning`],
    ['HSK 5', 'Character and behaviour 2', `
谨|jǐn|prudent, cautious|谨慎=jǐnshèn=careful
慎|shèn|cautious, prudent|谨慎=jǐnshèn=careful
敬|jìng|to respect, to honor|尊敬=zūnjìng=to respect
劳|láo|to labor, to toil|勤劳=qínláo=hard-working
良|liáng|good, virtuous|善良=shànliáng=kind-hearted
灵|líng|quick; spirit|灵活=línghuó=flexible
魅|mèi|magic, enchantment|魅力=mèilì=charm
佩|pèi|to admire; to wear|佩服=pèifu=to admire`],
    ['HSK 5', 'Character and behaviour 3', `
谦|qiān|humble, modest|谦虚=qiānxū=modest
虚|xū|empty; modest|谦虚=qiānxū=modest
勤|qín|industrious, diligent|勤奋=qínfèn=diligent
傻|shǎ|foolish, silly|傻=shǎ=silly
私|sī|personal, private|自私=zìsī=selfish
坦|tǎn|flat; frank|坦率=tǎnshuài=frank
贴|tiē|to stick; close|体贴=tǐtiē=caring
柔|róu|soft, supple|温柔=wēnróu=gentle`],
    ['HSK 5', 'Character and behaviour 4', `
孝|xiào|filial piety, obedience|孝顺=xiàoshùn=good to your parents
肃|sù|serious|严肃=yánsù=serious
毒|dú|poison|病毒=bìngdú=virus
脖|bó|neck|脖子=bózi=neck
残|cán|damaged|残疾=cánjí=disabled
疾|jí|sickness, illness|残疾=cánjí=disabled
厕|cè|toilet, washroom|厕所=cèsuǒ=toilet
呼|hū|to breathe, to exhale|呼吸=hūxī=to breathe`],
    ['HSK 5', 'Body and health', `
膀|bǎng|shoulder, upper arm|肩膀=jiānbǎng=shoulder
喷|pēn|to blow, to puff|打喷嚏=dǎpēntì=to sneeze
嚏|tì|to sneeze|打喷嚏=dǎpēntì=to sneeze
肺|fèi|lungs|肺=fèi=lung
胳|gē|arms|胳膊=gēbo=arm
膊|bo|(in "arm")|胳膊=gēbo=arm
骨|gǔ|bone|骨头=gǔtou=bone
胡|hú|reckless; beard|胡说=húshuō=nonsense!`],
    ['HSK 5', 'Body and health 2', `
肌|jī|muscle|肌肉=jīròu=muscle
肩|jiān|shoulders|肩膀=jiānbǎng=shoulder
营|yíng|camp; to run|营养=yíngyǎng=nutrition
眉|méi|eyebrows|眉毛=méimao=eyebrows
苗|miáo|sprout|苗条=miáotiao=slim
疲|pí|weak, tired|疲劳=píláo=tired
舌|shé|tongue|舌头=shétou=tongue
眠|mián|sleep|失眠=shīmián=insomnia`],
    ['HSK 5', 'Body and health 3', `
寿|shòu|long life|寿命=shòumìng=lifespan
拳|quán|fist|太极拳=tàijíquán=tai chi
治|zhì|to treat, to cure; to govern|治疗=zhìliáo=treatment
卫|wèi|to guard, to protect|卫生间=wèishēngjiān=bathroom
胃|wèi|stomach|胃=wèi=stomach
胸|xiōng|breast, bosom|胸=xiōng=chest
痒|yǎng|to itch|痒=yǎng=itchy
腰|yāo|waist, lower back|腰=yāo=waist, lower back`],
    ['HSK 5', 'Body and health 4', `
防|fáng|to protect, to defend|预防=yùfáng=to prevent
诊|zhěn|to diagnose|诊断=zhěnduàn=diagnosis
疗|liáo|to treat|治疗=zhìliáo=treatment
装|zhuāng|to pack; to install; clothes|装=zhuāng=to pack; to install; to pretend
摆|bǎi|to arrange, to display|摆=bǎi=to put, to set out
叉|chā|fork|叉子=chāzi=fork
插|chā|to insert, to stick in|插=chā=to insert, to plug in
拆|chāi|to break open, to split up|拆=chāi=to take apart, to tear open`],
    ['HSK 5', 'At home', `
架|jià|frame, rack|书架=shūjià=bookshelf
库|kù|storehouse|车库=chēkù=garage
屉|ti|(in "drawer")|抽屉=chōuti=drawer
帘|lián|curtain|窗帘=chuānglián=curtain
毯|tǎn|rug, carpet|地毯=dìtǎn=carpet
皂|zào|soap|肥皂=féizào=soap
隔|gé|to separate, to partition|隔壁=gébì=next door
壁|bì|partition, wall|隔壁=gébì=next door`],
    ['HSK 5', 'At home 2', `
壶|hú|jar, pot|壶=hú=kettle, pot
夹|jiā|to pinch; clip|夹子=jiāzi=clip
捡|jiǎn|to pick up, to gather|捡=jiǎn=to pick up
剪|jiǎn|scissors|剪刀=jiǎndāo=scissors
浇|jiāo|to spray, to sprinkle|浇=jiāo=to water (plants)
胶|jiāo|glue, gum|胶水=jiāoshuǐ=glue
盆|pén|basin, bowl|盆=pén=basin, pot
扇|shàn|fan|扇子=shànzi=fan (hand-held)`],
    ['HSK 5', 'At home 3', `
勺|sháo|spoon, ladle|勺子=sháozi=spoon
绳|shéng|string, rope|绳子=shéngzi=rope
梳|shū|brush, comb|梳子=shūzi=comb
锁|suǒ|lock, padlock|锁=suǒ=lock; to lock
屋|wū|room, house|屋子=wūzi=room
橡|xiàng|rubber; oak|橡皮=xiàngpí=eraser
枕|zhěn|pillow|枕头=zhěntou=pillow
饰|shì|to decorate|装饰=zhuāngshì=decoration`],
    ['HSK 5', 'Cooking and food', `
醋|cù|vinegar|醋=cù=vinegar
淡|dàn|light, weak (taste)|淡=dàn=light, weak (taste, colour)
滴|dī|to drip|滴=dī=a drop; to drip
冻|dòng|to freeze|冻=dòng=to freeze
罐|guàn|jar, jug|罐头=guàntou=tin, can
柴|chái|firewood|火柴=huǒchái=match
煎|jiān|to fry in fat or oil|煎=jiān=to fry
酱|jiàng|sauce, paste|酱油=jiàngyóu=soy sauce`],
    ['HSK 5', 'Cooking and food 2', `
桔|jú|orange, tangerine|桔子=júzi=tangerine
烤|kǎo|to bake, to cook|烤鸭=kǎoyā=roast duck
鸭|yā|duck|烤鸭=kǎoyā=roast duck
颗|kē|(for small round things)|颗=kē=(for small round things)
矿|kuàng|mine; mineral|矿泉水=kuàngquánshuǐ=mineral water
泉|quán|spring, fountain|矿泉水=kuàngquánshuǐ=mineral water
蜡|là|wax|蜡烛=làzhú=candle
烛|zhú|candle, taper|蜡烛=làzhú=candle`],
    ['HSK 5', 'Cooking and food 3', `
椒|jiāo|pepper, spice|辣椒=làjiāo=chilli
烂|làn|overcooked, overripe|烂=làn=rotten; overcooked
梨|lí|pear|梨=lí=pear
粒|lì|grain|粒=lì=grain; (for small grains)
粮|liáng|food, grain|粮食=liángshi=grain, food
麦|mài|wheat, barley|小麦=xiǎomài=wheat
馒|mán|steamed buns|馒头=mántou=steamed bun
嫩|nèn|soft, delicate|嫩=nèn=tender`],
    ['HSK 5', 'Cooking and food 4', `
浓|nóng|strong, thick|浓=nóng=strong, thick
碎|suì|to break, to smash|碎=suì=broken (into pieces)
桃|táo|peach|桃=táo=peach
土|tǔ|earth, soil|土豆=tǔdòu=potato
炸|zhá|to deep-fry · also zhà, to explode|油炸=yóuzhá=deep-fried
玉|yù|jade|玉米=yùmǐ=corn
煮|zhǔ|to boil, to cook|煮=zhǔ=to boil
领|lǐng|to lead; collar|领导=lǐngdǎo=leader`],
    ['HSK 5', 'Shopping and services', `
产|chǎn|to produce|产品=chǎnpǐn=product
贷|dài|to borrow|贷款=dàikuǎn=loan
款|kuǎn|funds, payment|付款=fùkuǎn=to pay
牌|pái|sign; brand; card|名牌=míngpái=famous brand
罚|fá|penalty, fine|罚款=fákuǎn=fine
档|dàng|file; grade|档案=dàng'àn=file, record
柜|guì|cabinet, cupboard|柜台=guìtái=counter
汇|huì|to gather; to send money|汇率=huìlǜ=exchange rate`],
    ['HSK 5', 'Shopping and services 2', `
账|zhàng|accounts, bills|结账=jiézhàng=to pay the bill
戒|jiè|to give up (a habit); ring|戒指=jièzhi=ring
赔|péi|to compensate, to pay damages|赔偿=péicháng=compensation
偿|cháng|to repay, to recompense|赔偿=péicháng=compensation
欠|qiàn|to lack, to owe|欠=qiàn=to owe
套|tào|cover; set|套=tào=set; (for flats, suits)
税|shuì|taxes|税=shuì=tax
艳|yàn|bright, colourful|鲜艳=xiānyàn=bright`],
    ['HSK 5', 'Shopping and services 3', `
项|xiàng|item|项目=xiàngmù=project
链|liàn|chain, wire|项链=xiàngliàn=necklace
询|xún|to ask about, to inquire into|咨询=zīxún=to consult
咨|zī|to inquire, to consult|咨询=zīxún=to consult
紫|zǐ|purple, violet|紫=zǐ=purple
器|qì|device|机器=jīqì=machine
统|tǒng|to unite; system|系统=xìtǒng=system
施|shī|to carry out|设施=shèshī=facilities`],
    ['HSK 5', 'Money and business', `
厂|chǎng|factory|工厂=gōngchǎng=factory
股|gǔ|share, portion|股票=gǔpiào=shares, stock
设|shè|to set up|设备=shèbèi=equipment
属|shǔ|to belong to|金属=jīnshǔ=metal
益|yì|to profit, to benefit|利益=lìyì=interest, benefit
贸|mào|commerce, trade|贸易=màoyì=trade
煤|méi|coal|煤炭=méitàn=coal
炭|tàn|charcoal|煤炭=méitàn=coal`],
    ['HSK 5', 'Money and business 2', `
源|yuán|source|资源=zīyuán=resources
企|qǐ|to hope; enterprise|企业=qǐyè=company
投|tóu|to throw; to invest|投资=tóuzī=investment
销|xiāo|to sell|销售=xiāoshòu=sales
骤|zhòu|sudden; step|步骤=bùzhòu=step
席|xí|seat; to attend|出席=chūxí=to attend
辞|cí|words, speech|辞职=cízhí=to resign
措|cuò|to arrange|措施=cuòshī=measure`],
    ['HSK 5', 'At the office', `
余|yú|extra, the rest|其余=qíyú=the rest
雇|gù|to hire|雇佣=gùyōng=to employ
佣|yōng|to hire|雇佣=gùyōng=to employ
模|mó|model; to imitate|模仿=mófǎng=to imitate
录|lù|to record|记录=jìlù=to record; record
阶|jiē|stairs, steps|阶段=jiēduàn=stage
秘|mì|secret, mysterious|秘书=mìshū=secretary
召|zhào|to call together|召开=zhàokāi=to hold (a meeting)`],
    ['HSK 5', 'At the office 2', `
挣|zhèng|to earn · also zhēng, to struggle|挣钱=zhèng qián=to earn money
执|zhí|to hold; to carry out|执照=zhízhào=licence
裁|cái|to cut; to judge|总裁=zǒngcái=president (of a company)
辑|jí|to edit|编辑=biānjí=editor
测|cè|to measure|测验=cèyàn=test, quiz
卷|juǎn|to roll up · also juàn, volume|卷=juǎn=to roll up; roll
逻|luó|(in "logic")|逻辑=luójí=logic
谜|mí|riddle, puzzle|谜语=míyǔ=riddle`],
    ['HSK 5', 'University and learning', `
摄|shè|to take (photos)|摄影=shèyǐng=photography
诗|shī|poetry|诗=shī=poem
践|jiàn|to carry out|实践=shíjiàn=practice
宿|sù|to stay overnight|宿舍=sùshè=dormitory
纲|gāng|outline|提纲=tígāng=outline
哲|zhé|wise|哲学=zhéxué=philosophy
辩|biàn|to argue, to dispute|辩论=biànlùn=debate
赞|zàn|to praise|赞成=zànchéng=to agree with`],
    ['HSK 5', 'Ideas and arguments', `
承|chéng|to undertake, to bear|承认=chéngrèn=to admit
析|xī|to analyse|分析=fēnxī=to analyse
核|hé|core; nucleus|核心=héxīn=core
建|jiàn|to build, to erect|建议=jiànyì=suggestion; to suggest
抗|kàng|to resist|抗议=kàngyì=to protest
显|xiǎn|clear, evident|明显=míngxiǎn=obvious
劝|quàn|to recommend, to advise|劝=quàn=to advise, to urge
倡|chàng|to advocate|提倡=tíchàng=to promote`],
    ['HSK 5', 'Linking words, formal', `
亏|kuī|to lose; thanks to|幸亏=xìngkuī=luckily
凡|fán|ordinary; every|平凡=píngfán=ordinary
仿|fǎng|to imitate, to copy|仿佛=fǎngfú=as if
佛|fó|Buddha; (in "as if")|仿佛=fǎngfú=as if
宁|nìng|would rather · also níng, calm|宁可=nìngkě=would rather
似|sì|similar; to seem|似乎=sìhū=it seems
未|wèi|not yet|未来=wèilái=future
旦|dàn|dawn; day|元旦=Yuándàn=New Year's Day`],
    ['HSK 5', 'Time and order', `
傍|bàng|near (in time)|傍晚=bàngwǎn=dusk
曾|céng|once, before|曾经=céngjīng=once
立|lì|to stand; at once|立即=lìjí=immediately
初|chū|beginning, initial|最初=zuìchū=at first
古|gǔ|old, ancient|古代=gǔdài=ancient times
临|lín|to draw near, to approach|临时=línshí=temporary; at the last minute
陆|lù|land|陆地=lùdì=land
轮|lún|wheel|轮流=lúnliú=to take turns`],
    ['HSK 5', 'Time and order 2', `
依|yī|to rely on|依然=yīrán=still
旬|xún|ten-day period|中旬=zhōngxún=middle of the month
彼|bǐ|that, those|彼此=bǐcǐ=each other
匆|cōng|hastily, hurriedly|匆忙=cōngmáng=in a hurry
独|dú|alone, independent|单独=dāndú=alone
致|zhì|to send; to cause|一致=yīzhì=unanimous; consistent
赶|gǎn|to pursue, to overtake|赶紧=gǎnjǐn=hurry up
急|jí|anxious, worried|急忙=jímáng=hastily`],
    ['HSK 5', 'How it happens: adverbs', `
均|jūn|equal, even|平均=píngjūn=average
匀|yún|equal|均匀=jūnyún=even
悄|qiāo|quiet, silent|悄悄=qiāoqiāo=quietly
丝|sī|silk, fine thread|丝毫=sīháo=the slightest
毫|háo|fine hair|丝毫=sīháo=the slightest
稳|wěn|steady, stable|稳定=wěndìng=stable
迅|xùn|quick, hasty|迅速=xùnsù=rapid
敌|dí|enemy, foe|敌人=dírén=enemy`],
    ['HSK 5', 'People around us', `
姑|gū|father's sister|姑姑=gūgu=aunt (father's sister)
娘|niáng|mother; young woman|姑娘=gūniang=girl
官|guān|official, public servant|官=guān=official
华|huá|splendid; China|华裔=huáyì=ethnic Chinese
裔|yì|progeny, descendants|华裔=Huáyì=of Chinese descent
皇|huáng|royal, imperial|皇帝=huángdì=emperor
伙|huǒ|partner|伙伴=huǒbàn=partner
伴|bàn|companion, comrade|伙伴=huǒbàn=partner, companion`],
    ['HSK 5', 'People around us 2', `
嘉|jiā|excellent|嘉宾=jiābīn=guest
舅|jiù|mother's brother, uncle|舅舅=jiùjiu=uncle (mother's brother)
姥|lǎo|grandma (mother's side)|姥姥=lǎolao=grandma
青|qīng|green, blue; young|青少年=qīngshàonián=teenager
兵|bīng|soldier|士兵=shìbīng=soldier
王|wáng|king|王子=wángzǐ=prince
雄|xióng|male; heroic|英雄=yīngxióng=hero
移|yí|to shift, to move about|移民=yímín=to immigrate; immigrant`],
    ['HSK 5', 'People around us 3', `
祖|zǔ|ancestor, forefather|祖先=zǔxiān=ancestors
罪|zuì|sin, vice|罪犯=zuìfàn=criminal
犯|fàn|criminal|罪犯=zuìfàn=criminal
宝|bǎo|treasure, jewel|宝贝=bǎobèi=baby, darling; treasure
贝|bèi|shell|宝贝=bǎobèi=darling
称|chēng|to call; to weigh|称呼=chēnghu=to call, to address
沟|gōu|ditch, drain|沟通=gōutōng=to communicate
姻|yīn|relatives by marriage|婚姻=hūnyīn=marriage`],
    ['HSK 5', 'Love, marriage and getting on', `
庭|tíng|courtyard; court|家庭=jiātíng=family
乡|xiāng|country, village|家乡=jiāxiāng=hometown
嫁|jià|to marry (a man)|嫁=jià=to marry (a man)
聚|jù|to assemble, to collect|聚会=jùhuì=party, get-together
恋|liàn|love|恋爱=liànài=to be in love
矛|máo|spear, lance|矛盾=máodùn=contradiction; conflict
盾|dùn|shield|矛盾=máodùn=contradiction; conflict
娶|qǔ|to marry, to take a wife|娶=qǔ=to marry (a woman)`],
    ['HSK 5', 'Love, marriage and getting on 2', `
吻|wěn|to kiss|吻=wěn=kiss
宴|yàn|banquet, feast|宴会=yànhuì=banquet
拥|yōng|to hold; to crowd|拥抱=yōngbào=to hug
布|bù|cloth; to announce|布=bù=cloth
革|gé|to change; leather|改革=gǎigé=reform
军|jūn|army, military|军事=jūnshì=military
矩|jǔ|rule; carpenter's square|规矩=guīju=rules, manners
籍|jí|register, record|国籍=guójí=nationality`],
    ['HSK 5', 'Society and government', `
枪|qiāng|gun|枪=qiāng=gun
侵|qīn|to invade, to encroach upon|侵略=qīnlüè=invasion
略|lüè|outline; to leave out|省略=shěnglüè=to leave out
权|quán|authority, power|权力=quánlì=power
战|zhàn|war, fighting|战争=zhànzhēng=war
威|wēi|might, power|威胁=wēixié=threat
胁|xié|to threaten, to coerce|威胁=wēixié=threat
违|wéi|to violate, to disobey|违反=wéifǎn=to break (a rule)`],
    ['HSK 5', 'Society and government 2', `
武|wǔ|military|武器=wǔqì=weapon
宣|xuān|to proclaim, to declare|宣布=xuānbù=to announce
义|yì|right conduct, propriety|义务=yìwù=duty
政|zhèng|government, politics|政府=zhèngfǔ=government
策|cè|plan, policy|政策=zhèngcè=policy
府|fǔ|seat of government|政府=zhèngfǔ=government
秩|zhì|order|秩序=zhìxù=order
遵|zūn|to follow, to comply with|遵守=zūnshǒu=to obey (rules)`],
    ['HSK 5', 'Society and government 3', `
守|shǒu|to defend, to guard|遵守=zūnshǒu=to obey (rules)
岸|àn|beach, coast|岸=àn=shore, bank
虹|hóng|rainbow|彩虹=cǎihóng=rainbow
岛|dǎo|island|岛=dǎo=island
震|zhèn|shake, quake|地震=dìzhèn=earthquake
吨|dūn|ton|吨=dūn=ton
固|gù|solid, firm|固定=gùdìng=fixed
雷|léi|thunder|雷=léi=thunder`],
    ['HSK 5', 'Nature and the environment', `
厘|lí|one hundredth; centi-|厘米=límǐ=centimetre
秒|miǎo|second (of time)|秒=miǎo=second (of time)
木|mù|wood|木头=mùtou=wood
氛|fēn|atmosphere|气氛=qìfēn=atmosphere
燃|rán|to ignite, to burn|燃烧=ránshāo=to burn
融|róng|to melt, to fuse|融化=rónghuà=to melt
漠|mò|desert|沙漠=shāmò=desert
滩|tān|beach|沙滩=shātān=beach`],
    ['HSK 5', 'Nature and the environment 2', `
闪|shǎn|flash, lightning|闪电=shǎndiàn=lightning
石|shí|stone, rock|石头=shítou=stone
田|tián|field, farm|田野=tiányě=fields
野|yě|field, open country|田野=tiányě=fields
透|tòu|to pierce, to penetrate|透明=tòumíng=transparent
雾|wù|fog, mist|雾=wù=fog
灭|miè|to extinguish|消灭=xiāomiè=to wipe out
液|yè|fluid, liquid|液体=yètǐ=liquid`],
    ['HSK 5', 'Nature and the environment 3', `
宇|yǔ|space, universe|宇宙=yǔzhòu=universe
宙|zhòu|(in "universe")|宇宙=yǔzhòu=universe
灾|zāi|disaster, catastrophe|灾害=zāihài=disaster
竹|zhú|bamboo|竹子=zhúzi=bamboo
翅|chì|wings|翅膀=chìbǎng=wing
宠|chǒng|to spoil; pet|宠物=chǒngwù=pet
钓|diào|fishhook|钓=diào=to fish (with a rod)
洞|dòng|cave, grotto|洞=dòng=hole, cave`],
    ['HSK 5', 'Animals', `
鸽|gē|pigeon, dove|鸽子=gēzi=pigeon
蝴|hú|butterfly|蝴蝶=húdié=butterfly
蝶|dié|butterfly|蝴蝶=húdié=butterfly
狼|láng|wolf|狼=láng=wolf
鼠|shǔ|rat, mouse|老鼠=lǎoshǔ=mouse, rat
龙|lóng|dragon|龙=lóng=dragon
蜜|mì|honey, nectar|蜜蜂=mìfēng=bee
蜂|fēng|bee, wasp|蜜蜂=mìfēng=bee`],
    ['HSK 5', 'Animals 2', `
蛇|shé|snake|蛇=shé=snake
兔|tù|rabbit, hare|兔子=tùzi=rabbit
尾|wěi|tail|尾巴=wěiba=tail
巴|bā|to hope for; (ending of some nouns)|尾巴=wěiba=tail
裹|guǒ|to wrap, to encircle|包裹=bāoguǒ=parcel
厢|xiāng|side-room, wing|车厢=chēxiāng=train carriage
弯|wān|bend, curve|弯=wān=bent; to bend
驾|jià|to drive, to ride|驾驶=jiàshǐ=to drive`],
    ['HSK 5', 'Travel and transport', `
驶|shǐ|to drive, to pilot|驾驶=jiàshǐ=to drive
落|luò|to fall|降落=jiàngluò=to land
郊|jiāo|suburbs, outskirts|郊区=jiāoqū=suburbs
俱|jù|all, together|俱乐部=jùlèbù=club
览|lǎn|to look over, to inspect|游览=yóulǎn=to go sightseeing
胜|shèng|victory|名胜=míngshèng=famous sight
摩|mó|to rub|摩托车=mótuōchē=motorbike
托|tuō|to hold up; to entrust|委托=wěituō=to entrust`],
    ['HSK 5', 'Travel and transport 2', `
途|tú|way, road|长途=chángtú=long-distance
寺|sì|temple|寺庙=sìmiào=temple
庙|miào|temple, shrine|寺庙=sìmiào=temple
塔|tǎ|tower, spire|塔=tǎ=tower, pagoda
返|fǎn|to restore, to return|往返=wǎngfǎn=return (journey)
置|zhì|to place|位置=wèizhì=position
县|xiàn|county, district|县=xiàn=county
封|fēng|envelope, letter|信封=xìnfēng=envelope`],
    ['HSK 5', 'Travel and transport 3', `
挤|jǐ|to squeeze, to push against|拥挤=yōngjǐ=crowded
局|jú|office; situation|邮局=yóujú=post office
编|biān|to knit, to weave|编辑=biānjí=to edit; editor
采|cǎi|to collect, to gather|采访=cǎifǎng=to interview
池|chí|pool, pond|电池=diànchí=battery
版|bǎn|printing block, edition|出版=chūbǎn=to publish
磁|cí|magnetic|磁带=cídài=cassette tape
幕|mù|curtain, screen|字幕=zìmù=subtitles`],
    ['HSK 5', 'Media and technology', `
浏|liú|(in "to browse")|浏览=liúlǎn=to browse
删|shān|to delete|删除=shānchú=to delete
讯|xùn|news, information|通讯=tōngxùn=communication
示|shì|to show|显示=xiǎnshì=to show, to display
粘|zhān|viscous, sticky|粘贴=zhāntiē=to paste
占|zhàn|to take up|占线=zhànxiàn=the line is busy
振|zhèn|to shake; to rouse|振动=zhèndòng=to vibrate
鞭|biān|whip|鞭炮=biānpào=firecrackers`],
    ['HSK 5', 'Sport and free time', `
炮|pào|cannon, artillery|鞭炮=biānpào=firecrackers
夕|xī|evening|除夕=Chúxī=New Year's Eve
俗|sú|custom; vulgar|风俗=fēngsú=custom
冠|guàn|first, champion · also guān, cap|冠军=guànjūn=champion
滑|huá|to slip, to slide|滑冰=huábīng=to skate
庆|qìng|to congratulate, to celebrate|庆祝=qìngzhù=to celebrate
闲|xián|idle, free|休闲=xiūxián=leisure
射|shè|to shoot, to eject|射击=shèjī=shooting`],
    ['HSK 5', 'Sport and free time 2', `
击|jī|to strike, to hit|射击=shèjī=shooting
棋|qí|chess|下棋=xià qí=to play chess
欣|xīn|glad|欣赏=xīnshǎng=to appreciate
赏|shǎng|reward|欣赏=xīnshǎng=to appreciate
娱|yú|pleasure, enjoyment|娱乐=yúlè=entertainment
避|bì|to avoid, to turn away|逃避=táobì=to avoid, to escape
踩|cǎi|to step on|踩=cǎi=to step on
冲|chōng|to rush; to rinse|冲=chōng=to rush`],
    ['HSK 5', 'Doing things with your hands', `
闯|chuǎng|to rush in, to charge in|闯=chuǎng=to rush, to charge
吹|chuī|to blow, to puff|吹=chuī=to blow
挡|dǎng|to block, to obstruct|挡=dǎng=to block
倒|dǎo|to fall over · also dào, to pour|倒霉=dǎoméi=unlucky
堆|duī|crowd, heap|堆=duī=pile; to pile up
蹲|dūn|to squat, to crouch|蹲=dūn=to squat
躲|duǒ|to evade, to escape|躲藏=duǒcáng=to hide
藏|cáng|to conceal, to hide|躲藏=duǒcáng=to hide`],
    ['HSK 5', 'Doing things with your hands 2', `
挥|huī|to wave|挥=huī=to wave
扶|fú|to support, to protect|扶=fú=to support (with your hand)
滚|gǔn|to boil, to roll|滚=gǔn=to roll; get lost!
捐|juān|to give, to donate|捐=juān=to donate
拦|lán|to block, to hinder|拦=lán=to stop, to block
摸|mō|to caress, to stroke|摸=mō=to touch
拍|pāi|to clap, to tap|拍=pāi=to pat; to take (a photo)
披|pī|to drape over the shoulders|披=pī=to drape over your shoulders`],
    ['HSK 5', 'Doing things with your hands 3', `
牵|qiān|to drag, to pull|牵=qiān=to lead (by the hand)
抢|qiǎng|to grab, to rob|抢=qiāng=to grab; to rob
洒|sǎ|to sprinkle, to spill|洒=sǎ=to spill, to sprinkle
晒|shài|to dry in the sun|晒=shài=to dry in the sun; sunny
伸|shēn|to extend, to stretch out|伸=shēn=to stretch out
摔|shuāi|to fall, to stumble|摔=shuāi=to fall; to drop
甩|shuǎi|to throw away, to fling|甩=shuǎi=to swing, to fling
撕|sī|to rip, to tear|撕=sī=to tear`],
    ['HSK 5', 'Doing things with your hands 4', `
逃|táo|to abscond, to dodge|逃=táo=to run away
吐|tǔ|to vomit, to spew out|吐=tǔ=to spit
摇|yáo|to rock, to shake|摇=yáo=to shake
咬|yǎo|to bite, to gnaw|咬=yǎo=to bite
摘|zhāi|to pick, to pluck|摘=zhāi=to pick; to take off
睁|zhēng|to open one's eyes|睁=zhēng=to open (your eyes)
抓|zhuā|to clutch, to grab|抓紧=zhuājǐn=to hurry, to make the most of
促|cù|to urge|促进=cùjìn=to promote`],
    ['HSK 5', 'Change and results', `
繁|fán|many; complex|繁荣=fánróng=prosperous
恢|huī|to recover|恢复=huīfù=to recover
趋|qū|to hurry, to hasten|趋势=qūshì=trend
势|shì|power, force|趋势=qūshì=trend
升|shēng|to rise|升=shēng=to rise
损|sǔn|to damage, to harm|损失=sǔnshī=loss
缩|suō|to withdraw, to shrink|缩短=suōduǎn=to shorten
形|xíng|form, shape|形成=xíngchéng=to form`],
    ['HSK 5', 'Change and results 2', `
涨|zhǎng|to rise (prices, water)|涨=zhǎng=to rise (price)
转|zhuǎn|to turn; to pass on|转变=zhuǎnbiàn=to change
薄|báo|thin|薄=báo=thin
型|xíng|pattern, model|大型=dàxíng=large
横|héng|horizontal, across|横=héng=horizontal
尖|jiān|sharp, pointed|尖锐=jiānruì=sharp
锐|ruì|sharp, pointed|尖锐=jiānruì=sharp
巨|jù|large, huge|巨大=jùdà=huge`],
    ['HSK 5', 'Describing things', `
朴|pǔ|plain|朴素=pǔsù=plain
浅|qiǎn|shallow; light (colour)|浅=jiān=shallow; light (colour)
髦|máo|(in "fashionable")|时髦=shímáo=fashionable
尚|shàng|still; to value|时尚=shíshàng=fashion
殊|shū|different, special|特殊=tèshū=special
征|zhēng|to recruit; sign|特征=tèzhēng=feature
歪|wāi|slanted, askew|歪=wāi=crooked
伟|wěi|great, imposing|雄伟=xióngwěi=magnificent`],
    ['HSK 5', 'Describing things 2', `
斜|xié|slanting, sloping|斜=xié=slanting
册|cè|book, volume|册=cè=volume, copy (of a book)
催|cuī|to press, to urge|催=cuī=to hurry (someone)
霉|méi|mould|倒霉=dǎoméi=unlucky
废|fèi|useless; to abolish|废话=fèihuà=nonsense
令|lìng|order; to make|命令=mìnglìng=order
嘱|zhǔ|to tell, to instruct|嘱咐=zhǔfu=to tell, to instruct
咐|fù|to instruct|嘱咐=zhǔfu=to tell, to instruct`],
    ['HSK 5', 'More useful words', `
唉|āi|(a sigh)|唉=āi=sigh; oh well
棒|bàng|stick, club|棒=bàng=great!; stick
丙|bǐng|third|丙=bǐng=third (C, in a list)
朝|cháo|dynasty; towards · also zhāo, morning|朝代=cháodài=dynasty
丑|chǒu|ugly|丑=chǒu=ugly
臭|chòu|to reek, to smell|臭=chòu=smelly
呆|dāi|to stay; dull|呆=dāi=to stay; dull
幅|fú|(for pictures)|一幅画=yì fú huà=a painting`],
    ['HSK 5', 'More useful words 2', `
构|gòu|to build|结构=jiégòu=structure
哈|hā|ha|哈哈=hāha=ha ha
甲|jiǎ|first; shell|甲=jiǎ=first (A, in a list)
届|jiè|(for events, graduating years)|届=jiè=(for events, graduating classes)
类|lèi|kind, type|人类=rénlèi=humanity
某|mǒu|a certain|某=mǒu=a certain
匹|pǐ|(for horses)|一匹马=yì pǐ mǎ=a horse
迹|jì|trace|奇迹=qíjì=miracle`],
    ['HSK 5', 'More useful words 3', `
圈|quān|circle|圈=juān=circle, ring
团|tuán|group; ball|团=tuán=group
瞎|xiā|blind, reckless|瞎=xiā=blind
状|zhuàng|shape; state|状态=zhuàngtài=state
乙|yǐ|second|乙=yǐ=second (B, in a list)
阵|zhèn|(for bursts: rain, wind)|一阵雨=yí zhèn yǔ=a shower
宗|zōng|ancestor; religion|宗教=zōngjiào=religion
综|zōng|to sum up|综合=zōnghé=comprehensive`],
    ['HSK 5', 'Skills, methods and making things', `
创|chuàng|to create|创造=chuàngzào=to create
配|pèi|to match; to go with|配合=pèihé=to cooperate
辅|fǔ|to help|辅导=fǔdǎo=to tutor
筑|zhù|to build|建筑=jiànzhù=building
训|xùn|to train; to teach|训练=xùnliàn=to train
控|kòng|to control|控制=kòngzhì=to control
培|péi|to cultivate|培养=péiyǎng=to train
维|wéi|to maintain|维护=wéihù=to maintain`],
    ['HSK 5', 'Skills, methods and making things 2', `
协|xié|to help; jointly|协调=xiétiáo=to coordinate
域|yù|area, field|领域=lǐngyù=field
斗|dòu|to fight|奋斗=fèndòu=to strive
贡|gòng|tribute|贡献=gòngxiàn=contribution
献|xiàn|to offer|贡献=gòngxiàn=contribution
幻|huàn|illusion|幻想=huànxiǎng=fantasy
迫|pò|to force|迫切=pòqiè=urgent
誉|yù|reputation|荣誉=róngyù=honour`],
    ['HSK 5', 'Dreams and goals', `
挑|tiǎo|to stir up · also tiāo, to choose|挑战=tiǎozhàn=challenge
享|xiǎng|to enjoy|享受=xiǎngshòu=to enjoy
辈|bèi|generation|一辈子=yíbèizi=all your life
珍|zhēn|precious|珍惜=zhēnxī=to treasure
追|zhuī|to chase|追求=zhuīqiú=to pursue
刺|cì|to stab; thorn|刺激=cìjī=exciting
讽|fěng|to mock|讽刺=fěngcì=sarcasm
喊|hǎn|to shout, to yell|喊=hǎn=to shout`],
    ['HSK 5', 'Praise, blame and talking', `
触|chù|to touch|接触=jiēchù=contact
夸|kuā|to praise; to boast|夸=kuā=to praise
描|miáo|to describe; to trace|描写=miáoxiě=to describe
碰|pèng|to bump; to meet|碰见=pèngjiàn=to run into
嚷|rǎng|to shout, to roar|嚷=rǎng=to shout
叙|xù|to narrate|叙述=xùshù=to narrate
述|shù|to tell|叙述=xùshù=to narrate
恶|è|bad, evil|恶劣=èliè=very bad`],
    ['HSK 5', 'Strong, close, careful: describing more', `
劣|liè|poor quality|恶劣=èliè=very bad
泛|fàn|broad; to float|广泛=guǎngfàn=wide-ranging
跃|yuè|to jump|活跃=huóyuè=lively
烈|liè|fierce|激烈=jīliè=intense
艰|jiān|hard|艰苦=jiānkǔ=hard, tough
靠|kào|to lean on; near|可靠=kěkào=reliable
陌|mò|strange|陌生=mòshēng=unfamiliar
衡|héng|balance|平衡=pínghéng=balance`],
    ['HSK 5', 'Strong, close, careful: describing more 2', `
妙|miào|wonderful|巧妙=qiǎomiào=clever
唯|wéi|only|唯一=wéiyī=only
俊|jùn|handsome|英俊=yīngjùn=handsome
悠|yōu|long, leisurely|悠久=yōujiǔ=long (history)
补|bǔ|to fix, to mend|补充=bǔchōng=to add
耽|dān|to delay|耽误=dānwu=to delay
妨|fáng|to hinder|妨碍=fáng'ài=to get in the way
碍|ài|to hinder|妨碍=fáng'ài=to get in the way`],
    ['HSK 5', 'Everyday verbs, more', `
闭|bì|to shut, to close|关闭=guānbì=to close
阻|zǔ|to hinder, to impede|阻止=zǔzhǐ=to stop
抄|chāo|to copy|抄=chāo=to copy
趁|chèn|while; to take the chance|趁=chèn=while (you have the chance)
盖|gài|to cover, to hide|盖=gài=to cover; to build; lid
搞|gǎo|to do, to fix|搞=gǎo=to do, to get
缓|huǎn|slow, gradual|缓解=huǎnjiě=to ease, to relieve
砍|kǎn|to hack, to chop|砍=kǎn=to chop`],
    ['HSK 5', 'Relax, search, wrap up: more verbs', `
漏|lòu|to leak|漏=lòu=to leak
露|lòu|to show · also lù, dew|露=lòu=to show, to reveal
队|duì|team; line|排队=páiduì=to queue
飘|piāo|to float|飘=piāo=to float, to drift
凭|píng|based on; to lean on|凭=píng=based on
瞧|qiáo|to glance at, to look at|瞧=qiáo=to look
绕|rào|to entwine, to wind around|绕=rào=to go around
杀|shā|to kill, to murder|杀=shā=to kill`],
    ['HSK 5', 'Relax, search, wrap up: more verbs 2', `
劲|jìn|strength|使劲儿=shǐjìnr=to make an effort
烫|tàng|to scald|烫=tàng=very hot
歇|xiē|to stop, to rest|歇=xiē=to rest
寻|xún|to look for|寻找=xúnzhǎo=to look for
醉|zuì|intoxicated, drunk|醉=zuì=drunk
玻|bō|glass|玻璃=bōli=glass
璃|li|(in "glass")|玻璃=bōli=glass
德|dé|virtue|道德=dàodé=morality`],
    ['HSK 5', 'The wider world', `
顶|dǐng|top|顶=dǐng=top; (for hats)
妇|fù|woman|妇女=fùnǚ=woman
尘|chén|dust|灰尘=huīchén=dust
铃|líng|small bell|铃=líng=bell
棉|mián|cotton|棉花=miánhua=cotton
绸|chóu|silk|丝绸=sīchóu=silk
铜|tóng|copper, bronze|铜=tóng=copper
夜|yè|night, dark|夜=yè=night`],
    ['HSK 5', 'The wider world 2', `
幼|yòu|young|幼儿园=yòu'éryuán=kindergarten
彻|chè|thorough|彻底=chèdǐ=thorough
沉|chén|to sink; heavy|沉默=chénmò=silent
逗|dòu|to tease; funny|逗=dòu=to tease; funny
抖|dǒu|to shake|发抖=fādǒu=to shiver
纷|fēn|many, mixed|纷纷=fēnfēn=one after another
脆|cuì|crisp|干脆=gāncuì=simply, just
乏|fá|to lack; tired|缺乏=quēfá=to lack`],
    ['HSK 5', 'More useful words for B2', `
启|qǐ|to open; to start|启发=qǐfā=to inspire
弱|ruò|weak, fragile|弱=ruò=weak
缘|yuán|reason; fate|缘故=yuángù=reason
智|zhì|wise|智慧=zhìhuì=wisdom
慧|huì|wise|智慧=zhìhuì=wisdom
姿|zī|posture|姿势=zīshì=posture`],
    ['HSK 6', 'Part 1', `
啦|la|(cheerful ending)|啦啦队=lālāduì=cheerleaders
监|jiān|to supervise|监控=jiānkòng=to monitor|监督=jiāndū=to supervise
曲|qū|bent · also qǔ, a song|曲线=qūxiàn=curve|弯曲=wānqū=to bend
嘛|ma|(it's obvious)|干嘛=gànmá=what for?
探|tàn|to explore|探索=tànsuǒ=to explore|探讨=tàntǎo=to look into
爆|bào|to explode|爆炸=bàozhà=explosion|爆发=bàofā=to break out
攻|gōng|to attack|攻击=gōngjī=to attack|进攻=jìngōng=to go on the attack
亡|wáng|to die|死亡=sǐwáng=death|灭亡=mièwáng=to be wiped out`],
    ['HSK 6', 'Part 2', `
索|suǒ|rope; to search|线索=xiànsuǒ=clue|搜索=sōusuǒ=to search
粉|fěn|powder|粉色=fěnsè=pink|面粉=miànfěn=flour
异|yì|different, strange|异常=yìcháng=unusual|差异=chāyì=difference
归|guī|to return|归来=guīlái=to come back|归还=guīhuán=to give back
审|shěn|to examine|审查=shěnchá=to examine|审判=shěnpàn=trial
混|hùn|to mix|混乱=hùnluàn=chaos|混合=hùnhé=to mix
哇|wa|wow|哇=wā=wow!
暴|bào|violent|暴力=bàolì=violence|暴雨=bàoyǔ=rainstorm`],
    ['HSK 6', 'Part 3', `
堂|táng|hall|食堂=shítáng=canteen|课堂=kètáng=classroom
镇|zhèn|town; calm|城镇=chéngzhèn=towns|镇静=zhènjìng=calm
隐|yǐn|to hide|隐藏=yǐncáng=to hide|隐私=yǐnsī=privacy
逼|bī|to force|逼迫=bīpò=to force|逼近=bījìn=to close in on
夺|duó|to snatch|争夺=zhēngduó=to fight over|夺取=duóqǔ=to seize
媒|méi|go-between|媒体=méitǐ=the media|传媒=chuánméi=mass media
患|huàn|to suffer from|患者=huànzhě=patient|患病=huànbìng=to fall ill
抵|dǐ|to resist; to arrive|抵抗=dǐkàng=to resist|抵达=dǐdá=to arrive`],
    ['HSK 6', 'Part 4', `
搭|dā|to put up; to join|搭配=dāpèi=to go together|搭建=dājiàn=to put up
额|é|forehead; amount|金额=jīn'é=sum of money|额外=éwài=extra
搜|sōu|to search|搜索=sōusuǒ=to search|搜集=sōují=to gather
毁|huǐ|to destroy|毁灭=huǐmiè=to destroy|毁坏=huǐhuài=to damage
糖|táng|sugar, sweets|糖果=tángguǒ=sweets|口香糖=kǒuxiāngtáng=chewing gum
络|luò|net|网络=wǎngluò=the internet|联络=liánluò=to get in touch
陷|xiàn|to sink into; trap|陷入=xiànrù=to sink into|缺陷=quēxiàn=defect
副|fù|second in rank, vice-|副作用=fùzuòyòng=side effect|副=fù=vice-`],
    ['HSK 6', 'Part 5', `
症|zhèng|illness|症状=zhèngzhuàng=symptom|炎症=yánzhèng=inflammation
障|zhàng|barrier|障碍=zhàng'ài=obstacle|保障=bǎozhàng=to guarantee
扣|kòu|to fasten; to deduct|折扣=zhékòu=discount|扣除=kòuchú=to deduct
若|ruò|if|若干=ruògān=a certain number of
予|yǔ|to give|给予=jǐyǔ=to give|授予=shòuyǔ=to award
婆|pó|old woman|老婆=lǎopo=wife|外婆=wàipó=grandma (mother's side)
端|duān|end; to carry level|极端=jíduān=extreme|端正=duānzhèng=upright
遭|zāo|to meet with (misfortune)|遭到=zāodào=to suffer|遭遇=zāoyù=to run into`],
    ['HSK 6', 'Part 6', `
晨|chén|early morning|早晨=zǎochen=early morning|清晨=qīngchén=dawn
偏|piān|slanted; biased|偏见=piānjiàn=prejudice|偏偏=piānpiān=just (contrary to what you want)
涉|shè|to wade; to involve|涉及=shèjí=to involve|干涉=gānshè=to interfere
盛|shèng|flourishing|盛大=shèngdà=grand|丰盛=fēngshèng=rich, plentiful
拖|tuō|to drag|拖鞋=tuōxié=slippers|拖延=tuōyán=to put off
磨|mó|to grind|磨损=mósǔn=wear and tear|折磨=zhémó=to torment
怨|yuàn|to blame|抱怨=bàoyuàn=to complain|怨恨=yuànhèn=resentment
酷|kù|cruel; cool|残酷=cánkù=cruel|冷酷=lěngkù=cold-hearted`],
    ['HSK 6', 'Part 7', `
泡|pào|bubble; to soak|气泡=qìpào=bubble|灯泡=dēngpào=light bulb
潜|qián|to dive; hidden|潜力=qiánlì=potential|潜水=qiánshuǐ=to dive
潮|cháo|tide|高潮=gāocháo=high tide, climax|潮湿=cháoshī=damp
仪|yí|ceremony; instrument|仪式=yíshì=ceremony|仪器=yíqì=instrument
裂|liè|to split|分裂=fēnliè=to split up|破裂=pòliè=to burst
援|yuán|to help|支援=zhīyuán=to support|救援=jiùyuán=to rescue
盗|dào|to steal; robber|强盗=qiángdào=robber|海盗=hǎidào=pirate
焦|jiāo|burnt; worried|焦点=jiāodiǎn=focus|焦虑=jiāolǜ=anxious`],
    ['HSK 6', 'Part 8', `
扎|zhā|to prick|扎实=zhāshi=solid|挣扎=zhēngzhá=to struggle
纳|nà|to accept|纳税=nàshuì=to pay tax|接纳=jiēnà=to accept
埋|mái|to bury|埋藏=máicáng=to bury|埋没=máimò=to be neglected
拨|bō|to move with a finger; to dial|拨打=bōdǎ=to dial|拨款=bōkuǎn=to grant money
沿|yán|along|沿着=yánzhe=along|沿岸=yán'àn=along the coast
奔|bēn|to run fast|奔跑=bēnpǎo=to run|奔波=bēnbō=to rush about
拼|pīn|to put together|拼命=pīnmìng=with all your might|拼音=pīnyīn=pinyin
壮|zhuàng|strong|强壮=qiángzhuàng=strong|壮观=zhuàngguān=spectacular`],
    ['HSK 6', 'Part 9', `
洁|jié|clean|清洁=qīngjié=clean|整洁=zhěngjié=neat
倾|qīng|to lean; to pour out|倾向=qīngxiàng=tendency|倾听=qīngtīng=to listen closely
凶|xiōng|fierce; bad (omen)|凶手=xiōngshǒu=murderer|凶猛=xiōngměng=ferocious
云|yún|cloud|多云=duōyún=cloudy|乌云=wūyún=dark clouds
胞|bāo|born of the same womb|细胞=xìbāo=cell|同胞=tóngbāo=fellow countryman
盟|méng|alliance|联盟=liánméng=alliance|加盟=jiāméng=to join
恰|qià|just, exactly|恰当=qiàdàng=appropriate|恰好=qiàhǎo=just right
波|bō|wave|波动=bōdòng=to go up and down|风波=fēngbō=disturbance`],
    ['HSK 6', 'Part 10', `
伍|wǔ|army group of five|队伍=duìwu=troops, ranks
撤|chè|to withdraw|撤退=chètuì=to retreat|撤销=chèxiāo=to cancel
捕|bǔ|to catch|被捕=bèibǔ=to be arrested|捕捉=bǔzhuō=to catch
奏|zòu|to play music|节奏=jiézòu=rhythm|演奏=yǎnzòu=to play (music)
鉴|jiàn|to appraise; mirror|鉴定=jiàndìng=to appraise|借鉴=jièjiàn=to learn from
挖|wā|to dig|挖=wā=to dig|挖苦=wāku=to mock
诞|dàn|birth|诞生=dànshēng=to be born|圣诞节=ShèngdànJié=Christmas
番|fān|time, turn|一番=yīfān=a while of, some|番茄=fānqié=tomato`],
    ['HSK 6', 'Part 11', `
佳|jiā|fine, excellent|最佳=zuìjiā=the best|佳节=jiājié=festival
侧|cè|side|两侧=liǎngcè=both sides|侧面=cèmiàn=side
扭|niǔ|to twist|扭曲=niǔqū=to distort|扭头=niǔtóu=to turn your head
赖|lài|to rely on|依赖=yīlài=to depend on|信赖=xìnlài=to trust
拔|bá|to pull out|选拔=xuǎnbá=to select|海拔=hǎibá=height above sea level
诺|nuò|to promise|承诺=chéngnuò=promise|诺言=nuòyán=promise, one's word
塞|sāi|to stuff|堵塞=dǔsè=to block up|塞=sāi=to stuff
揭|jiē|to take the lid off|揭露=jiēlù=to expose|揭示=jiēshì=to reveal`],
    ['HSK 6', 'Part 12', `
嫌|xián|to dislike; suspicion|嫌疑=xiányí=suspicion|嫌弃=xiánqì=to look down on
剑|jiàn|sword|剑=jiàn=sword
欺|qī|to deceive; to bully|欺骗=qīpiàn=to deceive|欺负=qīfu=to bully
钻|zuān|to drill|钻研=zuānyán=to study hard|钻石=zuànshí=diamond
党|dǎng|party (political)|政党=zhèngdǎng=political party
惨|cǎn|miserable|悲惨=bēicǎn=miserable|惨重=cǎnzhòng=disastrous
爽|shuǎng|refreshing; frank|凉爽=liángshuǎng=nice and cool|爽快=shuǎngkuai=frank, refreshed
泥|ní|mud|水泥=shuǐní=cement|泥土=nítǔ=soil`],
    ['HSK 6', 'Part 13', `
宫|gōng|palace|皇宫=huánggōng=imperial palace|宫=gōng=palace
忧|yōu|to worry|担忧=dānyōu=to worry|忧虑=yōulǜ=worry
肿|zhǒng|swollen|肿=zhǒng=swollen
忠|zhōng|loyal|忠诚=zhōngchéng=loyal|忠实=zhōngshí=faithful
赌|dǔ|to gamble|赌博=dǔbó=gambling|赌=dǔ=to bet
牢|láo|firm; prison|牢固=láogù=firm|牢记=láojì=to bear firmly in mind
杆|gān|pole|栏杆=lángān=railing|杆=gān=pole
猛|měng|fierce, sudden|猛烈=měngliè=fierce|凶猛=xiōngměng=ferocious`],
    ['HSK 6', 'Part 14', `
撑|chēng|to prop up|支撑=zhīchēng=to support|撑=chēng=to prop up
港|gǎng|harbour|港口=gǎngkǒu=port|香港=Xiānggǎng=Hong Kong
箭|jiàn|arrow|火箭=huǒjiàn=rocket|箭=jiàn=arrow
径|jìng|path|途径=tújìng=way, channel|直径=zhíjìng=diameter
纵|zòng|to let go; lengthwise|操纵=cāozòng=to control|放纵=fàngzòng=to indulge
债|zhài|debt|债务=zhàiwù=debt|债券=zhàiquàn=bond
畅|chàng|smooth, unhindered|流畅=liúchàng=fluent|畅通=chàngtōng=clear (of traffic)
央|yāng|centre|中央=zhōngyāng=centre`],
    ['HSK 6', 'Part 15', `
墓|mù|grave|墓地=mùdì=cemetery|扫墓=sǎomù=to sweep a grave
押|yā|to pledge; to detain|押金=yājīn=deposit|抵押=dǐyā=to mortgage
琴|qín|stringed instrument|钢琴=gāngqín=piano|小提琴=xiǎotíqín=violin
罢|bà|to stop|罢工=bàgōng=to go on strike|罢了=bàle=that's all
丧|sàng|to lose · also sāng, funeral|丧失=sàngshī=to lose|丧生=sàngshēng=to lose one's life
旋|xuán|to revolve|旋转=xuánzhuǎn=to spin|旋律=xuánlǜ=melody
截|jié|to cut off|截止=jiézhǐ=to close (of a deadline)|截至=jiézhì=up to (a time)
纠|jiū|to correct; tangled|纠正=jiūzhèng=to correct|纠纷=jiūfēn=dispute`],
    ['HSK 6', 'Part 16', `
踏|tà|to step on|踏上=tàshang=to set foot on|踏实=tāshi=down to earth
悬|xuán|to hang|悬挂=xuánguà=to hang up|悬念=xuánniàn=suspense
湖|hú|lake|湖=hú=lake
迁|qiān|to move (house)|迁移=qiānyí=to migrate|搬迁=bānqiān=to relocate
厨|chú|kitchen|厨房=chúfáng=kitchen|厨师=chúshī=cook
督|dū|to supervise|监督=jiāndū=to supervise|督促=dūcù=to urge on
吉|jí|lucky|吉利=jílì=lucky|吉他=jítā=guitar
峰|fēng|peak|高峰=gāofēng=peak|山峰=shānfēng=mountain peak`],
    ['HSK 6', 'Part 17', `
仰|yǎng|to look up|信仰=xìnyǎng=faith|仰=yǎng=to look up
谋|móu|to plan, to scheme|阴谋=yīnmóu=plot|谋生=móushēng=to make a living
浮|fú|to float|浮现=fúxiàn=to come to mind|漂浮=piāofú=to float
寸|cùn|inch|尺寸=chǐcùn=size|分寸=fēncun=sense of what is proper
庄|zhuāng|village|村庄=cūnzhuāng=village|庄严=zhuāngyán=solemn
欲|yù|desire|欲望=yùwàng=desire|食欲=shíyù=appetite
添|tiān|to add|增添=zēngtiān=to add|添加=tiānjiā=to add
赠|zèng|to give as a gift|赠送=zèngsòng=to give as a gift|捐赠=juānzèng=to donate`],
    ['HSK 6', 'Part 18', `
耗|hào|to use up|消耗=xiāohào=to use up|耗时=hàoshí=time-consuming
跨|kuà|to step across|跨越=kuàyuè=to step across|跨国=kuàguó=international
恩|ēn|kindness, favour|感恩=gǎn'ēn=to be grateful|恩人=ēnrén=benefactor
循|xún|to follow|循环=xúnhuán=cycle|遵循=zūnxún=to follow
晓|xiǎo|dawn; to know|晓得=xiǎode=to know|揭晓=jiēxiǎo=to announce
崇|chóng|lofty; to esteem|崇拜=chóngbài=to worship|崇高=chónggāo=lofty
屏|píng|screen|屏幕=píngmù=screen|屏障=píngzhàng=barrier
栏|lán|fence; column|栏目=lánmù=column|专栏=zhuānlán=special column`],
    ['HSK 6', 'Part 19', `
牲|shēng|livestock|牺牲=xīshēng=to sacrifice
阔|kuò|wide|广阔=guǎngkuò=vast|宽阔=kuānkuò=wide
渡|dù|to cross water|渡过=dùguò=to get through|过渡=guòdù=transition
挨|āi|to be next to · also ái, to suffer|挨着=āizhe=next to|挨打=áidǎ=to take a beating
蒙|méng|to cover|启蒙=qǐméng=to enlighten|蒙=méng=to cover
储|chǔ|to store|储存=chǔcún=to store|储备=chǔbèi=reserves
狠|hěn|ruthless|狠心=hěnxīn=heartless|凶狠=xiōnghěn=vicious
朗|lǎng|bright, clear|开朗=kāilǎng=cheerful|朗读=lǎngdú=to read aloud`],
    ['HSK 6', 'Part 20', `
蹈|dǎo|to dance|舞蹈=wǔdǎo=dance
氧|yǎng|oxygen|氧气=yǎngqì=oxygen
械|xiè|tool, weapon|机械=jīxiè=machine|器械=qìxiè=apparatus
肝|gān|liver|肝脏=gānzàng=liver
昏|hūn|dusk; faint|昏迷=hūnmí=unconscious|黄昏=huánghūn=dusk
贯|guàn|to pass through|贯彻=guànchè=to carry through|一贯=yīguàn=always, consistently
岗|gǎng|post, job|岗位=gǎngwèi=job, post|上岗=shànggǎng=to start work
贫|pín|poor|贫困=pínkùn=poor|贫穷=pínqióng=poor`],
    ['HSK 6', 'Part 21', `
徒|tú|apprentice|徒弟=túdì=apprentice|徒步=túbù=on foot
轨|guǐ|track|轨道=guǐdào=track, orbit|轨迹=guǐjì=path, trajectory
券|quàn|ticket, voucher|入场券=rùchǎngquàn=admission ticket|债券=zhàiquàn=bond
珠|zhū|pearl|珍珠=zhēnzhū=pearl|珠宝=zhūbǎo=jewellery
耀|yào|to shine|照耀=zhàoyào=to shine on|耀眼=yàoyǎn=dazzling
扑|pū|to pounce|扑克=pūkè=playing cards|扑=pū=to pounce
袖|xiù|sleeve|领袖=lǐngxiù=leader|袖珍=xiùzhēn=pocket-sized
跌|diē|to fall|下跌=xiàdiē=to fall (of prices)|跌=diē=to fall`],
    ['HSK 6', 'Part 22', `
吊|diào|to hang|吊=diào=to hang|吊销=diàoxiāo=to revoke
旺|wàng|thriving|旺盛=wàngshèng=vigorous|旺季=wàngjì=busy season
串|chuàn|string of things|一连串=yīliánchuàn=a string of|串门=chuànmén=to drop in on someone
牺|xī|to sacrifice|牺牲=xīshēng=to sacrifice
铺|pū|to spread · also pù, a shop|铺路=pūlù=to pave a road|铺=pū=to spread
肠|cháng|intestines|香肠=xiāngcháng=sausage|心肠=xīncháng=heart, feelings
盲|máng|blind|盲人=mángrén=blind person|盲目=mángmù=blindly
谷|gǔ|valley|山谷=shāngǔ=valley|低谷=dīgǔ=low point`],
    ['HSK 6', 'Part 23', `
叹|tàn|to sigh|叹气=tànqì=to sigh|感叹=gǎntàn=to sigh with feeling
捉|zhuō|to catch|捕捉=bǔzhuō=to catch|捉迷藏=zhuōmícáng=hide-and-seek
旗|qí|flag|国旗=guóqí=national flag|旗=qí=flag
锋|fēng|sharp edge|锋利=fēnglì=sharp|先锋=xiānfēng=vanguard
掏|tāo|to take out|掏钱=tāoqián=to pull out money|掏=tāo=to take out
仓|cāng|warehouse|仓库=cāngkù=warehouse|仓促=cāngcù=in a rush
井|jǐng|well|井=jǐng=well
辉|huī|brightness|光辉=guānghuī=radiance`],
    ['HSK 6', 'Part 24', `
榜|bǎng|list of names; notice|榜样=bǎngyàng=role model|排行榜=páihángbǎng=ranking
悟|wù|to realize|领悟=lǐngwù=to grasp|醒悟=xǐngwù=to wake up to the truth
诸|zhū|all, various|诸位=zhūwèi=everyone|诸多=zhūduō=a good many
驻|zhù|to be stationed|驻扎=zhùzhā=to be stationed
谐|xié|harmonious|和谐=héxié=harmonious
刊|kān|to publish; periodical|刊登=kāndēng=to publish|报刊=bàokān=newspapers and magazines
奉|fèng|to offer respectfully|奉献=fèngxiàn=to devote|供奉=gòngfèng=to make offerings to
虫|chóng|insect|虫子=chóngzi=insect|害虫=hàichóng=pest`],
    ['HSK 6', 'Part 25', `
娃|wá|baby|娃娃=wáwa=baby, doll
顽|wán|stubborn; naughty|顽皮=wánpí=naughty|顽强=wánqiáng=tenacious
祥|xiáng|lucky|吉祥=jíxiáng=lucky|祥和=xiánghé=peaceful
殖|zhí|to breed|繁殖=fánzhí=to breed|养殖=yǎngzhí=to farm (animals)
薯|shǔ|potato, yam|薯条=shǔtiáo=chips, fries|红薯=hóngshǔ=sweet potato
膜|mó|membrane, film|膜=mó=film, membrane
绘|huì|to draw|绘画=huìhuà=painting|描绘=miáohuì=to depict
吞|tūn|to swallow|吞=tūn=to swallow`],
    ['HSK 6', 'Part 26', `
枝|zhī|branch|树枝=shùzhī=branch
茄|qié|aubergine, eggplant|茄子=qiézi=aubergine, eggplant
墨|mò|ink|墨水=mòshuǐ=ink
坡|pō|slope|山坡=shānpō=hillside|坡=pō=slope
薪|xīn|salary; firewood|薪水=xīnshui=salary|年薪=niánxīn=annual salary
炎|yán|inflammation; very hot|发炎=fāyán=to become inflamed|炎热=yánrè=scorching hot
苏|sū|to revive|苏醒=sūxǐng=to come to|复苏=fùsū=to recover
扁|biǎn|flat|扁=biǎn=flat`],
    ['HSK 6', 'Part 27', `
宅|zhái|residence|住宅=zhùzhái=residence|宅=zhái=residence
跪|guì|to kneel|跪=guì=to kneel
菌|jūn|germ|细菌=xìjūn=bacteria
稿|gǎo|draft|稿子=gǎozi=draft|投稿=tóugǎo=to submit an article
渠|qú|channel, ditch|渠道=qúdào=channel
炉|lú|stove|炉子=lúzi=stove|微波炉=wēibōlú=microwave oven
柱|zhù|pillar|柱子=zhùzi=pillar|支柱=zhīzhù=mainstay
宏|hóng|grand|宏伟=hóngwěi=magnificent|宏大=hóngdà=grand`],
    ['HSK 6', 'Part 28', `
粥|zhōu|rice porridge|粥=zhōu=rice porridge
湾|wān|bay|海湾=hǎiwān=bay, gulf|台湾=Táiwān=Taiwan
梁|liáng|beam, bridge|桥梁=qiáoliáng=bridge
洪|hóng|flood|洪水=hóngshuǐ=flood
杰|jié|outstanding|杰出=jiéchū=outstanding
郎|láng|young man|新郎=xīnláng=bridegroom
舰|jiàn|warship|军舰=jūnjiàn=warship
巩|gǒng|to make firm|巩固=gǒnggù=to consolidate`],
    ['HSK 6', 'Part 29', `
乌|wū|black|乌云=wūyún=dark clouds|乌黑=wūhēi=jet-black
乳|rǔ|milk, breast|乳制品=rǔzhìpǐn=dairy products
梅|méi|plum|梅花=méihuā=plum blossom
绒|róng|down, velvet|羽绒服=yǔróngfú=down jacket
昌|chāng|prosperous|昌盛=chāngshèng=prosperous`],
    ['HSK 7–9', 'Part 1', `
哦|ó|oh?|哦=ó=oh, really?
踪|zōng|footprint, trace|失踪=shīzōng=to go missing|跟踪=gēnzōng=to follow, to track
筹|chóu|to raise (money); chip|筹备=chóubèi=to prepare|筹集=chóují=to raise (money)
哎|āi|hey|哎呀=āiyā=oh dear!
胎|tāi|unborn child; tyre|双胞胎=shuāngbāotāi=twins|轮胎=lúntāi=tyre
惑|huò|to be puzzled|困惑=kùnhuò=puzzled|诱惑=yòuhuò=to tempt
泄|xiè|to leak|泄露=xièlòu=to leak (information)|发泄=fāxiè=to let off steam
劫|jié|to rob|抢劫=qiǎngjié=to rob|劫持=jiéchí=to hijack`],
    ['HSK 7–9', 'Part 2', `
抛|pāo|to throw|抛弃=pāoqì=to abandon|抛开=pāokāi=to put aside
董|dǒng|to direct; (a surname)|董事会=dǒngshìhuì=board of directors|古董=gǔdǒng=antique
罗|luó|net; (a surname)|罗马=Luómǎ=Rome
诱|yòu|to tempt|诱惑=yòuhuò=to tempt|诱人=yòurén=tempting
袭|xí|to attack by surprise|袭击=xíjī=to attack|抄袭=chāoxí=to plagiarize
魂|hún|soul|灵魂=línghún=soul
淘|táo|to wash out; naughty|淘汰=táotài=to eliminate|淘气=táoqì=naughty
兼|jiān|at the same time, both|兼职=jiānzhí=part-time job|兼顾=jiāngù=to give attention to both`],
    ['HSK 7–9', 'Part 3', `
绑|bǎng|to tie up|绑架=bǎngjià=to kidnap|绑=bǎng=to tie up
愈|yù|to heal; the more|治愈=zhìyù=to cure|愈来愈=yùláiyù=more and more
抑|yì|to hold down|抑制=yìzhì=to restrain|压抑=yāyì=to repress
谎|huǎng|lie|说谎=shuōhuǎng=to lie|谎言=huǎngyán=lie
剂|jì|dose, preparation|兴奋剂=xīngfènjì=stimulant|调剂=tiáojì=to adjust
孕|yùn|pregnant|怀孕=huáiyùn=to be pregnant|孕妇=yùnfù=pregnant woman
恭|gōng|respectful|恭喜=gōngxǐ=congratulations!|恭敬=gōngjìng=respectful
欧|ōu|Europe|欧洲=Oūzhōu=Europe`],
    ['HSK 7–9', 'Part 4', `
州|zhōu|state, province|州=zhōu=state|广州=Guǎngzhōu=Guangzhou
尿|niào|urine|糖尿病=tángniàobìng=diabetes
撒|sā|to let go; to tell (lies)|撒谎=sāhuǎng=to tell a lie
缝|fèng|crack · also féng, to sew|裂缝=lièfèng=crack|缝合=fénghé=to sew up
砸|zá|to smash|砸=zá=to smash
滋|zī|taste; to nourish|滋味=zīwèi=taste|滋润=zīrùn=moist
狱|yù|prison|监狱=jiānyù=prison|地狱=dìyù=hell
妥|tuǒ|proper, settled|妥善=tuǒshàn=proper|妥协=tuǒxié=to compromise`],
    ['HSK 7–9', 'Part 5', `
疫|yì|epidemic|疫苗=yìmiáo=vaccine|免疫=miǎnyì=immune
拟|nǐ|to draft; to imitate|模拟=mónǐ=to simulate|虚拟=xūnǐ=virtual
耍|shuǎ|to play (with)|玩耍=wánshuǎ=to play|耍赖=shuǎlài=to act shamelessly
掩|yǎn|to cover up|掩盖=yǎngài=to cover up|掩饰=yǎnshì=to gloss over
脉|mài|pulse, vein|动脉=dòngmài=artery|脉搏=màibó=pulse
仇|chóu|hatred, enemy|报仇=bàochóu=to take revenge|仇恨=chóuhèn=hatred
邪|xié|evil|邪恶=xié'è=evil
耻|chǐ|shame|无耻=wúchǐ=shameless|可耻=kěchǐ=shameful`],
    ['HSK 7–9', 'Part 6', `
伪|wěi|false, fake|伪造=wěizào=to forge|虚伪=xūwěi=hypocritical
署|shǔ|office; to sign|签署=qiānshǔ=to sign|部署=bùshǔ=to deploy
蛮|mán|rough, savage|野蛮=yěmán=savage
痕|hén|mark, scar|痕迹=hénjì=trace|伤痕=shānghén=scar
汰|tài|to discard|淘汰=táotài=to eliminate
腾|téng|to soar|折腾=zhēteng=to toss about, to mess around|热腾腾=rèténgténg=steaming hot
瞬|shùn|blink, instant|瞬间=shùnjiān=instant|一瞬间=yīshùnjiān=in the blink of an eye
凌|líng|to rise above; ice|凌晨=língchén=before dawn`],
    ['HSK 7–9', 'Part 7', `
盯|dīng|to stare at|盯=dīng=to stare at
尸|shī|corpse|尸体=shītǐ=corpse
诈|zhà|to cheat|欺诈=qīzhà=to cheat|诈骗=zhàpiàn=fraud
颁|bān|to issue, to award|颁奖=bānjiǎng=to present an award|颁布=bānbù=to issue (a law)
缠|chán|to wind around; to pester|纠缠=jiūchán=to get tangled up|缠绕=chánrào=to twine around
艘|sōu|(for ships)|一艘船=yìsōuchuán=a ship
逮|dǎi|to catch · also dài, to arrest|逮捕=dàibǔ=to arrest|逮=dǎi=to catch
割|gē|to cut|切割=qiēgē=to cut|分割=fēngē=to cut up`],
    ['HSK 7–9', 'Part 8', `
衷|zhōng|heartfelt|衷心=zhōngxīn=heartfelt|初衷=chūzhōng=original intention
枚|méi|(for small flat things)|一枚金牌=yìméijīnpái=a gold medal
勒|lēi|to tie tightly|勒=lēi=to pull tight
惧|jù|to fear|恐惧=kǒngjù=fear
荒|huāng|waste, desolate|荒凉=huāngliáng=desolate|荒诞=huāngdàn=absurd
扯|chě|to pull; to chat|牵扯=qiānchě=to involve|扯=chě=to pull
慈|cí|kind, loving|慈善=císhàn=charity|慈祥=cíxiáng=kindly
癌|ái|cancer|癌症=áizhèng=cancer`],
    ['HSK 7–9', 'Part 9', `
雅|yǎ|elegant|优雅=yōuyǎ=elegant|文雅=wényǎ=refined
郁|yù|gloomy; dense|忧郁=yōuyù=melancholy|抑郁=yìyù=depressed
祸|huò|disaster|车祸=chēhuò=car accident|惹祸=rěhuò=to get into trouble
轰|hōng|boom|轰动=hōngdòng=to cause a stir|轰炸=hōngzhà=to bomb
嘿|hēi|hey|嘿=hēi=hey!
哼|hēng|to hum; hmph|哼=hēng=to hum
覆|fù|to cover; to overturn|覆盖=fùgài=to cover|颠覆=diānfù=to overthrow
赴|fù|to go to|赶赴=gǎnfù=to hurry to|奔赴=bēnfù=to rush to`],
    ['HSK 7–9', 'Part 10', `
抚|fǔ|to stroke, to comfort|抚养=fǔyǎng=to bring up (a child)|安抚=ānfǔ=to calm down
衰|shuāi|to decline|衰老=shuāilǎo=to grow old|衰退=shuāituì=recession
陈|chén|old, stale; (a surname)|陈旧=chénjiù=out of date|陈述=chénshù=to state
蠢|chǔn|stupid|愚蠢=yúchǔn=stupid
莫|mò|do not; none|莫名其妙=mòmíngqímiào=baffling|莫非=mòfēi=can it be that…?
臂|bì|arm|手臂=shǒubì=arm
挽|wǎn|to pull back; to save|挽救=wǎnjiù=to save|挽回=wǎnhuí=to retrieve
瓦|wǎ|tile|瓦解=wǎjiě=to fall apart`],
    ['HSK 7–9', 'Part 11', `
剥|bō|to strip off · also bāo, to peel|剥夺=bōduó=to deprive|剥削=bōxuē=to exploit
惹|rě|to provoke|惹祸=rěhuò=to get into trouble|惹=rě=to provoke
凑|còu|to put together|凑合=còuhe=to make do|凑巧=còuqiǎo=by chance
晃|huàng|to sway|摇晃=yáohuàng=to sway|一晃=yíhuàng=in a flash
赋|fù|to endow with|天赋=tiānfù=talent|赋予=fùyǔ=to give, to entrust
晶|jīng|crystal|水晶=shuǐjīng=crystal|结晶=jiéjīng=crystallization
涌|yǒng|to surge|涌现=yǒngxiàn=to emerge in large numbers|涌入=yǒngrù=to pour in
忌|jì|to avoid; jealous|妒忌=dùjì=to be jealous|忌口=jìkǒu=to avoid certain foods`],
    ['HSK 7–9', 'Part 12', `
钉|dīng|nail|钉子=dīngzi=nail
塌|tā|to collapse|倒塌=dǎotā=to collapse|一塌糊涂=yītāhútú=in a complete mess
侣|lǚ|companion|情侣=qínglǚ=couple, lovers|伴侣=bànlǚ=partner
熬|áo|to stew; to endure|熬夜=áoyè=to stay up late
躁|zào|restless, irritable|烦躁=fánzào=irritable|急躁=jízào=impatient
凝|níng|to solidify|凝固=nínggù=to solidify|凝聚=níngjù=to bring together
擅|shàn|to be good at; without permission|擅长=shàncháng=to be good at|擅自=shànzì=without permission
尬|gà|awkward|尴尬=gāngà=awkward`],
    ['HSK 7–9', 'Part 13', `
尴|gān|embarrassed|尴尬=gāngà=awkward
堪|kān|to bear, can|难堪=nánkān=embarrassing|不堪=bùkān=unbearable
掘|jué|to dig|挖掘=wājué=to dig out|发掘=fājué=to unearth
魔|mó|devil; magic|魔鬼=móguǐ=devil|魔术=móshù=magic trick
竭|jié|to use up completely|竭力=jiélì=to do your utmost|竭尽全力=jiéjìnquánlì=to spare no effort
婴|yīng|baby|婴儿=yīng'ér=baby
疏|shū|sparse; to neglect|疏忽=shūhu=to neglect|疏通=shūtōng=to clear (a blockage)
罩|zhào|to cover; cover|口罩=kǒuzhào=face mask|笼罩=lǒngzhào=to envelop`],
    ['HSK 7–9', 'Part 14', `
隆|lóng|grand; to swell|隆重=lóngzhòng=grand, solemn|兴隆=xīnglóng=thriving
妒|dù|jealous|妒忌=dùjì=to be jealous|嫉妒=jídù=to envy
灌|guàn|to pour in|灌输=guànshū=to instil|灌=guàn=to pour in
皆|jiē|all|比比皆是=bǐbǐjiēshì=to be found everywhere
携|xié|to carry, to take along|携带=xiédài=to carry with you|携手=xiéshǒu=hand in hand
栋|dòng|(for buildings)|一栋楼=yídònglóu=a building|栋梁=dòngliáng=pillar (of society)
稀|xī|rare; thin|稀少=xīshǎo=scarce|稀奇=xīqí=rare, strange
瞒|mán|to hide the truth|隐瞒=yǐnmán=to conceal`],
    ['HSK 7–9', 'Part 15', `
瘾|yǐn|addiction|上瘾=shàngyǐn=to be addicted|过瘾=guòyǐn=to satisfy a craving
迈|mài|to stride|迈进=màijìn=to stride forward|年迈=niánmài=old, aged
抹|mǒ|to wipe; to smear|涂抹=túmǒ=to smear on|抹=mǒ=to wipe, to apply
闷|mèn|bored, low|沉闷=chénmèn=dull, oppressive|烦闷=fánmèn=moody
葬|zàng|to bury (the dead)|葬礼=zànglǐ=funeral|埋葬=máizàng=to bury
讶|yà|surprised|惊讶=jīngyà=surprised
瘤|liú|tumour|肿瘤=zhǒngliú=tumour
弥|mí|to fill; full|弥补=míbǔ=to make up for|弥漫=mímàn=to fill the air`],
    ['HSK 7–9', 'Part 16', `
碑|bēi|stone tablet|纪念碑=jìniànbēi=monument|里程碑=lǐchéngbēi=milestone
契|qì|contract|默契=mòqì=tacit understanding|契约=qìyuē=contract
呈|chéng|to present; to show|呈现=chéngxiàn=to appear|辞呈=cíchéng=letter of resignation
钩|gōu|hook|钩子=gōuzi=hook|挂钩=guàgōu=to link up
贪|tān|greedy|贪污=tānwū=corruption|贪玩儿=tānwánr=to love playing too much
雕|diāo|to carve|雕刻=diāokè=to carve|雕塑=diāosù=sculpture
搅|jiǎo|to stir|打搅=dǎjiǎo=to disturb|搅=jiǎo=to stir
辜|gū|guilt|无辜=wúgū=innocent|辜负=gūfù=to let down`],
    ['HSK 7–9', 'Part 17', `
亦|yì|also (literary)|亦=yì=also (literary)
宰|zǎi|to slaughter; to rule|主宰=zhǔzǎi=to dominate|宰=zǎi=to slaughter
垫|diàn|to put under; pad|垫子=diànzi=cushion, mat|垫底=diàndǐ=to come last
骚|sāo|to disturb|骚扰=sāorǎo=to harass|骚乱=sāoluàn=riot
裸|luǒ|naked|裸露=luǒlù=bare, exposed
歧|qí|to branch off; different|歧视=qíshì=to discriminate|分歧=fēnqí=difference of opinion
纱|shā|gauze, yarn|婚纱=hūnshā=wedding dress
吼|hǒu|to roar|吼=hǒu=to roar`],
    ['HSK 7–9', 'Part 18', `
犬|quǎn|dog (literary)|警犬=jǐngquǎn=police dog
讼|sòng|lawsuit|诉讼=sùsòng=lawsuit
瑰|guī|precious, rose|瑰宝=guībǎo=treasure|玫瑰=méigui=rose
削|xuē|to cut down · also xiāo, to peel|削弱=xuēruò=to weaken|剥削=bōxuē=to exploit
邦|bāng|state, nation|联邦=liánbāng=federation
笼|lóng|cage; basket|笼子=lóngzi=cage|灯笼=dēnglong=lantern
叛|pàn|to rebel|背叛=bèipàn=to betray
奥|ào|profound|奥秘=àomì=mystery|奥运会=Àoyùnhuì=Olympic Games`],
    ['HSK 7–9', 'Part 19', `
辨|biàn|to tell apart|分辨=fēnbiàn=to distinguish|辨认=biànrèn=to identify
御|yù|to defend; imperial|防御=fángyù=to defend|抵御=dǐyù=to resist
喘|chuǎn|to pant|喘气=chuǎnqì=to pant|喘息=chuǎnxī=to catch your breath
僵|jiāng|stiff|僵硬=jiāngyìng=stiff|僵局=jiāngjú=deadlock
叠|dié|to pile up; to fold|重叠=chóngdié=to overlap|折叠=zhédié=to fold
翼|yì|wing|小心翼翼=xiǎoxīnyìyì=very carefully|机翼=jīyì=wing (of a plane)
槽|cáo|trough, groove|水槽=shuǐcáo=sink|跳槽=tiàocáo=to change jobs
棍|gùn|stick, rod|棍子=gùnzi=stick|棍棒=gùnbàng=club`],
    ['HSK 7–9', 'Part 20', `
勾|gōu|to hook; to tick off|勾结=gōujié=to collude|勾画=gōuhuà=to sketch out
轿|jiào|sedan chair|轿车=jiàochē=car, saloon car
呵|hē|to breathe out; ha|呵护=hēhù=to take good care of
蓄|xù|to save up|储蓄=chǔxù=savings|含蓄=hánxù=reserved, implicit
役|yì|service; battle|退役=tuìyì=to retire from service|战役=zhànyì=campaign, battle
惩|chéng|to punish|惩罚=chéngfá=to punish|惩处=chéngchǔ=to punish
妆|zhuāng|make-up|化妆=huàzhuāng=to put on make-up|嫁妆=jiàzhuang=dowry
捧|pěng|to hold in both hands|吹捧=chuīpěng=to flatter|捧场=pěngchǎng=to cheer someone on`],
    ['HSK 7–9', 'Part 21', `
贼|zéi|thief|贼=zéi=thief
誓|shì|to swear, oath|发誓=fāshì=to swear|宣誓=xuānshì=to take an oath
贿|huì|bribe|受贿=shòuhuì=to take bribes|贿赂=huìlù=bribe
唤|huàn|to call|呼唤=hūhuàn=to call out to|唤起=huànqǐ=to arouse
哀|āi|sorrow|悲哀=bēi'āi=sorrowful|哀求=āiqiú=to beg
搁|gē|to put (down)|耽搁=dānge=to delay|搁置=gēzhì=to shelve
齿|chǐ|tooth|牙齿=yáchǐ=tooth|咬牙切齿=yǎoyáqièchǐ=to gnash your teeth
搏|bó|to fight, to wrestle|搏斗=bódòu=to wrestle|拼搏=pīnbó=to give it your all`],
    ['HSK 7–9', 'Part 22', `
垂|chuí|to hang down|垂直=chuízhí=vertical|垂头丧气=chuítóusàngqì=downcast
坑|kēng|pit, hole|坑=kēng=pit
勋|xūn|merit|勋章=xūnzhāng=medal
玫|méi|rose|玫瑰=méigui=rose
刑|xíng|punishment (by law)|刑法=xíngfǎ=criminal law|刑事=xíngshì=criminal (case)
遥|yáo|far away|遥远=yáoyuǎn=far away|遥控=yáokòng=remote control
祭|jì|to offer a sacrifice|祭=jì=to offer a sacrifice|祭祀=jìsì=to sacrifice to the gods
捞|lāo|to fish out|打捞=dǎlāo=to salvage|捞=lāo=to fish out`],
    ['HSK 7–9', 'Part 23', `
辱|rǔ|to insult; disgrace|耻辱=chǐrǔ=disgrace|侮辱=wǔrǔ=to insult
愚|yú|foolish|愚蠢=yúchǔn=stupid|愚公移山=yúgōngyíshān=the foolish old man moves the mountains
涵|hán|to contain|内涵=nèihán=inner meaning|涵盖=hángài=to cover, to include
嫉|jí|to envy|嫉妒=jídù=to envy
咽|yàn|to swallow · also yān, throat|吞咽=tūnyàn=to swallow
贱|jiàn|cheap, low|贱=jiàn=cheap, low
溜|liū|to slip away|溜=liū=to slip away|溜达=liūda=to stroll
瓷|cí|porcelain|瓷器=cíqì=porcelain`],
    ['HSK 7–9', 'Part 24', `
刹|shā|to brake · also chà, an instant|刹车=shāchē=to brake|一刹那=yīchànà=in an instant
帆|fān|sail|帆船=fānchuán=sailing boat|一帆风顺=yīfānfēngshùn=plain sailing
皱|zhòu|wrinkle|皱=zhòu=to wrinkle|皱纹=zhòuwén=wrinkle
颠|diān|top; to jolt|颠倒=diāndǎo=to turn upside down|颠覆=diānfù=to overthrow
浴|yù|to bathe|浴室=yùshì=bathroom|沐浴=mùyù=to bathe
肾|shèn|kidney|肾=shèn=kidney
晰|xī|clear|清晰=qīngxī=clear
摧|cuī|to break, to destroy|摧毁=cuīhuǐ=to destroy|摧残=cuīcán=to ravage`],
    ['HSK 7–9', 'Part 25', `
拯|zhěng|to rescue|拯救=zhěngjiù=to rescue
乃|nǎi|to be; so (literary)|乃至=nǎizhì=and even
筒|tǒng|tube|话筒=huàtǒng=microphone|筒=tǒng=tube
崩|bēng|to collapse|崩溃=bēngkuì=to collapse
溃|kuì|to burst (a dam)|崩溃=bēngkuì=to collapse|溃疡=kuìyáng=ulcer
拓|tuò|to open up|开拓=kāituò=to open up|拓展=tuòzhǎn=to expand
渣|zhā|dregs|渣子=zhāzi=dregs
窃|qiè|to steal|窃取=qièqǔ=to steal|盗窃=dàoqiè=theft`],
    ['HSK 7–9', 'Part 26', `
喉|hóu|throat|喉咙=hóulóng=throat|咽喉=yānhóu=throat
纤|xiān|fine, thin|纤维=xiānwéi=fibre|化纤=huàxiān=synthetic fibre
漆|qī|paint, lacquer|油漆=yóuqī=paint
荡|dàng|to swing, to sway|动荡=dòngdàng=unrest|空荡荡=kōngdàngdàng=empty
腔|qiāng|cavity; tone of voice|口腔=kǒuqiāng=mouth cavity
攀|pān|to climb|攀登=pāndēng=to climb|攀升=pānshēng=to rise
壳|ké|shell|贝壳=bèiké=seashell|壳=ké=shell
芯|xīn|core, chip|芯片=xīnpiàn=chip`],
    ['HSK 7–9', 'Part 27', `
捷|jié|quick|敏捷=mǐnjié=nimble|快捷=kuàijié=quick
廉|lián|cheap; honest|廉价=liánjià=cheap|廉洁=liánjié=honest (not corrupt)
涯|yá|edge, limit|生涯=shēngyá=career
苍|cāng|grey, pale; dark green|苍白=cāngbái=pale|苍蝇=cāngying=fly
陶|táo|pottery|陶瓷=táocí=pottery and porcelain|陶醉=táozuì=enchanted
鹅|é|goose|天鹅=tiān'é=swan|鹅=é=goose
赐|cì|to grant|恩赐=ēncì=favour, gift|赐教=cìjiào=to give advice (polite)
芝|zhī|sesame (in 芝麻)|芝麻=zhīma=sesame|芝士=zhīshì=cheese`],
    ['HSK 7–9', 'Part 28', `
桩|zhuāng|stake; (for matters)|一桩事=yìzhuāngshì=a matter
舱|cāng|cabin, hold|机舱=jīcāng=cabin (of a plane)
侦|zhēn|to investigate|侦探=zhēntàn=detective|侦察=zhēnchá=to scout
筋|jīn|tendon, muscle|脑筋=nǎojīn=brains|伤脑筋=shāngnǎojīn=troublesome
缴|jiǎo|to pay, to hand over|缴费=jiǎofèi=to pay a fee|缴纳=jiǎonà=to pay (tax)
卸|xiè|to unload|装卸=zhuāngxiè=to load and unload|推卸=tuīxiè=to shirk
擎|qíng|to hold up|引擎=yǐnqíng=engine
爹|diē|dad|爹=diē=dad`],
    ['HSK 7–9', 'Part 29', `
窝|wō|nest, den|窝=wō=nest
腹|fù|belly|腹部=fùbù=abdomen
堡|bǎo|fortress, castle|城堡=chéngbǎo=castle|汉堡=hànbǎo=hamburger
酬|chóu|payment, reward|报酬=bàochou=pay|应酬=yìngchou=to socialize (for work)
祈|qí|to pray|祈祷=qídǎo=to pray
伏|fú|to lie face down|埋伏=máifú=to ambush|起伏=qǐfú=ups and downs
谱|pǔ|chart, score (music)|乐谱=yuèpǔ=sheet music|菜谱=càipǔ=menu, cookbook
斯|sī|this (literary); (in names)|斯文=sīwén=refined|俄罗斯=Éluósī=Russia`],
    ['HSK 7–9', 'Part 30', `
屑|xiè|crumbs|不屑=bùxiè=to disdain
兑|duì|to exchange|兑换=duìhuàn=to exchange|兑现=duìxiàn=to cash, to keep (a promise)
倦|juàn|tired|疲倦=píjuàn=tired|厌倦=yànjuàn=to be tired of
噪|zào|noisy|噪音=zàoyīn=noise|噪声=zàoshēng=noise
恒|héng|lasting, constant|永恒=yǒnghéng=eternal|恒心=héngxīn=perseverance
喻|yù|example, comparison|比喻=bǐyù=metaphor|家喻户晓=jiāyùhùxiǎo=known to everyone
罕|hǎn|rare|罕见=hǎnjiàn=rare|稀罕=xīhan=rare
墅|shù|villa|别墅=biéshù=villa`],
    ['HSK 7–9', 'Part 31', `
绎|yì|to unravel; endless|演绎=yǎnyì=to deduce|络绎不绝=luòyìbùjué=in an endless stream
鄙|bǐ|low, mean|鄙视=bǐshì=to despise|卑鄙=bēibǐ=mean, base
佑|yòu|to bless, to protect|保佑=bǎoyòu=to bless and protect
痴|chī|silly, obsessed|痴迷=chīmí=infatuated|痴心=chīxīn=infatuation
馈|kuì|to give (a present)|反馈=fǎnkuì=feedback|回馈=huíkuì=to give back
哄|hǒng|to coax · also hōng, roar of laughter|哄=hǒng=to coax|哄堂大笑=hōngtángdàxiào=to burst out laughing
兜|dōu|pocket|兜=dōu=pocket|兜售=dōushòu=to peddle
颈|jǐng|neck|颈部=jǐngbù=neck|瓶颈=píngjǐng=bottleneck`],
    ['HSK 7–9', 'Part 32', `
碳|tàn|carbon|二氧化碳=èryǎnghuàtàn=carbon dioxide|低碳=dītàn=low-carbon
嘲|cháo|to mock|嘲笑=cháoxiào=to laugh at|嘲弄=cháonòng=to mock
乞|qǐ|to beg|乞讨=qǐtǎo=to beg|乞求=qǐqiú=to beg for
遮|zhē|to cover, to block|遮挡=zhēdǎng=to shelter from|遮盖=zhēgài=to cover
狭|xiá|narrow|狭窄=xiázhǎi=narrow|狭小=xiáxiǎo=small and narrow
敞|chǎng|open, spacious|宽敞=kuānchang=spacious|敞开=chǎngkāi=to open wide
歹|dǎi|bad|歹徒=dǎitú=evildoer|好歹=hǎodǎi=good and bad, at any rate
弊|bì|fraud; drawback|作弊=zuòbì=to cheat (in an exam)|弊端=bìduān=drawback`],
    ['HSK 7–9', 'Part 33', `
猎|liè|to hunt|打猎=dǎliè=to go hunting|猎人=lièrén=hunter
贩|fàn|to sell; pedlar|小贩=xiǎofàn=pedlar|贩卖=fànmài=to sell, to traffic
履|lǚ|to carry out; shoe|履行=lǚxíng=to carry out|履历=lǚlì=career record
捏|niē|to pinch|捏=niē=to pinch
霜|shuāng|frost|雪上加霜=xuěshàngjiāshuāng=to make things even worse
蒸|zhēng|to steam|蒸发=zhēngfā=to evaporate|蒸=zhēng=to steam
焰|yàn|flame|火焰=huǒyàn=flame|焰火=yànhuǒ=fireworks
肢|zhī|limb|四肢=sìzhī=arms and legs|肢体=zhītǐ=limbs, body`],
    ['HSK 7–9', 'Part 34', `
肆|sì|without restraint|放肆=fàngsì=impudent|大肆=dàsì=wantonly
坛|tán|altar; forum|论坛=lùntán=forum|花坛=huātán=flower bed
磅|bàng|pound (weight)|磅=bàng=pound (weight)
募|mù|to raise (money), to recruit|募捐=mùjuān=to collect donations|招募=zhāomù=to recruit
沾|zhān|to be stained; to touch|沾光=zhānguāng=to benefit from someone|沾=zhān=to touch, to get wet
辐|fú|spoke; to radiate|辐射=fúshè=radiation
昂|áng|to rise; high|昂贵=ángguì=expensive|高昂=gāo'áng=high (of prices, spirits)
趴|pā|to lie on your stomach|趴=pā=to lie on your stomach`],
    ['HSK 7–9', 'Part 35', `
仙|xiān|immortal, fairy|神仙=shénxiān=immortal|仙女=xiānnǚ=fairy
姜|jiāng|ginger; (a surname)|姜=jiāng=ginger
掀|xiān|to lift (a cover)|掀起=xiānqǐ=to set off, to lift
戳|chuō|to poke; stamp|戳=chuō=to poke
曝|bào|to expose|曝光=bàoguāng=to expose, exposure
浑|hún|muddy; whole|浑身=húnshēn=from head to toe
宪|xiàn|constitution|宪法=xiànfǎ=constitution
粪|fèn|manure|粪便=fènbiàn=excrement`],
    ['HSK 7–9', 'Part 36', `
撼|hàn|to shake|震撼=zhènhàn=to shock, to shake
厦|shà|tall building|大厦=dàshà=tall building
隧|suì|tunnel|隧道=suìdào=tunnel
拌|bàn|to mix, to toss|搅拌=jiǎobàn=to stir|拌=bàn=to mix
溪|xī|stream|小溪=xiǎoxī=brook
瞪|dèng|to glare|目瞪口呆=mùdèngkǒudāi=dumbstruck|瞪=dèng=to glare
鹰|yīng|eagle|鹰=yīng=eagle
渗|shèn|to seep|渗透=shèntòu=to seep in`],
    ['HSK 7–9', 'Part 37', `
氓|máng|(in 流氓) rogue|流氓=liúmáng=rogue, hooligan
纹|wén|line, pattern|皱纹=zhòuwén=wrinkle|花纹=huāwén=pattern
勉|miǎn|to make an effort|勉强=miǎnqiǎng=to do with difficulty, to force|勉励=miǎnlì=to encourage
滥|làn|excessive; to overflow|滥用=lànyòng=to abuse, to misuse|泛滥=fànlàn=to flood
逆|nì|against, contrary|叛逆=pànnì=to rebel|逆=nì=against
奢|shē|extravagant|奢望=shēwàng=wild hope|奢侈=shēchǐ=luxurious
坠|zhuì|to fall, to drop|下坠=xiàzhuì=to fall|摇摇欲坠=yáoyáoyùzhuì=tottering
眨|zhǎ|to blink|眨眼=zhǎyǎn=to blink`],
    ['HSK 7–9', 'Part 38', `
粹|cuì|pure; essence|纯粹=chúncuì=pure, purely
镑|bàng|pound (money)|英镑=yīngbàng=pound sterling
框|kuàng|frame|框架=kuàngjià=framework|框=kuàng=frame
沫|mò|foam|泡沫=pàomò=foam
挠|náo|to scratch; to hinder|阻挠=zǔnáo=to obstruct|挠=náo=to scratch
驳|bó|to refute|反驳=fǎnbó=to retort|驳回=bóhuí=to reject
鹿|lù|deer|鹿=lù=deer
幢|zhuàng|(for buildings)|一幢楼=yízhuànglóu=a building`],
    ['HSK 7–9', 'Part 39', `
嚼|jiáo|to chew|嚼=jiáo=to chew
拘|jū|to detain; restrained|拘留=jūliú=to detain|拘束=jūshù=ill at ease
姆|mǔ|nurse, nanny|保姆=bǎomǔ=nanny
兹|zī|now, this (literary)|兹=zī=now, this (literary)
捆|kǔn|to tie in a bundle|捆绑=kǔnbǎng=to tie up|捆=kǔn=to bundle
虾|xiā|shrimp|虾=xiā=shrimp
翘|qiào|to stick up|翘=qiào=to stick up
陋|lòu|ugly, crude|丑陋=chǒulòu=ugly|简陋=jiǎnlòu=simple and crude`],
    ['HSK 7–9', 'Part 40', `
胀|zhàng|to swell, bloated|胀=zhàng=to swell|膨胀=péngzhàng=to expand
泣|qì|to weep|哭泣=kūqì=to weep|可歌可泣=kěgēkěqì=deeply moving
孔|kǒng|hole; Confucius|孔子=Kǒngzǐ=Confucius|孔=kǒng=hole
迄|qì|up to, until|迄今=qìjīn=so far|迄今为止=qìjīnwéizhǐ=up to now
肪|fáng|fat|脂肪=zhīfáng=fat
脂|zhī|fat, grease|脂肪=zhīfáng=fat|油脂=yóuzhī=grease
敷|fū|to apply (ointment)|敷=fū=to apply (a cream)
驱|qū|to drive (away)|驱动=qūdòng=to drive|驱逐=qūzhú=to expel`],
    ['HSK 7–9', 'Part 41', `
栽|zāi|to plant|栽培=zāipéi=to cultivate|栽=zāi=to plant
揽|lǎn|to take into your arms|招揽=zhāolǎn=to attract (customers)|一揽子=yīlǎnzi=all-inclusive
昧|mèi|ignorant; dim|愚昧=yúmèi=ignorant|冒昧=màomèi=to take the liberty
坟|fén|grave|坟墓=fénmù=grave
凤|fèng|phoenix (male)|凤凰=fènghuáng=phoenix
凰|huáng|phoenix (female)|凤凰=fènghuáng=phoenix
赂|lù|to bribe|贿赂=huìlù=to bribe
瘫|tān|paralysed|瘫痪=tānhuàn=paralysed`],
    ['HSK 7–9', 'Part 42', `
峡|xiá|gorge, strait|海峡=hǎixiá=strait|峡谷=xiágǔ=canyon
砖|zhuān|brick|砖=zhuān=brick|砖瓦=zhuānwǎ=bricks and tiles
颇|pō|rather, quite|颇=pō=rather
纽|niǔ|knot, button|纽扣=niǔkòu=button|纽带=niǔdài=tie, bond
淹|yān|to flood, to drown|淹没=yānmò=to submerge
熏|xūn|to smoke (food)|熏陶=xūntáo=to be influenced by
惫|bèi|exhausted|疲惫=píbèi=exhausted|疲惫不堪=píbèibùkān=worn out
丸|wán|pill, ball|丸=wán=pill, ball`],
    ['HSK 7–9', 'Part 43', `
帐|zhàng|tent, curtain|帐子=zhàngzi=mosquito net|帐篷=zhàngpeng=tent
馨|xīn|fragrant|温馨=wēnxīn=warm and cosy
饲|sì|to raise, to feed (animals)|饲养=sìyǎng=to raise (animals)|饲料=sìliào=animal feed
廊|láng|corridor|走廊=zǒuláng=corridor
诀|jué|secret of success; to part|秘诀=mìjué=secret (of success)|诀别=juébié=to part forever
唇|chún|lip|嘴唇=zuǐchún=lip
惕|tì|watchful|警惕=jǐngtì=to be on the alert
膝|xī|knee|膝盖=xīgài=knee`],
    ['HSK 7–9', 'Part 44', `
浸|jìn|to soak|浸泡=jìnpào=to soak|沉浸=chénjìn=to be immersed in
饶|ráo|to forgive; plentiful|饶=ráo=to forgive|富饶=fùráo=richly endowed
遣|qiǎn|to send (someone)|派遣=pàiqiǎn=to send, to dispatch|消遣=xiāoqiǎn=pastime
悦|yuè|pleased|喜悦=xǐyuè=joy|悦耳=yuè'ěr=pleasant to the ear
谍|dié|spy|间谍=jiàndié=spy
滞|zhì|stagnant, held up|停滞=tíngzhì=to stagnate|滞留=zhìliú=to be stranded
艇|tǐng|small boat|潜艇=qiántǐng=submarine|舰艇=jiàntǐng=naval vessels
巡|xún|to patrol|巡逻=xúnluó=to patrol`],
    ['HSK 7–9', 'Part 45', `
咙|lóng|throat (in 喉咙)|喉咙=hóulóng=throat
卑|bēi|low, humble|自卑=zìbēi=to feel inferior|卑鄙=bēibǐ=mean, base
丛|cóng|thicket|丛林=cónglín=jungle
逢|féng|to meet|每逢=měiféng=every time|逢=féng=to meet, to come upon
筛|shāi|to sieve|筛选=shāixuǎn=to select, to screen
臣|chén|minister, official|大臣=dàchén=minister|功臣=gōngchén=person who has given great service
爵|jué|rank of nobility|爵士=juéshì=knight, jazz
卜|bǔ|to tell fortunes|占卜=zhānbǔ=to tell fortunes|萝卜=luóbo=radish`],
    ['HSK 7–9', 'Part 46', `
锤|chuí|hammer|锤子=chuízi=hammer
瞄|miáo|to take aim|瞄准=miáozhǔn=to take aim at
捅|tǒng|to poke|捅=tǒng=to poke
艾|ài|mugwort; (in AIDS)|艾滋病=àizībìng=AIDS
驰|chí|to gallop, to speed|驰名=chímíng=famous|奔驰=bēnchí=to gallop, Mercedes-Benz
阱|jǐng|trap, pit|陷阱=xiànjǐng=trap
颖|yǐng|clever; new|新颖=xīnyǐng=new and original|脱颖而出=tuōyǐng'érchū=to stand out
丫|yā|fork; girl|丫头=yātou=girl`],
    ['HSK 7–9', 'Part 47', `
伯|bó|uncle (father's elder brother)|伯父=bófù=uncle|伯母=bómǔ=aunt
巷|xiàng|lane, alley|大街小巷=dàjiēxiǎoxiàng=streets and alleys
衔|xián|to hold in the mouth; rank|头衔=tóuxián=title|衔接=xiánjiē=to link up
旨|zhǐ|purpose|宗旨=zōngzhǐ=purpose, aim|旨在=zhǐzài=to aim at
呕|ǒu|to vomit|呕吐=ǒutù=to vomit
揍|zòu|to beat (someone)|揍=zòu=to beat up
斩|zhǎn|to chop off|斩草除根=zhǎncǎochúgēn=to pull up by the roots|斩钉截铁=zhǎndīngjiétiě=resolute
拽|zhuài|to pull hard|拽=zhuài=to pull hard`],
    ['HSK 7–9', 'Part 48', `
碌|lù|busy|忙碌=mánglù=busy
卦|guà|divination sign|八卦=bāguà=the eight trigrams, gossip
慨|kǎi|deeply moved; generous|感慨=gǎnkǎi=to sigh with emotion|慷慨=kāngkǎi=generous
煌|huáng|brilliant|辉煌=huīhuáng=splendid
帖|tiě|note, card; post (online)|请帖=qǐngtiě=invitation card|帖子=tiězi=post (on a forum)
炬|jù|torch|火炬=huǒjù=torch
宵|xiāo|night|通宵=tōngxiāo=all night|元宵节=YuánxiāoJié=Lantern Festival
绣|xiù|to embroider|刺绣=cìxiù=embroidery`],
    ['HSK 7–9', 'Part 49', `
芒|máng|ray; awn; (in mango)|光芒=guāngmáng=rays of light|芒果=mángguǒ=mango
悼|dào|to mourn|悼念=dàoniàn=to mourn|追悼会=zhuīdàohuì=memorial service
摊|tān|to spread out; stall|摊=tān=stall|分摊=fēntān=to share (costs)
盈|yíng|to be full; surplus|盈利=yínglì=profit|充盈=chōngyíng=full
匿|nì|to hide|匿名=nìmíng=anonymous|藏匿=cángnì=to hide
绷|bēng|to stretch tight|绷带=bēngdài=bandage|绷=bēng=to stretch tight
烘|hōng|to dry by heat, to bake|烘干=hōnggān=to dry by heat|暖烘烘=nuǎnhōnghōng=nice and warm
橙|chéng|orange|橙汁=chéngzhī=orange juice|橙子=chéngzi=orange`],
    ['HSK 7–9', 'Part 50', `
憋|biē|to hold back|憋=biē=to hold back
榨|zhà|to press (juice)|榨=zhà=to press (juice)|压榨=yāzhà=to squeeze, to exploit
剔|tī|to pick out|挑剔=tiāoti=picky|剔除=tīchú=to get rid of
茫|máng|vast; vague|茫然=mángrán=at a loss|茫茫=mángmáng=boundless
烹|pēng|to cook|烹调=pēngtiáo=to cook
侮|wǔ|to insult|侮辱=wǔrǔ=to insult
旱|hàn|drought, dry|干旱=gānhàn=drought|旱灾=hànzāi=drought disaster
铲|chǎn|shovel|铲子=chǎnzi=shovel, spatula`],
    ['HSK 7–9', 'Part 51', `
沮|jǔ|dejected|沮丧=jǔsàng=dejected
庞|páng|huge|庞大=pángdà=huge
殿|diàn|palace, hall|宫殿=gōngdiàn=palace|殿堂=diàntáng=palace, hall
炖|dùn|to stew|炖=dùn=to stew
凸|tū|to stick out|凹凸=āotū=uneven|凸显=tūxiǎn=to stand out clearly
俘|fú|to capture; prisoner of war|俘获=fúhuò=to capture
伐|fá|to cut down, to attack|步伐=bùfá=pace, step
稚|zhì|young, childish|幼稚=yòuzhì=childish`],
    ['HSK 7–9', 'Part 52', `
揣|chuǎi|to guess, to estimate|揣测=chuǎicè=to guess|揣摩=chuǎimó=to try to figure out
株|zhū|(for plants); tree trunk|株=zhū=for plants, trees
弦|xián|string (of a bow, an instrument)|扣人心弦=kòurénxīnxián=thrilling
睹|dǔ|to see|目睹=mùdǔ=to witness|耳闻目睹=ěrwénmùdǔ=to see and hear for yourself
勿|wù|do not|勿=wù=do not|请勿=qǐngwù=please do not
蔑|miè|to despise|蔑视=mièshì=to despise|轻蔑=qīngmiè=contemptuous
蹦|bèng|to hop, to jump|蹦=bèng=to hop
谴|qiǎn|to condemn|谴责=qiǎnzé=to condemn`],
    ['HSK 7–9', 'Part 53', `
泻|xiè|to pour out; diarrhoea|腹泻=fùxiè=diarrhoea
紊|wěn|in disorder, tangled|紊乱=wěnluàn=disorder|有条不紊=yǒutiáobùwěn=orderly
儒|rú|Confucian, scholar|儒家=Rújiā=Confucian school|儒学=rúxué=Confucianism
灿|càn|brilliant|灿烂=cànlàn=brilliant, splendid
冤|yuān|injustice, wrong|冤=yuān=injustice|冤枉=yuānwang=to wrong someone
淌|tǎng|to drip, to trickle|流淌=liútǎng=to flow
舟|zhōu|boat|龙舟=lóngzhōu=dragon boat|同舟共济=tóngzhōugòngjì=in the same boat
岩|yán|rock, cliff|岩石=yánshí=rock`],
    ['HSK 7–9', 'Part 54', `
牧|mù|to herd|牧民=mùmín=herdsman|牧场=mùchǎng=pasture
豹|bào|leopard|豹=bào=leopard|豹子=bàozi=leopard
氏|shì|clan, family name|姓氏=xìngshì=surname|摄氏度=shèshìdù=degree Celsius
掐|qiā|to pinch, to nip off|掐=qiā=to pinch
棘|jí|thorns|棘手=jíshǒu=tricky, thorny
滨|bīn|shore|海滨=hǎibīn=seashore|滨海=bīnhǎi=coastal
虐|nüè|cruel|虐待=nüèdài=to mistreat
渔|yú|to fish|渔民=yúmín=fisherman|渔船=yúchuán=fishing boat`],
    ['HSK 7–9', 'Part 55', `
窒|zhì|to block, to stifle|窒息=zhìxī=to suffocate
玄|xuán|profound, mysterious|玄机=xuánjī=hidden secret
洽|qià|to agree, to be in harmony|洽谈=qiàtán=to negotiate|融洽=róngqià=harmonious
泽|zé|marsh; lustre|光泽=guāngzé=lustre|沼泽=zhǎozé=swamp
舔|tiǎn|to lick|舔=tiǎn=to lick
崭|zhǎn|brand-new; towering|崭新=zhǎnxīn=brand-new
贬|biǎn|to belittle, to lower in value|贬低=biǎndī=to belittle|贬值=biǎnzhí=to lose value
蚊|wén|mosquito|蚊子=wénzi=mosquito|蚊帐=wénzhàng=mosquito net`],
    ['HSK 7–9', 'Part 56', `
淋|lín|to be drenched, to pour|淋=lín=to get drenched|淋浴=línyù=shower
隶|lì|servant, slave; to be under|奴隶=núlì=slave|隶属=lìshǔ=to belong to
奴|nú|slave|奴隶=núlì=slave
挫|cuò|to defeat; setback|挫折=cuòzhé=setback
帜|zhì|flag|旗帜=qízhì=flag, banner
伺|cì|to wait on · also sì, to watch for|伺候=cìhou=to wait on|伺机=sìjī=to wait for an opportunity
呛|qiāng|to choke (on food)|呛=qiāng=to choke|够呛=gòuqiàng=unbearable, terrible
吩|fēn|to instruct (in 吩咐)|吩咐=fēnfù=to tell, to instruct`],
    ['HSK 7–9', 'Part 57', `
沸|fèi|to boil|沸腾=fèiténg=to boil|沸沸扬扬=fèifèiyángyáng=in an uproar
拧|níng|to twist, to wring · also nǐng, to screw|拧=níng=to twist, to wring
缚|fù|to tie up|束缚=shùfù=to tie down
垮|kuǎ|to collapse|垮=kuǎ=to collapse|打垮=dǎkuǎ=to crush
腻|nì|greasy; tired of|油腻=yóunì=greasy|细腻=xìnì=fine, delicate
竖|shù|vertical; to set upright|竖=shù=vertical|横七竖八=héngqīshùbā=in disorder
蔓|màn|vine; to spread|蔓延=mànyán=to spread
靴|xuē|boot|靴子=xuēzi=boots`],
    ['HSK 7–9', 'Part 58', `
堤|dī|dike|堤=dī=dike|堤坝=dībà=dams and dikes
酿|niàng|to brew|酿造=niàngzào=to brew
腕|wàn|wrist|手腕=shǒuwàn=wrist, tactics
芽|yá|bud, sprout|发芽=fāyá=to sprout|芽=yá=bud, sprout
毅|yì|resolute, firm|毅力=yìlì=willpower|毅然=yìrán=resolutely
淀|diàn|to settle; sediment|淀粉=diànfěn=starch|沉淀=chéndiàn=to settle, sediment
熄|xī|to put out (fire, light)|熄灭=xīmiè=to go out, to put out|熄火=xīhuǒ=to stall (engine)
橘|jú|tangerine|橘子=júzi=tangerine`],
    ['HSK 7–9', 'Part 59', `
镶|xiāng|to inlay, to set|镶=xiāng=to inlay, to set|镶嵌=xiāngqiàn=to inlay
啸|xiào|to howl, to roar|海啸=hǎixiào=tsunami|呼啸=hūxiào=to whistle, to howl
魄|pò|soul; vigour|魄力=pòlì=boldness|气魄=qìpò=spirit, daring
挚|zhì|sincere|真挚=zhēnzhì=sincere|诚挚=chéngzhì=sincere
扛|káng|to carry on the shoulder|扛=káng=to carry on the shoulder
炫|xuàn|to dazzle, to show off|炫耀=xuànyào=to show off
枯|kū|withered, dried up|枯燥=kūzào=dull, dry|枯竭=kūjié=dried up, exhausted
啃|kěn|to gnaw|啃=kěn=to gnaw`],
    ['HSK 7–9', 'Part 60', `
寝|qǐn|to sleep; bedroom|寝室=qǐnshì=dormitory room|废寝忘食=fèiqǐnwàngshí=to forget to eat and sleep
篷|péng|awning, sail|帐篷=zhàngpeng=tent|敞篷车=chǎngpéngchē=convertible
穴|xué|cave, den; acupuncture point|洞穴=dòngxué=cave|穴位=xuéwèi=acupuncture point
稻|dào|rice (the plant)|水稻=shuǐdào=paddy rice|稻草=dàocǎo=rice straw
颤|chàn|to tremble|颤抖=chàndǒu=to tremble
剖|pōu|to cut open|解剖=jiěpōu=to dissect
哨|shào|whistle; sentry|口哨=kǒushào=whistle
霍|huò|suddenly|挥霍=huīhuò=to squander|霍乱=huòluàn=cholera`],
    ['HSK 7–9', 'Part 61', `
吁|yù|to appeal · also xū, to sigh|呼吁=hūyù=to appeal, to call on
铝|lǚ|aluminium|铝=lǚ=aluminium
堕|duò|to fall, to sink|堕落=duòluò=to become corrupt
凹|āo|sunken, concave|凹=āo=sunken, concave|凹凸=āotū=uneven
挪|nuó|to move, to shift|挪=nuó=to move, to shift
铭|míng|to engrave; inscription|铭记=míngjì=to remember forever|座右铭=zuòyòumíng=motto
霸|bà|tyrant|霸道=bàdào=domineering|霸占=bàzhàn=to seize by force
荧|yíng|to glow faintly|荧光=yíngguāng=fluorescence|荧屏=yíngpíng=TV screen`],
    ['HSK 7–9', 'Part 62', `
澄|chéng|clear|澄清=chéngqīng=to clear up, to clarify
绵|mián|soft; continuous|海绵=hǎimián=sponge|连绵=liánmián=continuous
劈|pī|to split, to chop|劈=pī=to split, to chop
饥|jī|hungry|饥饿=jī'è=hunger|忍饥挨饿=rěnjīái'è=to starve
溢|yì|to overflow|洋溢=yángyì=to brim with
匪|fěi|bandit|土匪=tǔfěi=bandit|匪徒=fěitú=gangster
萝|luó|radish (in 萝卜); vine|萝卜=luóbo=radish|胡萝卜=húluóbo=carrot
阁|gé|pavilion; cabinet|内阁=nèigé=cabinet (government)`],
    ['HSK 7–9', 'Part 63', `
赤|chì|red; bare|赤道=chìdào=equator|赤字=chìzì=deficit
叨|dāo|to chatter|唠叨=láodao=to nag|叨=dāo=to chatter
仗|zhàng|battle; to rely on|打仗=dǎzhàng=to fight a war
龟|guī|turtle|龟=guī=turtle|乌龟=wūguī=tortoise
僚|liáo|official; colleague|官僚=guānliáo=bureaucrat|官僚主义=guānliáozhǔyì=bureaucracy
斥|chì|to scold; to repel|排斥=páichì=to exclude, to reject
谣|yáo|rumour; folk song|谣言=yáoyán=rumour|民谣=mínyáo=folk song
瞩|zhǔ|to gaze at|瞩目=zhǔmù=to attract attention|举世瞩目=jǔshìzhǔmù=watched by the whole world`],
    ['HSK 7–9', 'Part 64', `
痪|huàn|paralysis (in 瘫痪)|瘫痪=tānhuàn=paralysed
恕|shù|to forgive|宽恕=kuānshù=to forgive|饶恕=ráoshù=to forgive
钙|gài|calcium|钙=gài=calcium|补钙=bǔgài=to take calcium
茅|máo|thatch grass|茅台酒=máotáijiǔ=Maotai liquor|茅屋=máowū=thatched cottage
鲁|lǔ|rude, rash|粗鲁=cūlǔ=rude
畏|wèi|to fear|畏惧=wèijù=to fear|畏缩=wèisuō=to cower
扒|bā|to dig up, to strip off · also pá, to rake|扒=bā=to strip off, to dig up
菇|gū|mushroom|蘑菇=mógu=mushroom|香菇=xiānggū=shiitake mushroom`],
    ['HSK 7–9', 'Part 65', `
蘑|mó|mushroom (in 蘑菇)|蘑菇=mógu=mushroom
钞|chāo|banknote|钞票=chāopiào=banknote|现钞=xiànchāo=cash
桑|sāng|mulberry tree|桑拿=sāngná=sauna|桑树=sāngshù=mulberry tree
徊|huái|to pace, to hesitate (in 徘徊)|徘徊=páihuái=to pace back and forth
徘|pái|to pace, to hesitate (in 徘徊)|徘徊=páihuái=to pace back and forth
黎|lí|dark; multitude|黎明=límíng=daybreak
屠|tú|to slaughter|屠杀=túshā=to massacre|屠宰=túzǎi=to slaughter
琢|zhuó|to carve jade · also zuó, to ponder (in 琢磨)|琢磨=zuómo=to think over`],
    ['HSK 7–9', 'Part 66', `
殴|ōu|to beat up|殴打=ōudǎ=to beat up
伦|lún|human relationships, ethics|伦理=lúnlǐ=ethics|天伦之乐=tiānlúnzhīlè=family happiness
兽|shòu|beast|野兽=yěshòu=wild beast
凿|záo|chisel; to bore|凿=záo=to bore, to chisel|确凿=quèzáo=conclusive
隙|xì|crack, gap|空隙=kòngxì=gap|间隙=jiànxì=interval, gap
唐|táng|the Tang dynasty|唐代=Tángdài=Tang dynasty|荒唐=huāngtáng=absurd
囚|qiú|prisoner; to imprison|囚犯=qiúfàn=prisoner
泌|mì|to secrete|分泌=fēnmì=to secrete`],
    ['HSK 7–9', 'Part 67', `
懈|xiè|slack|不懈=bùxiè=untiring|坚持不懈=jiānchíbùxiè=to keep at it
岳|yuè|high mountain; wife's parents|岳父=yuèfù=wife's father|岳母=yuèmǔ=wife's mother
聋|lóng|deaf|聋人=lóngrén=deaf person
窜|cuàn|to flee, to scurry|窜=cuàn=to flee, to scurry|逃窜=táocuàn=to flee
裕|yù|plentiful|富裕=fùyù=prosperous|充裕=chōngyù=ample`],
    ['HSK 7–9', 'Part 68', `
坪|píng|level ground|草坪=cǎopíng=lawn
穆|mù|solemn|穆斯林=mùsīlín=Muslim|肃穆=sùmù=solemn
僻|pì|remote|偏僻=piānpì=remote|僻静=pìjìng=secluded
崖|yá|cliff|悬崖=xuányá=cliff
衍|yǎn|to spread out|衍生=yǎnshēng=to derive|敷衍=fūyǎn=to do half-heartedly
痹|bì|numb|麻痹=mábì=paralysis, to numb
绅|shēn|gentleman|绅士=shēnshì=gentleman
哑|yǎ|mute, hoarse|哑=yǎ=mute, hoarse|聋哑=lóngyǎ=deaf and mute`],
    ['HSK 7–9', 'Part 69', `
盏|zhǎn|small cup; (for lamps)|盏=zhǎn=small cup, for lamps
揉|róu|to rub, to knead|揉=róu=to rub, to knead
鲨|shā|shark|鲨鱼=shāyú=shark
壤|rǎng|soil|土壤=tǔrǎng=soil
婪|lán|greedy|贪婪=tānlán=greedy
侈|chǐ|extravagant|奢侈=shēchǐ=luxurious
峻|jùn|steep; severe|严峻=yánjùn=grim, severe
舆|yú|the public; carriage|舆论=yúlùn=public opinion`],
    ['HSK 7–9', 'Part 70', `
弓|gōng|bow (for arrows)|弓=gōng=bow (for arrows)
叭|bā|horn (in 喇叭)|喇叭=lǎba=horn, loudspeaker
喇|lǎ|horn (in 喇叭)|喇叭=lǎba=horn, loudspeaker
愣|lèng|dazed|愣=lèng=dazed|发愣=fālèng=to stare blankly
勃|bó|thriving; suddenly|蓬勃=péngbó=vigorous|朝气蓬勃=zhāoqìpéngbó=full of youthful energy
翁|wēng|old man|富翁=fùwēng=rich man
崛|jué|to rise abruptly|崛起=juéqǐ=to rise suddenly
蝇|yíng|fly (insect)|苍蝇=cāngying=fly`],
    ['HSK 7–9', 'Part 71', `
搂|lǒu|to hug|搂=lǒu=to hug
袱|fú|cloth wrapper|包袱=bāofu=bundle, burden
豁|huō|to break open · also huò, clear, open|豁出去=huōchuqu=to go all out|豁达=huòdá=open-minded
蕴|yùn|to contain, to hold|蕴藏=yùncáng=to hold in store|底蕴=dǐyùn=inside depth
锈|xiù|rust|生锈=shēngxiù=to rust|锈=xiù=rust
畸|jī|abnormal|畸形=jīxíng=deformed, abnormal
蔽|bì|to cover, to hide|隐蔽=yǐnbì=to hide, hidden
揪|jiū|to grab|揪=jiū=to grab`],
    ['HSK 7–9', 'Part 72', `
锡|xī|tin|锡=xī=tin|无锡=Wúxī=Wuxi (city)
畔|pàn|bank, side|河畔=hépàn=riverside
肇|zhào|to cause, to start|肇事=zhàoshì=to cause an accident
窍|qiào|knack; opening|窍门=qiàomén=knack, trick|诀窍=juéqiào=secret, trick
诵|sòng|to recite|朗诵=lǎngsòng=to read aloud|背诵=bèisòng=to recite from memory
拢|lǒng|to gather together|拉拢=lālǒng=to win over|靠拢=kàolǒng=to draw close
蹭|cèng|to rub against|蹭=cèng=to rub against, to scrounge
蛙|wā|frog|青蛙=qīngwā=frog`],
    ['HSK 7–9', 'Part 73', `
葱|cōng|spring onion|葱=cōng=spring onion|洋葱=yángcōng=onion
亩|mǔ|mu (a sixth of an acre)|亩=mǔ=mu (a sixth of an acre)
撬|qiào|to pry open|撬=qiào=to pry open
屡|lǚ|repeatedly|屡次=lǚcì=repeatedly|屡=lǚ=repeatedly
倔|jué|stubborn|倔强=juéjiàng=stubborn
慷|kāng|generous (in 慷慨)|慷慨=kāngkǎi=generous
绰|chuò|ample; graceful|绰号=chuòhào=nickname|阔绰=kuòchuò=lavish
唾|tuò|saliva, to spit|唾液=tuòyè=saliva|唾沫=tuòmo=spittle`],
    ['HSK 7–9', 'Part 74', `
溅|jiàn|to splash|溅=jiàn=to splash
叼|diāo|to hold in the mouth|叼=diāo=to hold in the mouth
磕|kē|to knock against|磕=kē=to knock against|磕头=kētóu=to kowtow
衅|xìn|quarrel|挑衅=tiǎoxìn=to provoke
膨|péng|to swell|膨胀=péngzhàng=to expand
滤|lǜ|to filter|过滤=guòlǜ=to filter|滤=lǜ=to filter
津|jīn|saliva; ford|津津有味=jīnjīnyǒuwèi=with relish|津贴=jīntiē=allowance
泊|bó|to moor · also pō, lake|停泊=tíngbó=to anchor|湖泊=húpō=lake`],
    ['HSK 7–9', 'Part 75', `
翔|xiáng|to soar|飞翔=fēixiáng=to soar|翱翔=áoxiáng=to soar
糙|cāo|rough|粗糙=cūcāo=rough, coarse
焚|fén|to burn|焚烧=fénshāo=to burn|心急如焚=xīnjírúfén=burning with impatience
掺|chān|to mix in|掺=chān=to mix in
妄|wàng|absurd, rash|妄想=wàngxiǎng=wishful thinking
卓|zhuó|outstanding|卓越=zhuóyuè=outstanding
瀑|pù|waterfall|瀑布=pùbù=waterfall
鳄|è|crocodile|鳄鱼=èyú=crocodile`],
    ['HSK 7–9', 'Part 76', `
辟|pì|to open up|开辟=kāipì=to open up|开天辟地=kāitiānpìdì=since the world began
痰|tán|phlegm|痰=tán=phlegm
潇|xiāo|carefree (in 潇洒)|潇洒=xiāosǎ=carefree, natural
烁|shuò|to sparkle|闪烁=shǎnshuò=to twinkle
卵|luǎn|egg, ovum|卵=luǎn=egg, ovum|产卵=chǎnluǎn=to lay eggs
棺|guān|coffin|棺材=guāncai=coffin
虏|lǔ|captive|俘虏=fúlǔ=captive
赁|lìn|to rent|租赁=zūlìn=to rent`],
    ['HSK 7–9', 'Part 77', `
唠|láo|to chatter (in 唠叨)|唠叨=láodao=to nag
耸|sǒng|to tower; to shrug|耸立=sǒnglì=to tower|耸肩=sǒngjiān=to shrug
畜|chù|livestock · also xù, to raise animals|牲畜=shēngchù=livestock|畜牧=xùmù=animal husbandry
辖|xiá|to govern|管辖=guǎnxiá=to have jurisdiction over
斑|bān|spot, stripe|斑点=bāndiǎn=spot|斑马=bānmǎ=zebra
绯|fēi|scarlet|绯闻=fēiwén=sex scandal
酥|sū|crispy, flaky|酥=sū=crispy, flaky
拙|zhuō|clumsy|笨拙=bènzhuō=clumsy|拙劣=zhuōliè=clumsy, inferior`],
    ['HSK 7–9', 'Part 78', `
譬|pì|example|譬如=pìrú=for example
韧|rèn|tough but flexible|坚韧=jiānrèn=tough|韧性=rènxìng=toughness
稽|jī|to examine|滑稽=huájī=comical|稽查=jīchá=to inspect
谬|miù|absurd, wrong|荒谬=huāngmiù=absurd
喧|xuān|noisy|喧闹=xuānnào=noisy|喧哗=xuānhuá=uproar
奠|diàn|to lay (a foundation); to make offerings|奠定=diàndìng=to establish|祭奠=jìdiàn=to hold a memorial ceremony
沐|mù|to bathe|沐浴=mùyù=to bathe|沐浴露=mùyùlù=shower gel
寡|guǎ|few; widowed|寡妇=guǎfu=widow|孤陋寡闻=gūlòuguǎwén=ignorant and ill-informed`],
    ['HSK 7–9', 'Part 79', `
俭|jiǎn|thrifty|节俭=jiéjiǎn=thrifty|勤俭=qínjiǎn=hardworking and thrifty
萎|wěi|to wither|萎缩=wěisuō=to wither, to shrink
墟|xū|ruins|废墟=fèixū=ruins
仁|rén|benevolent|仁慈=réncí=benevolent|见仁见智=jiànrénjiànzhì=opinions differ
踹|chuài|to kick|踹=chuài=to kick
苛|kē|harsh|苛刻=kēkè=harsh
锯|jù|saw|锯=jù=saw|锯子=jùzi=saw
蚀|shí|to erode, to eat away|腐蚀=fǔshí=to corrode`],
    ['HSK 7–9', 'Part 80', `
垄|lǒng|ridge (in a field)|垄断=lǒngduàn=to monopolize
赫|hè|grand, striking|显赫=xiǎnhè=illustrious|赫然=hèrán=strikingly
螺|luó|snail; spiral|螺丝=luósī=screw|螺丝钉=luósīdīng=screw
酝|yùn|to brew|酝酿=yùnniàng=to brew, to prepare
拣|jiǎn|to pick out|拣=jiǎn=to pick out
捍|hàn|to defend|捍卫=hànwèi=to defend
君|jūn|lord, gentleman|君子=jūnzǐ=man of noble character
拎|līn|to carry (in the hand)|拎=līn=to carry (in the hand)`],
    ['HSK 7–9', 'Part 81', `
驭|yù|to drive, to control|驾驭=jiàyù=to drive, to control
鸣|míng|to cry (of birds); to sound|共鸣=gòngmíng=resonance|鸣=míng=to cry (of birds)
扳|bān|to pull|扳=bān=to pull
丐|gài|beggar|乞丐=qǐgài=beggar
诧|chà|astonished|诧异=chàyì=astonished|惊诧=jīngchà=amazed
攒|zǎn|to save up|攒=zǎn=to save up
虔|qián|devout|虔诚=qiánchéng=devout
逊|xùn|modest; inferior|谦逊=qiānxùn=modest|逊色=xùnsè=inferior`],
    ['HSK 7–9', 'Part 82', `
驯|xùn|tame|驯=xùn=tame, to tame
庸|yōng|mediocre|庸俗=yōngsú=vulgar|中庸=zhōngyōng=golden mean
哗|huá|uproar|喧哗=xuānhuá=uproar|哗然=huárán=in an uproar
撇|piē|to cast aside · also piě, to fling|撇=piē=to cast aside
搓|cuō|to rub (between the hands)|搓=cuō=to rub (between the hands)
秤|chèng|scales|秤=chèng=scales
缸|gāng|vat, tank|缸=gāng=vat, tank|浴缸=yùgāng=bathtub
跤|jiāo|a fall|摔跤=shuāijiāo=to fall over, to wrestle`],
    ['HSK 7–9', 'Part 83', `
桨|jiǎng|oar|船桨=chuánjiǎng=oar|桨=jiǎng=oar
彰|zhāng|to make known; clear|表彰=biǎozhāng=to honour
赎|shú|to redeem|赎=shú=to redeem
菊|jú|chrysanthemum|菊花=júhuā=chrysanthemum
捂|wǔ|to cover (with the hand)|捂=wǔ=to cover (with the hand)
敛|liǎn|to hold back; to collect|收敛=shōuliǎn=to restrain oneself
掰|bāi|to break apart (with the hands)|掰=bāi=to break apart (with the hands)
筝|zhēng|kite; zither|风筝=fēngzheng=kite|古筝=gǔzhēng=zither`],
    ['HSK 7–9', 'Part 84', `
陡|dǒu|steep|陡=dǒu=steep|陡峭=dǒuqiào=steep
昆|kūn|insect (in 昆虫)|昆虫=kūnchóng=insect
梢|shāo|tip (of a branch)|树梢=shùshāo=treetop
汹|xiōng|surging (in 汹涌)|汹涌=xiōngyǒng=surging
郑|zhèng|solemn (in 郑重); (a surname)|郑重=zhèngzhòng=solemn, serious
阐|chǎn|to explain|阐述=chǎnshù=to expound
廓|kuò|outline; wide|轮廓=lúnkuò=outline
蒜|suàn|garlic|蒜=suàn=garlic|大蒜=dàsuàn=garlic`],
    ['HSK 7–9', 'Part 85', `
槛|kǎn|threshold|门槛=ménkǎn=threshold, doorstep
婿|xù|son-in-law|女婿=nǚxu=son-in-law
抒|shū|to express (feelings)|抒情=shūqíng=to express emotion|各抒己见=gèshūjǐjiàn=everyone gives their own view
坝|bà|dam|堤坝=dībà=dams and dikes|坝=bà=dam
杠|gàng|bar, lever|杠杆=gànggǎn=lever|杠铃=gànglíng=barbell
涕|tì|tears; snot|鼻涕=bítì=snot
绽|zhàn|to burst open|绽放=zhànfàng=to blossom
爪|zhuǎ|claw · also zhǎo, claw|爪子=zhuǎzi=claw, paw`],
    ['HSK 7–9', 'Part 86', `
蹬|dēng|to step on, to push with the foot|蹬=dēng=to push with the foot
枉|wǎng|in vain; to wrong|冤枉=yuānwang=to wrong someone
溯|sù|to go upstream; to trace back|追溯=zhuīsù=to trace back to
魁|kuí|chief|夺魁=duókuí=to win first place|罪魁祸首=zuìkuíhuòshǒu=chief culprit
颊|jiá|cheek|脸颊=liǎnjiá=cheek
畴|chóu|category; field|范畴=fànchóu=category
剃|tì|to shave|剃=tì=to shave
芭|bā|banana plant; (in ballet)|芭蕾=bālěi=ballet`],
    ['HSK 7–9', 'Part 87', `
蕾|lěi|flower bud|芭蕾=bālěi=ballet|花蕾=huālěi=flower bud
垒|lěi|to build (by piling up); rampart|堡垒=bǎolěi=fortress|垒=lěi=to build by piling up
杖|zhàng|walking stick|拐杖=guǎizhàng=walking stick
缉|jī|to arrest|通缉=tōngjī=to order an arrest
焕|huàn|shining|焕发=huànfā=to glow, to shine|容光焕发=róngguānghuànfā=glowing with health
捎|shāo|to bring along (for someone)|捎=shāo=to bring along (for someone)
萌|méng|to sprout; cute|萌芽=méngyá=to sprout, bud|萌发=méngfā=to sprout
矣|yǐ|(final particle, literary)|矣=yǐ=final particle (literary)`],
    ['HSK 7–9', 'Part 88', `
诫|jiè|to warn|告诫=gàojiè=to warn
妖|yāo|demon|妖怪=yāoguài=monster
绞|jiǎo|to twist, to wring|绞=jiǎo=to twist, to wring
掠|lüè|to plunder|掠夺=lüèduó=to plunder
晋|jìn|to advance, to promote|晋升=jìnshēng=to be promoted
溶|róng|to dissolve|溶解=róngjiě=to dissolve
矫|jiǎo|to correct|矫正=jiǎozhèng=to correct
凳|dèng|stool|凳子=dèngzi=stool`],
    ['HSK 7–9', 'Part 89', `
稠|chóu|thick, dense|稠密=chóumì=dense|稠=chóu=thick, dense
捣|dǎo|to pound; to disturb|捣乱=dǎoluàn=to make trouble
媳|xí|daughter-in-law|媳妇=xífu=daughter-in-law, wife
囊|náng|bag|胶囊=jiāonáng=capsule
巅|diān|summit|巅峰=diānfēng=summit, peak
淆|xiáo|to mix up|混淆=hùnxiáo=to confuse, to mix up
禽|qín|birds, poultry|家禽=jiāqín=poultry|飞禽走兽=fēiqínzǒushòu=birds and beasts
甘|gān|sweet; willing|甘心=gānxīn=to be willing|苦尽甘来=kǔjìngānlái=after hardship comes happiness`],
    ['HSK 7–9', 'Part 90', `
髓|suǐ|marrow|精髓=jīngsuǐ=essence, marrow
惦|diàn|to keep thinking about|惦记=diànji=to keep thinking about
屿|yǔ|islet|岛屿=dǎoyǔ=islands
灸|jiǔ|moxibustion|针灸=zhēnjiǔ=acupuncture
惰|duò|lazy|懒惰=lǎnduò=lazy
酗|xù|to drink too much|酗酒=xùjiǔ=heavy drinking
塘|táng|pond|池塘=chítáng=pond
胚|pēi|embryo|胚胎=pēitāi=embryo`],
    ['HSK 7–9', 'Part 91', `
兆|zhào|omen; million|预兆=yùzhào=omen|兆头=zhàotou=omen
晤|wù|to meet|会晤=huìwù=to meet
唬|hǔ|to scare|吓唬=xiàhu=to scare
拴|shuān|to tie up|拴=shuān=to tie up
拱|gǒng|to arch; arch|拱=gǒng=to arch, arch
缕|lǚ|strand|缕=lǚ=strand, wisp
仲|zhòng|middle; second brother|仲裁=zhòngcái=arbitration
躯|qū|body|身躯=shēnqū=body`],
    ['HSK 7–9', 'Part 92', `
瓣|bàn|petal, segment|花瓣=huābàn=petal|瓣=bàn=petal, segment
腺|xiàn|gland|腺=xiàn=gland|汗腺=hànxiàn=sweat gland
岔|chà|to branch off; fork|打岔=dǎchà=to interrupt
呐|nà|to shout (in 呐喊)|呐喊=nàhǎn=to shout
躬|gōng|to bow; in person|鞠躬=jūgōng=to bow
鞠|jū|to bow (in 鞠躬)|鞠躬=jūgōng=to bow
闸|zhá|sluice gate; brake|闸=zhá=sluice gate, brake
缆|lǎn|cable|缆车=lǎnchē=cable car|光缆=guānglǎn=optical cable`],
    ['HSK 7–9', 'Part 93', `
逝|shì|to pass away|逝世=shìshì=to pass away
哺|bǔ|to feed (a baby)|哺乳=bǔrǔ=to breastfeed|哺育=bǔyù=to nurture
逞|chěng|to show off|逞能=chěngnéng=to show off one's ability|逞强=chěngqiáng=to try to look strong
觅|mì|to look for|寻觅=xúnmì=to look for
焊|hàn|to weld|焊=hàn=to weld|焊接=hànjiē=to weld
钦|qīn|to admire|钦佩=qīnpèi=to admire
蘸|zhàn|to dip (in sauce)|蘸=zhàn=to dip (in sauce)
贤|xián|virtuous|贤惠=xiánhuì=virtuous (of a wife)|圣贤=shèngxián=sages`],
    ['HSK 7–9', 'Part 94', `
谤|bàng|to slander|诽谤=fěibàng=to slander
诽|fěi|to slander (in 诽谤)|诽谤=fěibàng=to slander
峙|zhì|to stand facing, to tower|对峙=duìzhì=to confront each other
煲|bāo|to cook slowly (in a pot)|煲=bāo=to cook slowly|煲汤=bāotāng=to make soup
蓬|péng|vigorous; dishevelled|蓬勃=péngbó=vigorous|朝气蓬勃=zhāoqìpéngbó=full of youthful energy
孵|fū|to hatch|孵化=fūhuà=to hatch
霞|xiá|rosy clouds|彩霞=cǎixiá=rosy clouds
曙|shǔ|dawn|曙光=shǔguāng=first light of dawn`],
    ['HSK 7–9', 'Part 95', `
嫂|sǎo|elder brother's wife|嫂子=sǎozi=elder brother's wife
膛|táng|chest (cavity)|胸膛=xiōngtáng=chest
煽|shān|to incite|煽动=shāndòng=to incite
渺|miǎo|tiny; vast and vague|渺小=miǎoxiǎo=tiny
逸|yì|ease; to escape|安逸=ānyì=easy and comfortable
胧|lóng|dim (in 朦胧)|朦胧=ménglóng=dim, hazy
朦|méng|dim, hazy (in 朦胧)|朦胧=ménglóng=dim, hazy
茂|mào|lush|茂盛=màoshèng=lush|茂密=màomì=dense (of plants)`],
    ['HSK 7–9', 'Part 96', `
媚|mèi|charming; to flatter|明媚=míngmèi=bright and beautiful
窑|yáo|kiln|窑=yáo=kiln|窑洞=yáodòng=cave dwelling
铸|zhù|to cast (metal)|铸造=zhùzào=to cast (metal)
黏|nián|sticky|黏=nián=sticky
遏|è|to stop, to check|遏制=èzhì=to check, to contain
抨|pēng|to attack (in words)|抨击=pēngjī=to attack (in words)
瞅|chǒu|to look at|瞅=chǒu=to look at
昔|xī|the past|昔日=xīrì=in former days`],
    ['HSK 7–9', 'Part 97', `
涮|shuàn|to rinse; to dip in hot broth|涮=shuàn=to rinse, to dip in broth|涮羊肉=shuànyángròu=mutton hotpot
廷|tíng|royal court|宫廷=gōngtíng=royal court
猩|xīng|ape (in 猩猩)|猩猩=xīngxing=orangutan
惋|wǎn|to feel sorry|惋惜=wǎnxī=to feel sorry about
撰|zhuàn|to write, to compose|撰写=zhuànxiě=to write, to compose
秃|tū|bald|秃=tū=bald
酌|zhuó|to consider; to pour wine|酌情=zhuóqíng=to act as the situation requires|斟酌=zhēnzhuó=to consider carefully
稼|jià|crops|庄稼=zhuāngjia=crops`],
    ['HSK 7–9', 'Part 98', `
嗜|shì|to be fond of|嗜好=shìhào=hobby, habit
腥|xīng|fishy smell|腥=xīng=fishy (smell)|血腥=xuèxīng=bloody
睦|mù|friendly, harmonious|和睦=hémù=harmonious
侃|kǎn|to chat idly|侃大山=kǎndàshān=to chat idly|调侃=tiáokǎn=to tease
缀|zhuì|to adorn; to sew on|点缀=diǎnzhuì=to embellish
抠|kōu|to dig out (with a finger); stingy|抠=kōu=to dig out, stingy
颓|tuí|dejected, decadent|颓废=tuífèi=decadent, dispirited
窥|kuī|to peep|偷窥=tōukuī=to peep`],
    ['HSK 7–9', 'Part 99', `
囱|cōng|chimney|烟囱=yāncōng=chimney
倘|tǎng|if|倘若=tǎngruò=if, supposing
纺|fǎng|to spin (thread)|纺织=fǎngzhī=textile, spinning and weaving
曰|yuē|to say (literary)|曰=yuē=to say (literary)
溉|gài|to irrigate|灌溉=guàngài=to irrigate
弛|chí|to loosen|松弛=sōngchí=slack, to relax
朽|xiǔ|rotten|腐朽=fǔxiǔ=rotten, decayed
厄|è|disaster|厄运=èyùn=bad luck`],
    ['HSK 7–9', 'Part 100', `
沼|zhǎo|swamp|沼泽=zhǎozé=swamp
嗅|xiù|to smell|嗅觉=xiùjué=sense of smell
凄|qī|desolate, chilly|凄凉=qīliáng=desolate
匠|jiàng|craftsman|木匠=mùjiàng=carpenter|别具匠心=biéjùjiàngxīn=showing ingenuity
捶|chuí|to pound (with the fist)|捶=chuí=to pound (with the fist)
饵|ěr|bait|诱饵=yòu'ěr=bait
栓|shuān|bolt, plug|血栓=xuèshuān=blood clot|栓=shuān=bolt, plug
陨|yǔn|to fall from the sky|陨石=yǔnshí=meteorite`],
    ['HSK 7–9', 'Part 101', `
狈|bèi|in a sorry state (in 狼狈)|狼狈=lángbèi=in a sorry state
俄|é|Russian; suddenly|俄语=Éyǔ=Russian (language)|俄罗斯=Éluósī=Russia
睬|cǎi|to pay attention to|理睬=lǐcǎi=to pay attention to
缅|miǎn|to recall; remote|缅怀=miǎnhuái=to cherish the memory of
萧|xiāo|desolate|萧条=xiāotiáo=depression, bleak
毙|bì|to die, to be killed|枪毙=qiāngbì=to execute by shooting
川|chuān|river|山川=shānchuān=mountains and rivers|川流不息=chuānliúbùxī=in an endless stream
肖|xiào|to resemble|肖像=xiàoxiàng=portrait`],
    ['HSK 7–9', 'Part 102', `
涛|tāo|great wave|波涛=bōtāo=great waves|波涛汹涌=bōtāoxiōngyǒng=with surging waves
祀|sì|to offer sacrifice|祭祀=jìsì=to offer sacrifices
辫|biàn|braid|辫子=biànzi=braid, pigtail
敦|dūn|honest, sincere|敦促=dūncù=to urge|敦厚=dūnhòu=honest and sincere
椰|yē|coconut|椰子=yēzi=coconut
歼|jiān|to annihilate|歼灭=jiānmiè=to annihilate
怠|dài|idle, negligent|怠慢=dàimàn=to neglect (a guest)|怠工=dàigōng=to work slowly on purpose
筐|kuāng|basket|筐=kuāng=basket`],
    ['HSK 7–9', 'Part 103', `
沧|cāng|dark blue (of the sea)|沧桑=cāngsāng=great changes over time|饱经沧桑=bǎojīngcāngsāng=to have been through a lot
婉|wǎn|tactful, gentle|委婉=wěiwǎn=tactful
阀|fá|valve; powerful clique|阀门=fámén=valve
帕|pà|handkerchief|手帕=shǒupà=handkerchief
沛|pèi|abundant|充沛=chōngpèi=abundant
纬|wěi|latitude; woof|纬度=wěidù=latitude|经纬=jīngwěi=longitude and latitude
媲|pì|to match, to compare|媲美=pìměi=to match, to rival
刨|páo|to dig · also bào, to plane|刨=páo=to dig`],
    ['HSK 7–9', 'Part 104', `
遛|liù|to walk (a dog), to stroll|遛=liù=to walk (a dog)|遛狗=liùgǒu=to walk the dog
卉|huì|grasses, flowering plants|花卉=huāhuì=flowers and plants
菩|pú|(in 菩萨) Bodhisattva|菩萨=púsà=Bodhisattva
萨|sà|(in 菩萨) Bodhisattva|菩萨=púsà=Bodhisattva
怯|qiè|timid|胆怯=dǎnqiè=timid
隘|ài|narrow; pass|狭隘=xiá'ài=narrow, narrow-minded
瘟|wēn|plague|瘟疫=wēnyì=plague
昼|zhòu|daytime|昼夜=zhòuyè=day and night`],
    ['HSK 7–9', 'Part 105', `
酵|jiào|to ferment; yeast|发酵=fājiào=to ferment
蔼|ǎi|friendly|和蔼=hé'ǎi=kindly
渊|yuān|deep pool, abyss|渊源=yuānyuán=origin|深渊=shēnyuān=abyss
燕|yàn|swallow (bird)|燕子=yànzi=swallow
颂|sòng|to praise|歌颂=gēsòng=to sing the praises of
兰|lán|orchid|兰花=lánhuā=orchid|伊斯兰教=Yīsīlánjiào=Islam
伊|yī|he, she (literary); (in names)|伊斯兰教=Yīsīlánjiào=Islam
茎|jīng|stem|茎=jīng=stem`],
    ['HSK 7–9', 'Part 106', `
嵌|qiàn|to inlay, to set|镶嵌=xiāngqiàn=to inlay
巫|wū|witch|巫婆=wūpó=witch
挟|xié|to hold under the arm; to coerce|挟持=xiéchí=to hold by force
莽|mǎng|rash; thick grass|鲁莽=lǔmǎng=rash
倚|yǐ|to lean on|倚=yǐ=to lean on|倚靠=yǐkào=to lean on
杜|dù|to stop, to prevent|杜绝=dùjué=to put an end to
丹|dān|red|牡丹=mǔdan=peony|丹=dān=red (literary)
牡|mǔ|male (of animals)|牡丹=mǔdan=peony`],
    ['HSK 7–9', 'Part 107', `
鹤|hè|crane (bird)|仙鹤=xiānhè=red-crowned crane|鹤立鸡群=hèlìjīqún=to stand out in a crowd
耕|gēng|to plough|耕地=gēngdì=farmland
闺|guī|lady's room|闺女=guīnü=daughter, girl
缔|dì|to conclude, to form (a treaty)|取缔=qǔdì=to ban|缔结=dìjié=to conclude (a treaty)
澜|lán|big waves|波澜=bōlán=billows
抡|lūn|to swing|抡=lūn=to swing
滔|tāo|torrential|滔滔不绝=tāotāobùjué=talking on and on
楷|kǎi|model; regular script|楷模=kǎimó=model, example|楷书=kǎishū=regular script`],
    ['HSK 7–9', 'Part 108', `
莲|lián|lotus|莲子=liánzǐ=lotus seed|莲花=liánhuā=lotus
韵|yùn|rhyme; charm|韵味=yùnwèi=lasting charm|押韵=yāyùn=to rhyme
阂|hé|barrier|隔阂=géhé=estrangement, barrier
柄|bǐng|handle|把柄=bǎbǐng=something to use against someone|柄=bǐng=handle
迪|dí|to enlighten|启迪=qǐdí=to enlighten
屯|tún|to stockpile; village|屯=tún=to stockpile, village
僧|sēng|monk|僧人=sēngrén=monk
膳|shàn|meal|膳食=shànshí=meals, food`],
    ['HSK 7–9', 'Part 109', `
寨|zhài|stronghold, mountain village|山寨=shānzhài=mountain stronghold, knock-off
浆|jiāng|thick liquid, pulp|豆浆=dòujiāng=soy milk
枢|shū|hub, pivot|枢纽=shūniǔ=hub
勘|kān|to survey|勘探=kāntàn=to explore (for minerals)
顷|qǐng|hectare unit; moment|公顷=gōngqǐng=hectare|顷刻=qǐngkè=in a moment
芳|fāng|fragrant|芬芳=fēnfāng=fragrant
芬|fēn|fragrance|芬芳=fēnfāng=fragrant
荆|jīng|thorn bush|荆棘=jīngjí=thorns`],
    ['HSK 7–9', 'Part 110', `
窘|jiǒng|embarrassed, hard up|窘迫=jiǒngpò=in great difficulty
函|hán|letter|函授=hánshòu=to teach by correspondence|公函=gōnghán=official letter
娇|jiāo|delicate; to spoil|娇惯=jiāoguàn=to spoil (a child)|娇气=jiāoqì=delicate
屹|yì|to stand firm|屹立=yìlì=to stand tall and firm
仆|pú|servant|公仆=gōngpú=public servant|仆人=púrén=servant
飙|biāo|to soar; violent wind|飙升=biāoshēng=to soar (of prices)
藻|zǎo|algae, seaweed|海藻=hǎizǎo=seaweed
殃|yāng|disaster|遭殃=zāoyāng=to suffer disaster`],
    ['HSK 7–9', 'Part 111', `
侠|xiá|knight-errant, hero|武侠=wǔxiá=martial arts hero|侠义=xiáyì=chivalrous
靶|bǎ|target|靶子=bǎzi=target
碧|bì|bluish green, jade|碧绿=bìlǜ=dark green|碧玉=bìyù=jasper
馁|něi|discouraged|气馁=qìněi=to be discouraged
鼎|dǐng|ancient three-legged pot|大名鼎鼎=dàmíngdǐngdǐng=very famous|鼎=dǐng=ancient three-legged pot
潭|tán|deep pool|泥潭=nítán=quagmire
讳|huì|taboo|忌讳=jìhuì=taboo
柬|jiǎn|invitation card|请柬=qǐngjiǎn=invitation card`],
    ['HSK 7–9', 'Part 112', `
戈|gē|dagger-axe; war|戈壁=gēbì=Gobi (desert)|干戈=gāngē=weapons, war
尼|ní|nun|尼姑=nígū=nun|尼龙=nílóng=nylon
笛|dí|flute|笛子=dízi=bamboo flute
俯|fǔ|to bow down|俯首=fǔshǒu=to bow one's head|俯仰=fǔyǎng=to look down and up
叮|dīng|to urge; to sting|叮嘱=dīngzhǔ=to urge again and again
馋|chán|greedy (for food)|馋=chán=greedy (for food)|嘴馋=zuǐchán=greedy
刁|diāo|tricky, sly|刁难=diāonàn=to make things hard for someone
猖|chāng|ferocious, wild|猖狂=chāngkuáng=savage, furious`],
    ['HSK 7–9', 'Part 113', `
哆|duō|to tremble (in 哆嗦)|哆嗦=duōsuo=to tremble
嗦|suō|to tremble (in 哆嗦); to suck|哆嗦=duōsuo=to tremble|啰嗦=luōsuo=long-winded
巢|cháo|nest|鸟巢=niǎocháo=bird's nest
窟|kū|cave, hole|窟窿=kūlong=hole
窿|lóng|hole (in 窟窿)|窟窿=kūlong=hole
逾|yú|to exceed|逾期=yúqī=to be overdue
浩|hào|vast|浩劫=hàojié=calamity|浩大=hàodà=huge
缤|bīn|abundant (in 缤纷)|缤纷=bīnfēn=in rich profusion`],
    ['HSK 7–9', 'Part 114', `
竣|jùn|to complete|竣工=jùngōng=to complete (a building)
棱|léng|edge, corner|棱角=léngjiǎo=edges and corners
贮|zhù|to store|贮藏=zhùcáng=to store
漾|yàng|to ripple|荡漾=dàngyàng=to ripple
锦|jǐn|brocade|锦旗=jǐnqí=silk banner|锦绣前程=jǐnxiùqiánchéng=a bright future
碟|dié|small plate; disc|光碟=guāngdié=optical disc
恍|huǎng|suddenly; dimly|恍然大悟=huǎngrándàwù=to suddenly realize
枣|zǎo|date (fruit)|枣=zǎo=date (fruit)`],
    ['HSK 7–9', 'Part 115', `
辽|liáo|vast, faraway|辽阔=liáokuò=vast
礁|jiāo|reef|礁石=jiāoshí=reef
挎|kuà|to carry (on the arm or shoulder)|挎=kuà=to carry on the arm
拄|zhǔ|to lean on (a stick)|拄=zhǔ=to lean on (a stick)
蒂|dì|stem (of a fruit)|根深蒂固=gēnshēndìgù=deep-rooted
贞|zhēn|loyal, chaste|忠贞=zhōngzhēn=loyal and steadfast
舶|bó|ocean-going ship|船舶=chuánbó=ships
徐|xú|slowly|徐徐=xúxú=slowly`],
    ['HSK 7–9', 'Part 116', `
秽|huì|dirty|污秽=wūhuì=filthy
辙|zhé|wheel track; way out|没辙=méizhé=to be at one's wit's end
骏|jùn|fine horse|骏马=jùnmǎ=fine horse
灼|zhuó|to burn|灼热=zhuórè=scorching hot
冗|rǒng|superfluous|冗长=rǒngcháng=long and tedious
吭|kēng|to utter a sound|一声不吭=yīshēngbùkēng=not to say a word
凯|kǎi|triumphant|凯歌=kǎigē=song of triumph
陵|líng|hill; royal tomb|丘陵=qiūlíng=hills|陵墓=língmù=tomb, mausoleum`],
    ['HSK 7–9', 'Part 117', `
丘|qiū|mound, hill|丘陵=qiūlíng=hills
竿|gān|bamboo pole|竹竿=zhúgān=bamboo pole
粽|zòng|rice dumpling in leaves|粽子=zòngzi=rice dumpling in leaves
赡|shàn|to support (one's parents)|赡养=shànyǎng=to support (one's parents)
孪|luán|twin|孪生=luánshēng=twin
钳|qián|pliers|钳子=qiánzi=pliers
兢|jīng|careful, cautious|兢兢业业=jīngjīngyèyè=conscientious
殷|yīn|earnest; abundant|殷勤=yīnqín=attentive`],
    ['HSK 7–9', 'Part 118', `
慑|shè|to frighten, to deter|威慑=wēishè=to deter
阎|yán|(in 阎王) King of Hell|阎王=Yánwang=King of Hell
柳|liǔ|willow|柳树=liǔshù=willow tree
舵|duò|rudder, helm|舵手=duòshǒu=helmsman
疆|jiāng|border, frontier|边疆=biānjiāng=border region
驮|tuó|to carry on the back|驮=tuó=to carry on the back
沃|wò|fertile|肥沃=féiwò=fertile
骇|hài|to be shocked|骇人听闻=hàiréntīngwén=shocking`],
    ['HSK 7–9', 'Part 119', `
莹|yíng|lustrous|晶莹=jīngyíng=sparkling and clear
酣|hān|to one's heart's content|酣睡=hānshuì=to sleep soundly|酣畅=hānchàng=to one's heart's content
脊|jǐ|spine; ridge|脊梁=jǐliáng=backbone|脊椎=jǐzhuī=spine
栖|qī|to perch|两栖=liǎngqī=amphibious|栖息=qīxī=to perch, to rest
彬|bīn|refined (in 彬彬有礼)|彬彬有礼=bīnbīnyǒulǐ=refined and courteous
荫|yīn|shade|树荫=shùyīn=shade of a tree
斧|fǔ|axe|斧子=fǔzi=axe
侍|shì|to serve|侍候=shìhòu=to wait on`],
    ['HSK 7–9', 'Part 120', `
翠|cuì|emerald green; kingfisher|翠绿=cuìlǜ=emerald green
芦|lú|reed|芦花=lúhuā=reed flower|芦苇=lúwěi=reed
寥|liáo|few, sparse|寥寥无几=liáoliáowújǐ=very few
佐|zuǒ|to assist|佐料=zuǒliào=seasoning
攘|rǎng|to push away; to jostle|熙熙攘攘=xīxīrǎngrǎng=bustling with people
熙|xī|bright; bustling|熙熙攘攘=xīxīrǎngrǎng=bustling with people
簇|cù|cluster|簇拥=cùyōng=to crowd around
搀|chān|to support by the arm; to mix|搀=chān=to support by the arm|搀扶=chānfú=to support by the arm`],
    ['HSK 7–9', 'Part 121', `
棚|péng|shed|大棚=dàpéng=greenhouse|棚=péng=shed
讥|jī|to ridicule|讥笑=jīxiào=to sneer at
瞻|zhān|to look up at|瞻仰=zhānyǎng=to look at with reverence
贾|gǔ|merchant · also jiǎ, (a surname)|商贾=shānggǔ=merchants
磋|cuō|to discuss; to polish|磋商=cuōshāng=to consult
奸|jiān|treacherous|奸诈=jiānzhà=treacherous
垦|kěn|to reclaim (land)|开垦=kāikěn=to reclaim (land)
亭|tíng|pavilion, kiosk|亭子=tíngzi=pavilion|报亭=bàotíng=newspaper kiosk`],
    ['HSK 7–9', 'Part 122', `
砂|shā|grit, sand|砂糖=shātáng=granulated sugar
旭|xù|rising sun|旭日=xùrì=rising sun
呜|wū|(sound of crying)|呜咽=wūyè=to sob
汪|wāng|vast (of water)|汪洋=wāngyáng=vast ocean
旷|kuàng|vast, empty; to skip (work, class)|旷课=kuàngkè=to skip class
吏|lì|government official|官吏=guānlì=government officials
辰|chén|time; (in birthday)|诞辰=dànchén=birthday|时辰=shíchen=time, hour
浊|zhuó|muddy, turbid|混浊=hùnzhuó=muddy|污浊=wūzhuó=filthy`],
    ['HSK 7–9', 'Part 123', `
涤|dí|to wash|洗涤剂=xǐdíjì=detergent
臊|sào|shy · also sāo, foul smell|害臊=hàisào=to be shy
秧|yāng|seedling|秧歌=yāngge=yangge (folk dance)|秧=yāng=seedling
弘|hóng|great; to enlarge|弘扬=hóngyáng=to carry forward, to promote
夷|yí|safe, smooth; barbarian|化险为夷=huàxiǎnwéiyí=to turn danger into safety
咧|liě|to grin|咧嘴=liězuǐ=to grin|大大咧咧=dàdaliēliē=careless
俏|qiào|pretty|俊俏=jùnqiào=good-looking
磊|lěi|heap of stones; open and upright|光明磊落=guāngmínglěiluò=open and honest`],
    ['HSK 7–9', 'Part 124', `
钧|jūn|(ancient weight) 15 kilos|千钧一发=qiānjūnyīfà=in imminent danger
砌|qì|to lay (bricks)|堆砌=duīqì=to pile up|砌=qì=to lay (bricks)
袍|páo|robe, gown|旗袍=qípáo=qipao dress
嬉|xī|to play|嬉笑=xīxiào=to laugh and play
荷|hé|lotus · also hè, to carry|荷花=héhuā=lotus|负荷=fùhè=load
涡|wō|whirlpool|旋涡=xuánwō=whirlpool
甸|diàn|heavy (in 沉甸甸); outskirts|沉甸甸=chéndiàndiàn=heavy
柏|bǎi|cypress|柏树=bǎishù=cypress tree`],
    ['HSK 7–9', 'Part 125', `
沏|qī|to make (tea)|沏=qī=to make (tea)|沏茶=qīchá=to make tea
嫦|cháng|(in 嫦娥) moon goddess|嫦娥=Cháng'é=Chang'e, the moon goddess
娥|é|(in 嫦娥) beautiful woman|嫦娥=Cháng'é=Chang'e, the moon goddess
岭|lǐng|mountain ridge|山岭=shānlǐng=mountain ridge
踊|yǒng|to leap|踊跃=yǒngyuè=eagerly, to leap
醇|chún|mellow (of wine)|醇厚=chúnhòu=mellow and rich
灶|zào|kitchen stove|炉灶=lúzào=kitchen stove
赃|zāng|stolen goods|分赃=fēnzāng=to share out stolen goods`],
    ['HSK 7–9', 'Part 126', `
轴|zhóu|axle|车轴=chēzhóu=axle|轴=zhóu=axle
徽|huī|emblem, badge|国徽=guóhuī=national emblem
讹|é|to swindle; mistake|讹诈=ézhà=to extort
秉|bǐng|to grasp, to hold|秉承=bǐngchéng=to carry on (a tradition)
侨|qiáo|to live abroad|华侨=huáqiáo=overseas Chinese
禾|hé|grain (standing)|禾苗=hémiáo=grain seedlings
絮|xù|cotton wadding; long-winded|絮叨=xùdao=long-winded
杨|yáng|poplar|杨树=yángshù=poplar tree`],
    ['HSK 7–9', 'Part 127', `
弈|yì|to play chess|对弈=duìyì=to play chess (against someone)
雀|què|sparrow, small bird|鸦雀无声=yāquèwúshēng=dead silent|麻雀=máquè=sparrow
鸦|yā|crow|鸦雀无声=yāquèwúshēng=dead silent|乌鸦=wūyā=crow
岂|qǐ|how could it be?|岂有此理=qǐyǒucǐlǐ=that's outrageous
泰|tài|peaceful, safe; Thai|泰国=Tàiguó=Thailand|泰斗=tàidǒu=leading authority
瑞|ruì|lucky, auspicious|瑞雪=ruìxuě=timely snow
雁|yàn|wild goose|大雁=dàyàn=wild goose
潦|liáo|sloppy|潦草=liáocǎo=sloppy (writing)`],
    ['HSK 7–9', 'Part 128', `
乔|qiáo|tall; to disguise|乔装=qiáozhuāng=to disguise oneself
萍|píng|duckweed|萍水相逢=píngshuǐxiāngféng=to meet by chance
恤|xù|to pity, to give relief|抚恤=fǔxù=to comfort and compensate|体恤=tǐxù=to show understanding for
咏|yǒng|to chant|歌咏=gēyǒng=singing
桂|guì|osmanthus, cassia|桂花=guìhuā=osmanthus flower
卒|zú|soldier; to die|小卒=xiǎozú=foot soldier
怡|yí|happy, content|怡然自得=yíránzìdé=happy and content
馅|xiàn|filling|馅儿=xiànr=filling (in food)|馅=xiàn=filling`],
    ['HSK 7–9', 'Part 129', `
炊|chuī|to cook|野炊=yěchuī=to have a cookout
涝|lào|flooded|涝=lào=flooded|旱涝=hànlào=drought and flood
卤|lǔ|salt; to stew in soy sauce|卤味=lǔwèi=stewed food in soy sauce
耿|gěng|upright, honest|耿直=gěngzhí=upright, frank
藤|téng|vine, rattan|藤椅=téngyǐ=rattan chair
矢|shǐ|arrow|有的放矢=yǒudìfàngshǐ=to have a clear aim
沽|gū|to buy, to sell|沽名钓誉=gūmíngdiàoyù=to fish for fame
腊|là|twelfth lunar month; cured (meat)|腊月=làyuè=twelfth lunar month|腊肉=làròu=cured meat`],
    ['HSK 7–9', 'Part 130', `
朱|zhū|bright red|朱红=zhūhóng=bright red
暮|mù|dusk|朝三暮四=zhāosānmùsì=always changing one's mind
禅|chán|Zen, meditation|禅杖=chánzhàng=Zen monk's staff
橱|chú|cupboard, cabinet|书橱=shūchú=bookcase
迭|dié|repeatedly; to alternate|迭起=diéqǐ=to occur repeatedly|更迭=gēngdié=to alternate
槐|huái|locust tree|槐树=huáishù=locust tree
冶|yě|to smelt|陶冶=táoyě=to mould (one's character)|冶炼=yěliàn=to smelt
冈|gāng|ridge (of a hill)|山冈=shāngāng=hill, ridge`],
    ['HSK 7–9', 'Part 131', `
弧|hú|arc|括弧=kuòhú=brackets|弧=hú=arc
遂|suì|to satisfy, as one wishes; then|遂心=suìxīn=to one's liking
鹏|péng|giant mythical bird, roc|鹏程万里=péngchéngwànlǐ=to have a bright future
盹|dǔn|nap|打盹儿=dǎdǔnr=to doze off
汛|xùn|flood season, high water|防汛=fángxùn=flood prevention
澳|ào|bay; Macau; Australia|澳门=Àomén=Macau|澳大利亚=Àodàlìyà=Australia
曹|cáo|(a surname)|曹操=CáoCāo=Cao Cao (a warlord)
邓|dèng|(a surname)|邓=Dèng=a surname`],
    ['HSK 7–9', 'Part 132', `
冯|féng|(a surname)|冯=Féng=a surname
郭|guō|(a surname); outer city wall|郭=Guō=a surname
韩|hán|Korea; (a surname)|韩国=Hánguó=South Korea|韩语=Hányǔ=Korean (language)
杭|háng|Hangzhou (in 杭州)|杭州=Hángzhōu=Hangzhou
沪|hù|Shanghai (short name)|沪=Hù=Shanghai (short name)
淮|huái|the Huai River|淮河=Huáihé=Huai River
刘|liú|(a surname)|刘=Liú=a surname
吕|lǚ|(a surname)|吕=Lǚ=a surname`],
    ['HSK 7–9', 'Part 133', `
孟|mèng|(a surname); first month of a season|孟子=Mèngzǐ=Mencius
潘|pān|(a surname)|潘=Pān=a surname
浦|pǔ|river mouth; (in Pudong)|浦东=Pǔdōng=Pudong (in Shanghai)
秦|qín|the Qin dynasty|秦始皇=Qínshǐhuáng=the first emperor|秦朝=Qíncháo=Qin dynasty
蜀|shǔ|Sichuan (short name)|蜀=Shǔ=Sichuan (short name)
宋|sòng|the Song dynasty|宋朝=Sòngcháo=Song dynasty|宋代=Sòngdài=Song dynasty
魏|wèi|(a surname); the Wei kingdom|魏=Wèi=a surname, the Wei kingdom
吴|wú|(a surname); the Wu kingdom|吴=Wú=a surname, the Wu kingdom`],
    ['HSK 7–9', 'Part 134', `
渝|yú|Chongqing (short name)|渝=Yú=Chongqing (short name)
袁|yuán|(a surname)|袁=Yuán=a surname
粤|yuè|Guangdong; Cantonese|粤语=Yuèyǔ=Cantonese|粤菜=yuècài=Cantonese food
赵|zhào|(a surname)|赵=Zhào=a surname
浙|zhè|Zhejiang province|浙江=Zhèjiāng=Zhejiang province`],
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
