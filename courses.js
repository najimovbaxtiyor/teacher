const courses = [
  {
    id: 'english', name: 'Ingliz tili', mark: 'Aa', level: 'A1 · Boshlang‘ich',
    description: 'Salomlashishdan boshlang va kundalik suhbat uchun kerakli gaplarni tuzing.',
    lessons: [
      {
        title: 'Salomlashish va tanishish',
        explanation: 'Hello — salom. Kun boshida Good morning, xayrlashganda esa Goodbye deb ayting. O‘zingizni tanishtirish uchun My name is … qolipidan foydalaning.',
        example: '— Hello! My name is Ali. What is your name?\n— My name is Sara. Nice to meet you!\n— Nice to meet you, too!',
        question: 'Ertalab salomlashganda qaysi ibora ishlatiladi?',
        options: ['Good night', 'Good morning', 'Goodbye'], answer: 1,
        feedback: 'Good morning — «Xayrli tong» degani.'
      },
      {
        title: 'I, you, he, she va to be',
        explanation: 'I bilan am, he, she va it bilan is ishlatiladi. You, we va they bilan are ishlatiladi. Savol tuzishda am, is yoki are egadan oldinga chiqadi.',
        example: 'I am a student. — Men o‘quvchiman.\nShe is a teacher. — U o‘qituvchi.\nAre you ready? — Tayyormisiz?',
        question: 'Bo‘sh joyga mos so‘zni tanlang. They ___ ready.',
        options: ['am', 'is', 'are'], answer: 2,
        feedback: 'They olmoshi bilan are ishlatiladi.'
      },
      {
        title: 'Kundalik odatlar',
        explanation: 'Present Simple odatlar va takrorlanuvchi ishlar uchun ishlatiladi. I, you, we va they bilan fe’l asosiy shaklda keladi. He, she va it bilan odatda -s qo‘shiladi.',
        example: 'I read every day. — Men har kuni o‘qiyman.\nShe reads every day. — U har kuni o‘qiydi.',
        question: 'Qaysi gapda fe’l to‘g‘ri yozilgan?',
        options: ['He reads every day.', 'He read every day.', 'I reads every day.'], answer: 0,
        feedback: 'He bilan read fe’li reads bo‘ladi.'
      },
      {
        title: 'Savol va inkor gaplar',
        explanation: 'Present Simple savollarida I, you, we, they bilan do, he, she, it bilan does ishlatiladi. Inkor uchun don’t yoki doesn’t ishlatiladi. Do yoki does dan keyin asosiy fe’lga -s qo‘shilmaydi.',
        example: 'Do you like tea? — Choy yoqtirasizmi?\nDoes she like tea? — U choyni yoqtiradimi?\nShe doesn’t like tea. — U choyni yoqtirmaydi.',
        question: 'Qaysi savol to‘g‘ri tuzilgan?',
        options: ['Do she likes tea?', 'Does she like tea?', 'Does she likes tea?'], answer: 1,
        feedback: 'Does dan keyin like asosiy shaklda keladi.'
      }
    ]
  },
  {
    id: 'russian', name: 'Rus tili', mark: 'Яя', level: 'A1 · Boshlang‘ich',
    description: 'Kirill harflarini taning, o‘zingizni tanishtiring va oddiy gaplar tuzing.',
    lessons: [
      {
        title: 'Kirill alifbosiga kirish',
        explanation: 'Rus alifbosida 33 ta harf bor. А, К va М tanish ko‘rinadi va o‘xshash tovushlarni bildiradi. В, Н, Р, С harflari esa mos ravishda v, n, r, s deb o‘qiladi.',
        example: 'мама — mama (ona)\nнос — nos (burun)\nрот — rot (og‘iz)',
        question: 'Kirilldagi Р harfi qanday o‘qiladi?',
        options: ['p', 'v', 'r'], answer: 2,
        feedback: 'Р harfi r tovushini bildiradi.'
      },
      {
        title: 'Salomlashish va tanishish',
        explanation: 'Привет yaqin odamlar bilan, Здравствуйте esa rasmiy yoki hurmatli murojaatda ishlatiladi. Меня зовут … iborasi bilan ismingizni ayting.',
        example: '— Здравствуйте! Как вас зовут?\n— Меня зовут Али.\n— Очень приятно! — Tanishganimdan xursandman!',
        question: '«Mening ismim Ali» qanday aytiladi?',
        options: ['Меня зовут Али.', 'Как вас зовут?', 'До свидания!'], answer: 0,
        feedback: 'Меня зовут iborasidan keyin ismingizni aytasiz.'
      },
      {
        title: 'Kishilik olmoshlari',
        explanation: 'Я — men, ты — sen, он va она — u, мы — biz, вы — siz, они — ular. Вы bir kishiga hurmat bilan yoki bir necha kishiga murojaat qilganda ishlatiladi.',
        example: 'Я студент. — Men talabaman.\nОна учительница. — U o‘qituvchi.\nМы друзья. — Biz do‘stmiz.',
        question: '«Biz do‘stmiz» qaysi gap?',
        options: ['Они друзья.', 'Мы друзья.', 'Вы друзья.'], answer: 1,
        feedback: 'Мы o‘zbekchadagi biz olmoshiga mos keladi.'
      },
      {
        title: 'Otlarning jinsi',
        explanation: 'Rus tilida otlar erkak, ayol yoki o‘rta jinsda bo‘ladi. Undosh bilan tugagan otlar ko‘pincha erkak jinsida, -а yoki -я bilan tugaganlar ko‘pincha ayol jinsida, -о yoki -е bilan tugaganlar esa ko‘pincha o‘rta jinsda bo‘ladi. Bu qoidalarda istisnolar bor.',
        example: 'стол (stol) — он\nкнига (kitob) — она\nокно (deraza) — оно',
        question: 'Окно so‘ziga qaysi olmosh mos keladi?',
        options: ['он', 'она', 'оно'], answer: 2,
        feedback: 'Окно o‘rta jinsdagi ot, shuning uchun оно ishlatiladi.'
      }
    ]
  },
  {
    id: 'python', name: 'Python', mark: '>_', level: 'Dasturlash · Boshlang‘ich',
    description: 'Birinchi kodni o‘qing, qiymatlarni saqlang va kichik dasturlarning qanday ishlashini tushuning.',
    lessons: [
      {
        title: 'Birinchi dastur va print()',
        explanation: 'Python dasturi ko‘rsatmalarni bajaradi. print() qiymatni ekranga chiqaradi. Matnni qo‘shtirnoq ichiga yozing.',
        example: 'print("Salom, dunyo!")\nprint(2 + 3)\n# Birinchi satr matnni, ikkinchi satr 5 ni chiqaradi.',
        question: 'print(4 + 3) nimani chiqaradi?',
        options: ['4 + 3', '7', '43'], answer: 1,
        feedback: 'Python avval 4 + 3 ni hisoblaydi, so‘ng natijani chiqaradi.'
      },
      {
        title: 'O‘zgaruvchilar va turlar',
        explanation: 'O‘zgaruvchi nomiga = belgisi yordamida qiymat biriktiriladi. int butun son, str matn, bool esa True yoki False qiymatlarining turidir.',
        example: 'name = "Ali"\nage = 16\nis_student = True\nprint(name, age)',
        question: 'age = 16 yozuvida age qiymatining turi qanday?',
        options: ['int', 'str', 'bool'], answer: 0,
        feedback: '16 qo‘shtirnoqsiz yozilgan butun son, shuning uchun uning turi int.'
      },
      {
        title: 'if va else shartlari',
        explanation: 'if sharti rost bo‘lsa, uning ichidagi kod bajariladi. Aks holda, else ichidagi kod bajariladi. Har bir blok ichidagi qatorlar bir xil chekinish bilan yoziladi.',
        example: 'score = 8\nif score >= 5:\n    print("O‘tdingiz")\nelse:\n    print("Yana urinib ko‘ring")',
        question: 'score 3 bo‘lsa, dastur nimani chiqaradi?',
        options: ['O‘tdingiz', '3', 'Yana urinib ko‘ring'], answer: 2,
        feedback: '3 >= 5 yolg‘on, shuning uchun else bloki bajariladi.'
      },
      {
        title: 'for sikli va range()',
        explanation: 'for sikli qiymatlar ketma-ketligini bittadan ko‘rib chiqadi. range(3) 0, 1, 2 qiymatlarini beradi. To‘xtash chegarasi ketma-ketlikka kirmaydi.',
        example: 'for number in range(3):\n    print(number)\n# Har biri alohida satrda: 0, 1, 2',
        question: 'range(4) dagi oxirgi qiymat qaysi?',
        options: ['3', '4', '5'], answer: 0,
        feedback: 'range(4) 0 dan boshlanadi va 4 ga yetishdan oldin to‘xtaydi.'
      }
    ]
  }
];
