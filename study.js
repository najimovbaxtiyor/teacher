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

const examWeights = [15, 15, 20, 25, 25];

function testPage(course, level) {
  const next = nextActivity(course);
  if (!level) {
    return `<article class="lesson"><a class="back" href="#${course.id}">← ${course.name}</a>
      <h1>Daraja testlari</h1><p>Har bir testdan kamida ${requiredScore} ball olish keyingi darajani ochadi.</p>
      <div class="test-index">${courseLevels(course).map(item => levelAvailable(course, item.index)
        ? `<a class="button secondary" href="${levelUrl(course, item.index)}">${levelTitle(item)} ↗</a>`
        : `<p>${levelTitle(item)} · Yopiq</p>`).join('')}</div></article>`;
  }
  if (!levelAvailable(course, level.index)) {
    return lockedPage(course, level);
  }
  const best = bestScore(course, level.index);
  return `<article class="lesson">
    <a class="back" href="#${course.id}">← ${course.name}</a>
    <p class="level">${levelTitle(level)}</p>
    <h1>Daraja testi</h1>
    <p>5 savol · 100 ball. Dastlab mavzularni eslang, so‘ng bilimni yangi misolda ishlating. O‘tish bali — ${requiredScore}.</p>
    ${best ? `<p>Eng yaxshi natijangiz — ${best} ball · ${stars(best)} ★</p>` : ''}
    <form id="course-test" class="lesson-panel">
      ${examQuestions(course, level).map((lesson, index) => `<fieldset><legend>${index + 1}. ${lesson.question} <small>(${examWeights[index]} ball)</small></legend>
      ${lesson.options.map((option, value) => `<label class="test-option"><input type="radio" name="q${index}" value="${value}" required> ${option}</label>`).join('')}
      <p class="feedback" id="test-feedback-${index}"></p></fieldset>`).join('')}
      <button type="submit" class="button">Natijani ko‘rish</button>
      <p class="feedback" id="test-result" role="status"></p>
      <a id="test-next" href="${next.url}" class="button secondary" hidden>Davom etish →</a>
    </form></article>`;
}

function lockedPage(course, level) {
  const needed = courseLevels(course).find(item => bestScore(course, item.index) < requiredScore);
  return `<article class="lesson"><a class="back" href="#${course.id}">← ${course.name} mundarijasi</a>
    <section class="page-heading"><p class="level">${levelTitle(level)}</p><h1>Daraja yopiq</h1>
    <p>Avval ${needed.index + 1}-daraja testidan kamida ${requiredScore} ball oling.</p>
    <a class="button" href="${levelUrl(course, needed.index)}">${needed.index + 1}-daraja testiga o‘tish →</a></section></article>`;
}

function wireCourseTest(course, level) {
  const form = app.querySelector('#course-test');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    let score = 0;
    examQuestions(course, level).forEach((lesson, index) => {
      const correct = Number(data.get('q' + index)) === lesson.answer;
      score += correct ? examWeights[index] : 0;
      const feedback = app.querySelector('#test-feedback-' + index);
      feedback.dataset.result = correct ? 'correct' : 'incorrect';
      feedback.textContent = correct ? '✓ To‘g‘ri. ' + lesson.feedback : 'To‘g‘ri javob — ' + lesson.options[lesson.answer] + ' · ' + lesson.feedback;
    });
    const passed = score >= requiredScore;
    const stored = saveLevelScore(course, level.index, score);
    const next = courseLevels(course)[level.index + 1];
    const result = app.querySelector('#test-result');
    const link = app.querySelector('#test-next');
    result.dataset.result = passed ? 'correct' : 'incorrect';
    let message = `${score} / 100 ball · ${stars(score)} ★. Eng yaxshi natija — ${bestScore(course, level.index)} ball. `;
    message += passed ? next ? `${next.index + 1}-daraja ochildi.` : 'Kursning oxirgi darajasi topshirildi.' : 'O‘tish uchun kamida 80 ball kerak. Izohlarni o‘qib, yana urinib ko‘ring.';
    if (!stored) message += ' Brauzer natijani saqlay olmadi.';
    result.textContent = message;
    link.hidden = !passed;
    if (passed) {
      link.href = next ? lessonUrl(course, next.start) : '#progress';
      link.textContent = next ? `${next.index + 1}-darajani boshlash →` : 'Natijalarim →';
    }
  });
}

let activeRecognition;
const speechLocales = {english: 'en-US', russian: 'ru-RU', python: 'uz-UZ'};

function speechPanel(course, level) {
  return `<section class="lesson-panel speech-panel">
    <h2>${course.id === 'python' ? 'Atamani ovozli tushuntirish' : 'Ovozdan matnga mashq'}</h2>
    <p>Quyidagi gapni ayting yoki yozing. Tanilgan matnni o‘qib, kerak bo‘lsa tuzating.</p>
    <blockquote lang="${speechLocales[course.id]}">${levelContent[course.id].speech[level.index]}</blockquote>
    <label for="speech-text">Javob matni</label>
    <textarea id="speech-text" rows="2" maxlength="500"></textarea>
    <div class="study-actions">
      <button type="button" class="button secondary" id="speech-start">Mikrofonni yoqish</button>
      <button type="button" class="button" id="speech-check">Matnni solishtirish</button>
    </div>
    <p id="speech-status" class="feedback" role="status"></p>
  </section>`;
}

function wireSpeech(course, level) {
  const api = window.SpeechRecognition || window.webkitSpeechRecognition;
  const button = app.querySelector('#speech-start');
  const input = app.querySelector('#speech-text');
  const status = app.querySelector('#speech-status');
  const normalize = text => text.toLowerCase().normalize('NFC').replace(/ё/gu, 'е').replace(/[^\p{L}\p{N}\s]/gu, '').trim().replace(/\s+/gu, ' ');
  app.querySelector('#speech-check').addEventListener('click', () => {
    const actual = normalize(input.value);
    const expected = normalize(levelContent[course.id].speech[level.index]);
    status.textContent = !actual ? 'Avval gapni ayting yoki yozing.' : actual === expected ? '✓ Gap matni namunaga mos.' : 'Gapni namuna bilan solishtiring va qayta urinib ko‘ring.';
  });
  if (!api) {
    button.disabled = true;
    status.textContent = 'Bu brauzer mikrofon orqali matn tanimaydi. Gapni yozib tekshirishingiz mumkin.';
    return;
  }
  button.addEventListener('click', () => {
    if (activeRecognition) {
      activeRecognition.stop();
      return;
    }
    const recognition = new api();
    recognition.lang = speechLocales[course.id];
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    activeRecognition = recognition;
    button.textContent = 'Tinglashni to‘xtatish';
    status.textContent = 'Gapiring… Mikrofon uchun brauzer ruxsati so‘ralishi mumkin.';
    recognition.onresult = event => {
      input.value = event.results[0][0].transcript;
      status.textContent = 'Matn tanildi. Uni namuna bilan solishtiring.';
    };
    recognition.onerror = event => {
      status.textContent = event.error === 'not-allowed' ? 'Mikrofonga ruxsat berilmadi. Javobni yozishingiz mumkin.' : 'Ovozdan matn olinmadi. Qayta urinib ko‘ring yoki gapni yozing.';
    };
    recognition.onend = () => {
      if (activeRecognition === recognition) activeRecognition = null;
      button.textContent = 'Mikrofonni yoqish';
    };
    try {
      recognition.start();
    } catch {
      activeRecognition = null;
      button.textContent = 'Mikrofonni yoqish';
      status.textContent = 'Mikrofon ishga tushmadi. Javobni yozishingiz mumkin.';
    }
  });
}
