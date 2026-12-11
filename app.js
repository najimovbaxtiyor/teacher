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
const firstOpen = course => course.lessons.findIndex((_, index) => !completed.has(lessonKey(course, index)));

function courseCards() {
  return courses.map(course => `
    <a class="course-card ${course.id}" href="#${course.id}">
      <span class="course-mark" aria-hidden="true">${course.mark}</span>
      <span class="level">${course.level}</span>
      <h3>${course.name}</h3>
      <p>${course.description}</p>
      <span class="card-bottom"><span>${count(course) ? count(course) + ' / ' : ''}${course.lessons.length} dars</span><span class="arrow" aria-hidden="true">↗</span></span>
    </a>`).join('');
}

function home() {
  const next = courses.find(course => firstOpen(course) >= 0);
  const action = done() && next ? lessonUrl(next, firstOpen(next)) : next ? '#courses' : '#progress';
  const label = done() && next ? 'O‘qishni davom ettirish' : next ? 'Kurslarni tanlash' : 'Natijalarni ko‘rish';
  return `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow"><span></span> O‘QUV MAYDONI</p>
        <h1>Uch yo‘nalish.<br><em>Bir o‘quv maydoni.</em></h1>
        <p class="intro">Ingliz tili, rus tili va Python’ni o‘zbekcha tushuntirishlar, misollar va mashqlar bilan o‘rganing.</p>
        <div class="hero-actions">
          <a href="${action}" class="button">${label} <span aria-hidden="true">↗</span></a>
          <span class="hero-meta">${total} ta boshlang‘ich dars</span>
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
  const next = firstOpen(course);
  const plan = curriculum[course.id];
  let start = 0;
  const units = plan.units.map(([title, end, goal], unit) => {
    const lessons = course.lessons.slice(start, end).map((lesson, offset) => {
      const index = start + offset;
      return `<li><a href="${lessonUrl(course, index)}"><span>${String(index + 1).padStart(2, '0')}</span><strong>${lesson.title}</strong><span>${completed.has(lessonKey(course, index)) ? '✓ Bajarildi' : '→'}</span></a></li>`;
    }).join('');
    const progress = course.lessons.slice(start, end).filter((_, offset) => completed.has(lessonKey(course, start + offset))).length;
    const size = end - start;
    start = end;
    return `<details class="unit" ${unit === 0 || (next >= end - size && next < end) ? 'open' : ''}>
      <summary><strong>${title}</strong><span>${progress} / ${size} dars</span></summary>
      <p>${goal}</p><ol>${lessons}</ol>
    </details>`;
  }).join('');
  return `<a class="back" href="#courses">← Barcha kurslar</a>
    <section class="page-heading ${course.id}"><span class="course-mark" aria-hidden="true">${course.mark}</span><p class="level">${course.level}</p>
    <h1>${course.name}</h1><p>${course.description}</p>
    <p>${plan.units.length} modul · ${course.lessons.length} dars · ${count(course)} ta bajarildi</p>
    <a class="button" href="${lessonUrl(course, Math.max(0, next))}">${next < 0 ? 'Qayta ko‘rish' : count(course) ? 'Davom ettirish' : 'Birinchi darsni boshlash'} <span aria-hidden="true">↗</span></a></section>
    <div class="study-actions"><a class="button secondary" href="#vocabulary/${course.id}">Lug‘at</a><a class="button secondary" href="#test/${course.id}">Yakuniy test</a></div>
    <section class="lesson-list"><h2>Kurs mundarijasi</h2>${units}</section>
    <section class="lesson-panel course-project"><h2>Yakuniy amaliyot</h2>
      <p>${plan.project[0]}</p>
      <details><summary>Namuna javob</summary><pre><code id="project-example"></code></pre></details>
    </section>
    <section class="lesson-panel course-project"><h2>Manba</h2>
      <p>Qo‘shimcha o‘qish va qoidalarni tekshirish uchun.</p>
      <a class="source-link" href="${plan.source[1]}" target="_blank" rel="noopener noreferrer">${plan.source[0]} ↗</a>
    </section>`;
}

function lessonPage(course, index) {
  const lesson = course.lessons[index];
  const key = lessonKey(course, index);
  const plan = curriculum[course.id];
  const unit = plan.units.find(([, end]) => index < end);
  const note = plan.notes[index];
  return `<article class="lesson">
    <a class="back" href="#${course.id}">← ${course.name} darslari</a>
    <p class="level">${course.name} · ${index + 1} / ${course.lessons.length}-dars</p>
    <h1>${lesson.title}</h1>
    <section class="lesson-panel"><p class="lesson-unit">${unit[0]}</p><h2>Tushuntirish</h2><p>${lesson.explanation}</p>${note ? `<p class="lesson-note">${note}</p>` : ''}
    <h2>Misol</h2><pre><code id="example"></code></pre>${audioPanel(course, index)}</section>
    ${studyPanel(course, index)}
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
      <a href="${index + 1 < course.lessons.length ? lessonUrl(course, index + 1) : '#progress'}">${index + 1 < course.lessons.length ? 'Keyingi dars' : 'Natijalar'} →</a>
    </div></article>`;
}

function progressPage() {
  return `<a class="back" href="#home">← Bosh sahifa</a>
    <section class="page-heading"><h1>Natijalarim</h1><p>${total} darsdan ${done()} tasi bajarildi.</p></section>
    <div class="progress-grid">${courses.map(course => {
      const next = firstOpen(course);
      return `<section class="course-card ${course.id}">
        <span class="course-mark" aria-hidden="true">${course.mark}</span><h2>${course.name}</h2>
        <p>${count(course)} / ${course.lessons.length} dars</p>
        <progress aria-label="${course.name} bo‘yicha bajarilgan darslar" value="${count(course)}" max="${course.lessons.length}"></progress>
        <a href="${next < 0 ? '#' + course.id : lessonUrl(course, next)}">${next < 0 ? 'Darslarni ko‘rish' : count(course) ? 'Davom ettirish' : 'Boshlash'} →</a>
      </section>`;
    }).join('')}</div>`;
}

function render() {
  const route = location.hash.slice(1) || 'home';
  const [id, number] = route.split('/');
  studyAudio.pause();
  const studyRoute = id === 'vocabulary' || id === 'test';
  const course = courses.find(item => item.id === (studyRoute ? number : id)) || (id === 'vocabulary' ? courses[0] : undefined);
  const index = Number(number) - 1;
  const lesson = course && Number.isInteger(index) && course.lessons[index];
  for (const link of document.querySelectorAll('[data-nav]')) {
    const active = link.dataset.nav === (id === 'vocabulary' ? 'vocabulary' : course ? 'courses' : route);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (id === 'vocabulary') {
    app.innerHTML = vocabularyPage(course);
    wireVocabulary(course);
  } else if (id === 'test' && course) {
    app.innerHTML = testPage(course);
    wireCourseTest(course);
  } else if (lesson) {
    app.innerHTML = lessonPage(course, index);
    app.querySelector('#example').textContent = lesson.example;
    wireStudy(course, index);
    app.querySelector('#quiz').addEventListener('submit', event => {
      event.preventDefault();
      const correct = Number(new FormData(event.currentTarget).get('answer')) === lesson.answer;
      const feedback = app.querySelector('#feedback');
      feedback.dataset.result = correct ? 'correct' : 'incorrect';
      let message = correct ? '✓ To‘g‘ri! ' + lesson.feedback : 'Javob mos kelmadi. Yana urinib ko‘ring.';
      if (correct) {
        completed.add(lessonKey(course, index));
        try {
          localStorage.setItem(storageKey, JSON.stringify([...completed]));
        } catch {
          message += ' Brauzer natijani saqlay olmadi.';
        }
      }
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
  document.title = (id === 'vocabulary' ? 'Lug‘at' : id === 'test' && course ? course.name + ' testi' : lesson?.title || course?.name || (route === 'progress' ? 'Natijalar' : route === 'courses' ? 'Kurslar' : 'O‘quv maydoni')) + ' — Teacher';
}

window.addEventListener('hashchange', () => {
  render();
  window.scrollTo(0, 0);
  app.setAttribute('tabindex', '-1');
  app.focus({ preventScroll: true });
});
render();
