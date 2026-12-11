const studyAudio = new Audio();

function studyPanel(course, index) {
  const material = practice[course.id][index];
  return `
    <section class="lesson-panel study-panel">
      <h2>Qadam-baqadam</h2>
      <div class="study-steps" id="study-steps" aria-label="Tushuntirish qadamlari">
        ${material.steps.map((_, step) => `<button type="button" data-step="${step}" aria-label="${step + 1}-qadam" aria-pressed="${step === 0}">${step + 1}</button>`).join('')}
      </div>
      <div class="step-display" id="step-display" aria-live="polite"></div>
      <div class="study-actions"><button type="button" class="button secondary" id="previous-step">← Oldingi</button><button type="button" class="button" id="next-step">Keyingi →</button></div>
    </section>
    <section class="lesson-panel">
      <h2>${course.id === 'python' ? 'Atamalar' : 'Dars lug‘ati'}</h2>
      <dl class="lesson-words">${material.words.map(([word, meaning]) => `<div><dt lang="${voiceLanguage[course.id]}">${word}</dt><dd>${meaning}</dd></div>`).join('')}</dl>
      <a class="back compact" href="#vocabulary/${course.id}">Barcha ${course.id === 'python' ? 'atamalar' : 'so‘zlar'} va talaffuz →</a>
    </section>
    <section class="lesson-panel">
      <h2>Topshiriq</h2>
      <form id="written-task">
        <label for="written-answer">${material.task[0]}</label>
        <div class="study-actions"><input id="written-answer" required maxlength="150" autocomplete="off"><button type="submit" class="button">Tekshirish</button></div>
        <p class="feedback" role="status" id="written-feedback"></p>
      </form>
      <details><summary>Topshiriq javobini ko‘rish</summary><p>${material.task[1]}</p></details>
    </section>
    <section class="lesson-panel">
      <h2>Savol-javob</h2>
      <details><summary>${material.review[0]}</summary><p>${material.review[1]}</p></details>
    </section>`;
}

const voiceLanguage = {english: 'en', russian: 'ru', python: 'uz'};
const voiceTitle = {english: 'Inglizcha', russian: 'Ruscha', python: 'O‘zbekcha'};

function audioPanel(course, index) {
  return `
    <div class="lesson-audio">
      <h3>Ovozli tushuntirish</h3>
      <p>${voiceTitle[course.id]} audio</p>
      <audio controls preload="none" aria-label="${voiceTitle[course.id]} ovozli tushuntirish" src="audio/${course.id}-${index + 1}.mp3"></audio>
      <details><summary>Audio matni</summary><p lang="${voiceLanguage[course.id]}">${practice[course.id][index].audio}</p></details>
    </div>`;
}

function wireStudy(course, index) {
  const material = practice[course.id][index];
  const display = app.querySelector('#step-display');
  const previous = app.querySelector('#previous-step');
  const next = app.querySelector('#next-step');
  const markers = [...app.querySelectorAll('[data-step]')];
  let step = 0;
  const show = value => {
    step = value;
    const [example, explanation] = material.steps[step];
    const card = document.createElement('div');
    card.className = 'step-card';
    const code = document.createElement('strong');
    code.textContent = example;
    const detail = document.createElement('p');
    detail.textContent = explanation;
    card.append(code, detail);
    display.replaceChildren(card);
    markers.forEach((marker, index) => marker.setAttribute('aria-pressed', String(step === index)));
    previous.disabled = step === 0;
    next.disabled = step === markers.length - 1;
  };
  markers.forEach((marker, index) => marker.addEventListener('click', () => show(index)));
  previous.addEventListener('click', () => show(step - 1));
  next.addEventListener('click', () => show(step + 1));
  show(0);
  const normalize = text => text.normalize('NFC').trim().toLowerCase().replace(/[.!?]+$/u, '').replace(/\s+/gu, ' ');
  app.querySelector('#written-task').addEventListener('submit', event => {
    event.preventDefault();
    const actual = app.querySelector('#written-answer').value;
    const correct = normalize(actual) === normalize(material.task[1]);
    const feedback = app.querySelector('#written-feedback');
    feedback.dataset.result = correct ? 'correct' : 'incorrect';
    feedback.textContent = correct ? '✓ To‘g‘ri!' : 'Yana urinib ko‘ring yoki javobni ochib solishtiring.';
  });
}

function vocabularyPage(course) {
  return `
    <a class="back" href="#${course.id}">← ${course.name}</a>
    <section class="page-heading ${course.id}"><h1>Lug‘at</h1><p>${course.name} darslaridagi so‘zlar va atamalar.</p></section>
    <div class="course-switch" aria-label="Lug‘at yo‘nalishi">${courses.map(item => `<a class="button secondary" href="#vocabulary/${item.id}" ${course === item ? 'aria-current="page"' : ''}>${item.name}</a>`).join('')}</div>
    <section class="lesson-panel vocabulary">
      <label for="word-search">So‘z yoki tarjimani qidiring</label>
      <input id="word-search" type="search" autocomplete="off" placeholder="Masalan, salom">
      <p id="word-status" role="status"></p>
      <ul id="word-list"></ul>
    </section>`;
}

function wireVocabulary(course) {
  const search = app.querySelector('#word-search');
  const list = app.querySelector('#word-list');
  const words = practice[course.id].flatMap(({words}, lesson) => words.map(([word, meaning], index) => ({word, meaning, lesson, index})));
  function filter() {
    const query = search.value.trim().toLowerCase().replace(/[’‘ʼ]/gu, "'");
    const found = words.filter(({word, meaning}) => (word + ' ' + meaning).toLowerCase().replace(/[’‘ʼ]/gu, "'").includes(query));
    list.innerHTML = found.map(({word, meaning, lesson, index}) => `<li><div><strong lang="${voiceLanguage[course.id]}">${word}</strong><span>${meaning}</span></div><a href="${lessonUrl(course, lesson)}">${lesson + 1}-dars</a><button type="button" class="button secondary" data-audio="${lesson + 1}-${index + 1}" aria-label="${word}: talaffuzni tinglash">Tinglash</button></li>`).join('');
    app.querySelector('#word-status').textContent = found.length ? found.length + ' ta yozuv' : 'Bu qidiruv bo‘yicha so‘z topilmadi.';
  }
  search.addEventListener('input', filter);
  list.addEventListener('click', event => {
    const button = event.target.closest('[data-audio]');
    if (!button) return;
    const source = 'audio/' + course.id + '-' + button.dataset.audio + '.mp3';
    studyAudio.src = source;
    studyAudio.play().catch(error => {
      if (error.name !== 'AbortError') app.querySelector('#word-status').textContent = 'Audio yuklanmadi. Qayta urinib ko‘ring.';
    });
  });
  filter();
}

function testPage(course) {
  return `<article class="lesson">
    <a class="back" href="#${course.id}">← ${course.name}</a>
    <h1>${course.name} yakuniy testi</h1><p>Har bir darsdan bittadan savol. Yakunda ball va javob izohlarini ko‘rasiz.</p>
    <form id="course-test" class="lesson-panel">
      ${course.lessons.map((lesson, index) => `<fieldset><legend>${index + 1}. ${lesson.question}</legend>
      ${lesson.options.map((option, value) => `<label class="test-option"><input type="radio" name="q${index}" value="${value}" required> ${option}</label>`).join('')}
      <p class="feedback" id="test-feedback-${index}"></p></fieldset>`).join('')}
      <button type="submit" class="button">Natijani ko‘rish</button>
      <p class="feedback" id="test-result" role="status"></p>
    </form></article>`;
}

function wireCourseTest(course) {
  app.querySelector('#course-test').addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    let score = 0;
    course.lessons.forEach((lesson, index) => {
      const correct = Number(data.get('q' + index)) === lesson.answer;
      score += Number(correct);
      const feedback = app.querySelector('#test-feedback-' + index);
      feedback.dataset.result = correct ? 'correct' : 'incorrect';
      feedback.textContent = correct ? '✓ To‘g‘ri. ' + lesson.feedback : 'To‘g‘ri javob — ' + lesson.options[lesson.answer] + ' · ' + lesson.feedback;
    });
    app.querySelector('#test-result').textContent = 'Natija — ' + score + ' / ' + course.lessons.length + ' to‘g‘ri javob.';
  });
}
