const bookGuides = {
  english: [
    ['Essential Grammar in Use', 'Raymond Murphy', 'https://assets.cambridge.org/97811074/80537/toc/9781107480537_toc.pdf', '1–4',
      ['Hozirgi zamon: to be, simple va continuous', 'O‘tgan zamon va present perfectga kirish', 'Savol, inkor, modal fe’l va kelasi zamon', 'Artikl, miqdor, olmosh va predloglar'],
      'Birinchi to‘rt darajada qoida → sodda misol → kundalik gap ketma-ketligi.'],
    ['English Grammar in Use', 'Raymond Murphy', 'https://assets.cambridge.org/97811084/57651/toc/9781108457651_toc.pdf', '4–8',
      ['Hozirgi, o‘tgan va perfect shakllarni qiyoslash', 'Kelajak, modal fe’l va shart gaplar', 'Majhul nisbat, ko‘chirma gap va savollar', 'Aniqlovchi gaplar, bog‘lovchilar va predloglar'],
      '5–8-darajalarda zamon juftliklari va murakkab gaplarning alohida mashqlari.'],
    ['English Vocabulary in Use: Elementary', 'Michael McCarthy va Felicity O’Dell', 'https://assets.cambridge.org/97813166/31539/toc/9781316631539_toc.pdf', '1–5',
      ['Odamlar: oila, tashqi ko‘rinish va kiyim', 'Uy, kundalik faoliyat, ta’lim va ish', 'Aloqa, sayohat, xarid va bo‘sh vaqt', 'Ko‘p ishlatiladigan so‘zlar va ularning birikmalari'],
      'Lug‘atni real vaziyatlar bo‘yicha ajratish va so‘zni gapda ishlatish.'],
    ['Communication Beginnings', 'Della Abrahams', 'https://open.umn.edu/opentextbooks/textbooks/communication-beginnings-an-introductory-listening-and-speaking-text-for-english-language-learners', '1–6',
      ['Tinglash va gapirish strategiyalari, tanishuv', 'Sayohat, tajriba va ohang', 'Ovqat, shahar va manzil', 'Qiziqishlar, kun tartibi, kasb va talaffuz'],
      'Ovozdan matnga mashq va javobni kundalik vaziyatga ko‘chirish.'],
    ['Writing Guide with Handbook', 'OpenStax', 'https://openstax.org/details/books/writing-guide', '6–8',
      ['Matn janri, auditoriya va vazifa', 'Hikoya, profil va tahliliy yozuv', 'Dalil, manba baholash va argument', 'Qoralama, tahrir va yozuv qo‘llanmasi'],
      'Yuqori darajada dalilni sharhlash, ehtiyotkor xulosa va matn tahriri.']
  ],
  russian: [
    ['Между нами', 'Ochiq rus tili darsligi', 'https://mezhdunami.org/', '1–6',
      ['Tanishuv, alifbo va shaxsiy ma’lumot', 'Oila, uy va kundalik ishlar', 'Shahar, sayohat va xizmatlar', 'Vaqt, o‘tgan voqea va suhbat konteksti'],
      'Boshlang‘ich suhbatlar hamda joy, shaxsiy hayot va shahardagi vaziyatlar.'],
    ['The New Penguin Russian Course', 'Nicholas J. Brown', 'https://books.google.com/books?vid=ISBN9780140120417', '1–8',
      ['Kirill, tovush va sodda gap', 'Otlar, sifatlar va olti kelishik', 'Fe’l tuslanishi, zamon va vid', 'Harakat fe’llari va murakkab gaplar'],
      'Kelishik shakllarini bitta so‘zdan turli gap vazifalarigacha olib borish.'],
    ['Russian FAST: Student Text', 'Foreign Service Institute', 'https://fsi-languages.yojik.eu/languages/FSI/fsi-russian.html', '2–7',
      ['Boshlang‘ich xizmat va tanishuv dialoglari', 'Turli kundalik vaziyatlarda savol berish', 'Iborani ovoz chiqarib mashq qilish', 'Vaziyatli takror va erkin javob'],
      'Xarid, yo‘l, iltimos va suhbat vazifalarini ketma-ket mashq qilish.'],
    ['Russian Through Propaganda', 'Mark R. Pettus', 'https://www.russianthroughpropaganda.com/propaganda', '3–7',
      ['Alifbo, tovush va oddiy grammatika', 'Ot, sifat va kelishik shakllari', 'Fe’l turi, zamon va harakat', 'Matndagi shaklni misol orqali tahlil qilish'],
      'Shaklni yodlashdan gap kontekstida grammatik vazifasini izohlashgacha.'],
    ['Russian Through Poems and Paintings', 'Mark R. Pettus', 'https://www.russianthroughpropaganda.com/poems', '6–8',
      ['Matnni kontekst bilan o‘qish', 'Lug‘at va grammatikani parcha ichida tahlil qilish', 'Vaqt, shaxs va nuqtai nazarni ajratish', 'Talqin, qisqa bayon va fikr bildirish'],
      'Kontekstga asoslangan matn tahlili va dalilli ruscha javob.']
  ],
  python: [
    ['Think Python', 'Allen B. Downey', 'https://allendowney.github.io/ThinkPython/', '1–8',
      ['Qiymatlar, o‘zgaruvchilar, ifoda va funksiya', 'Shart, takrorlash, satr va ro‘yxatlar', 'Lug‘at, tuple, fayl va ma’lumotlar bazasi', 'Sinf, metod, obyekt va dastur tuzilishi'],
      'Amaliy misoldan funksiyaga, keyin komponentlarga o‘tish.'],
    ['Python for Everybody', 'Charles R. Severance', 'https://www.py4e.com/book', '1–8',
      ['Dasturlash asoslari, shart, funksiya va sikl', 'Satr, fayl, ro‘yxat, lug‘at va tuple', 'Ma’lumot formatlari va obyektlar', 'Ma’lumotlar bazasi va tahlil'],
      'Fayl va matnni ma’lumotga, ma’lumotni hisobotga aylantirish.'],
    ['Automate the Boring Stuff with Python', 'Al Sweigart', 'https://automatetheboringstuff.com/3e/', '2–8',
      ['Sikl, funksiya, ro‘yxat va lug‘at', 'Matn, fayl va xatoni aniqlash', 'CSV, JSON va SQLite bilan ishlash', 'Takrorlanadigan ishlarni kichik dasturga aylantirish'],
      'Fayl o‘qish va hisobot chiqarishni bog‘laydigan amaliy topshiriqlar.'],
    ['Beyond the Basic Stuff with Python', 'Al Sweigart', 'https://inventwithpython.com/beyond/', '4–8',
      ['Xato, uslub va tushunarli nomlash', 'Samarali funksiya, docstring va turlar', 'Ishlash tezligi va Big O', 'Sinf, obyekt va amaliy loyihalar'],
      'Funksiya shartnomasi, kodni yaxshilash va murakkablikni baholash.'],
    ['Dive Into Python 3', 'Mark Pilgrim', 'https://diveintopython3.net/', '4–8',
      ['Mahalliy turlar va comprehensions', 'Fayllar, iterator va generatorlar', 'Birlik testlari va refaktoring', 'Ma’lumotni saqlash va amaliy kutubxonalar'],
      'Generator, test va saqlashni xuddi shu loyiha ichida murakkablashtirish.']
  ]
};

const topicTracks = {
  english: [
    ['Fe’l zamonlari', [
      ['“Men o‘quvchiman” gapini to be bilan yozing.', 'I am a student.', 'I bilan am.'],
      ['“U har kuni kitob o‘qiydi” gapini yozing.', 'She reads a book every day.', 'Takrorlanadigan odat, she bilan -s.'],
      ['Odat va hozirgi ishni bitta fikrda ajrating.', 'I usually walk, but I am taking the bus today.', 'Usually odat, today esa joriy vaziyat.'],
      ['Erta reja va sababni bitta gapda ayting.', 'I am going to study tomorrow because I have a test.', 'Going to + fe’l va because.'],
      ['Kecha tugagan ish va hozirgi natijani qiyoslang.', 'I sent the draft yesterday. I have finished the final report.', 'Aniq tugagan vaqt odatda past simple.'],
      ['Real va xayoliy shartni ikkita gapda yozing.', 'If I see him, I will ask. If I knew his number, I would call.', 'If qismida will yoki would shart emas.'],
      ['Kelish va undan oldingi yopilishni hikoya qiling.', 'When we arrived, the museum had closed.', 'Had closed kelishdan avval.'],
      ['Kech qolgan odam o‘tgan natijani qanday o‘zgartirishi mumkin edi?', 'If she had left earlier, she would have caught the train.', 'Third conditional ikkala qismda ham o‘tgan muqobil.']
    ]],
    ['Gap va dalil', [
      ['Suhbatdoshdan ismini so‘rang.', 'What is your name?', 'What is + ot birikmasi.'],
      ['Stolda ikkita kitob borligini ayting.', 'There are two books on the desk.', 'Ko‘plikda there are.'],
      ['Ikki do‘stingizdan yordam so‘rang.', 'Can you help me?', 'Can + ega + asosiy fe’l.'],
      ['Qimmat va qulay ikki tanlovni taqqoslang.', 'This chair is more comfortable, but that one is cheaper.', 'More comfortable va cheaper.'],
      ['Qaysi inson yordam berganini aniqlang.', 'The person who answered the phone helped me.', 'Who bilan birlashtiring.'],
      ['“Where is the office?”ni muloyim bilvosita savolga aylantiring.', 'Could you tell me where the office is?', 'Bilvosita qismda ega avval keladi.'],
      ['“I will finish today,” Mira said. Mazmunini yetkazing.', 'Mira said that she would finish that day.', 'Olmosh, yordamchi fe’l va vaqt kontekstini tekshiring.'],
      ['Kam dalil asosida ehtiyotkor xulosa yozing.', 'Five people answered, so the results suggest a preference, but the sample is too small for a firm conclusion.', 'Da’vo, dalil va cheklov bir-biriga mos bo‘lsin.']
    ]]
  ],
  russian: [
    ['Fe’l va vaqt', [
      ['«Men talabaman» gapini ruscha ayting.', 'Я студент. / Я студентка.', 'Hozirgi zamonda bog‘lama ko‘pincha tushiriladi.'],
      ['«Biz uyda o‘qiymiz» gapini tuzing.', 'Мы читаем дома.', 'Мы bilan читаем.'],
      ['«U kecha ishladi»ni ayol kishiga nisbatan yozing.', 'Она вчера работала.', 'O‘tgan zamonda -ла.'],
      ['«Biz ertaga ishlaymiz» deb jarayonni ayting.', 'Завтра мы будем работать.', 'Будем + infinitiv.'],
      ['Maqolani o‘qiganingizni va tugatganingizni ajrating.', 'Я читал статью утром и прочитал её до конца вечером.', 'Читал jarayon, прочитал natija.'],
      ['«Xatni kechgacha yozib tugataman» deb kelajakdagi natijani ayting.', 'Я напишу письмо к вечеру.', 'Напишу — совершенный вид.'],
      ['Bir vaqtning o‘zida davom etgan ikki ishni ayting.', 'Пока я читал, она готовила ужин.', 'Пока bilan fon voqealarni bog‘lang.'],
      ['Vaqtingiz bo‘lganida nima qilishingizni ayting.', 'Если бы у меня было время, я бы пошёл в музей.', 'Если бы va natijadagi бы.']
    ]],
    ['Ot va kelishik', [
      ['Стол, книга, окно uchun olmosh bering.', 'стол — он, книга — она, окно — оно', 'Jinsga moslang.'],
      ['«Kitoblar maktabda» gapini yozing.', 'Книги в школе.', 'Книги ko‘plik, в школе joy.'],
      ['Ichimlikni muloyim so‘rang.', 'Можно чай, пожалуйста?', 'Можно bilan buyurtma.'],
      ['«Men yangi kitobni o‘qiyapman»ni yozing.', 'Я читаю новую книгу.', 'Sifat va ot obyekt shakliga o‘tadi.'],
      ['«Do‘stimda kalit yo‘q»ni ayting.', 'У друга нет ключа.', 'У друга va нет ключа.'],
      ['«Men o‘qituvchiga xat yozdim»ni ayting.', 'Я написал письмо учителю.', 'Kimga? Учителю.'],
      ['«Men do‘stim bilan ruchka haqida gaplashdim»ni ayting.', 'Я говорил с другом о ручке.', 'Hamroh uchun с другом, mavzu uchun о ручке.'],
      ['«Men gaplashgan odam» birikmasini tuzing.', 'человек, с которым я говорил', 'Который ning kelishigi ergash gapga bog‘liq.']
    ]]
  ],
  python: [
    ['Ma’lumotlarni qayta ishlash', [
      ['x = 7 bo‘lsa, x ga 2 qo‘shib chiqaring.', 'x = 7\nprint(x + 2)', 'Int qiymatlar bilan boshlang.'],
      ['[20, 30, 40] ro‘yxatining ikkinchi elementini oling.', 'values = [20, 30, 40]\nprint(values[1])', 'Indeks 0 dan boshlanadi.'],
      ['Ballni matn fayliga yozing va qayta o‘qing.', 'from pathlib import Path\npath = Path("score.txt")\npath.write_text("80", encoding="utf-8")\nassert int(path.read_text(encoding="utf-8")) == 80', 'Matnni songa qaytaring.'],
      ['JSON matndan 60 yoki katta ballarni tanlang.', 'import json\nscores = json.loads("[59, 60, 80]")\nassert [x for x in scores if x >= 60] == [60, 80]', 'Chegaraning o‘zini tekshiring.'],
      ['Ikki guruhdagi umumiy foydalanuvchilarni toping.', 'left = {"Ali", "Olim"}\nright = {"Olim", "Lola"}\nassert left & right == {"Olim"}', 'Set kesishmasi &.'],
      ['Har o‘quvchiga alohida ball ro‘yxati beradigan sinf yozing.', 'from dataclasses import dataclass, field\n\n@dataclass\nclass Student:\n    name: str\n    scores: list[int] = field(default_factory=list)', 'Factory har instance uchun alohida obyekt yaratadi.'],
      ['Qiymatlarni xotiraga jamlamay, juft ballarni uzating.', 'def even_scores(values):\n    for value in values:\n        if value % 2 == 0:\n            yield value\n\nassert list(even_scores(iter([3, 4, 6]))) == [4, 6]', 'Yield natijani bittadan beradi.'],
      ['SQLite dan tanlangan ism bo‘yicha ballni xavfsiz o‘qing.', 'def get_score(db, name):\n    return db.execute("SELECT score FROM scores WHERE name = ?", (name,)).fetchone()', 'Bitta elementli tuple uchun vergul kerak.']
    ]],
    ['Nazorat, funksiya va test', [
      ['Ball kamida 5 bo‘lsa «o‘tdi» chiqaring.', 'score = 5\nif score >= 5:\n    print("o‘tdi")', 'Chegarada >= ishlating.'],
      ['Kiritilgan matnni songa aylantirib juftligini tekshiring.', 'value = int("14")\nassert value % 2 == 0', 'Qoldiq nol.'],
      ['Xato qiymat uchun ValueError ni ushlang.', 'try:\n    value = int("olma")\nexcept ValueError:\n    value = None', 'Aniq xato turini ushlang.'],
      ['59, 60 va 61 uchun o‘tish funksiyasini tekshiring.', 'def passed(value):\n    return value >= 60\n\nassert not passed(59)\nassert passed(60)\nassert passed(61)', 'Chegara va ikki qo‘shni qiymat.'],
      ['Ro‘yxatni o‘zgartirmay saralaydigan funksiya yozing.', 'def sorted_copy(values):\n    return sorted(values)\n\nvalues = [3, 1]\nassert sorted_copy(values) == [1, 3]\nassert values == [3, 1]', 'Natija va avvalgi holatni tekshiring.'],
      ['Int aylantirish noto‘g‘ri matnda ValueError berishini tekshiring.', 'import unittest\n\nclass ParseTest(unittest.TestCase):\n    def test_invalid(self):\n        with self.assertRaises(ValueError):\n            int("x")', 'TestCase va assertRaises.'],
      ['Takroriy in tekshiruvi uchun set ishlating va natijani tekshiring.', 'def missing(known, requested):\n    index = set(known)\n    return [name for name in requested if name not in index]\n\nassert missing(["Ali"], ["Ali", "Lola"]) == ["Lola"]', 'Set bir marta tuziladi.'],
      ['CSV dan 60 yoki katta ball olgan ismlarni chiqarish integratsiyasini sinang.', 'import csv\nfrom io import StringIO\n\ndef passed_names(text):\n    return [row["name"] for row in csv.DictReader(StringIO(text)) if int(row["score"]) >= 60]\n\nassert passed_names("name,score\\nAli,60\\nLola,59\\n") == ["Ali"]', 'O‘qish, aylantirish va filtrlashni birga tekshiring.']
    ]]
  ]
};
