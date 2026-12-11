const levelContent = {
  english: {
    sources: [
      ['Essential Grammar in Use · Raymond Murphy', 'https://www.cambridge.org/gb/cambridgeenglish/catalog/grammar-vocabulary-and-pronunciation/essential-grammar-use-4th-edition', 'Boshlang‘ich grammatika kitobining nashriyot sahifasi.'],
      ['Tatoeba · GitHub', 'https://github.com/Tatoeba/tatoeba2', 'Qisqa gap va tarjimalar bilan mashq qilish g‘oyasi.']
    ],
    speech: ['My name is Ali.', 'There are two books on the desk.', 'Yesterday I visited my friend.', 'This book is more interesting, but it costs more.'],
    exams: [
      [['Do‘stingizning ismini so‘rang.', ['What is your name?', 'What are your name?', 'Does your name?'], 0, 'What is your name? ismingiz nima degani.'],
       ['She normally ___ at home. ___ she work on Fridays?', ['work / Do', 'works / Does', 'works / Do'], 1, 'Tasdiqda she works, savolda does she work.']],
      [['“I have ___ orange in my bag.”', ['a','an','many'], 1, 'Orange unli tovush bilan boshlanadi.'],
       ['Mehmoningizga choy taklif qiling.', ['Would you like some tea?', 'How many tea do you like?', 'There is any tea?'], 0, 'Taklif savolida some tabiiy.']],
      [['Odat va hozirgi harakatni ajrating.', ['I walk every day, but I am taking the bus today.', 'I am walk every day, but I take the bus now.', 'I walks every day, but I taking the bus today.'], 0, 'Every day odatni, today hozirgi vaziyatni ifodalaydi.'],
       ['Kecha nimaga bormaganini so‘rang.', ['Why didn’t he went?', 'Why doesn’t he went?', 'Why didn’t he go?'], 2, 'Didn’t dan keyin go asosiy shaklda.']],
      [['“Bu arzonroq, lekin u yengilroq.”', ['This is cheap than, so that is light.', 'This is cheaper, but that is lighter.', 'This is more cheap because that is lighter.'], 1, 'Ikkita qiyosiy sifat: cheaper va lighter. Zidlik uchun but.'],
       ['Ertangi reja va sababni ayting.', ['I am going to stay home because it will rain.', 'I going to stay home but it will rain.', 'I am stay home because it rains yesterday.'], 0, 'Am going to reja, because sababni bog‘laydi.']]
    ],
    lessons: [
      {
        title: 'Solishtirish va tanlash', explanation: 'Qisqa sifatlarga odatda -er qo‘shiladi: small → smaller. Uzun sifatlardan oldin more keladi: more comfortable. Taqqoslanayotgan ikkinchi narsani than bilan kiriting. Good → better shaklini alohida yodlang.', example: 'The blue bag is cheaper than the black bag.\nThe black bag is more comfortable.\nWhich one is better for you?',
        question: '“Bu kitob anavi kitobdan qiziqroq” qaysi gap?', options: ['This book is interestinger.', 'This book is more interesting than that one.', 'This book is most interesting than that one.'], answer: 1, feedback: 'Interesting bilan more ishlatiladi. Than qiyoslashni bildiradi.',
        words: [['cheaper','arzonroq'],['better','yaxshiroq'],['comfortable','qulay']],
        steps: [['cheap → cheaper','Qisqa sifatga -er qo‘shing.'],['interesting → more interesting','Uzun sifat oldiga more qo‘ying.'],['This bag is cheaper than that one.','Than orqali ikkinchi buyumni ko‘rsating.']],
        task: ['Good sifatining qiyosiy shaklini yozing.','better'], review: ['More cheaper to‘g‘rimi?', 'Cheaper ning o‘zida qiyosiy shakl bor. This bag is cheaper deb ayting.'],
        audio: 'Use cheaper with a short adjective, and more comfortable with a long adjective. Use than to name the second thing. Good has an irregular form: better.'
      },
      {
        title: 'Reja va uchrashuv', explanation: 'Oldindan tuzilgan reja uchun be going to + fe’l ishlating. Egaga qarab am, is yoki are tanlanadi. Savol uchun be egadan oldinga chiqadi. Now bilan hozirgi harakat, tomorrow bilan kelajakdagi reja konteksti aniqroq bo‘ladi.', example: 'I am going to visit Sam tomorrow.\nAre you going to call him?\nWe are not going to drive.',
        question: 'Qaysi gap oldindan tuzilgan rejani ifodalaydi?', options: ['We going to visit Sam.', 'We are going visit Sam.', 'We are going to visit Sam.'], answer: 2, feedback: 'We bilan are va going to dan keyin visit keladi.',
        words: [['tomorrow','ertaga'],['visit','tashrif buyurmoq'],['plan','reja']],
        steps: [['We are','We ga are mos keladi.'],['We are going to','Reja qolipini tuzdik.'],['We are going to meet tomorrow.','Fe’l va vaqtni qo‘shdik.']],
        task: ['I ___ going to study tonight. Bo‘sh joyni to‘ldiring.','am'], review: ['Savolda qaysi so‘z oldinga chiqadi?', 'Are you going to study? gapida are egadan oldin keladi.'],
        audio: 'Use am, is or are plus going to for a plan. I am going to visit Sam tomorrow. For a question, put are first: Are you going to call him?'
      },
      {
        title: 'Gaplarni bog‘lash', explanation: 'And fikr qo‘shadi, but zidlik bildiradi, because sababni, so natijani ko‘rsatadi. Bir fikrni because bilan sababdan boshlash yoki sababni gap oxirida aytish mumkin.', example: 'It was raining, so I stayed home.\nI stayed home because it was raining.\nI was tired, but I finished my work.',
        question: '“I was hungry, ___ I made a sandwich.”', options: ['because','so','but'], answer: 1, feedback: 'Sendvich tayyorlash ochlikning natijasi, shuning uchun so.',
        words: [['because','chunki'],['so','shuning uchun'],['but','lekin']],
        steps: [['I was hungry.','Bu sabab.'],['I made a sandwich.','Bu natija.'],['I was hungry, so I made a sandwich.','So sababdan natijaga olib boradi.']],
        task: ['Sababni aytadigan because, so, but so‘zlaridan birini yozing.','because'], review: ['Because va so bir xilmi?', 'Because dan keyin sabab, so dan keyin natija keladi.'],
        audio: 'Use because before a reason, and so before a result. It was raining, so I stayed home. I stayed home because it was raining. But shows contrast.'
      }
    ]
  },
  russian: {
    sources: [
      ['Между нами · A Comprehensive Introduction to Russian', 'https://mezhdunami.org/', 'Dialoglar va mavzular ketma-ketligi uchun ochiq darslik.'],
      ['UD Russian SynTagRus · GitHub', 'https://github.com/UniversalDependencies/UD_Russian-SynTagRus', 'Gap tuzilishi va so‘z shakllarini tekshirish uchun tahlillangan korpus.']
    ],
    speech: ['Меня зовут Али.', 'Я живу в Ташкенте.', 'Можно чай, пожалуйста?', 'В субботу я буду читать новую книгу.'],
    exams: [
      [['Rasmiy tanishuvni tanlang.', ['Привет! Как тебя зовут?', 'Здравствуйте! Как вас зовут?', 'До свидания! Спасибо.'], 1, 'Здравствуйте va вас hurmatli murojaatda ishlatiladi.'],
       ['Окно va книга uchun mos olmoshlar qaysi?', ['он / она', 'она / оно', 'оно / она'], 2, 'Окно o‘rta jins, книга ayol jinsi.']],
      [['“Biz maktabda kitob o‘qiyapmiz” qaysi gap?', ['Мы читаем книгу в школе.', 'Мы читает книгу в школу.', 'Мы читаю книгу в школе.'], 0, 'Мы читаем va joy uchun в школе.'],
       ['Ikki gapni moslang. Где ты? Куда ты идёшь?', ['В школу. В школе.', 'В школе. В школу.', 'Из школы. В школе.'], 1, 'Где? — в школе. Куда? — в школу.']],
      [['Kecha ikki kishi ishlaganini ayting.', ['Вчера они работают.', 'Вчера она работал.', 'Вчера они работали.'], 2, 'Они bilan o‘tgan zamonda работали ishlatiladi.'],
       ['Choy buyurtma qilish va narxini so‘rash.', ['Можно чай, пожалуйста? Сколько стоит чай?', 'Как вас зовут? Можно чай?', 'Где чай? Меня зовут чай.'], 0, 'Можно bilan buyurtma, сколько стоит bilan narx.']],
      [['“Men yangi kitob sotib olaman.”', ['Я покупаю новая книга.', 'Я покупаю новую книгу.', 'Я покупаю новым книгам.'], 1, 'Купить/покупать obyektida новую книгу shakli keladi.'],
       ['“Ertaga biz uyda ishlaymiz.”', ['Завтра мы будем работать дома.', 'Завтра я будем работать дома.', 'Вчера мы будем работали дома.'], 0, 'Мы будем + infinitiv kelasi zamonni ifodalaydi.']]
    ],
    lessons: [
      {
        title: 'Sifat va otning moslashuvi', explanation: 'Sifat otning jinsi hamda soniga moslashadi. Qattiq negizli новый sifatining bosh kelishik shakllari: новый стол, новая книга, новое окно, новые книги. Avval otni toping, so‘ng sifat yakunini tanlang.',
        example: 'Это новый стол.\nЭто новая книга.\nЭто новое окно.\nЭто новые книги.',
        question: 'Это ___ окно.', options: ['новый','новое','новая'], answer: 1, feedback: 'Окно o‘rta jins, shuning uchun новое.',
        words: [['новый','yangi, erkak jinsida'],['новая','yangi, ayol jinsida'],['новое','yangi, o‘rta jinsda']],
        steps: [['стол → новый стол','Erkak jinsida -ый.'],['книга → новая книга','Ayol jinsida -ая.'],['окно → новое окно','O‘rta jinsda -ое.']],
        task: ['Это ___ книга. Новый sifatini moslang.','новая'], review: ['Ko‘plikda jins farqlanadimi?', 'Bosh kelishik ko‘plikda новые shakli har uch jins uchun bir xil.'],
        audio: 'Прилагательное согласуется с существительным. Новый стол, новая книга, новое окно. Во множественном числе: новые книги.'
      },
      {
        title: 'Tushum kelishigi', explanation: 'Что? yoki кого? savoliga javob beruvchi bevosita obyekt ko‘pincha винительный падеж da keladi. Ayol jinsidagi -а shakli -у ga, -я shakli -ю ga o‘tadi. Buyum bildiruvchi ko‘p erkak jinsidagi otlarda bosh shakl saqlanadi: вижу стол.',
        example: 'Это новая книга.\nЯ читаю новую книгу.\nЯ вижу стол.',
        question: 'Я читаю ___.', options: ['новая книга','новую книгу','новой книги'], answer: 1, feedback: 'Ayol jinsidagi bevosita obyekt uchun новую книгу ishlatiladi.',
        words: [['читать','o‘qimoq'],['вижу','ko‘ryapman'],['книгу','kitobni']],
        steps: [['книга','Bosh kelishik shakli.'],['Я читаю книгу.','Книга obyekt bo‘lganda -у oladi.'],['Я читаю новую книгу.','Sifat ham obyektga moslashadi.']],
        task: ['Я вижу ___. Книга so‘zini mos shaklda yozing.','книгу'], review: ['Har qanday erkak jinsida ot o‘zgarmaydimi?', 'Bu ko‘pincha jonsiz otga tegishli. Jonli ot misolida вижу брата deyiladi.'],
        audio: 'Я читаю новую книгу. Здесь книга является прямым дополнением. Окончание меняется: книга — книгу, новая — новую.'
      },
      {
        title: 'Kelasi zamon va reja', explanation: 'Davomiy yoki takrorlanuvchi kelasi ish uchun буду, будешь, будет, будем, будете, будут va fe’lning boshlang‘ich shakli ishlatiladi. Masalan, я буду читать. Tugallangan natijani aytish uchun harakat turi muhim: я прочитаю книгу.',
        example: 'Завтра я буду работать.\nМы будем читать вечером.\nЯ прочитаю книгу к выходным.',
        question: 'Завтра мы ___ работать.', options: ['буду','будем','будут'], answer: 1, feedback: 'Мы bilan будем ishlatiladi.',
        words: [['завтра','ertaga'],['будем','kelasi zamon, biz'],['вечером','kechqurun']],
        steps: [['мы','Egani toping.'],['мы будем','Kelasi zamon yordamchi fe’lini moslang.'],['мы будем работать','Asosiy fe’l boshlang‘ich shaklda.']],
        task: ['Я ___ читать вечером. Yordamchi fe’lni yozing.','буду'], review: ['Буду читать va прочитаю orasidagi farq nima?', 'Буду читать jarayonga urg‘u beradi. Прочитаю o‘qib tugatishni bildiradi.'],
        audio: 'Завтра я буду работать. Мы будем читать вечером. Сначала поставьте форму глагола быть, затем инфинитив: буду читать.'
      }
    ]
  },
  python: {
    sources: [
      ['Think Python, 3-nashr · Allen Downey', 'https://greenteapress.com/wp/think-python-3rd-edition/', 'Funksiyalar, ma’lumot tuzilmalari va dastur tuzish usullari.'],
      ['Think Python · GitHub', 'https://github.com/AllenDowney/ThinkPython', 'Darslikka tegishli Jupyter mashqlari.'],
      ['Exercism Python Track · GitHub', 'https://github.com/exercism/python', 'Masalalarni mavzu va murakkablik bo‘yicha joylashtirish namunasi.']
    ],
    speech: ['Sikl bir ishni takrorlashga yordam beradi.', 'Lug‘at kalitni qiymat bilan bog‘laydi.', 'Funksiya natijani qaytaradi.', 'Test kutilgan natijani tekshiradi.'],
    exams: [
      [['x = 7 bo‘lsa, print(x * 2 + 1) natijasi?', ['15','16','9'], 0, 'Avval ko‘paytirish: 14, keyin 1 qo‘shiladi.'],
       ['for n in range(4) ichida faqat n > 1 bo‘lsa print(n) ishlaydi. Qaysi sonlar chiqadi?', ['1, 2, 3','2, 3','2, 3, 4'], 1, 'Range 0–3 ni beradi. 2 va 3 shartga mos.']],
      [['values = [5, 7]; values.append(9). values[-1] qancha?', ['5','7','9'], 2, 'Append oxiriga qo‘shadi, -1 oxirgi element.'],
       ['profile = {"age": 16}. Qaysi ifoda city bo‘lmasa ham ishlaydi?', ['profile["city"]','profile.get("city", "noma’lum")','profile.city'], 1, 'Get kalit bo‘lmasa berilgan standart qiymatni qaytaradi.']],
      [['Funksiya 2 * n ni return qiladi. double(double(3)) qiymati?', ['6','9','12'], 2, 'Ichki chaqiruv 6, tashqi chaqiruv 12 qaytaradi.'],
       ['Eski yozuvlarni saqlab, yangi satr yozish uchun qaysi usul?', ['open("log.txt", "w")','open("log.txt", "a")','open("log.txt", "r")'], 1, 'a qo‘shish rejimi.']],
      [['[x * 2 for x in range(4) if x % 2 == 0] natijasi?', ['[0, 2]','[0, 4]','[2, 4, 6, 8]'], 1, 'Avval 0 va 2 tanlanadi, so‘ng ikkiga ko‘payadi.'],
       ['JSON dan o‘qilgan {"score": 5} uchun qaysi test 5 ni tekshiradi?', ['assert data["score"] == 5','assert data["score"]','assert data == 5'], 0, 'Birinchi ifoda aynan score qiymatini 5 bilan solishtiradi.']]
    ],
    lessons: [
      {
        title: 'Ro‘yxatni filtrlash va hisoblash', explanation: 'Ro‘yxat ifodasi qiymat yaratish, takrorlash va filtrlashni bir joyda ifodalaydi. [ifoda for element in manba if shart] qolipida avval shart tekshiriladi, so‘ng mos element uchun ifoda hisoblanadi. % bo‘lishdan qolgan qoldiqni beradi.',
        example: 'numbers = [1, 2, 3, 4]\ndoubled_even = [n * 2 for n in numbers if n % 2 == 0]\nprint(doubled_even)  # [4, 8]',
        question: '[n for n in range(5) if n > 2] natijasi?', options: ['[2, 3, 4]','[3, 4]','[3, 4, 5]'], answer: 1, feedback: 'Range 5 ni kiritmaydi, 2 > 2 esa yolg‘on.',
        words: [['comprehension','ro‘yxat yaratish ifodasi'],['filter','shart bilan saralash'],['modulo','bo‘lishdagi qoldiq']],
        steps: [['[1, 2, 3, 4]','Boshlang‘ich ro‘yxat.'],['n % 2 == 0 → [2, 4]','Faqat juft sonlarni tanlaymiz.'],['n * 2 → [4, 8]','Tanlangan qiymatlar ikki baravar qilinadi.']],
        task: ['[n for n in range(4) if n > 1] nechta element beradi?','2'], review: ['Manba ro‘yxat o‘zgaradimi?', 'Bu misolda yangi ro‘yxat yaratiladi. numbers avvalgi qiymatlari bilan qoladi.'],
        audio: 'Ro‘yxatdagi har bir element uchun avval shartni tekshiramiz. Faqat juft sonlarni tanlaymiz. Keyin tanlangan sonlarni ikki baravar qilamiz.'
      },
      {
        title: 'JSON bilan ma’lumot almashish', explanation: 'JSON matn formatida ro‘yxat, lug‘at va sodda qiymatlar saqlanadi. Python json.loads() matndan Python obyekti yasaydi, json.dumps() obyektdan matn qaytaradi. Fayl obyektlari uchun json.load() va json.dump() ishlatiladi.',
        example: 'import json\n\ndata = json.loads(\'{"scores": [7, 9]}\')\ndata["scores"].append(10)\nprint(json.dumps(data))',
        question: 'JSON matnini Python obyektiga aylantiradigan funksiya?', options: ['json.dumps()','json.loads()','json.dump()'], answer: 1, feedback: 'Loads matndan obyekt yaratadi.',
        words: [['JSON','ma’lumot almashish formati'],['loads','matndan obyekt yaratish'],['dumps','obyektni matnga aylantirish']],
        steps: [['{"scores": [7, 9]}','JSON matn.'],['json.loads(text)','Matndan lug‘at hosil bo‘ladi.'],['json.dumps(data)','Lug‘atni qayta matnga aylantiramiz.']],
        task: ['JSON matnini obyektga aylantiruvchi metod nomini json. qismini yozmay kiriting.','loads'], review: ['JSON da True qanday yoziladi?', 'JSON matnda true kichik harf bilan yoziladi. Python obyektga aylantirganda u True bo‘ladi.'],
        audio: 'Jeyson ma’lumot almashish uchun matn formatidir. Matndan lug‘at olamiz, zarur qiymatni yangilaymiz va lug‘atni yana matnga aylantiramiz.'
      },
      {
        title: 'Funksiya uchun test yozish', explanation: 'Test funksiyani turli kirish qiymatlari bilan chaqiradi va natijani kutilgan qiymatga solishtiradi. Oddiy mashqda assert dan foydalanish mumkin. Oddiy holat, chegara va unga qo‘shni qiymatlarni tekshiring.',
        example: 'def passed(score):\n    return score >= 60\n\nassert passed(80) is True\nassert passed(60) is True\nassert passed(59) is False',
        question: 'Chegara 60 ga teng bo‘lsa, xato > belgisini topish uchun qaysi qiymat muhim?', options: ['80','59','60'], answer: 2, feedback: 'Faqat 60 da >= va > natijalari bir-biridan farq qiladi.',
        words: [['assert','shartni tekshirish'],['edge case','chegaraviy holat'],['expected result','kutilgan natija']],
        steps: [['passed(80)','Oddiy o‘tgan holat.'],['passed(60)','O‘tish chegarasining o‘zi.'],['passed(59)','Chegaradan bitta past holat.']],
        task: ['Shartni tekshiruvchi Python kalit so‘zini yozing.','assert'], review: ['Qiymat xatosiga qarshi assert yetarlimi?', 'Bu mashqda assert test uchun. Foydalanuvchi ma’lumotini tekshirish uchun aniq shart va kerak bo‘lsa raise ishlating.'],
        audio: 'Test haqiqiy natijani kutilgan natija bilan tekshiradi. O‘tish chegarasi oltmish bo‘lsa, oltmish, ellik to‘qqiz va oddiy kattaroq qiymatni sinab ko‘ring.'
      }
    ]
  }
};

const finalProjects = {
  english: ['Do‘stingizga 6–8 gapli xabar yozing. Ikki joyni solishtiring, erishmoqchi bo‘lgan rejangizni ayting va sababini because yoki so bilan bog‘lang. Xabar oxirida taklifga javob so‘rang.',
    'Hi Sam! The library is quieter than the café, but the café is closer. I am going to study at the library on Saturday because I need to finish my homework. After that, I can meet you for tea. The café is cheaper than the restaurant, so let’s meet there. Are you going to join me?'],
  russian: ['Kitob do‘konida xarid haqida 6 ta gap yozing. Yangi kitobni sifat bilan tasvirlang, uni o‘qish rejangizni ayting va narxini so‘rang.',
    'Здравствуйте! Я ищу новую книгу. Вот интересная книга. Сколько она стоит? Я куплю эту книгу. В субботу я буду читать её дома. Спасибо!'],
  python: ['Ballar ro‘yxatini JSON matndan o‘qing. 60 va undan katta ballarni tanlaydigan funksiya yozing. Natijani JSON ga qaytaring. 59, 60 va bo‘sh ro‘yxat uchun test yozing.',
    `import json\n\ndef passing_scores(scores):\n    return [score for score in scores if score >= 60]\n\nassert passing_scores([59, 60, 80]) == [60, 80]\nassert passing_scores([]) == []\n\ndata = json.loads('{"scores": [45, 60, 85]}')\nprint(json.dumps({"passed": passing_scores(data["scores"])}))`]
};

for (const course of courses) {
  const extension = levelContent[course.id];
  curriculum[course.id].project = finalProjects[course.id];
  extension.lessons.forEach(({words, steps, task, review, audio, ...lesson}) => {
    course.lessons.push(lesson);
    practice[course.id].push({words, steps, task, review, audio});
  });
  curriculum[course.id].units.push([
    {english: 'Reja va dalil', russian: 'Gap tuzish va kelasi zamon', python: 'Ma’lumot va testlar'}[course.id],
    course.lessons.length,
    {english: 'Tanlovingizni solishtiring, rejangiz va sababini ayting.', russian: 'Buyumni tasvirlang, obyektni moslang va reja tuzing.', python: 'Qiymatlarni filtrlang, JSON o‘qing va chegaraviy holatni test qiling.'}[course.id]
  ]);
}

const levelScoreKey = 'teacher-level-scores-v1';
let levelScores;
try {
  levelScores = JSON.parse(localStorage.getItem(levelScoreKey));
} catch {
  levelScores = null;
}
if (!levelScores || Array.isArray(levelScores) || typeof levelScores !== 'object') levelScores = {};

function courseLevels(course) {
  return curriculum[course.id].units.map(([title, end, goal], index, units) => ({
    title, end, goal, index, start: units[index - 1]?.[1] ?? 0
  }));
}
const levelUrl = (course, index) => '#test/' + course.id + '/' + (index + 1);
const requiredScore = 80;
const bestScore = (course, index) => levelScores[course.id + '/' + index] || 0;
const stars = score => score === 100 ? 3 : score >= 85 ? 2 : score >= requiredScore ? 1 : 0;
const levelAvailable = (course, index) => courseLevels(course).slice(0, index).every(level => bestScore(course, level.index) >= requiredScore);
const levelOfLesson = (course, index) => courseLevels(course).find(level => index < level.end);
const levelTitle = level => (level.index + 1) + '-daraja · ' + level.title;

function nextActivity(course) {
  for (const level of courseLevels(course)) {
    const next = course.lessons.findIndex((_, index) => index >= level.start && index < level.end && !completed.has(lessonKey(course, index)));
    if (next >= 0) return {url: lessonUrl(course, next), label: next === 0 ? 'Birinchi darsni boshlash' : 'Darsni davom ettirish'};
    if (bestScore(course, level.index) < requiredScore) return {url: levelUrl(course, level.index), label: (level.index + 1) + '-daraja testiga o‘tish'};
  }
  return {url: '#' + course.id, label: 'Darslarni qayta ko‘rish'};
}

function saveLevelScore(course, index, score) {
  const key = course.id + '/' + index;
  levelScores[key] = Math.max(bestScore(course, index), score);
  try {
    localStorage.setItem(levelScoreKey, JSON.stringify(levelScores));
    return true;
  } catch {
    return false;
  }
}

function examQuestions(course, level) {
  const questions = levelContent[course.id].exams[level.index];
  const basics = course.lessons.slice(level.start, level.end).filter((_, index) => index < 3);
  return [...basics, ...questions.map(([question, options, answer, feedback]) => ({question, options, answer, feedback}))];
}
