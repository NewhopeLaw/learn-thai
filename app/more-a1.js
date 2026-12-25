// A1 units that round out the first stage: what a beginner is expected to be able to say that the
// travel units leave out. Format: app/more.js.
{
  const { unit } = window.MORE;

  unit('money', 'numbers-2', 'A1', '4b · Bigger numbers, first and second', `
    zero | zero | ศูนย์ | sǔun
    thirteen | thirteen | สิบสาม | sìp-sǎam
    fourteen | fourteen | สิบสี่ | sìp-sìi
    sixteen | sixteen | สิบหก | sìp-hòk
    seventeen | seventeen | สิบเจ็ด | sìp-jèt
    eighteen | eighteen | สิบแปด | sìp-pɛ̀ɛt
    nineteen | nineteen | สิบเก้า | sìp-kâao
    twenty-one | twenty-one | ยี่สิบเอ็ด | yîi-sìp-èt | One at the end of a bigger number is not nueng but et, as in eleven: [สิบเอ็ด]
    ten-thousand | ten thousand | หนึ่งหมื่น | nùeng mùuen | Thai has its own word for ten thousand, so twenty thousand is two of them: [สองหมื่น]
    hundred-thousand | one hundred thousand | หนึ่งแสน | nùeng sɛ̌ɛn
    million | one million | หนึ่งล้าน | nùeng láan
    half | half | ครึ่ง | khrûeng
    first | the first | ที่หนึ่ง | thîi nùeng | Put this little word in front of any number to say its place in order: [ที่สอง] is second, [ที่สาม] is third.
    second-person | the second person | คนที่สอง | khon /thîi sɔ̌ɔng
    how-much-total | how much altogether? | ทั้งหมด/เท่าไร{Pq} | tháng-mòt /thâo-rài {Pq}
    number-what | what number? | เบอร์/อะไร{Pq} | boe /a-rai {Pq}
  `, `
    You are buying a used motorbike from a neighbour. | the buyer
    A | คันนี้เท่าไร{Pq} | khan níi thâo-rài {Pq} | How much is this one?
    B | สองหมื่นห้าพันบาท{Pb} | sɔ̌ɔng mùuen hâa phan bàat {Pb} | Twenty-five thousand baht.
    A | แพงไป{P} ลดหน่อยได้ไหม{Pq} | phɛɛng pai {P}, lót nɔ̀i dâi mǎi {Pq} | Too expensive. Can you lower the price a bit?
    B | สองหมื่นสามพันได้{Pb} | sɔ̌ɔng mùuen sǎam phan dâi {Pb} | I can do twenty-three thousand.
    A | สองหมื่นได้ไหม{Pq} | sɔ̌ɔng mùuen dâi mǎi {Pq} | Can you do twenty thousand?
    B | สองหมื่นหนึ่งพัน{Pb} | sɔ̌ɔng mùuen nùeng phan {Pb} | Twenty-one thousand.
    A | ตกลง{P} | tòk-long {P} | OK, deal.
    B | คุณเป็นคนที่สามวันนี้{Pb} | khun pen khon thîi sǎam wan-níi {Pb} | You're the third person today.
  `, `
    สิบสามคน | sìp-sǎam khon | thirteen people
    สามสิบคน | sǎam-sìp khon | thirty people
    สามหมื่นบาท | sǎam mùuen bàat | thirty thousand baht
    สามแสนบาท | sǎam sɛ̌ɛn bàat | three hundred thousand baht
    สามล้านบาท | sǎam láan bàat | three million baht
    คนที่สาม | khon thîi sǎam | the third person
    สามร้อยเอ็ดบาท | sǎam rɔ́ɔi èt bàat | three hundred and one baht
  `);

  unit('question-words', 'possession', 'A1', '7b · This, that, mine and yours', `
    this-is | this is… | นี่คือ | nîi khuue | Use it to say what something is. For describing a person, or a job, use [เป็น]
    this-is-water | this is water | นี่คือ/น้ำ{P} | nîi khuue /náam {P}
    that-is | that is… | นั่นคือ | nân khuue
    of | of, belonging to | ของ | khɔ̌ɔng | Thai puts the owner after the thing. My friend is friend of me.
    mine | mine | ของ/{I} | khɔ̌ɔng /{I}
    yours | yours | ของ/คุณ | khɔ̌ɔng /khun
    whose | whose is this? | นี่/ของใคร{Pq} | nîi /khɔ̌ɔng khrai {Pq}
    my-friend | my friend | เพื่อน/ของ{I} | phûean /khɔ̌ɔng {I} | In everyday talk the word for of is often dropped: [เพื่อน{I}]
    his-shirt | his shirt | เสื้อ/ของเขา | sûea /khɔ̌ɔng khǎo
    our-house | our house | บ้าน/ของเรา | bâan /khɔ̌ɔng rao
    not-mine | it's not mine | ไม่ใช่/ของ{I}{P} | mâi châi /khɔ̌ɔng {I} {P} | To say something is not a thing, use mai chai, not just mai.
    is-yours-q | is this yours? | นี่ของคุณ/ใช่ไหม{Pq} | nîi khɔ̌ɔng khun /châi mǎi {Pq} | This ending asks for a yes: right?
    that-far | that one over there | อันโน้น | an nóon | Three distances: this one, [อันนี้], that one, [อันนั้น], and that one far away, [อันโน้น]
    thing | thing, stuff | ของ | khɔ̌ɔng
  `, `
    Someone left a bag on a table at a café. | a customer
    B | ขอโทษ{Pb} นี่ของคุณใช่ไหม{Pbq} | khɔ̌ɔ-thôot {Pb}, nîi khɔ̌ɔng khun châi mǎi {Pbq} | Excuse me, is this yours?
    A | ไม่ใช่ของ{I}{P} | mâi châi khɔ̌ɔng {I} {P} | It's not mine.
    B | ของใคร{Pbq} | khɔ̌ɔng khrai {Pbq} | Whose is it?
    A | ของเพื่อน{I}{P} | khɔ̌ɔng phûean {I} {P} | It's my friend's.
    B | แล้วอันนั้นของใคร{Pbq} | lɛ́ɛo an nán khɔ̌ɔng khrai {Pbq} | And whose is that one?
    A | อันนั้นของ{I}{P} | an nán khɔ̌ɔng {I} {P} | That one is mine.
    B | นี่คืออะไร{Pbq} | nîi khuue a-rai {Pbq} | What is this?
    A | นี่คือชา{P} ชอบไหม{Pq} | nîi khuue chaa {P}, chɔ̂ɔp mǎi {Pq} | This is tea. Do you like it?
  `, `
    นี่ของเขา | nîi khɔ̌ɔng khǎo | This is his.
    นี่ไม่ใช่ของเขา | nîi mâi châi khɔ̌ɔng khǎo | This isn't his.
    นั่นของคุณใช่ไหม{Pq} | nân khɔ̌ɔng khun châi mǎi {Pq} | That's yours, isn't it?
    นั่นของใคร{Pq} | nân khɔ̌ɔng khrai {Pq} | Whose is that?
    นั่นไม่ใช่น้ำ | nân mâi châi náam | That isn't water.
    อันโน้นของเรา | an nóon khɔ̌ɔng rao | The one over there is ours.
  `);

  unit('verb-markers', 'verbs-2', 'A1', '8c · More everyday verbs', `
    listen | to listen | ฟัง | fang
    speak | to speak | พูด | phûut
    read | to read | อ่าน | àan
    write | to write | เขียน | khǐan
    ask | to ask (a question) | ถาม | thǎam
    answer | to answer | ตอบ | tɔ̀ɔp
    tell | to tell, to let someone know | บอก | bɔ̀ɔk
    use | to use | ใช้ | chái
    give | to give | ให้ | hâi
    open | to open, to turn on | เปิด | pòet | The same word opens a door and turns on a light.
    close | to close, to turn off | ปิด | pìt
    sit | to sit | นั่ง | nâng
    stand | to stand | ยืน | yuuen
    run | to run | วิ่ง | wîng
    look-for | to look for | หา | hǎa
    bring | please bring some water | เอาน้ำ/มาให้หน่อย{P} | ao náam /maa hâi nɔ̀i {P} | Literally, take water come give. Thai lines up small verbs to say what English says with one.
    turn-off-light | please turn off the light | ปิดไฟ/ด้วย{P} | pìt fai /dûai {P}
    may-ask | may I ask you something? | ขอถาม/หน่อย{P} | khɔ̌ɔ thǎam /nɔ̀i {P}
  `, `
    A Thai friend helps you with your Thai at a table outside. | the learner
    B | นั่งตรงนี้ได้{Pb} | nâng trong níi dâi {Pb} | You can sit here.
    A | ขอบคุณ{P} ขอถามหน่อย{P} | khɔ̀ɔp-khun {P}, khɔ̌ɔ thǎam nɔ̀i {P} | Thank you. May I ask you something?
    B | ถามได้เลย{Pb} | thǎam dâi loei {Pb} | Go ahead and ask.
    A | อันนี้อ่านว่าอะไร{Pq} | an níi àan wâa a-rai {Pq} | How do you read this?
    B | อ่านว่า เปิด{Pb} | àan wâa, pòet {Pb} | You read it "poet", open.
    A | แล้วเขียนยังไง{Pq} | lɛ́ɛo khǐan yang-ngai {Pq} | And how do you write it?
    B | ฟังก่อน แล้วก็พูด{Pb} | fang kɔ̀ɔn, lɛ́ɛo kɔ̂ɔ phûut {Pb} | Listen first, and then speak.
    A | ร้อนมาก เปิดแอร์ได้ไหม{Pq} | rɔ́ɔn mâak, pòet ɛɛ dâi mǎi {Pq} | It's very hot. Can we turn on the air-con?
  `, `
    เขาถามอะไร | khǎo thǎam a-rai | What did he ask?
    เขาตอบว่าอะไร | khǎo tɔ̀ɔp wâa a-rai | What did he answer?
    เขาหาอะไรอยู่ | khǎo hǎa a-rai yùu | What is he looking for?
    เขาอ่านอะไรอยู่ | khǎo àan a-rai yùu | What is he reading?
    เขาไม่ฟัง | khǎo mâi fang | He isn't listening.
    อันนี้ใช้ไม่ได้ | an níi chái mâi dâi | This one doesn't work.
    อันนี้ใช้ยังไง{Pq} | an níi chái yang-ngai {Pq} | How do you use this?
  `);

  unit('places', 'positions', 'A1', '13b · Where things are', `
    on | on, on top of | บน | bon
    under | under | ใต้ | tâi
    inside | inside | ข้างใน | khâang nai
    outside | outside | ข้างนอก | khâang nɔ̂ɔk
    in-front | in front | ข้างหน้า | khâang nâa
    behind | behind | ข้างหลัง | khâang lǎng
    beside | beside, next to | ข้างๆ | khâang-khâang
    between | between | ระหว่าง | ra-wàang
    opposite | opposite | ตรงข้าม | trong khâam
    opposite-bank | it's opposite the bank | อยู่/ตรงข้ามธนาคาร | yùu /trong khâam tha-naa-khaan
    beside-hotel | it's next to the hotel | อยู่/ข้างๆ โรงแรม | yùu /khâang-khâang roong-rɛɛm
    corner | corner | มุม | mum
    floor | floor, storey | ชั้น | chán
    which-floor | which floor is it on? | อยู่/ชั้นไหน{Pq} | yùu /chán nǎi {Pq}
    third-floor | on the third floor | อยู่/ชั้นสาม | yùu /chán sǎam
    upstairs | upstairs | ข้างบน | khâang bon
    downstairs | downstairs | ข้างล่าง | khâang lâang
  `, `
    You are looking for a pharmacy inside a shopping mall. | the shopper
    A | ขอโทษ{P} ร้านขายยาอยู่ชั้นไหน{Pq} | khɔ̌ɔ-thôot {P}, ráan khǎai yaa yùu chán nǎi {Pq} | Excuse me, which floor is the pharmacy on?
    B | อยู่ชั้นสอง{Pb} | yùu chán sɔ̌ɔng {Pb} | It's on the second floor.
    A | อยู่ตรงไหน{Pq} | yùu trong nǎi {Pq} | Whereabouts is it?
    B | อยู่ตรงข้ามธนาคาร{Pb} | yùu trong khâam tha-naa-khaan {Pb} | It's opposite the bank.
    A | อยู่ข้างๆ ร้านกาแฟใช่ไหม{Pq} | yùu khâang-khâang ráan kaa-fɛɛ châi mǎi {Pq} | It's next to the coffee shop, right?
    B | ใช่{Pb} อยู่ระหว่างร้านกาแฟกับห้องน้ำ | châi {Pb}, yùu ra-wàang ráan kaa-fɛɛ kàp hɔ̂ng-náam | Yes. It's between the coffee shop and the toilets.
    A | แล้วตู้เอทีเอ็มล่ะ{Pq} | lɛ́ɛo tûu ee-thii-em lâ {Pq} | And the ATM?
    B | อยู่ข้างล่าง ข้างหน้าห้าง{Pb} | yùu khâang lâang, khâang nâa hâang {Pb} | Downstairs, in front of the mall.
  `, `
    อยู่ข้างหน้าโรงแรม | yùu khâang nâa roong-rɛɛm | It's in front of the hotel.
    อยู่ข้างหลังโรงแรม | yùu khâang lǎng roong-rɛɛm | It's behind the hotel.
    อยู่ในโรงแรม | yùu nai roong-rɛɛm | It's inside the hotel.
    อยู่ตรงข้ามโรงแรม | yùu trong khâam roong-rɛɛm | It's opposite the hotel.
    อยู่ระหว่างวัดกับตลาด | yùu ra-wàang wát kàp ta-làat | It's between the temple and the market.
    ห้องน้ำอยู่ข้างบน | hɔ̂ng-náam yùu khâang bon | The toilet is upstairs.
    ห้องน้ำอยู่ข้างนอก | hɔ̂ng-náam yùu khâang nɔ̂ɔk | The toilet is outside.
  `);

  unit('hotel', 'home', 'A1', '14b · Rooms and things at home', `
    house | house, home | บ้าน | bâan
    bedroom | bedroom | ห้องนอน | hɔ̂ng-nɔɔn | Room for sleeping. Many rooms are named this way.
    kitchen | kitchen | ห้องครัว | hɔ̂ng-khrua
    living-room | living room | ห้อง/นั่งเล่น | hɔ̂ng-/nâng-lên
    bed | bed | เตียง | tiang
    table | table | โต๊ะ | tó
    chair | chair | เก้าอี้ | kâo-îi
    door | door | ประตู | pra-tuu
    window | window | หน้าต่าง | nâa-tàang
    light | light, electricity | ไฟ | fai
    fan | fan | พัดลม | phát-lom
    fridge | refrigerator | ตู้เย็น | tûu-yen
    tv | television | ทีวี | thii-wii
    on-the-table | it's on the table | อยู่/บนโต๊ะ | yùu /bon tó
    under-the-bed | it's under the bed | อยู่/ใต้เตียง | yùu /tâi tiang
    two-bedrooms | the house has two bedrooms | บ้านมี/สองห้องนอน | bâan mii /sɔ̌ɔng hɔ̂ng-nɔɔn
    close-door | please close the door | ปิดประตู/ด้วย{P} | pìt pra-tuu /dûai {P}
  `, `
    You have rented a house for a week and the owner shows you around. | the guest
    B | นี่ห้องนั่งเล่น{Pb} | nîi hɔ̂ng-nâng-lên {Pb} | This is the living room.
    A | สวยมาก{P} มีกี่ห้องนอน{Pq} | sǔai mâak {P}, mii kìi hɔ̂ng-nɔɔn {Pq} | Very beautiful. How many bedrooms are there?
    B | สองห้องนอน{Pb} อยู่ข้างบน | sɔ̌ɔng hɔ̂ng-nɔɔn {Pb}, yùu khâang bon | Two bedrooms. They're upstairs.
    A | ในห้องนอนมีแอร์ไหม{Pq} | nai hɔ̂ng-nɔɔn mii ɛɛ mǎi {Pq} | Is there air-con in the bedrooms?
    B | มี{Pb} มีพัดลมด้วย | mii {Pb}, mii phát-lom dûai | Yes, and there's a fan too.
    A | ห้องครัวอยู่ที่ไหน{Pq} | hɔ̂ng-khrua yùu thîi-nǎi {Pq} | Where is the kitchen?
    B | ทางนี้{Pb} มีน้ำในตู้เย็น | thaang níi {Pb}, mii náam nai tûu-yen | This way. There's water in the fridge.
    A | แล้วกุญแจล่ะ{Pq} | lɛ́ɛo kun-jɛɛ lâ {Pq} | And the key?
    B | อยู่บนโต๊ะ{Pb} | yùu bon tó {Pb} | It's on the table.
  `, `
    อยู่บนเก้าอี้ | yùu bon kâo-îi | It's on the chair.
    อยู่ใต้เก้าอี้ | yùu tâi kâo-îi | It's under the chair.
    อยู่ในตู้เย็น | yùu nai tûu-yen | It's in the fridge.
    อยู่ในห้องครัว | yùu nai hɔ̂ng-khrua | It's in the kitchen.
    เปิดหน้าต่างได้ไหม{Pq} | pòet nâa-tàang dâi mǎi {Pq} | Can I open the window?
    เปิดพัดลมได้ไหม{Pq} | pòet phát-lom dâi mǎi {Pq} | Can I turn on the fan?
    ในห้องนอนไม่มีทีวี | nai hɔ̂ng-nɔɔn mâi mii thii-wii | There's no TV in the bedroom.
  `);

  unit('street-food', 'fruit-tastes', 'A1', '16b · Fruit, vegetables and tastes', `
    fruit | fruit | ผลไม้ | phǒn-la-máai
    banana | banana | กล้วย | klûai
    mango | mango | มะม่วง | ma-mûang
    orange | orange (the fruit) | ส้ม | sôm
    watermelon | watermelon | แตงโม | tɛɛng-moo
    pineapple | pineapple | สับปะรด | sàp-pa-rót
    vegetables | vegetables | ผัก | phàk
    egg | egg | ไข่ | khài
    fish | fish | ปลา | plaa
    beef | beef | เนื้อวัว | núea-wua
    soup-curry | curry | แกง | kɛɛng
    bread | bread | ขนมปัง | kha-nǒm-pang
    dessert | sweets, a snack | ขนม | kha-nǒm
    sweet | sweet | หวาน | wǎan
    salty | salty | เค็ม | khem
    sour | sour | เปรี้ยว | prîao
    sugar | sugar | น้ำตาล | nám-taan
    fish-sauce | fish sauce | น้ำปลา | nám-plaa
    thirsty | I'm thirsty | หิวน้ำ | hǐu náam | Hungry for water.
    per-kilo | how much per kilo? | กิโลละ/เท่าไร{Pq} | ki-loo lá /thâo-rài {Pq}
  `, `
    At a fruit stall in the morning market. | the shopper
    B | เอาอะไรดี{Pbq} | ao a-rai dii {Pbq} | What would you like?
    A | มะม่วงกิโลละเท่าไร{Pq} | ma-mûang ki-loo lá thâo-rài {Pq} | How much are the mangoes per kilo?
    B | หกสิบบาท{Pb} หวานมาก | hòk-sìp bàat {Pb}, wǎan mâak | Sixty baht. They're very sweet.
    A | อันนี้เปรี้ยวไหม{Pq} | an níi prîao mǎi {Pq} | Is this one sour?
    B | เปรี้ยวนิดหน่อย{Pb} ลองได้{Pb} | prîao nít-nɔ̀i {Pb}, lɔɔng dâi {Pb} | A little sour. You can try it.
    A | อร่อย{P} เอาสองกิโล | a-rɔ̀i {P}, ao sɔ̌ɔng ki-loo | Delicious. I'll take two kilos.
    B | เอากล้วยด้วยไหม{Pbq} | ao klûai dûai mǎi {Pbq} | Would you like bananas too?
    A | ไม่เอา{P} ทั้งหมดเท่าไร{Pq} | mâi ao {P}, tháng-mòt thâo-rài {Pq} | No, thanks. How much altogether?
    B | ร้อยยี่สิบบาท{Pb} | rɔ́ɔi yîi-sìp bàat {Pb} | A hundred and twenty baht.
  `, `
    แตงโมหวานมาก | tɛɛng-moo wǎan mâak | The watermelon is very sweet.
    สับปะรดเปรี้ยวไป | sàp-pa-rót prîao pai | The pineapple is too sour.
    แกงเค็มไป | kɛɛng khem pai | The curry is too salty.
    {I}ไม่กินเนื้อวัว | {I} mâi kin núea-wua | I don't eat beef.
    {I}ไม่กินปลา | {I} mâi kin plaa | I don't eat fish.
    {I}ชอบกินผัก | {I} chɔ̂ɔp kin phàk | I like eating vegetables.
    ไม่ใส่น้ำตาล{P} | mâi sài nám-taan {P} | No sugar, please.
  `);

  unit('clothes', 'clothes-2', 'A1', '17b · More colors and clothes', `
    green | green | สีเขียว | sǐi khǐao
    yellow | yellow | สีเหลือง | sǐi lǔeang
    dark-blue | dark blue | สีน้ำเงิน | sǐi nám-ngoen | Thai has two blues. The light one, the color of the sky, is [สีฟ้า]
    brown | brown | สีน้ำตาล | sǐi nám-taan | The color of palm sugar.
    pink | pink | สีชมพู | sǐi chom-phuu
    orange-color | orange (the color) | สีส้ม | sǐi sôm
    purple | purple | สีม่วง | sǐi mûang
    grey | grey | สีเทา | sǐi thao
    what-color | what color is it? | สีอะไร{Pq} | sǐi a-rai {Pq}
    skirt | skirt | กระโปรง | kra-proong
    hat | hat | หมวก | mùak
    socks | socks | ถุงเท้า | thǔng-tháao | A bag for the foot. Shoes are [รองเท้า]
    bag | bag | กระเป๋า | kra-pǎo
    glasses | glasses | แว่นตา | wɛ̂n-taa
    watch | watch, clock | นาฬิกา | naa-li-kaa
    wear | to wear, to put on | ใส่ | sài
    wearing-green | I'm wearing a green shirt | {I}ใส่/เสื้อสีเขียว{P} | {I} sài /sûea sǐi khǐao {P}
    fits | it fits just right | พอดี{P} | phɔɔ-dii {P}
  `, `
    You are meeting a friend of a friend at a busy station, and you call to find each other. | the one waiting
    B | คุณใส่เสื้อสีอะไร{Pbq} | khun sài sûea sǐi a-rai {Pbq} | What color shirt are you wearing?
    A | {I}ใส่เสื้อสีน้ำเงิน{P} | {I} sài sûea sǐi nám-ngoen {P} | I'm wearing a dark blue shirt.
    B | ใส่หมวกไหม{Pbq} | sài mùak mǎi {Pbq} | Are you wearing a hat?
    A | ใส่{P} หมวกสีเหลือง | sài {P}, mùak sǐi lǔeang | Yes, a yellow hat.
    B | {Ib}ใส่เสื้อสีชมพู{Pb} | {Ib} sài sûea sǐi chom-phuu {Pb} | I'm wearing a pink shirt.
    A | กระเป๋าสีน้ำตาลใช่ไหม{Pq} | kra-pǎo sǐi nám-taan châi mǎi {Pq} | A brown bag, right?
    B | ใช่{Pb} ใช่{Pb} | châi {Pb}, châi {Pb} | Yes, yes.
    A | เห็นแล้ว{P} สวัสดี{P} | hěn lɛ́ɛo {P}, sa-wàt-dii {P} | I see you now. Hello.
  `, `
    เขาใส่เสื้อสีเหลือง | khǎo sài sûea sǐi lǔeang | He's wearing a yellow shirt.
    เขาใส่เสื้อสีเขียว | khǎo sài sûea sǐi khǐao | He's wearing a green shirt.
    เขาใส่หมวกสีเขียว | khǎo sài mùak sǐi khǐao | He's wearing a green hat.
    มีสีน้ำเงินไหม{Pq} | mii sǐi nám-ngoen mǎi {Pq} | Do you have it in dark blue?
    มีสีน้ำตาลไหม{Pq} | mii sǐi nám-taan mǎi {Pq} | Do you have it in brown?
    กระเป๋าสีเทาของใคร{Pq} | kra-pǎo sǐi thao khɔ̌ɔng khrai {Pq} | Whose is the grey bag?
    กระเป๋าสีม่วงแพงไป | kra-pǎo sǐi mûang phɛɛng pai | The purple bag is too expensive.
  `);

  unit('about-you', 'countries', 'A1', '18b · Countries and languages', `
    country | country | ประเทศ | pra-thêet
    which-country | which country are you from? | มาจาก/ประเทศอะไร{Pq} | maa jàak /pra-thêet a-rai {Pq}
    im-american | I'm American | {I}เป็น/คนอเมริกา{P} | {I} pen /khon a-mee-rí-kaa {P} | Person plus the name of the country gives the nationality.
    thai-person | a Thai person | คนไทย | khon thai
    foreigner | a foreigner | คน/ต่างชาติ | khon /tàang-châat
    westerner | a Westerner | ฝรั่ง | fa-ràng | It means someone who looks Western. It is not rude, and it is also the word for the guava fruit.
    england | England, Britain | อังกฤษ | ang-krìt
    china | China | จีน | jiin
    japan | Japan | ญี่ปุ่น | yîi-pùn
    korea | Korea | เกาหลี | kao-lǐi
    laos | Laos | ลาว | laao
    france | France | ฝรั่งเศส | fa-ràng-sèet
    australia | Australia | ออสเตรเลีย | ɔ́ɔt-sa-tree-lia
    language | language | ภาษา | phaa-sǎa
    what-languages | what languages do you speak? | พูด/ภาษาอะไรได้บ้าง{Pq} | phûut /phaa-sǎa a-rai dâi bâang {Pq} | The word at the end, [บ้าง], shows you expect a list.
    speak-english | I speak English | {I}พูด/ภาษาอังกฤษ{P} | {I} phûut /phaa-sǎa ang-krìt {P}
  `, `
    You share a table with another traveler at a noodle shop. | the visitor
    B | คุณมาจากประเทศอะไร{Pbq} | khun maa jàak pra-thêet a-rai {Pbq} | Which country are you from?
    A | {I}เป็นคนอเมริกา{P} แล้วคุณล่ะ{Pq} | {I} pen khon a-mee-rí-kaa {P}, lɛ́ɛo khun lâ {Pq} | I'm American. And you?
    B | {Ib}เป็นคนลาว{Pb} | {Ib} pen khon laao {Pb} | I'm Lao.
    A | คุณพูดภาษาอะไรได้บ้าง{Pq} | khun phûut phaa-sǎa a-rai dâi bâang {Pq} | What languages do you speak?
    B | ภาษาลาว ภาษาไทย แล้วก็ภาษาจีนนิดหน่อย{Pb} | phaa-sǎa laao, phaa-sǎa thai, lɛ́ɛo kɔ̂ɔ phaa-sǎa jiin nít-nɔ̀i {Pb} | Lao, Thai, and a little Chinese.
    A | เก่งมาก{P} | kèng mâak {P} | That's great.
    B | คุณพูดไทยเก่ง{Pb} | khun phûut thai kèng {Pb} | You speak Thai well.
    A | ยังไม่เก่ง{P} ขอบคุณ{P} | yang mâi kèng {P}, khɔ̀ɔp-khun {P} | Not yet, but thank you.
  `, `
    เขาเป็นคนญี่ปุ่น | khǎo pen khon yîi-pùn | He is Japanese.
    เขาเป็นคนจีน | khǎo pen khon jiin | He is Chinese.
    เขาไม่ใช่คนไทย | khǎo mâi châi khon thai | He isn't Thai.
    เขาพูดภาษาไทยได้ | khǎo phûut phaa-sǎa thai dâi | He can speak Thai.
    เขาพูดภาษาเกาหลีได้ | khǎo phûut phaa-sǎa kao-lǐi dâi | He can speak Korean.
    เขาพูดภาษาอังกฤษไม่ได้ | khǎo phûut phaa-sǎa ang-krìt mâi dâi | He can't speak English.
    คุณเป็นคนอังกฤษใช่ไหม{Pq} | khun pen khon ang-krìt châi mǎi {Pq} | You're English, aren't you?
  `);

  unit('countries', 'jobs', 'A1', '18c · Jobs', `
    job | job, work | งาน | ngaan
    teacher | teacher | ครู | khruu
    nurse | nurse | พยาบาล | pha-yaa-baan
    student | university student | นักศึกษา | nák-sùek-sǎa
    farmer | farmer | ชาวนา | chaao-naa | Someone of the rice fields.
    driver | driver | คนขับรถ | khon-khàp-rót | Literally, person who drives a car.
    cook | cook, chef | พ่อครัว | phɔ̂ɔ-khrua | Literally, father of the kitchen. A woman is a mother of the kitchen: [แม่ครัว]
    seller | shopkeeper, seller | คนขายของ | khon-khǎai-khɔ̌ɔng
    employee | employee, staff | พนักงาน | pha-nák-ngaan
    soldier | soldier | ทหาร | tha-hǎan
    lawyer | lawyer | ทนายความ | tha-naai-khwaam
    office | office | ออฟฟิศ | ɔ́p-fít
    school | school | โรงเรียน | roong-rian
    im-a-student | I'm a student | {I}เป็น/นักศึกษา{P} | {I} pen /nák-sùek-sǎa {P} | Jobs take the verb [เป็น], to be something.
    where-work | where do you work? | ทำงาน/ที่ไหน{Pq} | tham-ngaan /thîi-nǎi {Pq}
    work-at-school | I work at a school | {I}ทำงาน/ที่โรงเรียน{P} | {I} tham-ngaan /thîi roong-rian {P}
  `, `
    You chat with the person sitting next to you on a bus. | the traveler
    B | คุณทำงานอะไร{Pbq} | khun tham-ngaan a-rai {Pbq} | What do you do for work?
    A | {I}เป็นครู{P} | {I} pen khruu {P} | I'm a teacher.
    B | ทำงานที่ไหน{Pbq} | tham-ngaan thîi-nǎi {Pbq} | Where do you work?
    A | ทำงานที่โรงเรียนในกรุงเทพ{P} แล้วคุณล่ะ{Pq} | tham-ngaan thîi roong-rian nai krung-thêep {P}, lɛ́ɛo khun lâ {Pq} | I work at a school in Bangkok. And you?
    B | {Ib}เป็นพยาบาล{Pb} | {Ib} pen pha-yaa-baan {Pb} | I'm a nurse.
    A | ชอบงานไหม{Pq} | chɔ̂ɔp ngaan mǎi {Pq} | Do you like your job?
    B | ชอบ{Pb} แต่เหนื่อยมาก | chɔ̂ɔp {Pb}, tɛ̀ɛ nùeai mâak | I do, but it's very tiring.
    A | งานของ{I}ก็เหนื่อย{P} | ngaan khɔ̌ɔng {I} kɔ̂ɔ nùeai {P} | My job is tiring too.
  `, `
    เขาเป็นหมอ | khǎo pen mɔ̌ɔ | He is a doctor.
    เขาเป็นทหาร | khǎo pen tha-hǎan | He is a soldier.
    เขาเป็นคนขับรถ | khǎo pen khon-khàp-rót | He is a driver.
    พ่อเป็นชาวนา | phɔ̂ɔ pen chaao-naa | My father is a farmer.
    แม่เป็นครู | mɛ̂ɛ pen khruu | My mother is a teacher.
    เขาทำงานที่โรงเรียน | khǎo tham-ngaan thîi roong-rian | He works at a school.
    เขาทำงานที่ร้านอาหาร | khǎo tham-ngaan thîi ráan aa-hǎan | He works at a restaurant.
  `);

  unit('family', 'family-2', 'A1', '19b · More family and people', `
    older-brother | older brother | พี่ชาย | phîi-chaai | Older sibling plus male. Thai cares about older or younger first.
    older-sister | older sister | พี่สาว | phîi-sǎao
    younger-brother | younger brother | น้องชาย | nɔ́ɔng-chaai
    younger-sister | younger sister | น้องสาว | nɔ́ɔng-sǎao
    grandpa-m | grandfather (your mother's father) | ตา | taa
    grandpa-f | grandfather (your father's father) | ปู่ | pùu
    grandma-f | grandmother (your father's mother) | ย่า | yâa
    uncle | uncle (older than your parent) | ลุง | lung | Thais also call a friendly older man this, even a stranger.
    aunt | aunt (older than your parent) | ป้า | pâa | Used the same way for an older woman, such as a cook at a food stall.
    grandchild | grandchild, niece or nephew | หลาน | lǎan
    partner | boyfriend or girlfriend, partner | แฟน | fɛɛn
    man | man | ผู้ชาย | phûu-chaai
    woman | woman | ผู้หญิง | phûu-yǐng
    child | child (any child) | เด็ก | dèk | Your own son or daughter is [ลูก]
    adult | adult | ผู้ใหญ่ | phûu-yài
    neighbor | neighbor | เพื่อนบ้าน | phûean-bâan
    who-is-this | who is this? | คนนี้/ใคร{Pq} | khon níi /khrai {Pq}
    have-one-older-brother | I have one older brother | มีพี่ชาย/หนึ่งคน{P} | mii phîi-chaai /nùeng khon {P}
  `, `
    You show a Thai friend the family photos on your phone. | the one with the photos
    B | คนนี้ใคร{Pbq} | khon níi khrai {Pbq} | Who is this?
    A | พี่สาว{I}{P} | phîi-sǎao {I} {P} | My older sister.
    B | แล้วผู้ชายคนนี้ล่ะ{Pbq} | lɛ́ɛo phûu-chaai khon níi lâ {Pbq} | And this man?
    A | แฟนของพี่สาว{P} | fɛɛn khɔ̌ɔng phîi-sǎao {P} | My sister's boyfriend.
    B | เด็กคนนี้น่ารักมาก{Pb} | dèk khon níi nâa-rák mâak {Pb} | This child is very cute.
    A | หลาน{I}{P} อายุสามขวบ | lǎan {I} {P}, aa-yú sǎam khùap | My niece. She's three years old.
    B | คุณมีน้องไหม{Pbq} | khun mii nɔ́ɔng mǎi {Pbq} | Do you have any younger brothers or sisters?
    A | มีน้องชายหนึ่งคน{P} | mii nɔ́ɔng-chaai nùeng khon {P} | I have one younger brother.
  `, `
    เขามีพี่สาวสองคน | khǎo mii phîi-sǎao sɔ̌ɔng khon | He has two older sisters.
    เขามีน้องสาวสองคน | khǎo mii nɔ́ɔng-sǎao sɔ̌ɔng khon | He has two younger sisters.
    เขามีพี่ชายสามคน | khǎo mii phîi-chaai sǎam khon | He has three older brothers.
    เขาไม่มีแฟน | khǎo mâi mii fɛɛn | He doesn't have a girlfriend.
    ผู้หญิงคนนั้นใคร{Pq} | phûu-yǐng khon nán khrai {Pq} | Who is that woman?
    ผู้ชายคนนั้นใคร{Pq} | phûu-chaai khon nán khrai {Pq} | Who is that man?
    ลุงมาแล้ว | lung maa lɛ́ɛo | Uncle is here.
  `);

  unit('small-talk', 'hobbies', 'A1', '21b · Hobbies and sport', `
    free-time | free time | เวลาว่าง | wee-laa wâang
    what-free-time | what do you do in your free time? | เวลาว่าง/ชอบทำอะไร{Pq} | wee-laa wâang /chɔ̂ɔp tham a-rai {Pq}
    play | to play | เล่น | lên
    music | music | ดนตรี | don-trii
    song | song | เพลง | phleeng
    listen-music | to listen to music | ฟังเพลง | fang phleeng
    sing | to sing | ร้องเพลง | rɔ́ɔng phleeng
    guitar | to play the guitar | เล่นกีตาร์ | lên kii-tâa
    read-book | to read a book | อ่าน/หนังสือ | àan /nǎng-sǔue
    football | football, soccer | ฟุตบอล | fút-bɔɔn
    sport | sport | กีฬา | kii-laa
    play-football | to play football | เล่นฟุตบอล | lên fút-bɔɔn
    go-running | to go running | ไปวิ่ง | pai wîng
    games | to play games | เล่นเกม | lên keem
    cook | to cook | ทำอาหาร | tham aa-hǎan
    travel | to travel, to go on trips | ท่องเที่ยว | thɔ̂ng-thîao
    like-sing-q | do you like singing? | ชอบร้องเพลง/ไหม{Pq} | chɔ̂ɔp rɔ́ɔng phleeng /mǎi {Pq}
    like-muay | I like watching Thai boxing | {I}ชอบดู/มวยไทย{P} | {I} chɔ̂ɔp duu /muai-thai {P}
  `, `
    You are getting to know someone at a friend's house. | the guest
    B | เวลาว่างชอบทำอะไร{Pbq} | wee-laa wâang chɔ̂ɔp tham a-rai {Pbq} | What do you like to do in your free time?
    A | {I}ชอบอ่านหนังสือ{P} แล้วก็ฟังเพลง | {I} chɔ̂ɔp àan nǎng-sǔue {P}, lɛ́ɛo kɔ̂ɔ fang phleeng | I like reading, and listening to music.
    B | เล่นดนตรีไหม{Pbq} | lên don-trii mǎi {Pbq} | Do you play music?
    A | เล่นกีตาร์ได้นิดหน่อย{P} | lên kii-tâa dâi nít-nɔ̀i {P} | I can play the guitar a little.
    B | {Ib}ชอบร้องเพลง{Pb} | {Ib} chɔ̂ɔp rɔ́ɔng phleeng {Pb} | I like singing.
    A | ชอบกีฬาไหม{Pq} | chɔ̂ɔp kii-laa mǎi {Pq} | Do you like sport?
    B | ชอบ{Pb} เล่นฟุตบอลทุกวันอาทิตย์ | chɔ̂ɔp {Pb}, lên fút-bɔɔn thúk wan aa-thít | Yes. I play football every Sunday.
    A | {I}เล่นไม่เก่ง แต่ชอบดู{P} | {I} lên mâi kèng, tɛ̀ɛ chɔ̂ɔp duu {P} | I'm not good at it, but I like watching.
  `, `
    เขาชอบเล่นฟุตบอล | khǎo chɔ̂ɔp lên fút-bɔɔn | He likes playing football.
    เขาชอบดูฟุตบอล | khǎo chɔ̂ɔp duu fút-bɔɔn | He likes watching football.
    เขาชอบเล่นเกม | khǎo chɔ̂ɔp lên keem | He likes playing games.
    เขาชอบร้องเพลง | khǎo chɔ̂ɔp rɔ́ɔng phleeng | He likes singing.
    เขาไม่ชอบร้องเพลง | khǎo mâi chɔ̂ɔp rɔ́ɔng phleeng | He doesn't like singing.
    เราไม่มีเวลาว่าง | rao mâi mii wee-laa wâang | We don't have any free time.
    ไปวิ่งไหม{Pq} | pai wîng mǎi {Pq} | Shall we go for a run?
  `);

  unit('time-feelings', 'feelings', 'A1', '23b · More feelings', `
    how-feel | how do you feel? | รู้สึก/ยังไง{Pq} | rúu-sùek /yang-ngai {Pq}
    happy-life | happy (deep down) | มีความสุข | mii khwaam-sùk | Literally, to have happiness. Glad about something that just happened is [ดีใจ]
    sad | sad, sorry to hear it | เสียใจ | sǐa-jai
    sad-mood | sad, blue | เศร้า | sâo
    angry | angry | โกรธ | kròot
    afraid | afraid | กลัว | klua
    afraid-dogs | I'm afraid of dogs | {I}กลัว/หมา{P} | {I} klua /mǎa {P}
    bored | bored | เบื่อ | bùea
    worried | worried | กังวล | kang-won
    stressed | stressed | เครียด | khrîat
    lonely | lonely | เหงา | ngǎo
    startled | startled, shocked | ตกใจ | tòk-jai | The heart falls.
    surprised | surprised | แปลกใจ | plɛ̀ɛk-jai
    love | to love | รัก | rák
    why-sad | why are you sad? | ทำไม/เศร้า{Pq} | tham-mai /sâo {Pq}
    dont-be-angry | don't be angry | อย่า/โกรธนะ | yàa /kròot ná | [อย่า] in front of a verb means don't.
    dont-worry | don't be stressed | ไม่ต้อง/เครียด | mâi tɔ̂ng /khrîat
  `, `
    You notice that a friend is quiet today. | the friend who asks
    A | วันนี้เป็นอะไร{Pq} | wan-níi pen a-rai {Pq} | What's wrong today?
    B | เศร้านิดหน่อย{Pb} | sâo nít-nɔ̀i {Pb} | I'm a little sad.
    A | ทำไม{Pq} | tham-mai {Pq} | Why?
    B | แฟนโกรธ{Pb} | fɛɛn kròot {Pb} | My girlfriend's angry with me.
    A | โกรธเรื่องอะไร{Pq} | kròot rûeang a-rai {Pq} | What about?
    B | {Ib}ลืมวันเกิดเขา{Pb} | {Ib} luuem wan-kòet khǎo {Pb} | I forgot their birthday.
    A | ไม่ต้องกังวล{P} ไปขอโทษเขา | mâi tɔ̂ng kang-won {P}, pai khɔ̌ɔ-thôot khǎo | Don't worry. Go and say sorry.
    B | กลัว{Pb} แต่จะไป | klua {Pb}, tɛ̀ɛ jà pai | I'm scared, but I'll go.
    A | ใจเย็นๆ {P} โชคดี | jai-yen-yen {P}, chôok-dii | Take it easy. Good luck.
  `, `
    วันนี้เขาเครียดมาก | wan-níi khǎo khrîat mâak | He's very stressed today.
    วันนี้เขาเบื่อมาก | wan-níi khǎo bùea mâak | He's very bored today.
    วันนี้เขามีความสุขมาก | wan-níi khǎo mii khwaam-sùk mâak | He's very happy today.
    ตอนนี้เขาไม่โกรธ | tɔɔn-níi khǎo mâi kròot | He's not angry now.
    ตอนนี้เขาไม่กลัว | tɔɔn-níi khǎo mâi klua | He's not afraid now.
    ทำไมเขากลัว | tham-mai khǎo klua | Why is he afraid?
    ทำไมเขาโกรธ | tham-mai khǎo kròot | Why is he angry?
  `);

  unit('days-times', 'dates', 'A1', '24b · Months, dates and birthdays', `
    january | January | มกราคม | mók-ka-raa-khom | Months with 31 days end in khom and those with 30 in yon. In speech Thais often leave the ending off: [มกรา]
    february | February | กุมภาพันธ์ | kum-phaa-phan
    march | March | มีนาคม | mii-naa-khom
    april | April | เมษายน | mee-sǎa-yon
    may | May | พฤษภาคม | phrúet-sa-phaa-khom
    june | June | มิถุนายน | mí-thù-naa-yon
    july | July | กรกฎาคม | ka-rá-ka-daa-khom
    august | August | สิงหาคม | sǐng-hǎa-khom
    september | September | กันยายน | kan-yaa-yon
    october | October | ตุลาคม | tù-laa-khom
    november | November | พฤศจิกายน | phrúet-sa-jì-kaa-yon
    december | December | ธันวาคม | than-waa-khom
    month | month | เดือน | duean
    year | year | ปี | pii
    this-year | this year | ปีนี้ | pii níi | The Thai calendar counts from the Buddha, 543 years ahead: 2026 is 2569.
    what-date | what's the date today? | วันนี้/วันที่เท่าไร{Pq} | wan-níi /wan-thîi thâo-rài {Pq}
    the-fifth | the fifth of April | วันที่ห้า/เมษายน | wan-thîi hâa /mee-sǎa-yon
    birthday | birthday | วันเกิด | wan-kòet
    when-birthday | when is your birthday? | วันเกิด/เมื่อไร{Pq} | wan-kòet /mûea-rài {Pq}
    happy-birthday | happy birthday! | สุขสันต์/วันเกิด{P} | sùk-sǎn /wan-kòet {P}
  `, `
    You and a colleague are looking at the calendar. | the visitor
    B | วันนี้วันที่เท่าไร{Pbq} | wan-níi wan-thîi thâo-rài {Pbq} | What's the date today?
    A | วันที่สิบสองเมษายน{P} | wan-thîi sìp-sɔ̌ɔng mee-sǎa-yon {P} | The twelfth of April.
    B | พรุ่งนี้สงกรานต์{Pb} | phrûng-níi sǒng-kraan {Pb} | Tomorrow is Songkran.
    A | จริงเหรอ{Pq} พรุ่งนี้วันเกิด{I}{P} | jing rǒe {Pq}, phrûng-níi wan-kòet {I} {P} | Really? Tomorrow is my birthday.
    B | สุขสันต์วันเกิด{Pb} | sùk-sǎn wan-kòet {Pb} | Happy birthday!
    A | ขอบคุณ{P} วันเกิดคุณเมื่อไร{Pq} | khɔ̀ɔp-khun {P}, wan-kòet khun mûea-rài {Pq} | Thank you. When is your birthday?
    B | วันที่ห้าธันวาคม{Pb} | wan-thîi hâa than-waa-khom {Pb} | The fifth of December.
    A | วันพ่อใช่ไหม{Pq} | wan phɔ̂ɔ châi mǎi {Pq} | Father's Day, right?
  `, `
    วันนี้วันที่สามมกราคม | wan-níi wan-thîi sǎam mók-ka-raa-khom | Today is the third of January.
    วันนี้วันที่สามมีนาคม | wan-níi wan-thîi sǎam mii-naa-khom | Today is the third of March.
    วันเกิดเขาเดือนมิถุนายน | wan-kòet khǎo duean mí-thù-naa-yon | His birthday is in June.
    วันเกิดเขาเดือนกรกฎาคม | wan-kòet khǎo duean ka-rá-ka-daa-khom | His birthday is in July.
    จะไปเดือนตุลาคม | jà pai duean tù-laa-khom | I'll go in October.
    จะไปเดือนธันวาคม | jà pai duean than-waa-khom | I'll go in December.
    วันที่ยี่สิบเอ็ดสิงหาคม | wan-thîi yîi-sìp-èt sǐng-hǎa-khom | the twenty-first of August
  `);

  unit('weather', 'nature', 'A1', '26b · Animals and nature', `
    animal | animal | สัตว์ | sàt
    dog | dog | หมา | mǎa
    cat | cat | แมว | mɛɛo
    bird | bird | นก | nók
    elephant | elephant | ช้าง | cháang
    cow | cow | วัว | wua
    buffalo | water buffalo | ควาย | khwaai
    monkey | monkey | ลิง | ling
    snake | snake | งู | nguu
    tree | tree | ต้นไม้ | tôn-máai
    flower | flower | ดอกไม้ | dɔ̀ɔk-máai
    mountain | mountain | ภูเขา | phuu-khǎo
    river | river | แม่น้ำ | mɛ̂ɛ-náam | Literally, mother of water.
    forest | forest | ป่า | pàa
    waterfall | waterfall | น้ำตก | náam-tòk
    see-elephant | I want to see elephants | อยากดู/ช้าง{P} | yàak duu /cháang {P}
    two-dogs | I have two dogs | มีหมา/สองตัว{P} | mii mǎa /sɔ̌ɔng tua {P} | Animals are counted with [ตัว]
    does-it-bite | does it bite? | กัดไหม{Pq} | kàt mǎi {Pq}
  `, `
    A guide is taking you around a national park. | the visitor
    A | มีสัตว์อะไรบ้าง{Pq} | mii sàt a-rai bâang {Pq} | What animals are there?
    B | มีช้าง มีลิง แล้วก็มีนกเยอะ{Pb} | mii cháang, mii ling, lɛ́ɛo kɔ̂ɔ mii nók yóe {Pb} | There are elephants, monkeys and lots of birds.
    A | มีงูไหม{Pq} | mii nguu mǎi {Pq} | Are there snakes?
    B | มี{Pb} แต่ไม่ต้องกลัว | mii {Pb}, tɛ̀ɛ mâi tɔ̂ng klua | Yes, but there's no need to be afraid.
    A | น้ำตกไกลไหม{Pq} | náam-tòk klai mǎi {Pq} | Is the waterfall far?
    B | ไม่ไกล{Pb} เดินสิบนาที | mâi klai {Pb}, doen sìp naa-thii | Not far. It's a ten-minute walk.
    A | ดอกไม้นี้สวยมาก{P} | dɔ̀ɔk-máai níi sǔai mâak {P} | This flower is very beautiful.
    B | ดู{Pb} ช้างอยู่ตรงนั้น | duu {Pb}, cháang yùu trong nán | Look, there's an elephant over there.
  `, `
    เขามีแมวสามตัว | khǎo mii mɛɛo sǎam tua | He has three cats.
    เขามีหมาสามตัว | khǎo mii mǎa sǎam tua | He has three dogs.
    หมาตัวนั้นใหญ่มาก | mǎa tua nán yài mâak | That dog is very big.
    ช้างตัวนั้นใหญ่มาก | cháang tua nán yài mâak | That elephant is very big.
    อยากดูน้ำตก | yàak duu náam-tòk | I want to see the waterfall.
    อยากไปภูเขา | yàak pai phuu-khǎo | I want to go to the mountains.
    แมวอยู่ใต้ต้นไม้ | mɛɛo yùu tâi tôn-máai | The cat is under the tree.
  `);
}
