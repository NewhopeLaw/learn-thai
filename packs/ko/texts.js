// Korean short texts to read (Letters › Read › Short texts): signs, menus, messages, notices and stories.
// Same shape as app/texts.js:  { key, level, title, kind, lines: [[Korean, romanization, English], …],
//   questions: [[question, right answer, wrong, wrong], …] }   A text's key holds the learner's result: never change one.
window.TEXTS = [
  // ---------------------------------------------------------------- A1
  { key: 'signs', level: 'A1', title: 'Signs in the subway', kind: 'Signs', lines: [
    ['출구', 'chulgu', 'Exit'],
    ['입구', 'ipgu', 'Entrance'],
    ['화장실', 'hwajangsil', 'Toilets'],
    ['금연', 'geumyeon', 'No smoking'],
    ['표 사는 곳', 'pyo saneun got', 'Tickets (the place to buy tickets)'],
    ['나가는 곳', 'naganeun got', 'Way out'],
  ], questions: [
    ['Which sign shows the way out?', '출구', '입구', '금연'],
    ['Where do you buy a ticket?', '표 사는 곳', '화장실', '나가는 곳'],
    ['What does 금연 tell you?', 'You must not smoke', 'You must not enter', 'The toilets are here'],
  ] },
  { key: 'menu', level: 'A1', title: 'A lunch menu', kind: 'A menu', lines: [
    ['김밥 3,500원', 'gimbap, samcheon obaek won', 'Gimbap, 3,500 won'],
    ['라면 4,000원', 'ramyeon, sacheon won', 'Ramyeon, 4,000 won'],
    ['비빔밥 8,000원', 'bibimbap, palcheon won', 'Bibimbap, 8,000 won'],
    ['김치찌개 8,000원', 'gimchijjigae, palcheon won', 'Kimchi stew, 8,000 won'],
    ['물은 셀프입니다', 'mureun selpeuimnida', 'Water is self-service'],
  ], questions: [
    ['How much are gimbap and ramyeon together?', '7,500 won', '8,000 won', '6,500 won'],
    ['What costs the same as bibimbap?', 'Kimchi stew', 'Ramyeon', 'Gimbap'],
    ['How do you get water?', 'You fetch it yourself', 'You pay 1,000 won', 'The waiter brings it'],
  ] },
  { key: 'hello-note', level: 'A1', title: 'Minji introduces herself', kind: 'An introduction', lines: [
    ['안녕하세요. 저는 김민지예요.', 'annyeonghaseyo. jeoneun gim minjiyeyo.', "Hello. I'm Kim Minji."],
    ['한국 사람이에요. 서울에 살아요.', 'hanguk saramieyo. seoure sarayo.', "I'm Korean. I live in Seoul."],
    ['대학생이에요. 영어를 공부해요.', 'daehaksaengieyo. yeongeoreul gongbuhaeyo.', "I'm a university student. I study English."],
    ['커피하고 영화를 좋아해요.', 'keopihago yeonghwareul joahaeyo.', 'I like coffee and movies.'],
    ['만나서 반가워요.', 'mannaseo bangawoyo.', 'Nice to meet you.'],
  ], questions: [
    ['Where does Minji live?', 'In Seoul', 'In Busan', 'In America'],
    ['What does she study?', 'English', 'Korean', 'Movies'],
    ['What does she like?', 'Coffee and movies', 'Tea and books', 'Coffee and music'],
  ] },
  { key: 'text-message', level: 'A1', title: 'A message from a friend', kind: 'A text message', lines: [
    ['지금 어디예요?', 'jigeum eodiyeyo?', 'Where are you now?'],
    ['저는 카페에 있어요.', 'jeoneun kapee isseoyo.', "I'm at the café."],
    ['지하철역 2번 출구 앞이에요.', 'jihacheollyeok ibeon chulgu apieyo.', "It's in front of exit 2 of the subway station."],
    ['천천히 오세요. 기다릴게요.', 'cheoncheonhi oseyo. gidarilgeyo.', "Take your time. I'll wait."],
  ], questions: [
    ['Where is the friend?', 'At a café', 'On the subway', 'At home'],
    ['Which exit is the café near?', 'Exit 2', 'Exit 3', 'Exit 12'],
    ['What does the friend tell you?', 'There is no hurry', 'Come quickly', 'Go home'],
  ] },
  { key: 'shop-hours', level: 'A1', title: 'A notice on a shop door', kind: 'A notice', lines: [
    ['영업 시간', 'yeongeop sigan', 'Opening hours'],
    ['월요일 ~ 금요일: 오전 9시 ~ 오후 8시', 'woryoilbuteo geumyoilkkaji: ojeon ahop sibuteo ohu yeodeol sikkaji', 'Monday to Friday: 9 a.m. to 8 p.m.'],
    ['토요일: 오전 10시 ~ 오후 5시', 'toyoil: ojeon yeol sibuteo ohu daseot sikkaji', 'Saturday: 10 a.m. to 5 p.m.'],
    ['일요일은 쉽니다', 'iryoireun swimnida', 'Closed on Sundays'],
  ], questions: [
    ['When does the shop close on Wednesday?', 'At 8 in the evening', 'At 5 in the afternoon', 'At 9 in the evening'],
    ['When does it open on Saturday?', 'At 10 in the morning', 'At 9 in the morning', 'It is closed'],
    ['Which day is it closed?', 'Sunday', 'Saturday', 'Monday'],
  ] },
  // ---------------------------------------------------------------- A2
  { key: 'diary', level: 'A2', title: 'A day in my diary', kind: 'A diary', lines: [
    ['오늘은 토요일이었어요.', 'oneureun toyoirieosseoyo.', 'Today was Saturday.'],
    ['아침에 늦게 일어나서 빵을 먹었어요.', 'achime neutge ireonaseo ppangeul meogeosseoyo.', 'I got up late in the morning and ate some bread.'],
    ['오후에 친구하고 한강에 갔어요.', 'ohue chinguhago hangange gasseoyo.', 'In the afternoon I went to the Han River with a friend.'],
    ['날씨가 좋아서 사람이 많았어요.', 'nalssiga joaseo sarami manasseoyo.', 'The weather was nice, so there were a lot of people.'],
    ['우리는 치킨을 시켜서 먹었어요. 정말 맛있었어요.', 'urineun chikineul sikyeoseo meogeosseoyo. jeongmal masisseosseoyo.', 'We ordered chicken and ate it. It was really good.'],
  ], questions: [
    ['What did the writer do in the morning?', 'Got up late and ate bread', 'Went to the river', 'Met a friend for coffee'],
    ['Why were there many people at the river?', 'The weather was nice', 'It was a holiday', 'There was a concert'],
    ['What did they eat at the river?', 'Chicken', 'Bread', 'Ramyeon'],
  ] },
  { key: 'invitation', level: 'A2', title: 'A birthday invitation', kind: 'An invitation', lines: [
    ['다음 주 토요일이 제 생일이에요.', 'daeum ju toyoiri je saengirieyo.', 'Next Saturday is my birthday.'],
    ['저녁 6시에 우리 집에서 파티를 할 거예요.', 'jeonyeok yeoseot sie uri jibeseo patireul hal geoyeyo.', "I'm having a party at my place at 6 in the evening."],
    ['선물은 안 가져와도 돼요.', 'seonmureun an gajyeowado dwaeyo.', "You don't need to bring a present."],
    ['올 수 있으면 목요일까지 연락 주세요.', 'ol su isseumyeon mogyoilkkaji yeollak juseyo.', 'If you can come, let me know by Thursday.'],
  ], questions: [
    ['When is the party?', 'Next Saturday at 6 p.m.', 'This Thursday at 6 p.m.', 'Next Saturday at noon'],
    ['Where is it?', "At the writer's home", 'At a restaurant', 'At church'],
    ['What should you do by Thursday?', 'Say whether you can come', 'Buy a present', 'Send your address'],
  ] },
  { key: 'directions', level: 'A2', title: 'How to get to our church', kind: 'Directions', lines: [
    ['지하철 2호선 강남역에서 내리세요.', 'jihacheol i hoseon gangnamyeogeseo naeriseyo.', 'Get off at Gangnam Station on subway line 2.'],
    ['3번 출구로 나와서 똑바로 가세요.', 'sam beon chulguro nawaseo ttokbaro gaseyo.', 'Come out of exit 3 and go straight.'],
    ['은행에서 오른쪽으로 가면 편의점이 보여요.', 'eunhaengeseo oreunjjogeuro gamyeon pyeonuijeomi boyeoyo.', 'Turn right at the bank and you will see a convenience store.'],
    ['교회는 편의점 옆 건물 4층에 있어요.', 'gyohoeneun pyeonuijeom yeop geonmul sa cheunge isseoyo.', 'The church is on the 4th floor of the building next to the convenience store.'],
    ['역에서 걸어서 5분쯤 걸려요.', 'yeogeseo georeoseo o bunjjeum geollyeoyo.', 'It takes about five minutes on foot from the station.'],
  ], questions: [
    ['Which exit do you take?', 'Exit 3', 'Exit 2', 'Exit 4'],
    ['Where do you turn right?', 'At the bank', 'At the convenience store', 'At the station'],
    ['Which floor is the church on?', 'The 4th', 'The 3rd', 'The 5th'],
  ] },
  { key: 'weather', level: 'A2', title: "Tomorrow's weather", kind: 'A forecast', lines: [
    ['내일 날씨를 알려 드리겠습니다.', 'naeil nalssireul allyeo deurigetseumnida.', "Here is tomorrow's weather."],
    ['서울은 아침에 흐리고 오후부터 비가 오겠습니다.', 'seoureun achime heurigo ohubuteo biga ogetseumnida.', 'Seoul will be cloudy in the morning, with rain from the afternoon.'],
    ['부산은 하루 종일 맑겠습니다.', 'busaneun haru jongil malgetseumnida.', 'Busan will be clear all day.'],
    ['오늘보다 춥겠으니 따뜻하게 입으세요.', 'oneulboda chupgesseuni ttatteutage ibeuseyo.', 'It will be colder than today, so dress warmly.'],
    ['나가실 때 우산을 꼭 가져가세요.', 'nagasil ttae usaneul kkok gajyeogaseyo.', 'Be sure to take an umbrella when you go out.'],
  ], questions: [
    ['When will it rain in Seoul?', 'From the afternoon', 'In the morning', 'All day'],
    ['What will Busan be like?', 'Clear all day', 'Cloudy', 'Rainy'],
    ['How will tomorrow compare with today?', 'Colder', 'Warmer', 'The same'],
  ] },
  { key: 'room-ad', level: 'A2', title: 'A room for rent', kind: 'An advert', lines: [
    ['원룸 있습니다. 지하철역에서 걸어서 5분.', 'wollum itseumnida. jihacheollyeogeseo georeoseo o bun.', 'Studio available. Five minutes on foot from the subway station.'],
    ['보증금 500만 원, 월세 50만 원.', 'bojeunggeum obaengman won, wolse osimman won.', 'Deposit 5 million won, monthly rent 500,000 won.'],
    ['침대, 냉장고, 세탁기가 있습니다.', 'chimdae, naengjanggo, setakgiga itseumnida.', 'It has a bed, a fridge and a washing machine.'],
    ['방이 밝고 조용합니다. 바로 들어올 수 있습니다.', 'bangi balkgo joyonghamnida. baro deureool su itseumnida.', 'The room is bright and quiet. You can move in right away.'],
    ['전화: 010-1234-5678', 'jeonhwa: gong il gong, il i sam sa, o yuk chil pal', 'Phone: 010-1234-5678'],
  ], questions: [
    ['How much is the rent each month?', '500,000 won', '5 million won', '50,000 won'],
    ['What is NOT in the room?', 'A television', 'A washing machine', 'A fridge'],
    ['When can you move in?', 'Right away', 'Next month', 'In five days'],
  ] },
  // ---------------------------------------------------------------- B1
  { key: 'email-boss', level: 'B1', title: 'An email to the manager', kind: 'An email', lines: [
    ['부장님, 안녕하십니까. 영업부 김민수입니다.', 'bujangnim, annyeonghasimnikka. yeongeopbu gim minsuimnida.', 'Good morning, sir. This is Kim Minsu from the sales department.'],
    ['죄송하지만 감기 때문에 오늘 회의에 참석하기 어려울 것 같습니다.', 'joesonghajiman gamgi ttaemune oneul hoeuie chamseokagi eoryeoul geot gatseumnida.', "I'm sorry, but because of a cold I don't think I can attend today's meeting."],
    ['보고서는 어제 이메일로 미리 보내 드렸습니다.', 'bogoseoneun eoje imeillo miri bonae deuryeotseumnida.', 'I sent you the report by email in advance yesterday.'],
    ['내일은 출근할 수 있도록 하겠습니다.', 'naeireun chulgeunhal su itdorok hagetseumnida.', 'I will make sure I can come in tomorrow.'],
    ['회의 내용은 박 대리에게 물어보겠습니다. 감사합니다.', 'hoeui naeyongeun bak daeriege mureobogetseumnida. gamsahamnida.', 'I will ask Assistant Manager Park what was discussed. Thank you.'],
  ], questions: [
    ['Why is Minsu writing?', 'He cannot attend the meeting', 'He has finished the report late', 'He wants a day off next week'],
    ['What has he already done?', 'Sent the report', 'Seen a doctor', 'Talked to Mr Park'],
    ['How will he find out what was said?', 'He will ask a colleague', 'He will read the report', 'The manager will call him'],
  ] },
  { key: 'review', level: 'B1', title: 'A restaurant review', kind: 'A review', lines: [
    ['친구가 맛있다고 해서 주말에 가 봤어요.', 'chinguga masitdago haeseo jumare ga bwasseoyo.', 'A friend said it was good, so I tried it at the weekend.'],
    ['사람이 많아서 30분이나 기다렸는데 기다릴 만했어요.', 'sarami manaseo samsip bunina gidaryeonneunde gidaril manhaesseoyo.', 'It was busy and we waited a whole 30 minutes, but it was worth the wait.'],
    ['불고기는 달지 않고 고기가 부드럽더라고요.', 'bulgogineun dalji anko gogiga budeureopdeoragoyo.', "The bulgogi wasn't sweet, and the meat was tender."],
    ['반찬도 다 맛있는 데다가 직원들도 친절했어요.', 'banchando da masinneun dedaga jigwondeuldo chinjeolhaesseoyo.', 'The side dishes were all good, and on top of that the staff were friendly.'],
    ['값이 좀 비싸기는 하지만 또 가고 싶어요.', 'gapsi jom bissagineun hajiman tto gago sipeoyo.', 'It is a bit expensive, but I want to go again.'],
  ], questions: [
    ['Why did the writer go there?', 'A friend recommended it', 'It was close to home', 'It was cheap'],
    ['What was the one drawback?', 'The price', 'The staff', 'The side dishes'],
    ['How did the writer feel about waiting?', 'It was worth it', 'It was too long', 'They left before eating'],
  ] },
  { key: 'apartment-notice', level: 'B1', title: 'A notice in the lift', kind: 'A notice', lines: [
    ['주민 여러분께 알려 드립니다.', 'jumin yeoreobunkke allyeo deurimnida.', 'A notice to all residents.'],
    ['이번 주 목요일 오전 10시부터 오후 2시까지 물이 나오지 않습니다.', 'ibeon ju mogyoil ojeon yeol sibuteo ohu du sikkaji muri naoji anseumnida.', 'This Thursday there will be no water from 10 a.m. to 2 p.m.'],
    ['수도 공사 때문이니 필요한 물은 미리 받아 두시기 바랍니다.', 'sudo gongsa ttaemunini piryohan mureun miri bada dusigi baramnida.', 'This is because of work on the pipes, so please store the water you need beforehand.'],
    ['공사가 일찍 끝날 경우에는 방송으로 알려 드리겠습니다.', 'gongsaga iljjik kkeunnal gyeongueneun bangsongeuro allyeo deurigetseumnida.', 'If the work finishes early, we will let you know by announcement.'],
    ['불편을 드려서 죄송합니다. 관리 사무소', 'bulpyeoneul deuryeoseo joesonghamnida. gwalli samuso', 'We apologise for the inconvenience. Management office'],
  ], questions: [
    ['What will happen on Thursday?', 'The water will be off', 'The lift will be off', 'The electricity will be off'],
    ['What are residents asked to do?', 'Store water beforehand', 'Stay out of the building', 'Call the office'],
    ['How will they hear if it ends early?', 'By announcement', 'By text message', 'By a new notice'],
  ] },
  // ---------------------------------------------------------------- B2
  { key: 'news-birthrate', level: 'B2', title: 'Fewer children, smaller schools', kind: 'A news article', lines: [
    ['지난해 태어난 아이의 수가 다시 가장 낮은 기록을 세웠다.', 'jinanhae taeeonan aiui suga dasi gajang najeun girogeul sewotda.', 'The number of children born last year again set a record low.'],
    ['조사에 따르면 젊은 사람들은 집값과 교육비를 가장 큰 이유로 꼽았다.', 'josae ttareumyeon jeolmeun saramdeureun jipgapgwa gyoyukbireul gajang keun iyuro kkobatda.', 'According to a survey, young people named housing prices and the cost of education as the biggest reasons.'],
    ['학생이 줄어드는 바람에 문을 닫는 초등학교도 늘고 있다.', 'haksaengi jureodeuneun barame muneul danneun chodeunghakgyodo neulgo itda.', 'With pupil numbers falling, more primary schools are closing too.'],
    ['정부는 지원을 늘리겠다고 밝혔지만 효과는 아직 크지 않은 편이다.', 'jeongbuneun jiwoneul neulligetdago balkyeotjiman hyogwaneun ajik keuji aneun pyeonida.', 'The government has said it will increase support, but so far the effect has been rather small.'],
    ['전문가들은 돈뿐만 아니라 일하는 문화도 바뀌어야 한다고 말한다.', 'jeonmungadeureun donppunman anira ilhaneun munhwado bakkwieoya handago malhanda.', 'Experts say that not only money but the working culture must change as well.'],
  ], questions: [
    ['What reasons did young people give?', 'Housing and education costs', 'Long working hours', 'Small homes'],
    ['What is happening to some primary schools?', 'They are closing', 'They are getting bigger', 'They are moving to the cities'],
    ['What do experts say must change besides money?', 'The working culture', 'The school system', 'The housing law'],
  ] },
  { key: 'essay-language', level: 'B2', title: 'Why I keep learning Korean', kind: 'An essay', lines: [
    ['외국어를 배운다는 것은 단어를 외우는 것 이상이다.', 'oegugeoreul baeundaneun geoseun daneoreul oeuneun geot isangida.', 'Learning a foreign language is more than memorising words.'],
    ['처음에는 쉬기는커녕 매일 틀리기만 해서 포기할 뻔했다.', 'cheoeumeneun swigineunkeonyeong maeil teulligiman haeseo pogihal ppeonhaetda.', 'At first, far from finding it easy, I got things wrong every day and nearly gave up.'],
    ['그런데 공부하면 할수록 한국 사람들의 생각이 보이기 시작했다.', 'geureonde gongbuhamyeon halsurok hanguk saramdeurui saenggagi boigi sijakaetda.', 'But the more I studied, the more I began to see how Korean people think.'],
    ['"우리"라는 말을 자주 쓰는 것만 봐도 함께 사는 것을 얼마나 중요하게 여기는지 알 수 있다.', '"uri"raneun mareul jaju sseuneun geonman bwado hamkke saneun geoseul eolmana jungyohage yeogineunji al su itda.', 'Just from how often the word "uri" (we, our) is used, you can tell how much living together matters.'],
    ['실수는 누구나 하기 마련이다. 중요한 것은 계속하는 것이다.', 'silsuneun nuguna hagi maryeonida. jungyohan geoseun gyesokaneun geosida.', 'Everyone is bound to make mistakes. What matters is to keep going.'],
  ], questions: [
    ['What nearly made the writer give up?', 'Making mistakes every day', 'The cost of lessons', 'Having no time'],
    ['What did the writer begin to notice with more study?', 'How Korean people think', 'How easy the grammar is', 'How many words are English'],
    ['What does the word "uri" show, according to the writer?', 'That living together matters', 'That Koreans are formal', 'That families are large'],
  ] },
  { key: 'sermon-note', level: 'B2', title: 'Notes from a sermon', kind: 'A church bulletin', lines: [
    ['지난 주일 설교 말씀을 간단히 나눕니다.', 'jinan juil seolgyo malsseumeul gandanhi nanumnida.', 'Here is a short summary of last Sunday\'s sermon.'],
    ['목사님은 감사는 상황이 좋을 때만 하는 것이 아니라고 하셨습니다.', 'moksanimeun gamsaneun sanghwangi joeul ttaeman haneun geosi anirago hasyeotseumnida.', 'The pastor said that giving thanks is not only for when things are going well.'],
    ['어려울수록 작은 것에 감사하는 마음이 우리를 지켜 준다고 하셨습니다.', 'eoryeoulsurok jageun geose gamsahaneun maeumi urireul jikyeo jundago hasyeotseumnida.', 'He said that the harder things are, the more a heart thankful for small things keeps us.'],
    ['이번 주에는 하루에 세 가지씩 감사한 일을 적어 보기로 했습니다.', 'ibeon jueneun harue se gajissik gamsahan ireul jeogeo bogiro haetseumnida.', 'This week we agreed to write down three things a day that we are thankful for.'],
    ['구역 모임에서 서로 나눌 수 있도록 준비해 오시기 바랍니다.', 'guyeok moimeseo seoro nanul su itdorok junbihae osigi baramnida.', 'Please come prepared so that we can share them in cell group.'],
  ], questions: [
    ['What was the sermon about?', 'Giving thanks', 'Prayer', 'Serving others'],
    ['What will members do each day this week?', 'Write down three things they are thankful for', 'Read three chapters', 'Pray three times'],
    ['Where will they share what they wrote?', 'In cell group', 'In the Sunday service', 'In the bulletin'],
  ] },
];
