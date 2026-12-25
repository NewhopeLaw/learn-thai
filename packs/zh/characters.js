// Chinese characters for the Characters tab (the Letters tab, renamed for this pack in app/langs.js).
//
// One line per character, in the order they are learned:
//   character | pinyin | meaning | word=pinyin=meaning | word=pinyin=meaning …
// The first word is the card's example, and every word on the line uses the character. Characters
// with more than one common reading list the others after the meaning: 还|hái|still · also huán, to return
//
// The characters are those of HSK levels 1 to 3 (the standard beginner lists, A1 and A2), grouped by theme, most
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
        say: `It means: ${en}`, readings: other ? `also ${other}` : '', example: words[0] });
    }
    groups.push({ key: `${level}-${n}`.replace(/\s/g, '').toLowerCase(), title: `${level} · ${name}`, items });
  }
  window.LETTERS = { groups };
})();
