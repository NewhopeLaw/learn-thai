// Words that are not said the way they are spelled, grouped by the rule that changes them. Each rule is
// taught outright, then practised by picking how a word is said and by spelling it from its sound.
// tools/check_hangul.js works out every pronunciation from the spelling (Standard Korean pronunciation
// rules) and compares it with `say`.
//
//   key, title   – title is what the list and the lesson are called
//   text         – the rule, in plain words
//   spell        – the reminder shown when a word was spelled the way it sounds
//   words        – { th, say, rom, en, no }: `no` is a wrong pronunciation to offer beside the right one and
//                  the letter-by-letter one. The first three are the examples the rule is taught with.
//   ends         – the question is how the word ends, so the choices are romanized
(() => {
  const w = (th, say, rom, en, no) => ({ th, say, rom, en, no });
  window.SOUND_CHANGES = [
    {
      key: 'ends', title: 'Seven sounds at the end', ends: true,
      text: 'A syllable can only end in seven sounds. ㅅ ㅆ ㅈ ㅊ ㅌ ㅎ all close to t, ㅍ closes to p, and ㅋ and ㄲ close to k. The spelling keeps the real letter.',
      spell: 'Several letters sound the same at the end of a syllable, so the last letter has to be learned with the word. It comes back when a vowel follows: 꽃이 is said 꼬치.',
      words: [
        w('옷', '옫', 'ot', 'clothes', ['os', 'oj']),
        w('앞', '압', 'ap', 'front', ['apeu', 'at']),
        w('부엌', '부억', 'bueok', 'kitchen', ['bueokeu', 'bueot']),
        w('꽃', '꼳', 'kkot', 'flower', ['kkoch', 'kkok']),
        w('맛', '맏', 'mat', 'taste', ['mas', 'mak']),
        w('빛', '빋', 'bit', 'light', ['bich', 'bik']),
        w('끝', '끋', 'kkeut', 'end', ['kkeuteu', 'kkeup']),
        w('숲', '숩', 'sup', 'forest', ['supeu', 'sut']),
        w('밖', '박', 'bak', 'outside', ['bakkeu', 'bat']),
      ],
    },
    {
      key: 'slide', title: 'The last consonant slides over',
      text: 'When a syllable ends in a consonant and the next one starts with the silent ㅇ, the consonant moves into the empty place. 음악 is said 으막.',
      spell: 'The consonant is heard at the start of the next syllable, but it is written at the end of the one before, with ㅇ after it.',
      words: [
        w('음악', '으막', 'eumak', 'music', '음막'),
        w('한국어', '한구거', 'hangugeo', 'the Korean language', '한궁어'),
        w('있어요', '이써요', 'isseoyo', 'there is; I have it', '읻어요'),
        w('일요일', '이료일', 'iryoil', 'Sunday', '일뇨일'),
        w('월요일', '워료일', 'woryoil', 'Monday', '월뇨일'),
        w('단어', '다너', 'daneo', 'word', '단너'),
        w('발음', '바름', 'bareum', 'pronunciation', '발름'),
        w('직업', '지겁', 'jigeop', 'job', '징업'),
        w('웃어요', '우서요', 'useoyo', 'I laugh', '욷어요'),
        w('앉아요', '안자요', 'anjayo', 'I sit', '안나요'),
        w('읽어요', '일거요', 'ilgeoyo', 'I read', '이러요'),
      ],
    },
    {
      key: 'hdrop', title: 'ㅎ goes silent before a vowel',
      text: 'When a verb ends in ㅎ and a vowel follows, the ㅎ is not said at all. 좋아요 is said 조아요. With ㄶ and ㅀ, the other letter slides over.',
      spell: 'There is a ㅎ here that you cannot hear. It shows up again in other forms of the word: 좋다 is said 조타.',
      words: [
        w('좋아요', '조아요', 'joayo', "it's good", '조하요'),
        w('많아요', '마나요', 'manayo', 'there are many', '만하요'),
        w('싫어요', '시러요', 'sireoyo', "I don't like it", '실허요'),
        w('괜찮아요', '괜차나요', 'gwaenchanayo', "it's okay", '괜찬하요'),
        w('넣어요', '너어요', 'neoeoyo', 'I put it in', '너허요'),
        w('놓아요', '노아요', 'noayo', 'I put it down', '노하요'),
        w('않아요', '아나요', 'anayo', "don't, doesn't", '안하요'),
        w('쌓아요', '싸아요', 'ssaayo', 'I pile it up', '싸하요'),
        w('끓여요', '끄려요', 'kkeuryeoyo', 'I boil it', '끌혀요'),
      ],
    },
    {
      key: 'puff', title: 'ㅎ adds a puff of air',
      text: 'ㅎ joins with a ㄱ, ㄷ, ㅂ or ㅈ next to it and makes one puffed sound: ㅋ, ㅌ, ㅍ, ㅊ. It works in both directions: 좋다 is said 조타, and 축하 is said 추카.',
      spell: 'The puffed sound here is two letters: a plain consonant and a ㅎ next to it.',
      words: [
        w('좋다', '조타', 'jota', 'to be good', '조따'),
        w('축하', '추카', 'chuka', 'congratulations', '추하'),
        w('많다', '만타', 'manta', 'to be many', '만따'),
        w('어떻게', '어떠케', 'eotteoke', 'how', '어떧께'),
        w('이렇게', '이러케', 'ireoke', 'like this', '이럳께'),
        w('싫다', '실타', 'silta', 'to dislike', '실따'),
        w('입학', '이팍', 'ipak', 'starting school', '이박'),
        w('백화점', '배콰점', 'baekwajeom', 'department store', '배과점'),
        w('부탁해요', '부타캐요', 'butakaeyo', 'please (asking a favour)', '부탕해요'),
        w('못해요', '모태요', 'motaeyo', "I can't do it", '모새요'),
        w('급하다', '그파다', 'geupada', 'to be urgent', '그바다'),
      ],
    },
    {
      key: 'tense', title: 'Plain turns tense',
      text: 'After a k, t or p sound at the end of a syllable, the next ㄱ ㄷ ㅂ ㅅ ㅈ is said tense: ㄲ ㄸ ㅃ ㅆ ㅉ. 학교 is said 학꾜.',
      spell: 'It sounds tense only because of the consonant before it, so it is written with the plain letter.',
      words: [
        w('학교', '학꾜', 'hakgyo', 'school', '항교'),
        w('식당', '식땅', 'sikdang', 'restaurant', '싱당'),
        w('숙제', '숙쩨', 'sukje', 'homework', '숭제'),
        w('학생', '학쌩', 'haksaeng', 'student', '항생'),
        w('입구', '입꾸', 'ipgu', 'entrance', '임구'),
        w('맥주', '맥쭈', 'maekju', 'beer', '맹주'),
        w('잡지', '잡찌', 'japji', 'magazine', '잠지'),
        w('국수', '국쑤', 'guksu', 'noodles', '궁수'),
        w('있다', '읻따', 'itda', 'to be; to have', '인다'),
        w('듣다', '듣따', 'deutda', 'to listen', '든다'),
        w('없다', '업따', 'eopda', 'not to be; not to have', '엄다'),
      ],
    },
    {
      key: 'nasal', title: 'Stops turn nasal before ㄴ and ㅁ',
      text: 'Before ㄴ or ㅁ, a k sound turns into ng, a t sound into n, and a p sound into m. 감사합니다 is said 감사함니다.',
      spell: 'The ng, n or m you hear before ㄴ or ㅁ is written as a stop: a k, t or p letter.',
      words: [
        w('감사합니다', '감사함니다', 'gamsahamnida', 'thank you', '감사하니다'),
        w('작년', '장년', 'jangnyeon', 'last year', '잔년'),
        w('거짓말', '거진말', 'geojinmal', 'a lie', '거짐말'),
        w('국물', '궁물', 'gungmul', 'soup, broth', '군물'),
        w('한국말', '한궁말', 'hangungmal', 'Korean (the spoken language)', '한군말'),
        w('십만', '심만', 'simman', 'a hundred thousand', '신만'),
        w('막내', '망내', 'mangnae', 'the youngest child', '만내'),
        w('옛날', '옌날', 'yennal', 'the old days', '옝날'),
        w('끝나다', '끈나다', 'kkeunnada', 'to end', '끔나다'),
        w('학년', '항년', 'hangnyeon', 'school year, grade', '한년'),
        w('입니다', '임니다', 'imnida', 'am, is, are (formal)', '인니다'),
      ],
    },
    {
      key: 'll', title: 'ㄴ next to ㄹ becomes a double l',
      text: 'When ㄴ and ㄹ meet, in either order, both are said as ㄹ: a long l. 연락 is said 열락, and 설날 is said 설랄.',
      spell: 'One of the two l sounds is written ㄴ.',
      words: [
        w('연락', '열락', 'yeollak', 'contact, getting in touch', '연낙'),
        w('설날', '설랄', 'seollal', "Lunar New Year's Day", '선날'),
        w('신라', '실라', 'silla', 'Silla (an old Korean kingdom)', '신나'),
        w('편리', '펼리', 'pyeolli', 'convenience', '편니'),
        w('관리', '괄리', 'gwalli', 'management, upkeep', '관니'),
        w('난로', '날로', 'nallo', 'heater, stove', '난노'),
        w('한류', '할류', 'hallyu', 'the Korean Wave', '한뉴'),
        w('실내', '실래', 'sillae', 'indoors', '신내'),
      ],
    },
    {
      key: 'rn', title: 'ㄹ becomes n after other consonants',
      text: 'After any final consonant other than ㄴ and ㄹ, ㄹ is said as n. 정류장 is said 정뉴장. If the consonant before is a k or p sound, it turns nasal too: 독립 is said 동닙.',
      spell: 'The n you hear after another consonant is written ㄹ here.',
      words: [
        w('정류장', '정뉴장', 'jeongnyujang', 'bus stop', '절류장'),
        w('음료수', '음뇨수', 'eumnyosu', 'a drink, a soft drink', '을료수'),
        w('독립', '동닙', 'dongnip', 'independence', '돌립'),
        w('대통령', '대통녕', 'daetongnyeong', 'president (of a country)', '대톨령'),
        w('종로', '종노', 'jongno', 'Jongno (a district of Seoul)', '졸로'),
        w('심리', '심니', 'simni', 'psychology, state of mind', '실리'),
        w('국립', '궁닙', 'gungnip', 'national (run by the state)', '굴립'),
        w('능력', '능녁', 'neungnyeok', 'ability', '늘력'),
      ],
    },
    {
      key: 'ji', title: 'ㄷ and ㅌ before 이 become j and ch',
      text: 'When ㄷ or ㅌ would slide over to the vowel ㅣ, it turns into ㅈ or ㅊ on the way. 같이 is said 가치.',
      spell: 'The j or ch sound comes from ㄷ or ㅌ sliding over to ㅣ, so write ㄷ or ㅌ at the end of the syllable before.',
      words: [
        w('같이', '가치', 'gachi', 'together', '가티'),
        w('굳이', '구지', 'guji', 'going out of your way to', '구디'),
        w('해돋이', '해도지', 'haedoji', 'sunrise', '해도디'),
        w('붙이다', '부치다', 'buchida', 'to stick on, to attach', '부티다'),
        w('맏이', '마지', 'maji', 'the eldest child', '마디'),
        w('끝이', '끄치', 'kkeuchi', 'the end (as subject)', '끄티'),
      ],
    },
  ];
})();
