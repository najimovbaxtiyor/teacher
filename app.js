const app = document.querySelector('#app');
const storageKey = 'teacher-completed-v1';
let saved;
try {
  saved = JSON.parse(localStorage.getItem(storageKey));
} catch {
  saved = [];
}
const completed = new Set(Array.isArray(saved) ? saved : []);
const lessonKey = (course, index) => course.id + '/' + (index + 1);
const count = course => course.lessons.filter((_, index) => completed.has(lessonKey(course, index))).length;
const total = courses.reduce((sum, course) => sum + course.lessons.length, 0);
const done = () => courses.reduce((sum, course) => sum + count(course), 0);
const lessonUrl = (course, index) => '#' + lessonKey(course, index);

function completeLesson(course, index) {
  completed.add(lessonKey(course, index));
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved)) saved.forEach(key => completed.add(key));
    localStorage.setItem(storageKey, JSON.stringify([...completed]));
    return true;
  } catch {
    return false;
  }
}

function courseCards() {
  return courses.map(course => `
    <a class="course-card ${course.id}" href="#${course.id}">
      <span class="course-mark" aria-hidden="true">${course.mark}</span>
      <span class="level">1–${courseLevels(course).length}-daraja</span>
      <h3>${course.name}</h3>
      <p>${course.description}</p>
      <span class="card-bottom"><span>${count(course) ? count(course) + ' / ' : ''}${course.lessons.length} dars</span><span class="arrow" aria-hidden="true">↗</span></span>
    </a>`).join('');
}

function home() {
  const next = courses.find(course => {
    const started = count(course) || bestScore(course, 0);
    return started && nextActivity(course).url !== '#' + course.id;
  });
  const action = next ? nextActivity(next).url : '#courses';
  const label = next ? 'O‘qishni davom ettirish' : 'Kurslarni tanlash';
  return `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow"><span></span> O‘QUV MAYDONI</p>
        <h1>Uch yo‘nalish.<br><em>Bir o‘quv maydoni.</em></h1>
        <p class="intro">Ingliz tili, rus tili va Python’ni o‘zbekcha tushuntirishlar, misollar va mashqlar bilan o‘rganing.</p>
        <div class="hero-actions">
          <a href="#journey${next ? '/' + next.id : ''}" class="button">O‘rganish yo‘lini boshlash →</a>
          <a href="${action}" class="button secondary">${label} <span aria-hidden="true">↗</span></a>
          <a class="button secondary" href="#daily">Bugungi mashq →</a>
          <span class="hero-meta">${total} ta dars · ${courseLevels(courses[0]).length} daraja</span>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="art-grid"></div>
        <div class="notebook notebook-blue"><b>Aa</b><span>ENGLISH</span></div>
        <div class="notebook notebook-green"><b>Яя</b><span>РУССКИЙ</span></div>
        <div class="notebook notebook-orange"><b>&gt;_</b><span>PYTHON</span></div>
        <span class="star star-one">✦</span><span class="star star-two">✧</span>
      </div>
    </section>
    <section class="courses-section" aria-labelledby="courses-title">
      <div class="section-row"><h2 id="courses-title">Kurslar</h2><a href="#progress">Natijalarim <span aria-hidden="true">↗</span></a></div>
      <div class="course-grid">${courseCards()}</div>
    </section>`;
}

function coursePage(course) {
  const next = nextActivity(course);
  const plan = curriculum[course.id];
  const units = courseLevels(course).map(level => {
    const {start, end, goal, index} = level;
    const available = levelAvailable(course, index);
    const best = bestScore(course, index);
    const lessons = course.lessons.slice(start, end).map((lesson, offset) => {
      const lessonIndex = start + offset;
      const label = `<span>${String(lessonIndex + 1).padStart(2, '0')}</span><strong>${lesson.title}</strong><span>${completed.has(lessonKey(course, lessonIndex)) ? '✓ Bajarildi' : available ? '→' : 'Yopiq'}</span>`;
      return `<li>${available ? `<a href="${lessonUrl(course, lessonIndex)}">${label}</a>` : `<div class="locked-lesson">${label}</div>`}</li>`;
    }).join('');
    const progress = course.lessons.slice(start, end).filter((_, offset) => completed.has(lessonKey(course, start + offset))).length;
    return `<details class="unit" ${available ? 'open' : ''}>
      <summary><strong>${levelTitle(level)}</strong><span>${available ? `${progress} / ${end - start} dars · ${best} ball · ${stars(best)} ★` : 'Yopiq'}</span></summary>
      <p>${goal}</p><ol>${lessons}</ol>
      ${available ? `<a class="button secondary level-test" href="${levelUrl(course, index)}">Daraja testi →</a>` : `<p class="level-test">Avval oldingi daraja testidan ${requiredScore} ball oling.</p>`}
    </details>`;
  }).join('');
  return `<a class="back" href="#courses">← Barcha kurslar</a>
    <section class="page-heading ${course.id}"><span class="course-mark" aria-hidden="true">${course.mark}</span><p class="level">1–${courseLevels(course).length}-daraja</p>
    <h1>${course.name}</h1><p>${course.description}</p>
    <p>${plan.units.length} daraja · ${course.lessons.length} dars · ${count(course)} ta bajarildi</p>
    <a class="button" href="${next.url}">${next.label} <span aria-hidden="true">↗</span></a></section>
    <div class="study-actions"><a class="button" href="#journey/${course.id}">O‘rganish yo‘li →</a><a class="button secondary" href="#daily/${course.id}">Bugungi mashq</a><a class="button secondary" href="#vocabulary/${course.id}">Lug‘at</a><a class="button secondary" href="#test/${course.id}">Daraja testlari</a><a class="button secondary" href="#topics/${course.id}">Mavzuli mashqlar</a><a class="button secondary" href="#books/${course.id}">Kitoblar</a><a class="button secondary" href="#platforms/${course.id}">Platformalar</a></div>
    <section class="lesson-list"><h2>Kurs mundarijasi</h2><p>Har bir test 100 ballik. Kamida 80 ball keyingi darajani ochadi. 80 ball — 1 ★, 85–99 ball — 2 ★, 100 ball — 3 ★.</p>${units}</section>
    <section class="lesson-panel course-project"><h2>Oraliq amaliyot</h2>
      <p>${plan.project[0]}</p>
      <details><summary>Namuna javob</summary><pre><code id="project-example"></code></pre></details>
    </section>
    ${finalChallenge(course)}
    <section class="lesson-panel course-project"><h2>Qo‘shimcha manbalar</h2>
      <p>Qo‘shimcha o‘qish va qoidalarni tekshirish uchun.</p>
      <ul class="source-list">${[[...plan.source, 'Qoida va qo‘shimcha mashqlar.'], ...levelContent[course.id].sources].map(([name, url, purpose]) => `<li><a class="source-link" href="${url}" target="_blank" rel="noopener noreferrer">${name} ↗</a><p>${purpose}</p></li>`).join('')}</ul>
    </section>`;
}

function lessonPage(course, index) {
  const lesson = course.lessons[index];
  const key = lessonKey(course, index);
  const plan = curriculum[course.id];
  const unit = levelOfLesson(course, index);
  const note = plan.notes[index];
  return `<article class="lesson">
    <a class="back" href="#${course.id}">← ${course.name} darslari</a>
    <p class="level">${course.name} · ${index + 1} / ${course.lessons.length}-dars</p>
    <h1>${lesson.title}</h1>
    <section class="lesson-panel"><p class="lesson-unit">${levelTitle(unit)}</p><h2>Tushuntirish</h2><p>${lesson.explanation}</p>${note ? `<p class="lesson-note">${note}</p>` : ''}
    <h2>Misol</h2><pre><code id="example"></code></pre>${audioPanel(course, index)}</section>
    ${studyPanel(course, index)}
    ${index === unit.end - 1 ? speechPanel(course, unit) : ''}
    <form class="lesson-panel quiz" id="quiz">
      <h2>Dars testi</h2>
      <fieldset><legend>${lesson.question}</legend>
      ${lesson.options.map((option, value) => `<label><input name="answer" type="radio" value="${value}" required> <span>${option}</span></label>`).join('')}
      </fieldset>
      <button class="button" type="submit">Tekshirish</button>
      <p id="feedback" class="feedback" role="status">${completed.has(key) ? '✓ Bu dars bajarilgan.' : ''}</p>
    </form>
    <div class="lesson-navigation">
      ${index > 0 ? `<a href="${lessonUrl(course, index - 1)}">← Oldingi dars</a>` : '<span></span>'}
      <a href="${index + 1 < unit.end ? lessonUrl(course, index + 1) : levelUrl(course, unit.index)}">${index + 1 < unit.end ? 'Keyingi dars' : 'Daraja testi'} →</a>
    </div></article>`;
}

function progressPage() {
  return `<a class="back" href="#home">← Bosh sahifa</a>
    <section class="page-heading"><h1>Natijalarim</h1><p>${total} darsdan ${done()} tasi bajarildi.</p></section>
    <div class="progress-grid">${courses.map(course => {
      const next = nextActivity(course);
      const results = courseLevels(course).map(level => bestScore(course, level.index));
      return `<section class="course-card ${course.id}">
        <span class="course-mark" aria-hidden="true">${course.mark}</span><h2>${course.name}</h2>
        <p>${count(course)} / ${course.lessons.length} dars<br>${results.reduce((sum, score) => sum + score, 0)} / ${results.length * 100} ball · ${results.reduce((sum, score) => sum + stars(score), 0)} ★</p>
        <progress aria-label="${course.name} bo‘yicha bajarilgan darslar" value="${count(course)}" max="${course.lessons.length}"></progress>
        <a href="${next.url}">${next.label} →</a>
      </section>`;
    }).join('')}</div>`;
}

function render() {
  const route = location.hash.slice(1) || 'home';
  const [id, number, testNumber] = route.split('/');
  if (activeRecognition) {
    const recognition = activeRecognition;
    activeRecognition = null;
    recognition.abort();
  }
  studyAudio.pause();
  window.speechSynthesis?.cancel();
  const studyRoute = ['vocabulary', 'test', 'topics', 'books', 'platforms', 'daily', 'journey'].includes(id);
  const course = courses.find(item => item.id === (studyRoute ? number : id)) || (['vocabulary', 'daily', 'journey'].includes(id) ? courses[0] : undefined);
  const index = Number(number) - 1;
  const lesson = course && Number.isInteger(index) && course.lessons[index];
  for (const link of document.querySelectorAll('[data-nav]')) {
    const active = link.dataset.nav === (['vocabulary', 'daily', 'journey'].includes(id) ? id : course ? 'courses' : route);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (id === 'journey') {
    const missionIndex = Number(testNumber) - 1;
    const mission = course.lessons[missionIndex];
    app.innerHTML = mission ? journeyMission(course, missionIndex) : journeyPage(course);
    if (mission) wireJourneyMission(course, missionIndex);
  } else if (id === 'daily') {
    app.innerHTML = dailyPage(course);
    wireDaily(course);
  } else if (id === 'vocabulary') {
    app.innerHTML = vocabularyPage(course);
    wireVocabulary(course);
  } else if ((id === 'books' || id === 'platforms') && course) {
    app.innerHTML = resourcesPage(course, id);
    wireResources(course, id);
  } else if (id === 'plan') {
    app.innerHTML = planPage();
    wirePlan();
  } else if (id === 'topics' && course) {
    app.innerHTML = topicsPage(course);
  } else if (id === 'test' && course) {
    const level = courseLevels(course)[Number(testNumber) - 1];
    app.innerHTML = testPage(course, level);
    if (level) wireCourseTest(course, level);
  } else if (lesson) {
    const level = levelOfLesson(course, index);
    if (!levelAvailable(course, level.index)) {
      app.innerHTML = lockedPage(course, level);
      document.title = 'Daraja yopiq — Teacher';
      return;
    }
    app.innerHTML = lessonPage(course, index);
    app.querySelector('#example').textContent = lesson.example;
    wireStudy(course, index);
    if (app.querySelector('.speech-panel')) wireSpeech(course, level);
    app.querySelector('#quiz').addEventListener('submit', event => {
      event.preventDefault();
      const correct = Number(new FormData(event.currentTarget).get('answer')) === lesson.answer;
      const feedback = app.querySelector('#feedback');
      feedback.dataset.result = correct ? 'correct' : 'incorrect';
      observeLesson(course, index, correct);
      let message = (correct ? '✓ To‘g‘ri! ' : 'Javob mos kelmadi. ') + lesson.feedback;
      if (correct && !completeLesson(course, index)) message += ' Brauzer natijani saqlay olmadi.';
      feedback.textContent = message;
    });
  } else if (course) {
    app.innerHTML = coursePage(course);
    app.querySelector('#project-example').textContent = curriculum[course.id].project[1];
  } else if (route === 'progress') {
    app.innerHTML = progressPage();
  } else if (route === 'courses') {
    app.innerHTML = `<a class="back" href="#home">← Bosh sahifa</a><section class="page-heading"><h1>Kurslar</h1><p>O‘rganmoqchi bo‘lgan yo‘nalishingizni tanlang.</p></section><div class="course-grid">${courseCards()}</div>`;
  } else {
    app.innerHTML = home();
  }
  document.title = (id === 'journey' ? 'O‘rganish yo‘li' : id === 'plan' ? planTitle : id === 'books' ? 'Kitoblar' : id === 'platforms' ? 'Platformalar' : id === 'daily' ? 'Bugungi mashq' : id === 'vocabulary' ? 'Lug‘at' : id === 'test' && course ? course.name + ' testi' : lesson?.title || course?.name || (route === 'progress' ? 'Natijalar' : route === 'courses' ? 'Kurslar' : 'O‘quv maydoni')) + ' — Teacher';
}

window.addEventListener('hashchange', () => {
  render();
  window.scrollTo(0, 0);
  app.setAttribute('tabindex', '-1');
  app.focus({ preventScroll: true });
});
render();
