const practice = {
  english: [
    {
      words: [['Hello', 'Salom'], ['Good morning', 'Xayrli tong'], ['My name is …', 'Mening ismim …'], ['Nice to meet you', 'Tanishganimdan xursandman']],
      steps: [['Hello!', 'Suhbatni salomlashishdan boshlang.'], ['My name is Ali.', 'Ismingizni ayting. Ali o‘rniga o‘z ismingizni qo‘ying.'], ['Nice to meet you!', 'Tanishganingizdan xursand ekaningizni bildiring.']],
      task: ['«Mening ismim Ali» gapini inglizcha yozing.', 'My name is Ali'],
      review: ['Ism so‘rash uchun nima deymiz?', 'What is your name? Norasmiy suhbatda What’s your name? ham ishlatiladi.'],
      audio: 'Start with hello. To introduce yourself, say: My name is Ali. To ask someone’s name, say: What is your name? When you meet someone, say: Nice to meet you.'
    },
    {
      words: [['I am', 'Men …man'], ['She is', 'U …'], ['They are', 'Ular …'], ['ready', 'tayyor']],
      steps: [['I + am', 'I bilan am ishlatiladi.'], ['She + is', 'He, she va it bilan is ishlatiladi.'], ['They + are', 'You, we va they bilan are ishlatiladi.']],
      task: ['I ___ a student. Bo‘sh joyni to‘ldiring.', 'am'],
      review: ['«Are you ready?» gapida are nega boshida?', 'To be bilan savol tuzganda am, is yoki are egadan oldinga chiqadi.'],
      audio: 'Use am with I, is with he, she and it, and are with you, we and they. To ask a question, put the verb first. You are ready becomes: Are you ready?'
    },
    {
      words: [['read', 'o‘qimoq'], ['every day', 'har kuni'], ['usually', 'odatda'], ['work', 'ishlamoq']],
      steps: [['I read.', 'I bilan fe’lning asosiy shaklini yozing.'], ['She reads.', 'She bilan read ga -s qo‘shing.'], ['She reads every day.', 'Every day odat qanchalik tez-tez takrorlanishini bildiradi.']],
      task: ['She ___ every day. «O‘qiydi» ma’nosida bo‘sh joyni to‘ldiring.', 'reads'],
      review: ['They bilan read ga -s qo‘shiladimi?', 'They read deb yoziladi. Bu misolda -s faqat he, she yoki it bilan qo‘shiladi.'],
      audio: 'Use the present simple for habits. I read every day. With he, she or it, the verb usually ends in S. She reads every day.'
    },
    {
      words: [['Do you …?', 'Siz … qilasizmi?'], ['Does she …?', 'U … qiladimi?'], ['don’t', 'do not qisqartmasi'], ['doesn’t', 'does not qisqartmasi']],
      steps: [['She likes tea.', 'Oddiy gapda she bilan likes ishlatiladi.'], ['Does she like tea?', 'Savol boshiga does kelganda fe’l like shakliga qaytadi.'], ['She doesn’t like tea.', 'Inkor uchun doesn’t ishlating.']],
      task: ['___ he like tea? Bo‘sh joyni to‘ldiring.', 'does'],
      review: ['Does bilan likes yozish kerakmi?', 'Does o‘zi he, she yoki it shaklini bildiradi. Undan keyin like yoziladi.'],
      audio: 'Use do or does to ask a question. Does she like tea? After does, use like. To make it negative, say: She does not like tea.'
    }
  ],
  russian: [
    {
      words: [['мама', 'ona'], ['нос', 'burun'], ['рот', 'og‘iz'], ['кот', 'erkak mushuk']],
      steps: [['Н → n', 'Н harfi n deb o‘qiladi.'], ['О → o', 'Н va О bilan «но» hosil bo‘ladi.'], ['НО + С → нос', 'С harfi s deb o‘qiladi. «Нос» — burun.']],
      task: ['«Burun» so‘zini kirillda yozing.', 'нос'],
      review: ['Kirilldagi В qanday o‘qiladi?', 'В harfi odatda v tovushini bildiradi. Masalan, вода — voda.'],
      audio: 'Буква эн обозначает звук н. Буква эс обозначает звук с. Вместе с буквой о получается слово нос. Другие примеры: мама, рот, кот.'
    },
    {
      words: [['Привет', 'Salom'], ['Здравствуйте', 'Assalomu alaykum'], ['Меня зовут …', 'Mening ismim …'], ['До свидания', 'Xayr']],
      steps: [['Здравствуйте!', 'Notanish odam bilan hurmatli salomlashuv.'], ['Как вас зовут?', 'Suhbatdoshingizning ismini so‘rang.'], ['Меня зовут Али.', 'Ismingizni ayting.']],
      task: ['«Mening ismim Ali» gapini ruscha yozing.', 'Меня зовут Али'],
      review: ['Do‘stingiz bilan qanday salomlashasiz?', 'Привет — yaqin odamlar bilan salomlashishning oddiy usuli.'],
      audio: 'Вежливое приветствие: здравствуйте. Чтобы узнать имя, спросите: Как вас зовут? Чтобы представиться, скажите: Меня зовут Али.'
    },
    {
      words: [['я', 'men'], ['мы', 'biz'], ['вы', 'siz'], ['они', 'ular']],
      steps: [['Я', 'O‘zingiz haqingizda gapirganda «я» ishlating.'], ['Мы', 'O‘zingiz va boshqalarni birga nazarda tutganda «мы» ishlating.'], ['Вы', 'Bir necha odamga yoki bir kishiga hurmat bilan murojaat qiling.']],
      task: ['«Biz» olmoshini ruscha yozing.', 'мы'],
      review: ['Ты va вы orasida qanday farq bor?', 'Ты yaqin bir kishiga aytiladi. Вы bir necha kishiga yoki bir kishiga hurmat bilan aytiladi.'],
      audio: 'Я говорю о себе. Мы говорим о себе и других вместе. Ты — обращение к одному близкому человеку. Вы — вежливое обращение или обращение к нескольким людям.'
    },
    {
      words: [['стол', 'stol, erkak jinsi'], ['книга', 'kitob, ayol jinsi'], ['окно', 'deraza, o‘rta jins'], ['море', 'dengiz, o‘rta jins']],
      steps: [['стол → он', 'Undosh bilan tugagan stol so‘zi erkak jinsida.'], ['книга → она', '-а bilan tugagan kniga so‘zi ayol jinsida.'], ['окно → оно', '-о bilan tugagan okno so‘zi o‘rta jinsda.']],
      task: ['Книга so‘zi uchun mos ruscha olmoshni yozing.', 'она'],
      review: ['-а bilan tugagan hamma otlar ayol jinsidami?', 'Odatda shunday. Папа erkak jinsidagi istisno.'],
      audio: 'Стол — мужской род, он. Книга — женский род, она. Окно — средний род, оно. По окончанию слова часто можно определить его род.'
    }
  ],
  python: [
    {
      words: [['print()', 'qiymatni ekranga chiqarish'], ['str', 'matn turi'], ['+', 'sonlarni qo‘shish operatori'], ['#', 'izoh belgisi']],
      steps: [['print(2 + 3)', 'Python qavs ichidagi ifodani o‘qiydi.'], ['2 + 3 → 5', 'Ifoda hisoblanib, 5 hosil bo‘ladi.'], ['5', 'print funksiyasi natijani ekranga chiqaradi.']],
      task: ['print(10 - 4) natijasini yozing.', '6'],
      review: ['print("2 + 3") qanday qiymat chiqaradi?', 'Qo‘shtirnoq ichidagi 2 + 3 matn sifatida ekranga aynan yoziladi.'],
      audio: 'Print funksiyasi qiymatni ekranga chiqaradi. Ikki va uch qo‘shilsa, besh hosil bo‘ladi. Qo‘shtirnoq ichidagi ifoda matn sifatida chiqariladi.'
    },
    {
      words: [['variable', 'o‘zgaruvchi'], ['int', 'butun son'], ['str', 'matn'], ['bool', 'mantiqiy qiymat']],
      steps: [['age = 16', 'age nomiga 16 qiymati biriktiriladi.'], ['age = 17', 'Shu nomga yangi qiymat biriktiramiz.'], ['print(age) → 17', 'Python eng oxirgi biriktirilgan qiymatni oladi.']],
      task: ['"16" qo‘shtirnoq ichida yozilsa, uning Python turini yozing.', 'str'],
      review: ['age = 16 da tenglik belgisi nimani bildiradi?', 'Bitta = qiymat biriktiradi. Ikki tenglik belgisi, ==, qiymatlarni solishtiradi.'],
      audio: 'O‘zgaruvchi qiymatni nom orqali ishlatishga yordam beradi. Avval yoshga o‘n olti qiymatini, keyin o‘n yettini biriktiramiz. Ekranga oxirgi qiymat, o‘n yetti chiqadi.'
    },
    {
      words: [['if', 'agar'], ['else', 'aks holda'], ['>=', 'katta yoki teng'], ['indentation', 'qator boshidagi chekinish']],
      steps: [['score = 3', 'score qiymatini uch deb olamiz.'], ['3 >= 5 → False', 'Uch beshdan kichik, shart yolg‘on.'], ['else → Yana urinib ko‘ring', 'Python else blokidagi kodni bajaradi.']],
      task: ['7 >= 5 ifodasi True yoki False qiymatidan qaysi birini beradi?', 'True'],
      review: ['Chekinish nega kerak?', 'Chekinish qaysi qatorlar if yoki else blokiga tegishli ekanini ko‘rsatadi.'],
      audio: 'Agar shart rost bo‘lsa, if bloki bajariladi. Aks holda, else bloki ishlaydi. Uch beshdan kichik, shuning uchun bu misolda else bloki bajariladi.'
    },
    {
      words: [['for', 'sikl kalit so‘zi'], ['range()', 'sonlar ketma-ketligi'], ['iteration', 'siklning bir aylanishi'], ['stop', 'to‘xtash chegarasi']],
      steps: [['range(3)', 'Ketma-ketlik 0 dan boshlanadi, 3 undan tashqarida qoladi.'], ['number = 0 → 1 → 2', 'Har safar number navbatdagi qiymatni oladi.'], ['0, 1, 2', 'print har bir qiymatni alohida satrda chiqaradi.']],
      task: ['range(5) oxirgi qiymatini yozing.', '4'],
      review: ['range(1, 4) qaysi sonlarni beradi?', '1, 2, 3. Boshlanish qiymati kiradi, to‘xtash chegarasi kirmaydi.'],
      audio: 'Sikl bir ishni takrorlashga yordam beradi. Bu misolda qiymatlar nol, bir va ikki bo‘ladi. Uch to‘xtash chegarasi bo‘lgani uchun ketma-ketlikka kirmaydi.'
    }
  ]
};
