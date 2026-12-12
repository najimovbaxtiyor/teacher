const readingLists = {
  english: [
    ['Grammar in Use · Cambridge',1,8,'Raymond Murphy va Martin Hewings','Essential (A1–B1) · English Grammar in Use (B1–B2) · Advanced (C1–C2)','To be va sodda zamonlardan perfect, shart gaplar va murakkab uslubgacha.','https://www.cambridgeenglish.org/cmp/in-use-for-teachers/'],
    ['English Vocabulary in Use',1,8,'Cambridge','Elementary · Pre-intermediate and Intermediate · Upper-intermediate · Advanced','Mavzuli so‘zlar, birikmalar va so‘zni tabiiy gapda ishlatish.','https://www.cambridge.es/en/catalogue/grammar-vocabulary-and-pronunciation/vocabulary/english-vocabulary-in-use'],
    ['English File · 4th Edition',1,8,'Oxford University Press','Beginner · Elementary · Pre-intermediate · Intermediate · Intermediate Plus · Upper-intermediate · Advanced · Advanced Plus','Har mavzu bo‘yicha o‘qish, yozish, tinglash va gapirish.','https://elt.oup.com/student/englishfile/'],
    ['English Pronunciation in Use',1,8,'Cambridge','Elementary · Intermediate · Advanced','Tovushlar, so‘z urg‘usi, bog‘langan nutq va intonatsiya.','https://www.cambridgeenglish.org/cmp/in-use-for-teachers/'],
    ['4000 Essential English Words',1,8,'Paul Nation · Compass Publishing','Book 1–6','So‘zni matnda uchratish, ma’nosini eslash va bo‘sh joyni to‘ldirish.','https://www.compasspub.com/'],
    ['English Phrasal Verbs in Use',4,8,'Michael McCarthy va Felicity O’Dell','Intermediate · Advanced','Bir xil fe’lning zarrachaga qarab o‘zgaradigan ma’nolari, dialog va uslub.','https://assets.cambridge.org/97813166/28157/toc/9781316628157_toc.pdf']
  ],
  russian: [
    ['Дорога в Россию',1,6,'В. Е. Антонова va hammualliflar','A1 · A2 · B1 (1- va 2-jild)','Alifbo, kundalik mavzular, kelishik, harakat va bog‘langan nutq.','https://search.rsl.ru/ru/record/01004345336'],
    ['Поехали!',1,7,'С. И. Чернышов va А. В. Чернышова','1.1 · 1.2 · 2.1 · 2.2','Vaziyatli suhbat, qaratqich va yo‘nalish, fe’l turi va fikr bildirish.','https://zlatoust.store/'],
    ['Русский язык в упражнениях',2,7,'С. А. Хавронина va А. И. Широченская','Grammatika mashqlari to‘plami','Kelishik, tuslanish va gap tuzishni izchil mashq qilish.','https://www.litres.ru/search/?q=%D0%A5%D0%B0%D0%B2%D1%80%D0%BE%D0%BD%D0%B8%D0%BD%D0%B0%20%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B8%D0%B9%20%D1%8F%D0%B7%D1%8B%D0%BA%20%D0%B2%20%D1%83%D0%BF%D1%80%D0%B0%D0%B6%D0%BD%D0%B5%D0%BD%D0%B8%D1%8F%D1%85'],
    ['Русский язык. 5 элементов',1,7,'Т. Л. Эсмантова','A1 · A2 · B1','Rasm, vaziyat va dialoglar bilan til ko‘nikmalarini birga mashq qilish.','https://zlatoust.store/'],
    ['Чистая грамматика',5,8,'Е. Р. Ласкарева','B1–C1','O‘xshash grammatik shakllarning ma’no va ishlatilish farqini mashq qilish.','https://www.litres.ru/search/?q=%D0%A7%D0%B8%D1%81%D1%82%D0%B0%D1%8F%20%D0%B3%D1%80%D0%B0%D0%BC%D0%BC%D0%B0%D1%82%D0%B8%D0%BA%D0%B0'],
    ['В мире людей',7,8,'М. Н. Макова va hammualliflar','ТРКИ-2–ТРКИ-3 uchun turkum','Uzunroq matn, fikrni og‘zaki asoslash va yozma javob.','https://www.litres.ru/search/?q=%D0%92%20%D0%BC%D0%B8%D1%80%D0%B5%20%D0%BB%D1%8E%D0%B4%D0%B5%D0%B9']
  ],
  python: [
    ['Python’da dasturlash asoslari',1,5,'Anvar Narzullayev','O‘zbekcha kitob va onlayn darslar','O‘zgaruvchi, shart, sikl, funksiya va obyektlarga o‘zbekcha kirish.','https://akbt.urdu.uz/uz/books/23093','https://python.sariq.dev/'],
    ['Python Crash Course',1,8,'Eric Matthes','3-nashr · asoslar va loyihalar','Sintaksis, test, o‘yin, ma’lumot vizualizatsiyasi va Django loyihalari.','https://nostarch.com/python-crash-course-3rd-edition','https://github.com/ehmatthes/pcc_3e'],
    ['Automate the Boring Stuff with Python',2,8,'Al Sweigart','3-nashr · qo‘shimcha Workbook','Fayl, jadval, hujjat, CSV, JSON va kundalik ishlarni avtomatlashtirish.','https://automatetheboringstuff.com/3e/','https://inventwithpython.com/'],
    ['Think Python',1,8,'Allen B. Downey','3-nashr','Funksiyalar, rekursiya, ma’lumot tuzilmalari, sinflar va hisoblash usullari.','https://allendowney.github.io/ThinkPython/','https://github.com/AllenDowney/ThinkPython'],
    ['Learning Python',3,8,'Mark Lutz','Tilning chuqur ma’lumotnomasi','Obyekt modeli, nomlar doirasi, modul, sinf va istisnolar.','https://learning-python.com/'],
    ['Fluent Python',6,8,'Luciano Ramalho','2-nashr','Python ma’lumot modeli, dekorator, generator va asinxron dasturlash.','https://www.fluentpython.com/','https://github.com/fluentpython/example-code-2e'],
    ['Effective Python',5,8,'Brett Slatkin','Amaliy usullar va idiomalar','Funksiya interfeysi, sinflar, testlash va samaradorlik.','https://effectivepython.com/'],
    ['Grokking Algorithms',5,8,'Aditya Bhargava','2-nashr','Qidiruv, saralash, rekursiya, murakkablik va graflar.','https://www.manning.com/books/grokking-algorithms-second-edition','https://github.com/egonschiele/grokking_algorithms']
  ]
};

const practiceSites = {
  english: [
    ['Duolingo','https://www.duolingo.com/',1,5,'Qisqa mashq','Gap tanlash va tarjimani 10–15 daqiqa takrorlash.'],
    ['British Council LearnEnglish','https://learnenglish.britishcouncil.org/',1,8,'Grammatika va tinglash','Darajangizga mos bitta audio va savollarini ishlang.'],
    ['BBC Learning English','https://www.bbc.co.uk/learningenglish',3,8,'Tinglash','Qisqa lavhani tinglab, uchta iborani yozing.'],
    ['Wordwall','https://wordwall.net/',1,6,'Moslashtirish','Qoidaga mos juftlash yoki so‘z tartibi mashqini tanlang.'],
    ['LyricsTraining','https://lyricstraining.com/',3,8,'Tinglab yozish','Qo‘shiqda tushirib qoldirilgan so‘zlarni eshitib yozing.'],
    ['Quizlet','https://quizlet.com/',1,8,'Lug‘at','So‘z, tarjima va namuna gapdan kartochka tuzing.'],
    ['Busuu','https://www.busuu.com/',1,8,'Suhbat','Mavzu bo‘yicha qisqa suhbat topshirig‘ini bajaring.'],
    ['Test-English','https://test-english.com/',2,8,'Test','O‘qigan grammatik shaklni darajali testda tekshiring.'],
    ['EnglishClub','https://www.englishclub.com/',1,8,'Grammatika va lug‘at','Bitta mavzuni o‘qib, mos viktorinani yeching.'],
    ['YouGlish','https://youglish.com/',2,8,'Talaffuz','Bir iborani uchta videoda eshitib, urg‘usini takrorlang.']
  ],
  russian: [
    ['Институт Пушкина','https://pushkininstitute.ru/',1,8,'Darajali dars va test','Mavzuga mos dars va o‘zini tekshirish topshirig‘ini toping.'],
    ['Russian for Everyone','https://www.russianforeveryone.com/',1,6,'Grammatika va audio','Kelishik yoki tuslanishga mos mashqni yeching.'],
    ['RussianForFree','https://www.russianforfree.com/',1,8,'Dialog va grammatika','Dialogni tinglang, yangi shakl bilan gap tuzing.'],
    ['Learn Russian · RT','https://learnrussian.rt.com/',1,6,'Audio va o‘qish','Tanishuv yoki kundalik mavzudagi matndan asosiy fikrni toping.'],
    ['Duolingo','https://www.duolingo.com/',1,5,'Qisqa mashq','Kirilldagi so‘zlar va sodda gaplarni takrorlang.'],
    ['Memrise','https://www.memrise.com/',1,7,'Lug‘at','Besh iborani ovoz chiqarib ayting va yoddan tekshiring.'],
    ['Busuu','https://www.busuu.com/',1,8,'Suhbat','Suhbatga mos javob bering va fe’l shaklini tekshiring.'],
    ['MasterRussian','https://masterrussian.com/',2,8,'Ma’lumotnoma','Ot, fe’l yoki kelishik shaklini jadvaldan solishtiring.'],
    ['RussianLessons.net','https://www.russianlessons.net/',1,7,'Grammatika','Alifbo yoki grammatik mavzuga mos mashq toping.'],
    ['Loecsen','https://www.loecsen.com/',1,5,'Kundalik ibora','Sayohat iborasini eshiting va vaziyatda takrorlang.']
  ],
  python: [
    ['CodeCombat','https://codecombat.com/',1,4,'Kodli o‘yin','Sikl va shart bilan bitta mustaqil missiyani bajaring.'],
    ['Codédex','https://www.codedex.io/python',1,5,'Kodli mashq','Sintaksis bo‘yicha ketma-ket topshiriq ishlang.'],
    ['CheckiO','https://py.checkio.org/',3,8,'Algoritmik missiya','Bitta masalani yechib, boshqa yondashuv bilan solishtiring.'],
    ['Stepik · Поколение Python','https://stepik.org/course/58852/promo',1,6,'Avtomatik tekshiruv','Ruscha shartni o‘qing va yechimni testdan o‘tkazing.'],
    ['Python Learning Game','https://python.podlevskikh.com/',1,5,'Bosqichli kod mashqi','Amaldagi mavzuga mos bir bosqichni bajaring.'],
    ['Futurecoder','https://futurecoder.io/',1,5,'Interaktiv dars','Kod natijasini taxmin qiling, so‘ng ishga tushiring.'],
    ['W3Schools Python','https://www.w3schools.com/python/',1,7,'Misol va kod muharriri','Funksiya misolini o‘zgartirib, chiqishni tekshiring.'],
    ['Exercism Python','https://exercism.org/tracks/python',2,8,'Masala va test','Yechimga chegaraviy holat qo‘shing.'],
    ['Codewars','https://www.codewars.com/',3,8,'Algoritmik masala','Boshlang‘ich kata yeching, keyin kodni soddalashtiring.'],
    ['CodinGame','https://www.codingame.com/',4,8,'Dasturlash o‘yini','Shart, sikl va ma’lumot tuzilmasini bir vazifada ishlating.'],
    ['HackerRank Python','https://www.hackerrank.com/domains/python',2,8,'Kod masalalari','Mavzuga mos vazifani kirish va chiqish misollari bilan yeching.'],
    ['LeetCode','https://leetcode.com/',6,8,'Algoritm','Yechimning vaqt va xotira xarajatini yozing.'],
    ['Python Tutor','https://pythontutor.com/',1,7,'Kodni vizual kuzatish','Har qadamda o‘zgaruvchining qiymatini oldindan ayting.'],
    ['Mohirdev','https://mohirdev.uz/',1,8,'O‘zbekcha kurs','Mos o‘zbekcha darsni tanlab, amaliy vazifani yozing.'],
    ['Python Sariq','https://python.sariq.dev/',1,6,'O‘zbekcha nazariya va amaliyot','Qoidani o‘qing va o‘z misolingizni kodlang.']
  ]
};

const stagePaths = {
  english: [
    [0,0,'Essential jildidan to be ni o‘qing. Tanishuv uchun uchta gap tuzing.'],
    [1,1,'Elementary jildidan uy va buyumlar mavzusini oling. Xonangizni tasvirlang.'],
    [2,2,'O‘tgan zamondagi suhbatni tinglang, uchta fe’lni yozing.'],
    [3,9,'Urg‘uga e’tibor berib, ikki joyni solishtiradigan gapni ovoz chiqarib ayting.'],
    [0,7,'Present perfect va past simple bo‘yicha qoida o‘qing, aniq vaqtli misol tuzing.'],
    [4,6,'So‘zlarni matnda toping. Rasmiy iltimos va shartli javob yozing.'],
    [5,2,'Intermediate birikmali fe’llardan ikkitasini tanlab, voqeani hikoya qiling.'],
    [0,7,'Advanced jildidan shart va modal shakllarni qaytaring, ehtiyotkor xulosa yozing.']
  ],
  russian: [
    [0,1,'A1 jildidan alifbo va tanishuvni o‘qing. O‘zingizni kirillda tanishtiring.'],
    [1,2,'1.1 yoki 1.2 jilddan joy va harakat dialogini o‘qing. Manzilni ayting.'],
    [2,2,'O‘tgan zamon fe’lini uch xil ega bilan ishlating va kafeda buyurtma bering.'],
    [3,6,'A2 materialidan sifat va obyektni tanlang. Buyum haqida savol-javob yozing.'],
    [4,7,'Fe’lning jarayon va natija shaklini ajrating, qaratqichli ikkita gap tuzing.'],
    [1,0,'2.1 yoki 2.2 jilddan yo‘l so‘rash va iltimosni mashq qiling.'],
    [5,2,'Qisqa matndan ikki voqeani vaqt tartibida ajratib, ruscha qayta ayting.'],
    [5,0,'B2–C1 materialidan mavzu tanlang, shart va qarshi dalil bilan fikr bildiring.']
  ],
  python: [
    [0,0,'Shart va sikl bobini o‘qing. Ballga qarab xabar chiqaradigan dastur yozing.'],
    [1,5,'Ro‘yxat va lug‘at mavzusini o‘qing. Uchta qiymatni yig‘ing va filtrlang.'],
    [2,3,'Fayl va istisno mavzusini o‘qing. Noto‘g‘ri qiymatga test yozing.'],
    [3,7,'Funksiya va ma’lumot tuzilmasini tanlang. JSON dan ballarni o‘qing.'],
    [4,12,'O‘zgaruvchan obyektni tahlil qiling. sorted() bilan sort() ta’sirini kuzating.'],
    [5,7,'Obyekt modeli mavzusini o‘qing. Class va test yozib, chegarani tekshiring.'],
    [6,2,'Samaradorlik mavzusini o‘qing. Generator yoki set bilan yechimni qiyoslang.'],
    [7,11,'Algoritm xarajatini hisoblang, keyin yakuniy SQLite loyihasini test qiling.']
  ]
};

function externalLink(url, label, className = 'source-link') {
  return `<a class="${className}" href="${escapeText(url)}" target="_blank" rel="noopener noreferrer">${escapeText(label)} ↗</a>`;
}

function resourceTabs(course, route) {
  return `<div class="study-actions"><a class="button secondary" href="#books/${course.id}" ${route === 'books' ? 'aria-current="page"' : ''}>Kitoblar</a>
    <a class="button secondary" href="#platforms/${course.id}" ${route === 'platforms' ? 'aria-current="page"' : ''}>Platformalar</a>
    <a class="button secondary" href="#plan">140 daqiqalik reja</a></div>`;
}

function resourcesPage(course, route) {
  const books = readingLists[course.id];
  const sites = practiceSites[course.id];
  const current = courseLevels(course).findLast(level => levelAvailable(course, level.index));
  return `<a class="back" href="#${course.id}">← ${course.name} mundarijasi</a>
    <section class="page-heading ${course.id}"><h1>${route === 'books' ? 'Kitoblar va to‘plamlar' : 'Mashq platformalari'}</h1>
    <p>${course.name} · ${books.length} ta kitob va to‘plam · ${sites.length} ta platforma</p></section>
    <div class="course-switch" aria-label="Yo‘nalish">${courseSwitch(route, course)}</div>
    ${resourceTabs(course, route)}
    <section class="lesson-panel resource-chooser">
      <h2>Darajaga mos reja</h2>
      <label for="resource-level">Teacher darajasi</label>
      <select id="resource-level">${courseLevels(course).map(level => `<option value="${level.index + 1}" ${level.index === current.index ? 'selected' : ''}>${escapeText(levelTitle(level))}</option>`).join('')}</select>
      <p>Teacher darajalari mavzuga qarab moslangan. Kitoblardagi CEFR belgilari nashrga tegishli.</p>
      <div id="resource-recommendation"></div>
    </section>
    <section aria-labelledby="resource-list-title">
      <h2 id="resource-list-title">${route === 'books' ? 'Kitoblar katalogi' : 'Platformalar katalogi'}</h2>
      <label><input id="resource-all" type="checkbox" checked> Barcha darajalarni ko‘rsatish</label>
      <p>${route === 'books' ? 'Havolalar elektron dars, nashriyot yoki kutubxona katalogiga olib boradi.' : 'Ayrim platformalarda kirish, akkaunt yoki pullik tarif talab qilinishi mumkin.'}</p>
      <div id="resource-list" class="book-list"></div>
    </section>
    ${route === 'books' ? `<details class="lesson-panel"><summary>Oldingi darsliklar va mavzu bloklari</summary>${bookOutline(course)}</details>` : ''}`;
}

function wireResources(course, route) {
  const select = app.querySelector('#resource-level');
  const showAll = app.querySelector('#resource-all');
  const recommendations = app.querySelector('#resource-recommendation');
  const list = app.querySelector('#resource-list');
  const books = readingLists[course.id];
  const sites = practiceSites[course.id];
  function renderResources() {
    const level = Number(select.value);
    const [bookIndex, siteIndex, task] = stagePaths[course.id][level - 1];
    const book = books[bookIndex];
    const site = sites[siteIndex];
    const courseLevel = courseLevels(course)[level - 1];
    recommendations.innerHTML = `<p>${escapeText(task)}</p>
      <ul><li>O‘qish · ${externalLink(book[6], book[0])}</li><li>Amaliyot · ${externalLink(site[1], site[0])}</li>
      <li>Teacher · <a class="source-link" href="${levelAvailable(course, courseLevel.index) ? lessonUrl(course, courseLevel.start) : '#' + course.id}">${levelAvailable(course, courseLevel.index) ? 'Darajaning birinchi darsi' : 'Darajalar mundarijasi'} →</a> · <a class="source-link" href="#daily/${course.id}">Bugungi mashq →</a></li></ul>`;
    const fits = (min, max) => showAll.checked || (min <= level && level <= max);
    list.innerHTML = route === 'books'
      ? books.filter(([,min,max]) => fits(min,max)).map(([name,min,max,author,series,topics,url,extra]) => `
        <article class="lesson-panel book-guide">
          <p class="level">${min}–${max}-darajalar</p><h3>${escapeText(name)}</h3><p>${escapeText(author)} · ${escapeText(series)}</p><p>${escapeText(topics)}</p>
          ${externalLink(url,'Kitob yoki katalog')}${extra ? ` · ${externalLink(extra, 'Qo‘shimcha materiallar')}` : ''}
        </article>`).join('')
      : sites.filter(([, ,min,max]) => fits(min,max)).map(([name,url,min,max,kind,action]) => `
        <article class="lesson-panel book-guide">
          <p class="level">${min}–${max}-darajalar · ${escapeText(kind)}</p><h3>${escapeText(name)}</h3><p>${escapeText(action)}</p>
          ${externalLink(url,'Platformani ochish')}
        </article>`).join('');
  }
  select.addEventListener('change', () => {
    showAll.checked = false;
    renderResources();
  });
  showAll.addEventListener('change', renderResources);
  renderResources();
}

const planActivities = [
  ['en-duo','Ingliz tili',15,'Duolingo','https://www.duolingo.com/'],
  ['en-bc','Ingliz tili',25,'British Council','https://learnenglish.britishcouncil.org/'],
  ['ru-free','Rus tili',20,'RussianForFree','https://www.russianforfree.com/'],
  ['ru-duo','Rus tili',20,'Duolingo','https://www.duolingo.com/'],
  ['py-stepik','Python',30,'Stepik','https://stepik.org/course/58852/promo'],
  ['py-game','Python',30,'CodeCombat','https://codecombat.com/','Codédex','https://www.codedex.io/python']
];

const planTotal = planActivities.reduce((total, [, ,minutes]) => total + minutes, 0);
const planTitle = 'Kunlik o‘quv rejasi';

function planStorageKey() {
  const date = new Date();
  return `teacher-study-plan-v1/${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function planPage() {
  return `<article class="lesson"><a class="back" href="#daily">← Bugungi mashq</a><h1>${planTitle}</h1>
    <section class="lesson-panel">
      <h2>Bugun · ${planTotal} daqiqa</h2><p>Mashg‘ulotni bajarganingizdan keyin bandni belgilang. So‘nggi band uchun ikki platformadan birini tanlang.</p>
      <progress id="plan-progress" max="${planTotal}" value="0" aria-label="Bajarilgan daqiqalar"></progress>
      <p id="plan-minutes" role="status"></p>
      <div id="plan-activities">${planActivities.map(([id,course,minutes,name,url,alternative,alternativeUrl]) =>
        `<div class="plan-activity"><label><input type="checkbox" data-plan-id="${id}" aria-label="${escapeText(course + ' · ' + name + ' · ' + minutes + ' daqiqa')}"> <strong>${escapeText(course)} · ${minutes} daqiqa</strong></label>
        <p>${externalLink(url,name)}${alternative ? ` yoki ${externalLink(alternativeUrl,alternative)}` : ''}</p></div>`).join('')}</div>
      <div class="study-actions"><button type="button" id="plan-reset" class="button secondary">Bugungi belgilarni tozalash</button><a href="#daily" class="button">Teacher mashqlariga o‘tish →</a></div>
      <p id="plan-storage-status" role="status"></p>
    </section></article>`;
}

function wirePlan() {
  const boxes = [...app.querySelectorAll('[data-plan-id]')];
  const key = planStorageKey();
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(key));
  } catch {
    saved = null;
  }
  const activity = new Set(Array.isArray(saved) ? saved : []);
  function update() {
    const minutes = planActivities.reduce((sum, [id, ,duration]) => sum + (activity.has(id) ? duration : 0), 0);
    boxes.forEach(box => { box.checked = activity.has(box.dataset.planId); });
    app.querySelector('#plan-progress').value = minutes;
    app.querySelector('#plan-minutes').textContent = `${minutes} / ${planTotal} daqiqa · ${Math.round(minutes * 100 / planTotal)}%`;
    app.querySelector('#plan-reset').disabled = minutes === 0;
  }
  function save() {
    const status = app.querySelector('#plan-storage-status');
    try {
      localStorage.setItem(key, JSON.stringify([...activity]));
      status.textContent = '';
    } catch {
      status.textContent = 'Brauzer belgilarni saqlay olmadi.';
    }
    update();
  }
  boxes.forEach(box => box.addEventListener('change', () => {
    if (box.checked) activity.add(box.dataset.planId);
    else activity.delete(box.dataset.planId);
    save();
  }));
  app.querySelector('#plan-reset').addEventListener('click', () => {
    activity.clear();
    save();
    boxes[0].focus();
  });
  update();
}
