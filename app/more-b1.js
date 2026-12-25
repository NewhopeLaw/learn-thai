// B1 units: giving reasons, supposing, guessing, dealing with problems, and talking about work, health,
// culture and the news in connected sentences. Format: app/more.js.
{
  const { unit } = window.MORE;

  unit('dreams', 'reasons', 'B1', '76 · Reasons and results', `
    because-of | because of, due to | เนื่องจาก | nûeang jàak | More formal than [เพราะ]. You will hear it in announcements and see it in writing.
    due-to-rain | due to heavy rain | เนื่องจาก/ฝนตกหนัก | nûeang jàak /fǒn tòk nàk
    therefore | therefore, so | ดังนั้น | dang nán
    that-is-why | that's why | เพราะฉะนั้น | phrɔ́ cha-nán
    reason-is | the reason is that… | สาเหตุ/ก็คือ | sǎa-hèet /kɔ̂ɔ khuue
    cause-problem | it causes problems | ทำให้/เกิดปัญหา | tham hâi /kòet pan-hǎa
    result | result | ผล | phǒn
    as-a-result | as a result | ผลก็คือ | phǒn kɔ̂ɔ khuue
    thanks-to-you | it's thanks to you | เป็นเพราะ/คุณช่วย{P} | pen phrɔ́ /khun chûai {P}
    not-because | it's not because I don't want to | ไม่ใช่เพราะ/ไม่อยาก{P} | mâi châi phrɔ́ /mâi yàak {P}
    no-wonder | no wonder | มิน่าล่ะ | mí-nâa lâ
    have-reason | everyone has their reasons | ทุกคน/มีเหตุผล | thúk khon /mii hèet-phǒn
    depends-on | it depends on the weather | ขึ้นอยู่กับ/อากาศ | khûen yùu kàp /aa-kàat
  `, `
    Your flight has been delayed and you ask at the desk. | the passenger
    A | ทำไมเที่ยวบินล่าช้า{Pq} | tham-mai thîao-bin lâa-cháa {Pq} | Why is the flight delayed?
    B | เนื่องจากมีพายุ เครื่องยังลงไม่ได้{Pb} | nûeang jàak mii phaa-yú, khrûeang yang long mâi dâi {Pb} | Due to a storm, the plane can't land yet.
    A | มิน่าล่ะ คนเยอะมาก{P} | mí-nâa lâ, khon yóe mâak {P} | No wonder there are so many people.
    B | ผู้โดยสารต้องรออีกสองชั่วโมง{Pb} | phûu-dooi-sǎan tɔ̂ng rɔɔ ìik sɔ̌ɔng chûa-moong {Pb} | Passengers have to wait two more hours.
    A | {I}มีประชุมตอนบ่าย ดังนั้นรอไม่ได้{P} | {I} mii pra-chum tɔɔn bàai, dang nán rɔɔ mâi dâi {P} | I have a meeting this afternoon, so I can't wait.
    B | เปลี่ยนเที่ยวบินได้ แต่ขึ้นอยู่กับที่นั่ง{Pb} | plìan thîao-bin dâi, tɛ̀ɛ khûen yùu kàp thîi-nâng {Pb} | You can change flights, but it depends on the seats.
    A | มีที่ว่างไหม{Pq} | mii thîi wâang mǎi {Pq} | Are there any free?
    B | มีหนึ่งที่{Pb} เพราะมีคนยกเลิก | mii nùeng thîi {Pb}, phrɔ́ mii khon yók-lôek | There's one, because someone canceled.
  `, `
    เขาไม่มาเพราะไม่สบาย | khǎo mâi maa phrɔ́ mâi sa-baai | He didn't come because he was ill.
    เขาไม่สบาย ดังนั้นเขาไม่มา | khǎo mâi sa-baai, dang nán khǎo mâi maa | He was ill, therefore he didn't come.
    เขาไม่มา ทำให้เกิดปัญหา | khǎo mâi maa, tham hâi kòet pan-hǎa | He didn't come, which caused problems.
    เขาจะมาหรือไม่ ขึ้นอยู่กับงาน | khǎo jà maa rǔue mâi, khûen yùu kàp ngaan | Whether he comes depends on work.
    เนื่องจากเป็นวันหยุด ธนาคารปิด | nûeang jàak pen wan yùt, tha-naa-khaan pìt | The bank is closed because it's a holiday.
    เนื่องจากฝนตกหนัก ถนนปิด | nûeang jàak fǒn tòk nàk, tha-nǒn pìt | The road is closed because of heavy rain.
  `);

  unit('reasons', 'although', 'B1', '77 · Although, instead, except', `
    although | although | ถึงแม้ว่า | thǔeng mɛ́ɛ wâa | It usually pairs with [แต่] or [ก็] in the second half.
    although-tired | although I'm tired, I have to go | ถึงแม้ว่าจะเหนื่อย /ก็ต้องไป{P} | thǔeng mɛ́ɛ wâa jà nùeai, /kɔ̂ɔ tɔ̂ng pai {P}
    however | however | อย่างไรก็ตาม | yàang-rai kɔ̂ɔ taam | Formal. In conversation just say [แต่]
    instead-of | instead of | แทนที่จะ | thɛɛn thîi jà
    walk-instead | instead of taking the car, I walked | แทนที่จะนั่งรถ /{I}เดินไป{P} | thɛɛn thîi jà nâng rót, /{I} doen pai {P}
    except | except | ยกเว้น | yók-wén
    except-monday | open every day except Monday | เปิดทุกวัน/ยกเว้นวันจันทร์ | pòet thúk wan /yók-wén wan jan
    besides | besides, apart from | นอกจาก | nɔ̂ɔk jàak
    besides-that | besides that | นอกจากนี้ | nɔ̂ɔk jàak níi
    even | even (he, that…) | แม้แต่ | mɛ́ɛ tɛ̀ɛ
    even-children | even children can do it | แม้แต่เด็ก/ก็ทำได้ | mɛ́ɛ tɛ̀ɛ dèk /kɔ̂ɔ tham dâi
    on-the-contrary | on the contrary, instead | กลับ | klàp | Before a verb it marks a surprise: the opposite of what you expected.
    still-fine | but it's still good | แต่ก็ยังดี{P} | tɛ̀ɛ /kɔ̂ɔ yang dii {P}
    no-matter | no matter what happens | ไม่ว่า/จะเกิดอะไรขึ้น | mâi wâa /jà kòet a-rai khûen
  `, `
    You and a friend are choosing somewhere to stay on an island. | the one with the list
    B | ที่นี่สวย แต่แพงไปหน่อย{Pb} | thîi-nîi sǔai, tɛ̀ɛ phɛɛng pai nɔ̀i {Pb} | This one's beautiful, but a bit too expensive.
    A | ถึงแม้ว่าจะแพง แต่อยู่ติดทะเล{P} | thǔeng mɛ́ɛ wâa jà phɛɛng, tɛ̀ɛ yùu tìt tha-lee {P} | Although it's expensive, it's right on the sea.
    B | แทนที่จะพักโรงแรม เช่าบ้านดีไหม{Pbq} | thɛɛn thîi jà phák roong-rɛɛm, châo bâan dii mǎi {Pbq} | Instead of a hotel, how about renting a house?
    A | ดี{P} นอกจากนี้ยังทำอาหารเองได้ | dii {P}, nɔ̂ɔk jàak níi yang tham aa-hǎan eeng dâi | Good. And besides that, we can cook for ourselves.
    B | บ้านนี้ว่างทุกวันยกเว้นวันเสาร์{Pb} | bâan níi wâang thúk wan yók-wén wan sǎo {Pb} | This house is free every day except Saturday.
    A | งั้นไปวันอาทิตย์ ถูกกว่าด้วย{P} | ngán pai wan aa-thít, thùuk kwàa dûai {P} | Then let's go on Sunday. It's cheaper too.
    B | ไม่ว่าฝนจะตกหรือไม่ เราก็จะไป{Pb} | mâi wâa fǒn jà tòk rǔue mâi, rao kɔ̂ɔ jà pai {Pb} | Rain or no rain, we're going.
    A | ตกลง{P} จองเลย | tòk-long {P}, jɔɔng loei | Agreed. Book it.
  `, `
    ทุกคนมา ยกเว้นเขา | thúk khon maa, yók-wén khǎo | Everyone came except him.
    แม้แต่เขาก็มา | mɛ́ɛ tɛ̀ɛ khǎo kɔ̂ɔ maa | Even he came.
    นอกจากเขา ไม่มีใครมา | nɔ̂ɔk jàak khǎo, mâi mii khrai maa | Nobody came apart from him.
    แทนที่จะมา เขากลับนอน | thɛɛn thîi jà maa, khǎo klàp nɔɔn | Instead of coming, he slept.
    ถึงแม้ว่าเขาจะยุ่ง แต่เขาก็มา | thǔeng mɛ́ɛ wâa khǎo jà yûng, tɛ̀ɛ khǎo kɔ̂ɔ maa | Although he was busy, he came.
    ไม่ว่าเขาจะมาหรือไม่ เราก็จะกิน | mâi wâa khǎo jà maa rǔue mâi, rao kɔ̂ɔ jà kin | We'll eat whether he comes or not.
  `);

  unit('although', 'supposing', 'B1', '78 · Supposing, otherwise, in case', `
    suppose | suppose that… | สมมติว่า | sǒm-mút wâa
    suppose-rich | suppose you won the lottery | สมมติว่า/ถูกหวย | sǒm-mút wâa /thùuk hǔai
    if-i-were-you | if I were you | ถ้า{I}เป็นคุณ | thâa {I} /pen khun
    would-not-go | I wouldn't go | {I}จะ/ไม่ไป{P} | {I} jà /mâi pai {P}
    otherwise | otherwise, or else | ไม่อย่างนั้น | mâi yàang nán | Often shortened to [ไม่งั้น]
    hurry-otherwise | hurry, or we'll be late | รีบหน่อย /ไม่งั้นจะสาย | rîip nɔ̀i, /mâi ngán jà sǎai
    in-case | in case | เผื่อ | phùea
    umbrella-in-case | take an umbrella in case it rains | เอาร่มไป/เผื่อฝนตก | ao rôm pai /phùea fǒn tòk
    unless | unless | นอกจากว่า | nɔ̂ɔk jàak wâa
    as-long-as | as long as | ตราบใดที่ | tràap dai thîi
    if-only | if only I could | ถ้าทำได้/ก็ดี{P} | thâa tham dâi /kɔ̂ɔ dii {P}
    just-in-time | just in time | ทันเวลาพอดี | than wee-laa /phɔɔ-dii
    whether-or-not | whether or not | หรือไม่ | rǔue mâi
    in-that-case | in that case | ถ้าอย่างนั้น | thâa yàang nán | The short form in conversation is [งั้น]
  `, `
    A friend is thinking about quitting a job. | the friend giving advice
    B | สมมติว่าคุณไม่ชอบหัวหน้า คุณจะทำยังไง{Pbq} | sǒm-mút wâa khun mâi chɔ̂ɔp hǔa-nâa, khun jà tham yang-ngai {Pbq} | Suppose you didn't like your boss. What would you do?
    A | ถ้า{I}เป็นคุณ {I}จะคุยกับเขาก่อน{P} | thâa {I} pen khun, {I} jà khui kàp khǎo kɔ̀ɔn {P} | If I were you, I'd talk to him first.
    B | คุยแล้ว{Pb} แต่ไม่มีอะไรเปลี่ยน | khui lɛ́ɛo {Pb}, tɛ̀ɛ mâi mii a-rai plìan | I have. But nothing changed.
    A | ถ้าอย่างนั้น หางานใหม่ก่อนลาออก{P} | thâa yàang nán, hǎa ngaan mài kɔ̀ɔn laa-ɔ̀ɔk {P} | In that case, find a new job before you quit.
    B | ต้องเก็บเงินไว้เผื่อหางานไม่ได้{Pb} | tɔ̂ng kèp ngoen wái phùea hǎa ngaan mâi dâi {Pb} | I need to save some money in case I can't find one.
    A | ใช่{P} ไม่งั้นจะลำบาก | châi {P}, mâi ngán jà lam-bàak | Yes, or it'll be hard.
    B | ขอบคุณที่ฟัง{Pb} | khɔ̀ɔp-khun thîi fang {Pb} | Thanks for listening.
    A | มีอะไร โทรมาได้เสมอ{P} | mii a-rai, thoo maa dâi sa-mǒe {P} | If anything comes up, you can always call.
  `, `
    เอาเงินไปเผื่อหิว | ao ngoen pai phùea hǐu | Take some money in case you get hungry.
    เอายาไปเผื่อไม่สบาย | ao yaa pai phùea mâi sa-baai | Take some medicine in case you feel ill.
    รีบไป ไม่งั้นร้านจะปิด | rîip pai, mâi ngán ráan jà pìt | Hurry, or the shop will close.
    รีบไป ไม่งั้นจะตกเครื่อง | rîip pai, mâi ngán jà tòk khrûeang | Hurry, or you'll miss the plane.
    ถ้า{I}เป็นคุณ {I}จะซื้อเลย | thâa {I} pen khun, {I} jà súue loei | If I were you, I'd buy it right away.
    สมมติว่าเขาไม่มา จะทำยังไง{Pq} | sǒm-mút wâa khǎo mâi maa, jà tham yang-ngai {Pq} | Suppose he doesn't come. What then?
  `);

  unit('supposing', 'guessing', 'B1', '79 · Sure, probably, seems', `
    probably | probably, must be | คง | khong
    must-be-tired | you must be tired | คุณ/คงเหนื่อย{P} | khun /khong nùeai {P}
    it-seems | it seems that… | ดูเหมือนว่า | duu mǔean wâa
    seems-closed | it seems to be closed | ดูเหมือน/จะปิดแล้ว | duu mǔean /jà pìt lɛ́ɛo
    certainly | certainly, definitely | แน่นอน | nɛ̂ɛ-nɔɔn
    im-certain | I'm certain | {I}แน่ใจ{P} | {I} nɛ̂ɛ-jai {P}
    possible-that | it's possible that… | เป็นไปได้ว่า | pen pai dâi wâa
    as-far-as-i-know | as far as I know | เท่าที่{I}รู้ | thâo thîi /{I} rúu
    i-guess | let me guess | ขอเดา/นะ{P} | khɔ̌ɔ dao /ná {P}
    turned-out | it turned out that… | ปรากฏว่า | praa-kòt wâa
    as-i-thought | just as I thought | อย่างที่/คิดไว้ | yàang thîi /khít wái
    misunderstood | I misunderstood | {I}เข้าใจผิด{P} | {I} khâo-jai phìt {P}
    looks-like-rain | it looks like rain | ท่าทาง/ฝนจะตก | thâa-thaang /fǒn jà tòk
    believe-or-not | believe it or not | เชื่อ/หรือไม่ก็ตาม | chûea /rǔue mâi kɔ̂ɔ taam
    unbelievable | unbelievable | ไม่น่าเชื่อ | mâi nâa chûea
  `, `
    You arrive at a restaurant and the lights are off. | the one who chose the place
    B | ดูเหมือนร้านจะปิดแล้ว{Pb} | duu mǔean ráan jà pìt lɛ́ɛo {Pb} | It looks like it's closed.
    A | ไม่น่าเชื่อ{P} เท่าที่{I}รู้ เขาเปิดทุกวัน | mâi nâa chûea {P}, thâo thîi {I} rúu, khǎo pòet thúk wan | Unbelievable. As far as I know, they're open every day.
    B | เจ้าของคงไปเที่ยวมั้ง{Pb} | jâo-khɔ̌ɔng khong pai thîao máng {Pb} | The owner's probably away on a trip.
    A | เป็นไปได้{P} ลองโทรถามไหม{Pq} | pen pai dâi {P}, lɔɔng thoo thǎam mǎi {Pq} | Could be. Shall we try calling?
    B | โทรแล้ว{Pb} ปรากฏว่าเขาย้ายร้าน | thoo lɛ́ɛo {Pb}, praa-kòt wâa khǎo yáai ráan | I did. It turns out they've moved.
    A | ย้ายไปไหน{Pq} | yáai pai nǎi {Pq} | Moved where?
    B | เข้าใจว่าอยู่ใกล้สถานี แต่{Ib}ไม่แน่ใจ{Pb} | khâo-jai wâa yùu klâi sa-thǎa-nii, tɛ̀ɛ {Ib} mâi nɛ̂ɛ-jai {Pb} | Near the station, I understand, but I'm not certain.
    A | งั้นรีบไป ท่าทางฝนจะตก{P} | ngán rîip pai, thâa-thaang fǒn jà tòk {P} | Then let's hurry. It looks like rain.
  `, `
    เขาคงอยู่บ้าน | khǎo khong yùu bâan | He's probably at home.
    เขาอยู่บ้านแน่นอน | khǎo yùu bâan nɛ̂ɛ-nɔɔn | He's definitely at home.
    ดูเหมือนเขาจะไม่อยู่บ้าน | duu mǔean khǎo jà mâi yùu bâan | It seems he's not at home.
    ปรากฏว่าเขาอยู่บ้าน | praa-kòt wâa khǎo yùu bâan | It turned out he was at home.
    เขาเข้าใจผิดว่าวันนี้หยุด | khǎo khâo-jai phìt wâa wan-níi yùt | He thought by mistake that today was a holiday.
    {I}แน่ใจว่าวันนี้หยุด | {I} nɛ̂ɛ-jai wâa wan-níi yùt | I'm certain today is a holiday.
  `);

  unit('guessing', 'instructions', 'B1', '80 · Explaining how to do something', `
    first-step | the first step | ขั้นแรก | khân rɛ̂ɛk
    next-step | next | ต่อไป | tɔ̀ɔ pai
    last-step | the last step | ขั้นสุดท้าย | khân sùt-tháai
    press-button | press this button | กด/ปุ่มนี้ | kòt /pùm níi
    plug-in | to plug in | เสียบปลั๊ก | sìap plák
    turn-knob | to twist, to turn | หมุน | mǔn
    fill-with-water | fill it with water | เติมน้ำ/ให้เต็ม | toem náam /hâi tem
    until-red | until the light turns red | จนกว่า/ไฟจะแดง | jon kwàa /fai jà dɛɛng
    make-sure | make sure the door is closed | ดูให้แน่ใจว่า/ประตูปิดแล้ว | duu hâi nɛ̂ɛ-jai wâa /pra-tuu pìt lɛ́ɛo
    carefully | carefully | อย่างระวัง | yàang ra-wang | Put [อย่าง] before a describing word to say how something is done.
    quickly | quickly | อย่างรวดเร็ว | yàang rûat-reo
    follow-steps | do it step by step | ทำ/ตามขั้นตอน | tham /taam khân-tɔɔn
    way-to | how to use it | วิธีใช้ | wí-thii chái
    manual | manual, handbook | คู่มือ | khûu-muue
    how-again | could you show me again? | ทำให้ดูอีกที/ได้ไหม{Pq} | tham hâi duu ìik thii /dâi mǎi {Pq}
  `, `
    Your landlord explains the washing machine. | the tenant
    A | เครื่องซักผ้านี้ใช้ยังไง{Pq} | khrûeang sák phâa níi chái yang-ngai {Pq} | How do you use this washing machine?
    B | ขั้นแรก ใส่ผ้า แล้วใส่ผงซักฟอก{Pb} | khân rɛ̂ɛk, sài phâa, lɛ́ɛo sài phǒng-sák-fɔ̂ɔk {Pb} | First, put in the clothes, then the detergent.
    A | ใส่มากแค่ไหน{Pq} | sài mâak khɛ̂ɛ nǎi {Pq} | How much do I put in?
    B | หนึ่งช้อนพอ{Pb} ต่อไปปิดฝาให้แน่น | nùeng chɔ́ɔn phɔɔ {Pb}, tɔ̀ɔ pai pìt fǎa hâi nɛ̂n | One spoon is enough. Next, close the lid tight.
    A | แล้วกดปุ่มไหน{Pq} | lɛ́ɛo kòt pùm nǎi {Pq} | And which button do I press?
    B | ปุ่มสีเขียว{Pb} รอจนกว่าไฟจะดับ | pùm sǐi khǐao {Pb}, rɔɔ jon kwàa fai jà dàp | The green one. Wait until the light goes off.
    A | ถ้าน้ำไม่ไหลต้องทำยังไง{Pq} | thâa náam mâi lǎi tɔ̂ng tham yang-ngai {Pq} | What should I do if no water comes?
    B | ดูให้แน่ใจว่าเปิดก๊อกแล้ว{Pb} | duu hâi nɛ̂ɛ-jai wâa pòet kɔ́k lɛ́ɛo {Pb} | Make sure the tap is on.
  `, `
    กดปุ่มสีแดงเพื่อเปิด | kòt pùm sǐi dɛɛng phûea pòet | Press the red button to turn it on.
    กดปุ่มสีแดงเพื่อปิด | kòt pùm sǐi dɛɛng phûea pìt | Press the red button to turn it off.
    รอจนกว่าน้ำจะร้อน | rɔɔ jon kwàa náam jà rɔ́ɔn | Wait until the water is hot.
    รอจนกว่าน้ำจะเย็น | rɔɔ jon kwàa náam jà yen | Wait until the water is cool.
    อ่านคู่มือก่อนใช้ | àan khûu-muue kɔ̀ɔn chái | Read the manual before using it.
    เขาขับรถอย่างระวัง | khǎo khàp rót yàang ra-wang | He drives carefully.
  `);

  unit('instructions', 'complaints', 'B1', '81 · Complaints and putting things right', `
    complain | to complain | บ่น | bòn | Grumbling to a friend. A formal complaint is [ร้องเรียน]
    want-complain | I'd like to make a complaint | อยาก/ร้องเรียน{P} | yàak /rɔ́ɔng-rian {P}
    not-as-described | it's not as advertised | ไม่เหมือน/ที่โฆษณา{P} | mâi mǔean /thîi khôo-sa-naa {P}
    waited-hour | I've been waiting an hour | รอมา/หนึ่งชั่วโมงแล้ว{P} | rɔɔ maa /nùeng chûa-moong lɛ́ɛo {P}
    still-not-fixed | it still hasn't been fixed | ยังไม่ได้/ซ่อมเลย{P} | yang mâi dâi /sɔ̂m loei {P}
    speak-manager | may I speak to the manager? | ขอคุยกับ/ผู้จัดการได้ไหม{Pq} | khɔ̌ɔ khui kàp /phûu-jàt-kaan dâi mǎi {Pq}
    responsible | who is responsible? | ใคร/รับผิดชอบ{Pq} | khrai /ráp-phìt-chɔ̂ɔp {Pq}
    solve-problem | to solve the problem | แก้ปัญหา | kɛ̂ɛ pan-hǎa
    charged-twice | I was charged twice | โดนเก็บเงิน/สองครั้ง{P} | doon kèp ngoen /sɔ̌ɔng khráng {P}
    unacceptable | I can't accept this | {I}รับไม่ได้{P} | {I} ráp mâi dâi {P}
    apologize | we apologize for the inconvenience | ขออภัย/ในความไม่สะดวก{P} | khɔ̌ɔ a-phai /nai khwaam mâi sa-dùak {P}
    compensation | compensation | ค่าชดเชย | khâa chót-choei
    understand-you | I understand, but… | {I}เข้าใจ/แต่ว่า | {I} khâo-jai /tɛ̀ɛ wâa
    satisfied | satisfied | พอใจ | phɔɔ-jai
  `, `
    Your hotel room is not what you booked. | the guest
    A | ขอโทษ{P} ห้องไม่เหมือนที่โฆษณา | khɔ̌ɔ-thôot {P}, hɔ̂ng mâi mǔean thîi khôo-sa-naa | Excuse me, the room isn't as advertised.
    B | มีปัญหาอะไร{Pbq} | mii pan-hǎa a-rai {Pbq} | What's the problem?
    A | {I}จองห้องวิวทะเล แต่ได้ห้องวิวถนน{P} | {I} jɔɔng hɔ̂ng wiu tha-lee, tɛ̀ɛ dâi hɔ̂ng wiu tha-nǒn {P} | I booked a sea view but got a street view.
    B | ขออภัยในความไม่สะดวก{Pb} คืนนี้ห้องเต็ม | khɔ̌ɔ a-phai nai khwaam mâi sa-dùak {Pb}, khuuen níi hɔ̂ng tem | We apologize for the inconvenience. We're full tonight.
    A | {I}เข้าใจ แต่ว่า{I}จ่ายแพงกว่า{P} | {I} khâo-jai, tɛ̀ɛ wâa {I} jàai phɛɛng kwàa {P} | I understand, but I paid more.
    B | พรุ่งนี้ย้ายให้ได้{Pb} แล้วคืนเงินส่วนต่าง | phrûng-níi yáai hâi dâi {Pb}, lɛ́ɛo khuuen ngoen sùan tàang | We can move you tomorrow, and refund the difference.
    A | ขอเป็นอาหารเช้าฟรีด้วยได้ไหม{Pq} | khɔ̌ɔ pen aa-hǎan cháao frii dûai dâi mǎi {Pq} | Could I have free breakfast as well?
    B | ได้{Pb} ไม่มีปัญหา | dâi {Pb}, mâi mii pan-hǎa | Certainly. No problem.
    A | ขอบคุณที่ช่วยแก้ปัญหา{P} | khɔ̀ɔp-khun thîi chûai kɛ̂ɛ pan-hǎa {P} | Thank you for sorting it out.
  `, `
    เขาบ่นเรื่องอาหาร | khǎo bòn rûeang aa-hǎan | He's complaining about the food.
    เขาบ่นเรื่องเสียงดัง | khǎo bòn rûeang sǐang dang | He's complaining about the noise.
    เขาไม่พอใจกับห้อง | khǎo mâi phɔɔ-jai kàp hɔ̂ng | He isn't satisfied with the room.
    เขาพอใจกับห้องมาก | khǎo phɔɔ-jai kàp hɔ̂ng mâak | He's very satisfied with the room.
    ไม่มีใครรับผิดชอบ | mâi mii khrai ráp-phìt-chɔ̂ɔp | Nobody takes responsibility.
    ผู้จัดการจะแก้ปัญหาให้ | phûu-jàt-kaan jà kɛ̂ɛ pan-hǎa hâi | The manager will solve the problem for us.
  `);

  unit('complaints', 'job-search', 'B1', '82 · Applying for a job', `
    apply-job | to apply for a job | สมัครงาน | sa-màk ngaan
    interview | interview | สัมภาษณ์ | sǎm-phâat
    have-interview | I have an interview tomorrow | พรุ่งนี้/มีสัมภาษณ์{P} | phrûng-níi /mii sǎm-phâat {P}
    experience-noun | experience | ประสบการณ์ | pra-sòp-kaan
    five-years-experience | I have five years' experience | มีประสบการณ์/ห้าปี{P} | mii pra-sòp-kaan /hâa pii {P}
    position | position, post | ตำแหน่ง | tam-nɛ̀ng
    skills | skills | ทักษะ | thák-sà
    qualification | qualifications | คุณสมบัติ | khun-na-sǒm-bàt
    good-at | I'm good at solving problems | {I}ถนัด/แก้ปัญหา{P} | {I} tha-nàt /kɛ̂ɛ pan-hǎa {P}
    strengths | strengths | จุดแข็ง | jùt khɛ̌ng
    weaknesses | weaknesses | จุดอ่อน | jùt ɔ̀ɔn
    why-this-company | why do you want to work here? | ทำไม/อยากทำงานที่นี่{Pq} | tham-mai /yàak tham-ngaan thîi-nîi {Pq}
    can-start | I can start next month | เริ่มงานได้/เดือนหน้า{P} | rôem ngaan dâi /duean nâa {P}
    benefits | benefits (at work) | สวัสดิการ | sa-wàt-dì-kaan
    resign | to resign | ลาออก | laa-ɔ̀ɔk
    promoted | to be promoted | ได้เลื่อนตำแหน่ง | dâi /lûean tam-nɛ̀ng
  `, `
    You are being interviewed at a language school. | the applicant
    B | ช่วยแนะนำตัวหน่อย{Pb} | chûai nɛ́-nam tua nɔ̀i {Pb} | Please introduce yourself.
    A | {I}เป็นครูมาห้าปี{P} | {I} pen khruu maa hâa pii {P} | I've been a teacher for five years.
    B | ทำไมถึงลาออกจากที่เก่า{Pbq} | tham-mai thǔeng laa-ɔ̀ɔk jàak thîi kào {Pbq} | Why did you leave your last job?
    A | อยากได้ประสบการณ์ใหม่{P} | yàak dâi pra-sòp-kaan mài {P} | I wanted new experience.
    B | จุดแข็งของคุณคืออะไร{Pbq} | jùt khɛ̌ng khɔ̌ɔng khun khuue a-rai {Pbq} | What are your strengths?
    A | {I}ใจเย็น แล้วก็ทำงานเป็นทีมได้ดี{P} | {I} jai-yen, lɛ́ɛo kɔ̂ɔ tham-ngaan pen thiim dâi dii {P} | I'm patient, and I work well in a team.
    B | เริ่มงานได้เมื่อไร{Pbq} | rôem ngaan dâi mûea-rài {Pbq} | When could you start?
    A | ต้นเดือนหน้า{P} ขอถามเรื่องสวัสดิการได้ไหม{Pq} | tôn duean nâa {P}, khɔ̌ɔ thǎam rûeang sa-wàt-dì-kaan dâi mǎi {Pq} | At the start of next month. May I ask about the benefits?
    B | ได้{Pb} มีประกันสุขภาพให้ | dâi {Pb}, mii pra-kan sùk-kha-phâap hâi | Of course. We provide health insurance.
  `, `
    เขาสมัครงานที่ธนาคาร | khǎo sa-màk ngaan thîi tha-naa-khaan | He applied for a job at a bank.
    เขาลาออกจากธนาคาร | khǎo laa-ɔ̀ɔk jàak tha-naa-khaan | He resigned from the bank.
    เขาได้เลื่อนตำแหน่งปีนี้ | khǎo dâi lûean tam-nɛ̀ng pii níi | He was promoted this year.
    เขาไม่มีประสบการณ์ | khǎo mâi mii pra-sòp-kaan | He has no experience.
    เขาถนัดใช้คอมพิวเตอร์ | khǎo tha-nàt chái khɔm-phíu-tôe | He's good with computers.
    สัมภาษณ์ตอนสิบโมง | sǎm-phâat tɔɔn sìp moong | The interview is at ten.
  `);

  unit('job-search', 'meetings', 'B1', '83 · Meetings and working together', `
    have-meeting | to have a meeting | ประชุม | pra-chum
    postpone | to postpone | เลื่อน | lûean
    postpone-meeting | can we postpone the meeting? | ขอเลื่อน/ประชุมได้ไหม{Pq} | khɔ̌ɔ lûean /pra-chum dâi mǎi {Pq}
    deadline | deadline | กำหนดส่ง | kam-nòt sòng
    in-time | we'll finish it in time | ทำทัน/แน่นอน{P} | tham than /nɛ̂ɛ-nɔɔn {P}
    project | project | โครงการ | khroong-kaan
    report | report | รายงาน | raai-ngaan
    attach-file | I've attached the file | {I}แนบไฟล์/มาแล้ว{P} | {I} nɛ̂ɛp faai /maa lɛ́ɛo {P}
    suggest | to suggest | เสนอ | sa-nǒe
    id-like-suggest | I'd like to suggest… | {I}ขอเสนอว่า | {I} /khɔ̌ɔ sa-nǒe wâa
    agree-everyone | does everyone agree? | ทุกคน/เห็นด้วยไหม{Pq} | thúk khon /hěn dûai mǎi {Pq}
    summary | in summary | สรุปว่า | sa-rùp wâa
    responsible-for | I'm in charge of sales | {I}ดูแล/ฝ่ายขาย{P} | {I} duu-lɛɛ /fàai khǎai {P}
    customer | customer | ลูกค้า | lûuk-kháa
    get-back | I'll get back to you | แล้วจะ/ติดต่อกลับ{P} | lɛ́ɛo jà /tìt-tɔ̀ɔ klàp {P}
    contract | contract | สัญญา | sǎn-yaa
  `, `
    A short meeting about a project that is running late. | a team member
    B | โครงการนี้เป็นยังไงบ้าง{Pbq} | khroong-kaan níi pen yang-ngai bâang {Pbq} | How is this project going?
    A | ช้ากว่าแผนนิดหน่อย{P} | cháa kwàa phɛ̌ɛn nít-nɔ̀i {P} | A little behind plan.
    B | กำหนดส่งวันศุกร์ ทันไหม{Pbq} | kam-nòt sòng wan sùk, than mǎi {Pbq} | The deadline is Friday. Will we make it?
    A | {I}ขอเสนอว่าให้แบ่งงานกัน{P} | {I} khɔ̌ɔ sa-nǒe wâa hâi bɛ̀ng ngaan kan {P} | I'd like to suggest we split the work.
    B | ดี{Pb} ทุกคนเห็นด้วยไหม{Pbq} | dii {Pb}, thúk khon hěn dûai mǎi {Pbq} | Good. Does everyone agree?
    A | เห็นด้วย{P} {I}จะเขียนรายงาน | hěn dûai {P}, {I} jà khǐan raai-ngaan | Agreed. I'll write the report.
    B | {Ib}จะคุยกับลูกค้าเอง{Pb} | {Ib} jà khui kàp lûuk-kháa eeng {Pb} | I'll talk to the customer myself.
    A | สรุปว่าส่งงานวันพฤหัส{P} | sa-rùp wâa sòng ngaan wan pha-rúe-hàt {P} | So in summary, we deliver on Thursday.
  `, `
    ประชุมเลื่อนไปพรุ่งนี้ | pra-chum lûean pai phrûng-níi | The meeting has been moved to tomorrow.
    ประชุมถูกยกเลิก | pra-chum thùuk yók-lôek | The meeting has been canceled.
    ลูกค้าอยากเปลี่ยนสัญญา | lûuk-kháa yàak plìan sǎn-yaa | The customer wants to change the contract.
    ลูกค้ายังไม่ได้เซ็นสัญญา | lûuk-kháa yang mâi dâi sen sǎn-yaa | The customer hasn't signed the contract yet.
    เขาเขียนรายงานเสร็จแล้ว | khǎo khǐan raai-ngaan sèt lɛ́ɛo | He has finished the report.
    เขาเขียนรายงานไม่ทัน | khǎo khǐan raai-ngaan mâi than | He didn't finish the report in time.
  `);

  unit('meetings', 'healthy-life', 'B1', '84 · Health and habits', `
    health | health | สุขภาพ | sùk-kha-phâap
    look-after-health | to look after your health | ดูแล/สุขภาพ | duu-lɛɛ /sùk-kha-phâap
    lose-weight | to lose weight | ลดน้ำหนัก | lót nám-nàk
    quit-smoking | to quit smoking | เลิก/สูบบุหรี่ | lôek /sùup bù-rìi
    avoid | to avoid | หลีกเลี่ยง | lìik-lîang
    avoid-sugar | you should avoid sugar | ควรหลีกเลี่ยง/น้ำตาล{P} | khuan lìik-lîang /nám-taan {P}
    symptoms | symptoms | อาการ | aa-kaan
    cant-sleep | I can't sleep | {I}/นอนไม่หลับ{P} | {I} /nɔɔn mâi làp {P}
    blood-pressure | high blood pressure | ความดันสูง | khwaam-dan sǔung
    checkup | to have a checkup | ตรวจสุขภาพ | trùat /sùk-kha-phâap
    side-effects | does it have side effects? | มีผลข้างเคียง/ไหม{Pq} | mii phǒn khâang-khiang /mǎi {Pq}
    allergic-drug | I'm allergic to this medicine | {I}แพ้/ยานี้{P} | {I} phɛ́ɛ /yaa níi {P}
    operation | operation, surgery | ผ่าตัด | phàa-tàt
    recover | to recover | หาย | hǎai | For an illness it means gone, better. For a phone or a wallet it means lost.
    get-well | get well soon | หายเร็วๆ นะ{P} | hǎai reo-reo ná {P}
    enough-rest | I don't get enough rest | {I}พักผ่อน/ไม่พอ{P} | {I} phák-phɔ̀n /mâi phɔɔ {P}
  `, `
    You see a doctor because you cannot sleep. | the patient
    B | มีอาการอะไรบ้าง{Pbq} | mii aa-kaan a-rai bâang {Pbq} | What symptoms do you have?
    A | นอนไม่หลับมาสองอาทิตย์แล้ว{P} | nɔɔn mâi làp maa sɔ̌ɔng aa-thít lɛ́ɛo {P} | I haven't been able to sleep for two weeks.
    B | ช่วงนี้เครียดเรื่องงานไหม{Pbq} | chûang níi khrîat rûeang ngaan mǎi {Pbq} | Have you been stressed about work lately?
    A | เครียดมาก{P} แล้วก็ดื่มกาแฟวันละห้าแก้ว | khrîat mâak {P}, lɛ́ɛo kɔ̂ɔ dùuem kaa-fɛɛ wan lá hâa kɛ̂ɛo | Very. And I drink five cups of coffee a day.
    B | ควรลดกาแฟ แล้วออกกำลังกายบ้าง{Pb} | khuan lót kaa-fɛɛ, lɛ́ɛo ɔ̀ɔk kam-lang-kaai bâang {Pb} | You should cut down on coffee and get some exercise.
    A | ต้องกินยาไหม{Pq} | tɔ̂ng kin yaa mǎi {Pq} | Do I need to take medicine?
    B | ยังไม่ต้อง{Pb} อย่าดูโทรศัพท์ก่อนนอน | yang mâi tɔ̂ng {Pb}, yàa duu thoo-ra-sàp kɔ̀ɔn nɔɔn | Not yet. Don't look at your phone before bed.
    A | ถ้าไม่ดีขึ้น จะกลับมาอีก{P} | thâa mâi dii khûen, jà klàp maa ìik {P} | If it doesn't improve, I'll come back.
  `, `
    เขาเลิกสูบบุหรี่แล้ว | khǎo lôek sùup bù-rìi lɛ́ɛo | He has quit smoking.
    เขาเลิกดื่มกาแฟแล้ว | khǎo lôek dùuem kaa-fɛɛ lɛ́ɛo | He has quit coffee.
    เขาลดน้ำหนักได้ห้ากิโล | khǎo lót nám-nàk dâi hâa ki-loo | He has lost five kilos.
    เขาต้องผ่าตัดเดือนหน้า | khǎo tɔ̂ng phàa-tàt duean nâa | He has to have an operation next month.
    เขาหายแล้ว | khǎo hǎai lɛ́ɛo | He has recovered.
    เขาตรวจสุขภาพทุกปี | khǎo trùat sùk-kha-phâap thúk pii | He has a checkup every year.
  `);

  unit('healthy-life', 'relationships', 'B1', '85 · Friends, love and arguments', `
    relationship | relationship | ความสัมพันธ์ | khwaam-sǎm-phan
    get-along | we get along well | เรา/เข้ากันได้ดี | rao /khâo kan dâi dii
    argue | to argue, to quarrel | ทะเลาะกัน | tha-lɔ́ kan
    made-up | we've made up | คืนดีกันแล้ว | khuuen dii /kan lɛ́ɛo
    trust | to trust | ไว้ใจ | wái-jai
    trust-you | I trust you | {I}ไว้ใจ/คุณ{P} | {I} wái-jai /khun {P}
    secret | secret | ความลับ | khwaam-láp
    in-love | to fall in love | ตกหลุมรัก | tòk lǔm rák | Fall into the hole of love.
    broke-up | they broke up | เขา/เลิกกันแล้ว | khǎo /lôek kan lɛ́ɛo
    jealous | jealous (in love) | หึง | hǔeng
    envious | envious | อิจฉา | ìt-chǎa
    disappointed | disappointed | ผิดหวัง | phìt wǎng
    encourage | to give encouragement | ให้กำลังใจ | hâi /kam-lang-jai
    keep-going | hang in there! | สู้ๆ นะ | sûu-sûu ná
    forgive | please forgive me | ยกโทษให้/{I}ด้วย{P} | yók thôot hâi /{I} dûai {P}
    close-friend | close friend | เพื่อนสนิท | phûean sa-nìt
  `, `
    A close friend had an argument with someone. | the friend who listens
    B | {Ib}ทะเลาะกับแฟนอีกแล้ว{Pb} | {Ib} tha-lɔ́ kàp fɛɛn ìik lɛ́ɛo {Pb} | I've argued with my partner again.
    A | เรื่องอะไร{Pq} | rûeang a-rai {Pq} | What about?
    B | เขาบอกว่า{Ib}ไม่มีเวลาให้{Pb} | khǎo bɔ̀ɔk wâa {Ib} mâi mii wee-laa hâi {Pb} | They said I never have time for them.
    A | คุณทำงานหนักจริงๆ นะ{Pq} | khun tham-ngaan nàk jing-jing ná {Pq} | You really do work a lot, you know.
    B | ก็จริง{Pb} {Ib}ไม่อยากให้เขาผิดหวัง | kɔ̂ɔ jing {Pb}, {Ib} mâi yàak hâi khǎo phìt wǎng | That's true. I don't want to let them down.
    A | ลองชวนเขาไปเที่ยวสิ{P} | lɔɔng chuan khǎo pai thîao sì {P} | Why don't you take them away somewhere?
    B | เขาจะยกโทษให้{Ib}ไหม{Pbq} | khǎo jà yók thôot hâi {Ib} mǎi {Pbq} | Will they forgive me?
    A | แน่นอน{P} สู้ๆ นะ | nɛ̂ɛ-nɔɔn {P}, sûu-sûu ná | Of course. Hang in there!
  `, `
    เขาทะเลาะกับน้องชาย | khǎo tha-lɔ́ kàp nɔ́ɔng-chaai | He argued with his younger brother.
    เขาคืนดีกับน้องชายแล้ว | khǎo khuuen dii kàp nɔ́ɔng-chaai lɛ́ɛo | He has made up with his younger brother.
    เขาไม่ไว้ใจใคร | khǎo mâi wái-jai khrai | He doesn't trust anyone.
    เขาบอกความลับ{I} | khǎo bɔ̀ɔk khwaam-láp {I} | He told me a secret.
    เขาผิดหวังกับผลสอบ | khǎo phìt wǎng kàp phǒn sɔ̀ɔp | He's disappointed with the exam results.
    เขาให้กำลังใจ{I}เสมอ | khǎo hâi kam-lang-jai {I} sa-mǒe | He always encourages me.
  `);

  unit('relationships', 'customs', 'B1', '86 · Thai manners and customs', `
    culture | culture | วัฒนธรรม | wát-tha-na-tham
    tradition | tradition, custom | ประเพณี | pra-phee-nii
    manners | manners | มารยาท | maa-ra-yâat
    respect-elders | to respect one's elders | เคารพ/ผู้ใหญ่ | khao-róp /phûu-yài
    head-high | you shouldn't touch people's heads | ไม่ควร/จับหัวคนอื่น | mâi khuan /jàp hǔa khon ùuen
    point-feet | don't point your feet at people | อย่า/ชี้เท้าใส่คน | yàa /chíi tháao sài khon
    considered-rude | it's considered rude | ถือว่า/ไม่สุภาพ | thǔue wâa /mâi sù-phâap
    lose-face | to lose face | เสียหน้า | sǐa nâa
    give-way | seniors and juniors | รุ่นพี่/รุ่นน้อง | rûn phîi /rûn nɔ́ɔng | Older and younger classmates or colleagues. It decides who pays, who bows first and what you call each other.
    superstition | to believe in ghosts | เชื่อเรื่องผี | chûea /rûeang phǐi
    lucky-day | an auspicious time | ฤกษ์ดี | rôek dii
    spirit-house | spirit house | ศาลพระภูมิ | sǎan phrá-phuum
    differ-from | different from my country | ต่างจาก/ประเทศของ{I} | tàang jàak /pra-thêet khɔ̌ɔng {I}
    used-to-it | I'm used to it now | {I}ชินแล้ว{P} | {I} chin lɛ́ɛo {P}
    not-used-to | I'm not used to it yet | {I}ยังไม่ชิน{P} | {I} yang mâi chin {P}
  `, `
    Before visiting your friend's grandparents, you ask what to do. | the guest
    A | ไปบ้านผู้ใหญ่ ต้องทำอะไรบ้าง{Pq} | pai bâan phûu-yài, tɔ̂ng tham a-rai bâang {Pq} | What do I have to do when visiting older people?
    B | ถอดรองเท้า แล้วไหว้ก่อน{Pb} | thɔ̀ɔt rɔɔng-tháao, lɛ́ɛo wâi kɔ̀ɔn {Pb} | Take off your shoes, and give a wai first.
    A | ต้องเอาอะไรไปให้ไหม{Pq} | tɔ̂ng ao a-rai pai hâi mǎi {Pq} | Should I bring something?
    B | ผลไม้ก็ดี{Pb} เป็นมารยาท | phǒn-la-máai kɔ̂ɔ dii {Pb}, pen maa-ra-yâat | Fruit is good. It's good manners.
    A | แล้วมีอะไรที่ไม่ควรทำ{Pq} | lɛ́ɛo mii a-rai thîi mâi khuan tham {Pq} | And is there anything I shouldn't do?
    B | อย่าชี้เท้าใส่คน ถือว่าไม่สุภาพ{Pb} | yàa chíi tháao sài khon, thǔue wâa mâi sù-phâap {Pb} | Don't point your feet at anyone. It's considered rude.
    A | ต่างจากประเทศของ{I}มาก{P} | tàang jàak pra-thêet khɔ̌ɔng {I} mâak {P} | It's very different from my country.
    B | ไม่ต้องห่วง{Pb} เดี๋ยวก็ชิน | mâi tɔ̂ng hùang {Pb}, dǐao kɔ̂ɔ chin | Don't worry. You'll soon get used to it.
  `, `
    เขาเคารพพ่อแม่มาก | khǎo khao-róp phɔ̂ɔ mɛ̂ɛ mâak | He respects his parents very much.
    เขายังไม่ชินกับอากาศร้อน | khǎo yang mâi chin kàp aa-kàat rɔ́ɔn | He isn't used to the hot weather yet.
    เขาชินกับอาหารเผ็ดแล้ว | khǎo chin kàp aa-hǎan phèt lɛ́ɛo | He's used to spicy food now.
    เขาไม่เชื่อเรื่องผี | khǎo mâi chûea rûeang phǐi | He doesn't believe in ghosts.
    เขากลัวเสียหน้า | khǎo klua sǐa nâa | He's afraid of losing face.
    ประเพณีนี้เก่ามาก | pra-phee-nii níi kào mâak | This tradition is very old.
  `);

  unit('customs', 'environment', 'B1', '87 · Nature and the environment', `
    environment | the environment | สิ่งแวดล้อม | sìng-wɛ̂ɛt-lɔ́ɔm
    trash | trash | ขยะ | kha-yà
    plastic-bag | plastic bag | ถุงพลาสติก | thǔng phláat-sa-tìk
    no-bag | I don't need a bag | ไม่เอาถุง{P} | mâi ao thǔng {P}
    pollution | pollution | มลพิษ | mon-la-phít
    air-pollution | air pollution | มลพิษ/ทางอากาศ | mon-la-phít /thaang aa-kàat
    global-warming | global warming | โลกร้อน | lôok rɔ́ɔn
    save-water | to save water | ประหยัดน้ำ | pra-yàt náam
    reuse | to use it again | ใช้ซ้ำ | chái sám
    sort-trash | to sort the trash | แยกขยะ | yɛ̂ɛk kha-yà
    protect | to protect nature | รักษา/ธรรมชาติ | rák-sǎa /tham-ma-châat
    forest-fire | forest fire | ไฟป่า | fai pàa
    drought | drought | ภัยแล้ง | phai lɛ́ɛng
    everyone-help | everyone has to help | ทุกคน/ต้องช่วยกัน | thúk khon /tɔ̂ng chûai kan
    if-nobody | if nobody does anything | ถ้าไม่มีใคร/ทำอะไร | thâa mâi mii khrai /tham a-rai
    increase | to increase | เพิ่มขึ้น | phôem khûen
    decrease | to decrease | ลดลง | lót long
  `, `
    You join a beach clean-up. | a volunteer
    B | ขอบคุณที่มาช่วยเก็บขยะ{Pb} | khɔ̀ɔp-khun thîi maa chûai kèp kha-yà {Pb} | Thanks for coming to help pick up trash.
    A | ขยะเยอะกว่าที่คิด{P} | kha-yà yóe kwàa thîi khít {P} | There's more than I expected.
    B | ส่วนใหญ่เป็นพลาสติก{Pb} | sùan yài pen phláat-sa-tìk {Pb} | Most of it is plastic.
    A | มาจากไหน{Pq} จากนักท่องเที่ยวหรือเปล่า{Pq} | maa jàak nǎi {Pq}, jàak nák thɔ̂ng-thîao rǔue plào {Pq} | Where does it come from? From tourists?
    B | บางส่วน{Pb} แต่ส่วนใหญ่มาจากแม่น้ำ | baang sùan {Pb}, tɛ̀ɛ sùan yài maa jàak mɛ̂ɛ-náam | Some of it, but most comes down the rivers.
    A | เราควรใช้ถุงพลาสติกน้อยลง{P} | rao khuan chái thǔng phláat-sa-tìk nɔ́ɔi long {P} | We should use fewer plastic bags.
    B | ใช่{Pb} ถ้าทุกคนช่วยกัน ทะเลจะสะอาดขึ้น | châi {Pb}, thâa thúk khon chûai kan, tha-lee jà sa-àat khûen | Yes. If everyone helps, the sea will get cleaner.
    A | เดือนหน้า{I}จะชวนเพื่อนมาด้วย{P} | duean nâa {I} jà chuan phûean maa dûai {P} | Next month I'll bring some friends too.
  `, `
    ขยะเพิ่มขึ้นทุกปี | kha-yà phôem khûen thúk pii | The amount of trash increases every year.
    ขยะลดลงทุกปี | kha-yà lót long thúk pii | The amount of trash decreases every year.
    ปีนี้มีไฟป่าเยอะ | pii níi mii fai pàa yóe | There are a lot of forest fires this year.
    ปีนี้น้ำท่วมหนัก | pii níi náam thûam nàk | The flooding is bad this year.
    เขาแยกขยะทุกวัน | khǎo yɛ̂ɛk kha-yà thúk wan | He sorts the trash every day.
    เขาไม่ใช้ถุงพลาสติก | khǎo mâi chái thǔng phláat-sa-tìk | He doesn't use plastic bags.
  `);

  unit('environment', 'media', 'B1', '88 · Movies, media and what is true', `
    movie-about | what is the movie about? | หนังเรื่องนี้/เกี่ยวกับอะไร{Pq} | nǎng rûeang níi /kìao kàp a-rai {Pq}
    about | about, concerning | เกี่ยวกับ | kìao kàp
    main-character | the main character | ตัวเอก | tua èek
    ending | the ending | ตอนจบ | tɔɔn jòp
    dont-spoil | don't tell me the ending | อย่าบอก/ตอนจบนะ | yàa bɔ̀ɔk /tɔɔn jòp ná
    recommend | to recommend | แนะนำ | nɛ́-nam
    recommend-movie | can you recommend a movie? | ช่วยแนะนำหนัง/หน่อยได้ไหม{Pq} | chûai nɛ́-nam nǎng /nɔ̀i dâi mǎi {Pq}
    subtitles | English subtitles | ซับอังกฤษ | sáp /ang-krìt
    series | TV series | ซีรีส์ | sii-rîi
    based-on-true | based on a true story | สร้างจาก/เรื่องจริง | sâang jàak /rûeang jing
    fake-news | fake news | ข่าวปลอม | khàao plɔɔm
    is-it-true | is that true? | จริงหรือเปล่า{Pq} | jing /rǔue plào {Pq}
    check-source | you should check first | ควรเช็ค/ก่อน{P} | khuan chék /kɔ̀ɔn {P}
    advertisement | advertisement | โฆษณา | khôo-sa-naa
    share | to share (a post) | แชร์ | chɛɛ
    popular | popular | เป็นที่นิยม | pen thîi /ní-yom
    famous | famous | มีชื่อเสียง | mii /chûue-sǐang
  `, `
    You and a friend are choosing something to watch. | the one asking for ideas
    A | ช่วยแนะนำหนังไทยหน่อยได้ไหม{Pq} | chûai nɛ́-nam nǎng thai nɔ̀i dâi mǎi {Pq} | Can you recommend a Thai movie?
    B | ชอบหนังแบบไหน{Pbq} | chɔ̂ɔp nǎng bɛ̀ɛp nǎi {Pbq} | What kind of movies do you like?
    A | ชอบหนังตลก ไม่ชอบหนังผี{P} | chɔ̂ɔp nǎng ta-lòk, mâi chɔ̂ɔp nǎng phǐi {P} | I like comedies. I don't like ghost movies.
    B | งั้นดูเรื่องนี้{Pb} มีชื่อเสียงมาก | ngán duu rûeang níi {Pb}, mii chûue-sǐang mâak | Then watch this one. It's very famous.
    A | เกี่ยวกับอะไร{Pq} | kìao kàp a-rai {Pq} | What's it about?
    B | เกี่ยวกับครอบครัวที่เปิดร้านอาหาร สร้างจากเรื่องจริง{Pb} | kìao kàp khrɔ̂ɔp-khrua thîi pòet ráan aa-hǎan, sâang jàak rûeang jing {Pb} | About a family that opens a restaurant. It's based on a true story.
    A | น่าสนใจ{P} มีซับอังกฤษไหม{Pq} | nâa sǒn-jai {P}, mii sáp ang-krìt mǎi {Pq} | Sounds interesting. Does it have English subtitles?
    B | มี{Pb} แต่ลองดูซับไทยสิ | mii {Pb}, tɛ̀ɛ lɔɔng duu sáp thai sì | Yes, but try the Thai ones!
  `, `
    หนังเรื่องนี้เกี่ยวกับหมอ | nǎng rûeang níi kìao kàp mɔ̌ɔ | This movie is about a doctor.
    หนังเรื่องนี้เกี่ยวกับความรัก | nǎng rûeang níi kìao kàp khwaam-rák | This movie is about love.
    หนังเรื่องนี้ตอนจบเศร้า | nǎng rûeang níi tɔɔn jòp sâo | This movie has a sad ending.
    ข่าวนี้ไม่จริง | khàao níi mâi jing | This news isn't true.
    เขาแชร์ข่าวปลอม | khǎo chɛɛ khàao plɔɔm | He shared fake news.
    เขาเป็นนักร้องที่มีชื่อเสียง | khǎo pen nák-rɔ́ɔng thîi mii chûue-sǐang | He's a famous singer.
  `);

  unit('media', 'money-matters', 'B1', '89 · Budgets, bills and saving', `
    income | income | รายได้ | raai-dâi
    expenses | expenses | รายจ่าย | raai-jàai
    spend | to spend money | ใช้เงิน | chái ngoen
    spend-too-much | I spend too much | {I}ใช้เงิน/เยอะเกินไป{P} | {I} chái ngoen /yóe koen pai {P}
    debt | to be in debt | เป็นหนี้ | pen nîi
    borrow-money | to borrow money | ยืมเงิน | yuuem ngoen
    pay-back | to pay money back | คืนเงิน | khuuen ngoen
    installments | to pay in installments | ผ่อนจ่าย | phɔ̀ɔn jàai
    interest | interest (on a loan) | ดอกเบี้ย | dɔ̀ɔk-bîa | Literally, flower of cowrie shells, the old money.
    worth-it | it's worth it | คุ้ม{P} | khúm {P}
    not-worth-it | it's not worth the money | ไม่คุ้ม/ราคา{P} | mâi khúm /raa-khaa {P}
    afford | I can't afford it | {I}ซื้อไม่ไหว{P} | {I} súue /mâi wǎi {P}
    economical | to be thrifty, to save | ประหยัด | pra-yàt
    split-bill | let's split the bill | หารกัน/นะ{P} | hǎan kan /ná {P}
    price-went-up | the price has gone up | ขึ้นราคา/แล้ว | khûen raa-khaa /lɛ́ɛo
    on-average | on average | โดยเฉลี่ย | dooi cha-lìa
  `, `
    A housemate asks for help with money. | the housemate who is good with money
    B | สิ้นเดือน{Ib}ไม่เหลือเงินเลย{Pb} | sîn duean {Ib} mâi lǔea ngoen loei {Pb} | At the end of the month I have no money left at all.
    A | เดือนหนึ่งใช้เท่าไร{Pq} | duean nùeng chái thâo-rài {Pq} | How much do you spend a month?
    B | ไม่รู้{Pb} ไม่เคยจด | mâi rúu {Pb}, mâi khoei jòt | I don't know. I've never written it down.
    A | ลองจดรายจ่ายทุกวันสิ{P} | lɔɔng jòt raai-jàai thúk wan sì {P} | Try writing down your expenses every day.
    B | {Ib}สั่งอาหารมาส่งทุกวัน{Pb} | {Ib} sàng aa-hǎan maa sòng thúk wan {Pb} | I order food in every day.
    A | ทำกับข้าวเองประหยัดกว่า{P} | tham kàp-khâao eeng pra-yàt kwàa {P} | Cooking for yourself is cheaper.
    B | จริง{Pb} แล้วควรเก็บเดือนละเท่าไร{Pbq} | jing {Pb}, lɛ́ɛo khuan kèp duean lá thâo-rài {Pbq} | True. And how much should I save a month?
    A | เริ่มจากสิบเปอร์เซ็นต์ของรายได้{P} | rôem jàak sìp poe-sen khɔ̌ɔng raai-dâi {P} | Start with ten percent of your income.
  `, `
    เขาเป็นหนี้ธนาคาร | khǎo pen nîi tha-naa-khaan | He owes money to the bank.
    เขาคืนเงินเพื่อนแล้ว | khǎo khuuen ngoen phûean lɛ́ɛo | He has paid his friend back.
    เขายืมเงินเพื่อน | khǎo yuuem ngoen phûean | He borrowed money from a friend.
    เขาผ่อนรถอยู่ | khǎo phɔ̀ɔn rót yùu | He's paying off a car.
    รายจ่ายมากกว่ารายได้ | raai-jàai mâak kwàa raai-dâi | The expenses are more than the income.
    แพงแต่คุ้ม | phɛɛng tɛ̀ɛ khúm | Expensive but worth it.
  `);

  unit('money-matters', 'travel-trouble', 'B1', '90 · When a trip goes wrong', `
    missed-flight | I missed my flight | {I}ตกเครื่อง{P} | {I} tòk khrûeang {P}
    next-flight | when is the next flight? | เที่ยวต่อไป/กี่โมง{Pq} | thîao tɔ̀ɔ pai /kìi moong {Pq}
    bag-didnt-arrive | my bag hasn't arrived | กระเป๋า{I}/ยังไม่มา{P} | kra-pǎo {I} /yang mâi maa {P}
    lost-passport | I lost my passport | {I}ทำพาสปอร์ตหาย{P} | {I} /tham pháat-sa-pɔ̀ɔt hǎai {P} | Thai says made it disappear: [ทำหาย]
    left-in-taxi | I left it in the taxi | ลืมไว้/ในแท็กซี่{P} | luuem wái /nai thɛ́k-sîi {P}
    contact | to contact | ติดต่อ | tìt-tɔ̀ɔ
    contact-embassy | I have to contact the embassy | ต้องติดต่อ/สถานทูต{P} | tɔ̂ng tìt-tɔ̀ɔ /sa-thǎan-thûut {P}
    emergency | emergency | ฉุกเฉิน | chùk-chǒen
    scammed | I was scammed | {I}โดนหลอก{P} | {I} doon lɔ̀ɔk {P}
    travel-insurance | travel insurance | ประกันการเดินทาง | pra-kan /kaan-doen-thaang
    car-broke-down | the car broke down | รถเสีย | rót sǐa
    out-of-gas | we're out of gas | น้ำมันหมด | náam-man mòt
    stuck-here | we're stuck here | เราติดอยู่/ที่นี่ | rao tìt yùu /thîi-nîi
    overbooked | there's no record of your booking | ไม่มีชื่อ/ในการจอง{P} | mâi mii chûue /nai kaan-jɔɔng {P}
    good-thing | it's a good thing that… | ดีนะที่ | dii ná thîi
    lesson-learned | I've learned my lesson | {I}/เข็ดแล้ว{P} | {I} /khèt lɛ́ɛo {P}
  `, `
    You call the taxi company after leaving your bag behind. | the caller
    A | สวัสดี{P} {I}ลืมกระเป๋าไว้ในแท็กซี่ | sa-wàt-dii {P}, {I} luuem kra-pǎo wái nai thɛ́k-sîi | Hello. I left my bag in a taxi.
    B | จำทะเบียนรถได้ไหม{Pbq} | jam tha-bian rót dâi mǎi {Pbq} | Do you remember the license plate?
    A | จำไม่ได้{P} แต่มีใบเสร็จ | jam mâi dâi {P}, tɛ̀ɛ mii bai-sèt | No, but I have the receipt.
    B | ดีมาก{Pb} ลงรถที่ไหนเมื่อไร{Pbq} | dii mâak {Pb}, long rót thîi-nǎi mûea-rài {Pbq} | Very good. Where and when did you get out?
    A | ที่สยาม ประมาณบ่ายสอง{P} | thîi sa-yǎam, pra-maan bàai sɔ̌ɔng {P} | At Siam, around two.
    B | ในกระเป๋ามีของสำคัญไหม{Pbq} | nai kra-pǎo mii khɔ̌ɔng sǎm-khan mǎi {Pbq} | Is there anything important in the bag?
    A | มีพาสปอร์ต{P} พรุ่งนี้ต้องบินกลับแล้ว | mii pháat-sa-pɔ̀ɔt {P}, phrûng-níi tɔ̂ng bin klàp lɛ́ɛo | My passport. I have to fly home tomorrow.
    B | จะรีบติดต่อคนขับให้{Pb} กรุณารอสักครู่ | jà rîip tìt-tɔ̀ɔ khon khàp hâi {Pb}, ka-rú-naa rɔɔ sàk khrûu | I'll contact the driver right away. Please wait a moment.
  `, `
    เขาทำกุญแจหาย | khǎo tham kun-jɛɛ hǎai | He lost his key.
    เขาทำโทรศัพท์หาย | khǎo tham thoo-ra-sàp hǎai | He lost his phone.
    เขาลืมโทรศัพท์ไว้ที่ร้าน | khǎo luuem thoo-ra-sàp wái thîi ráan | He left his phone at the shop.
    เขาตกเครื่องเพราะรถติด | khǎo tòk khrûeang phrɔ́ rót tìt | He missed his flight because of traffic.
    รถเสียกลางทาง | rót sǐa klaang thaang | The car broke down on the way.
    ดีนะที่เรามีประกัน | dii ná thîi rao mii pra-kan | It's a good thing we have insurance.
  `);

  unit('travel-trouble', 'discussion', 'B1', '91 · Discussing: for, against and in between', `
    in-my-opinion | in my opinion | ใน/ความคิดของ{I} | nai /khwaam-khít khɔ̌ɔng {I}
    on-one-hand | on the one hand | ในแง่หนึ่ง | nai ngɛ̂ɛ nùeng
    advantage | advantage | ข้อดี | khɔ̂ɔ dii
    disadvantage | disadvantage | ข้อเสีย | khɔ̂ɔ sǐa
    pros-and-cons | there are pros and cons | มีทั้งข้อดี/และข้อเสีย | mii tháng khɔ̂ɔ dii /lɛ́ khɔ̂ɔ sǐa
    agree-partly | I partly agree | {I}เห็นด้วย/บางส่วน{P} | {I} hěn dûai /baang sùan {P}
    disagree-that | I don't agree that… | {I}/ไม่เห็นด้วยว่า | {I} /mâi hěn dûai wâa
    not-necessarily | not necessarily | ไม่จำเป็น/เสมอไป | mâi jam-pen /sa-mǒe pai
    for-example | for example | ตัวอย่างเช่น | tua-yàang chên
    compared-with | compared with the past | เทียบกับ/เมื่อก่อน | thîap kàp /mûea-kɔ̀ɔn
    good-point | that's a good point | พูด/มีเหตุผล{P} | phûut /mii hèet-phǒn {P}
    never-thought | I've never thought of it like that | ไม่เคยคิด/แบบนั้น{P} | mâi khoei khít /bɛ̀ɛp nán {P}
    let-me-finish | let me finish | ขอพูด/ให้จบก่อน{P} | khɔ̌ɔ phûut /hâi jòp kɔ̀ɔn {P}
    change-mind | I've changed my mind | {I}/เปลี่ยนใจแล้ว{P} | {I} /plìan jai lɛ́ɛo {P}
    lets-agree | shall we leave it there? | เอาเป็นว่า/แค่นี้ก่อนนะ | ao pen wâa /khɛ̂ɛ níi kɔ̀ɔn ná
  `, `
    City or countryside? Two friends disagree. | the one who prefers the countryside
    B | ในความคิดของ{Ib} อยู่ในเมืองดีกว่า{Pb} | nai khwaam-khít khɔ̌ɔng {Ib}, yùu nai mueang dii kwàa {Pb} | In my opinion it's better to live in the city.
    A | ทำไม{Pq} ในเมืองแพงแล้วก็รถติด | tham-mai {Pq}, nai mueang phɛɛng lɛ́ɛo kɔ̂ɔ rót tìt | Why? It's expensive, and the traffic's bad.
    B | แต่มีงานเยอะกว่า{Pb} แล้วก็มีโรงพยาบาลดีๆ | tɛ̀ɛ mii ngaan yóe kwàa {Pb}, lɛ́ɛo kɔ̂ɔ mii roong-pha-yaa-baan dii-dii | But there are more jobs, and good hospitals.
    A | พูดมีเหตุผล{P} แต่ต่างจังหวัดอากาศดีกว่า | phûut mii hèet-phǒn {P}, tɛ̀ɛ tàang-jang-wàt aa-kàat dii kwàa | That's a good point. But the air is better in the country.
    B | ก็ไม่เสมอไป{Pb} ตัวอย่างเช่น เชียงใหม่ฝุ่นเยอะมาก | kɔ̂ɔ mâi sa-mǒe pai {Pb}, tua-yàang chên, chiang-mài fùn yóe mâak | Not always. Chiang Mai, for example, has a lot of smog.
    A | จริง{P} มีทั้งข้อดีและข้อเสีย | jing {P}, mii tháng khɔ̂ɔ dii lɛ́ khɔ̂ɔ sǐa | True. There are pros and cons.
    B | ถ้าทำงานที่บ้านได้ {Ib}อาจจะเปลี่ยนใจ{Pb} | thâa tham-ngaan thîi bâan dâi, {Ib} àat jà plìan jai {Pb} | If I could work from home, I might change my mind.
    A | งั้นมาอยู่ใกล้ๆ กันนะ{Pq} | ngán maa yùu klâi-klâi kan ná {Pq} | Then come and live near me!
  `, `
    เขาเห็นด้วยกับแผนนี้ | khǎo hěn dûai kàp phɛ̌ɛn níi | He agrees with this plan.
    เขาไม่เห็นด้วยกับแผนนี้ | khǎo mâi hěn dûai kàp phɛ̌ɛn níi | He doesn't agree with this plan.
    แผนนี้มีข้อเสียเยอะ | phɛ̌ɛn níi mii khɔ̂ɔ sǐa yóe | This plan has a lot of disadvantages.
    แผนนี้มีข้อดีเยอะ | phɛ̌ɛn níi mii khɔ̂ɔ dii yóe | This plan has a lot of advantages.
    เขาเปลี่ยนใจอีกแล้ว | khǎo plìan jai ìik lɛ́ɛo | He's changed his mind again.
    ของแพงไม่จำเป็นต้องดี | khɔ̌ɔng phɛɛng mâi jam-pen tɔ̂ng dii | Expensive things aren't necessarily good.
  `);
}
