const journeyPrefix = 'teacher-journey-v1/';
const journeyMemory = new Map();
const journeyXP = 20;

const orderChallenges = {
  english: [
    ['«Mening ismim Ali» deb ayting.', 'My name is Ali.', ['My', 'name', 'is', 'Ali.']],
    ['«Stolda ikkita olma bor» deb ayting.', 'There are two apples on the table.', ['There are', 'two apples', 'on', 'the table.']],
    ['«Kecha do‘stimnikiga bordim» deb ayting.', 'I visited my friend yesterday.', ['I', 'visited', 'my friend', 'yesterday.']],
    ['«Charchagan edim, shuning uchun uyda qoldim» deb ayting.', 'I was tired, so I stayed home.', ['I was', 'tired,', 'so I', 'stayed home.']],
    ['«Men yetib kelganimda u ovqat tayyorlayotgan edi» deb ayting.', 'She was cooking when I arrived.', ['She was', 'cooking', 'when', 'I arrived.']],
    ['«Agar yomg‘ir yog‘sa, uyda qolamiz» deb ayting.', 'If it rains, we will stay home.', ['If it rains,', 'we', 'will stay', 'home.']],
    ['«Men kelganimda film boshlanib bo‘lgan edi» deb ayting.', 'When I arrived, the film had started.', ['When I arrived,', 'the film', 'had', 'started.']],
    ['«Natijalar talab oshishi mumkinligini ko‘rsatmoqda» deb ayting.', 'The results suggest that demand may rise.', ['The results', 'suggest that', 'demand', 'may rise.']]
  ],
  russian: [
    ['«Mening ismim Ali» deb ayting.', 'Меня зовут Али.', ['Меня', 'зовут', 'Али.']],
    ['«Biz maktabda kitob o‘qiyapmiz» deb ayting.', 'Мы читаем книгу в школе.', ['Мы', 'читаем', 'книгу', 'в школе.']],
    ['«Iltimos, choy bersangiz» deb ayting.', 'Можно чай, пожалуйста?', ['Можно', 'чай,', 'пожалуйста?']],
    ['«Men yangi kitobni o‘qiyapman» deb ayting.', 'Я читаю новую книгу.', ['Я', 'читаю', 'новую', 'книгу.']],
    ['«Menda vaqt yo‘q» deb ayting.', 'У меня нет времени.', ['У меня', 'нет', 'времени.']],
    ['«Men ertaga singlimga qo‘ng‘iroq qilaman» deb ayting.', 'Я позвоню сестре завтра.', ['Я', 'позвоню', 'сестре', 'завтра.']],
    ['«Men o‘qiyotganimda u ovqat tayyorlardi» deb ayting.', 'Пока я читал, она готовила ужин.', ['Пока я', 'читал,', 'она готовила', 'ужин.']],
    ['«Vaqtim bo‘lganida muzeyga borardim» deb ayting.', 'Если бы у меня было время, я бы пошёл в музей.', ['Если бы', 'у меня было время,', 'я бы пошёл', 'в музей.']]
  ],
  python: [
    ['1, 2 va 3 ni ketma-ket chiqaradigan kodni yig‘ing.', 'Sikl o‘zgaruvchisi ichkarida ishlatiladi.', ['for n in range(1, 4):', '    print(n)']],
    ['Ballni matndan songa aylantiring, keyin 1 qo‘shib chiqaring.', 'Avval int bilan aylantiring, keyin hisoblang.', ['text = "7"', 'score = int(text)', 'print(score + 1)']],
    ['Funksiyani e’lon qiling, qiymat qaytaring, so‘ng chaqiring.', 'return funksiya blokida, chaqiruv blok tashqarisida.', ['def double(number):', '    return number * 2', 'print(double(3))']],
    ['JSON matndan ballni chiqaradigan kodni yig‘ing.', 'Modulni import qiling, matnni obyektga aylantiring, kalitni o‘qing.', ['import json', 'data = json.loads(\'{"score": 80}\')', 'print(data["score"])']],
    ['Ikki to‘plamning umumiy qiymatlarini hisoblab chiqaring.', 'To‘plamlarni oldin aniqlang, so‘ng natijani hisoblang va chiqaring.', ['left, right = {1, 2}, {2, 3}', 'shared = left & right', 'print(shared)']],
    ['Counter sinfini yozing va yangi obyektning qiymatini chiqaring.', 'Instance atributi __init__ ichiga yoziladi.', ['class Counter:', '    def __init__(self):', '        self.value = 0', 'print(Counter().value)']],
    ['Kvadratlar generatorini yozing va birinchi qiymatni oling.', 'Sikl generator ichida, yield esa sikl ichida.', ['def squares(n):', '    for value in range(n):', '        yield value * value', 'print(next(squares(3)))']],
    ['Xotiradagi SQLite ulanishida bitta so‘rov bajarib natijani chiqaring.', 'So‘rov bajarilishidan oldin sqlite3 import qilinadi va ulanish yaratiladi.', ['import sqlite3', 'connection = sqlite3.connect(":memory:")', 'row = connection.execute("SELECT ?", (80,)).fetchone()', 'print(row[0])']]
  ]
};

function journeyRecord(key) {
  if (journeyMemory.has(key)) return journeyMemory.get(key);
  try {
    return JSON.parse(localStorage.getItem(journeyPrefix + key));
  } catch {
    return null;
  }
}

function writeJourney(key, result) {
  try {
    localStorage.setItem(journeyPrefix + key, JSON.stringify(result));
    journeyMemory.delete(key);
    return true;
  } catch {
    journeyMemory.set(key, result);
    return false;
  }
}

function journeyFinish(course, index) {
  const key = lessonKey(course, index);
  const day = journeyDay();
  const prior = journeyRecord(key);
  const activitySaved = writeJourney('activity/' + day, {day});
  const recordSaved = prior ? !journeyMemory.has(key) : writeJourney(key, {day});
  const lessonSaved = completeLesson(course, index);
  return {points: prior ? 0 : journeyXP, saved: activitySaved && recordSaved && lessonSaved};
}

function journeyDay(date = new Date()) {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function journeyStats() {
  let finished = 0;
  for (const course of courses) {
    course.lessons.forEach((_, index) => {
      const result = journeyRecord(lessonKey(course, index));
      if (!result?.day) return;
      finished++;
    });
  }
  const date = new Date();
  if (!journeyRecord('activity/' + journeyDay(date))) date.setDate(date.getDate() - 1);
  let streak = 0;
  while (journeyRecord('activity/' + journeyDay(date))) {
    streak++;
    date.setDate(date.getDate() - 1);
  }
  return {points: finished * journeyXP, streak};
}

const journeyUrl = (course, index) => '#journey/' + course.id + '/' + (index + 1);

function journeyPage(course) {
  const {points, streak} = journeyStats();
  const levels = courseLevels(course);
  const current = levels.findLast(level => levelAvailable(course, level.index));
  return `<section class="page-heading ${course.id} journey-heading">
    <div><p class="level">${escapeText(course.name)}</p><h1>O‘rganish yo‘li</h1><p>Topshiriqlarni bajaring, xatolarni tuzating va daraja testiga o‘ting.</p></div>
    <dl class="journey-stats"><div><dt>Mashq ballari</dt><dd>${points} XP</dd></div><div><dt>Ketma-ketlik</dt><dd>${streak} kun</dd></div></dl></section>
    <div class="course-switch" aria-label="O‘quv yo‘nalishi">${courseSwitch('journey', course)}</div>
    <div class="study-actions"><a class="button secondary" href="#daily/${course.id}">Bugungi takrorlash</a><a class="button secondary" href="#${course.id}">Barcha darslar</a></div>
    <div class="journey-levels">${levels.map(level => {
      const open = levelAvailable(course, level.index);
      const lessons = course.lessons.slice(level.start, level.end);
      const done = lessons.filter((_, i) => journeyRecord(lessonKey(course, level.start + i))).length;
      const next = lessons.findIndex((_, i) => !journeyRecord(lessonKey(course, level.start + i)));
      return `<details class="unit journey-unit" ${level.index === current.index ? 'open' : ''}>
        <summary><strong>${escapeText(levelTitle(level))}</strong> <span>${open ? done + ' / ' + lessons.length + ' mashg‘ulot' : 'Yopiq'}</span></summary>
        <p>${escapeText(level.goal)}</p>
        <ol>${lessons.map((lesson, i) => {
          const label = `<span class="journey-node" aria-hidden="true">${journeyRecord(lessonKey(course, level.start + i)) ? '✓' : i + 1}</span><strong>${escapeText(lesson.title)}</strong>`;
          return open ? `<li><a href="${journeyUrl(course, level.start + i)}" class="${i === next ? 'journey-current' : ''}">${label}${i === next ? '<small>Navbatdagi mashg‘ulot</small>' : ''}</a></li>` : `<li><div class="journey-locked">${label}</div></li>`;
        }).join('')}</ol>
        ${open ? `<a class="button secondary level-test" href="${levelUrl(course, level.index)}">Daraja testi →</a>` : '<p class="level-test">Avval oldingi daraja testidan 80 ball oling.</p>'}
      </details>`;
    }).join('')}</div>`;
}

function mixExercise(items) {
  const mixed = [...items];
  for (let i = mixed.length - 1; i > 0; i--) {
    const at = Math.floor(Math.random() * (i + 1));
    [mixed[i], mixed[at]] = [mixed[at], mixed[i]];
  }
  if (mixed.length > 1 && mixed.every((item, i) => item === items[i])) mixed.push(mixed.shift());
  return mixed;
}

function journeyQuestions(course, index) {
  const lesson = course.lessons[index];
  const level = levelOfLesson(course, index);
  const material = practice[course.id][index];
  const base = kind => ({...reviewQuestion(course, {index, kind, retry: false}), kind});
  const seenMeanings = new Set();
  const seenWords = new Set();
  const pairs = material.words.filter(([word, meaning]) => {
    if (seenMeanings.has(meaning) || seenWords.has(word)) return false;
    seenMeanings.add(meaning);
    seenWords.add(word);
    return true;
  }).slice(0, 3);
  const questions = [base('choice'), {kind: 'pairs', prompt: 'Har bir so‘z yoki atamani ma’nosi bilan juftlang.', pairs,
    explanation: pairs.map(([word, meaning]) => word + ' — ' + meaning).join(' · ')}, base('write')];
  if (index === level.end - 1) {
    const [prompt, explanation, parts] = orderChallenges[course.id][level.index];
    questions.push({kind: 'order', prompt, explanation, parts});
  } else if (course.id === 'python') {
    questions[2].example = lesson.example;
  } else {
    questions.push(base('listen'));
  }
  return questions;
}

function journeyMission(course, index) {
  const level = levelOfLesson(course, index);
  if (!levelAvailable(course, level.index)) return lockedPage(course, level);
  return `<article class="lesson journey-mission"><a class="back" href="#journey/${course.id}">← O‘rganish yo‘li</a>
    <p class="level">${escapeText(levelTitle(level))}</p><h1>${escapeText(course.lessons[index].title)}</h1>
    <div id="journey-session"></div>
  </article>`;
}

function wireJourneyMission(course, index) {
  const session = app.querySelector('#journey-session');
  if (!session) return;
  const original = journeyQuestions(course, index);
  const queue = original.map(question => ({question, retry: false}));
  let answered = 0;
  let firstCorrect = 0;
  function show() {
    if (!queue.length) {
      const reward = journeyFinish(course, index);
      observeLesson(course, index, true);
      const level = levelOfLesson(course, index);
      const next = index + 1 < level.end ? journeyUrl(course, index + 1) : levelUrl(course, level.index);
      session.innerHTML = `<section class="lesson-panel journey-result"><h2>Mashg‘ulot tugadi</h2>
        <p class="journey-reward">${reward.points ? '+' + reward.points + ' XP' : 'Qayta mashq bajarildi'}</p>
        <p>Birinchi urinishda ${firstCorrect} / ${original.length} to‘g‘ri.</p>
        ${reward.saved ? '' : '<p>Brauzer ballarni doimiy saqlay olmadi.</p>'}
        <div class="study-actions"><a class="button" href="${next}">${index + 1 < level.end ? 'Keyingi mashg‘ulot' : 'Daraja testi'} →</a><a class="button secondary" href="#journey/${course.id}">O‘rganish yo‘li</a></div></section>`;
      session.querySelector('a').focus();
      return;
    }
    const entry = queue.shift();
    const {question, retry} = entry;
    const description = {choice:'Javob tanlash', write:'Yozma mashq', listen:'Tinglab yozish', pairs:'Juftlash', order:course.id === 'python' ? 'Kodni tartiblash' : 'Gap tuzish'}[question.kind];
    const choices = question.choices && mixExercise(question.choices);
    session.innerHTML = `<p class="journey-progress-label">${answered} / ${original.length} mashq${retry ? ' · Xatoni qayta mashq qilish' : ''}</p>
      <progress aria-label="Mashg‘ulot natijasi" max="${original.length}" value="${answered}"></progress>
      <section class="lesson-panel journey-question"><p class="level">${description}</p>
        <form id="journey-form" class="quiz">
        <fieldset><legend tabindex="-1">${escapeText(question.prompt)}</legend>
          ${question.audio ? `<audio controls preload="none" aria-label="Mashq audiosi" src="${question.audio}"></audio>` : ''}
          ${question.example ? `<details><summary>Darsdagi misol</summary><pre><code>${escapeText(question.example)}</code></pre></details>` : ''}
          ${choices ? choices.map((option, i) => `<label><input type="radio" name="reply" value="${i}" required><span>${escapeText(option)}</span></label>`).join('') : ''}
          ${['write','listen'].includes(question.kind) ? '<label class="journey-answer-label" for="journey-answer">Javobingiz</label><input id="journey-answer" name="reply" autocomplete="off" maxlength="250" required>' : ''}
          <div id="journey-interaction"></div>
        </fieldset>
        <button class="button" type="submit">Tekshirish</button>
        <p class="feedback" id="journey-feedback" role="status"></p>
        <button type="button" class="button" id="journey-next" hidden>Davom etish →</button>
        </form></section>`;
    const form = session.querySelector('form');
    const submit = form.querySelector('[type=submit]');
    const interaction = form.querySelector('#journey-interaction');
    const readAnswer = question.parts ? wireOrder(interaction, question.parts, submit)
      : question.pairs ? wirePairs(interaction, question.pairs, submit)
      : () => {
        const input = new FormData(form).get('reply');
        return choices ? choices[Number(input)] === question.answer : reviewMatch(input ?? '', question.answer, course);
      };
    form.querySelector('legend').focus();
    form.addEventListener('submit', event => {
      event.preventDefault();
      const fieldset = form.querySelector('fieldset');
      if (fieldset.disabled || submit.disabled) return;
      const correct = readAnswer();
      if (!retry) {
        answered++;
        if (correct) firstCorrect++;
      }
      if (!correct) {
        observeLesson(course, index, false);
        queue.push({question, retry: true});
      }
      fieldset.disabled = true;
      fieldset.querySelector('audio')?.pause();
      submit.hidden = true;
      const feedback = form.querySelector('#journey-feedback');
      const solved = question.parts?.join(course.id === 'python' ? '\n' : ' ') ?? question.answer;
      feedback.dataset.result = correct ? 'correct' : 'incorrect';
      feedback.textContent = (correct ? '✓ To‘g‘ri! ' : solved ? 'To‘g‘ri javob — ' + solved + '\n' : 'To‘g‘ri juftliklar — ') + question.explanation;
      const nextButton = form.querySelector('#journey-next');
      nextButton.hidden = false;
      nextButton.focus();
    });
    form.querySelector('#journey-next').addEventListener('click', show);
  }
  show();
}

function wireOrder(container, parts, submit) {
  const available = mixExercise(parts.map((_, i) => i));
  const selected = [];
  function renderOrder(focus) {
    const chips = (items, list) => items.map(index => `<button type="button" class="button secondary journey-chip" data-chip="${index}" data-list="${list}">${escapeText(parts[index])}</button>`).join('');
    container.innerHTML = `<div class="journey-order" aria-label="Javob tartibi">${chips(selected, 'answer')}</div>
      <div class="journey-order" aria-label="Tanlanadigan bo‘laklar">${chips(available.filter(i => !selected.includes(i)), 'bank')}</div>
      <p class="journey-hint">Bo‘lakni bosib qo‘shing yoki javobdan olib tashlang.</p>`;
    submit.disabled = selected.length !== parts.length;
    if (focus !== undefined) container.querySelector(`[data-chip="${focus}"]`)?.focus();
  }
  container.addEventListener('click', event => {
    const chip = event.target.closest('[data-chip]');
    if (!chip) return;
    const index = Number(chip.dataset.chip);
    if (chip.dataset.list === 'answer') selected.splice(selected.indexOf(index), 1);
    else selected.push(index);
    renderOrder(index);
  });
  renderOrder();
  return () => selected.every((index, position) => parts[index] === parts[position]);
}

function wirePairs(container, pairs, submit) {
  const choices = mixExercise(pairs.map((_, index) => index));
  const selected = new Map();
  let active = null;
  function renderPairs(focus) {
    container.innerHTML = `<div class="journey-pairs">
      <div aria-label="So‘zlar">${pairs.map(([word], index) => `<button type="button" class="button secondary journey-chip" data-word="${index}" aria-pressed="${active === index}">${escapeText(word)}${selected.has(index) ? ' · ' + (index + 1) : ''}</button>`).join('')}</div>
      <div aria-label="Ma’nolar">${choices.map(index => {
        const owner = [...selected].find(([, value]) => value === index)?.[0];
        return `<button type="button" class="button secondary journey-chip" data-meaning="${index}" ${active === null ? 'disabled' : ''}>${escapeText(pairs[index][1])}${owner === undefined ? '' : ' · ' + (owner + 1)}</button>`;
      }).join('')}</div></div><p class="journey-hint">So‘zni tanlang, keyin ma’nosini bosing. Juftlarga bir xil raqam qo‘yiladi.</p>`;
    submit.disabled = selected.size !== pairs.length;
    if (focus) container.querySelector(focus)?.focus();
  }
  container.addEventListener('click', event => {
    const word = event.target.closest('[data-word]');
    if (word) {
      active = Number(word.dataset.word);
      renderPairs('[data-meaning]');
      return;
    }
    const meaning = event.target.closest('[data-meaning]');
    if (!meaning || active === null) return;
    const index = Number(meaning.dataset.meaning);
    const owner = [...selected].find(([, value]) => value === index)?.[0];
    if (owner !== undefined) selected.delete(owner);
    selected.set(active, index);
    active = null;
    renderPairs('[data-word]');
  });
  renderPairs();
  return () => pairs.every((_, index) => selected.get(index) === index);
}
