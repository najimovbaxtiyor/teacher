const dailyKey = 'teacher-daily-v1';
const dayMs = 86_400_000;
const reviewIntervals = [1, 3, 7, 14, 30];
const memoryReviews = new Map();

function readReview(key) {
  try {
    return memoryReviews.get(key) ?? JSON.parse(localStorage.getItem(dailyKey + '/' + key));
  } catch {
    return memoryReviews.get(key);
  }
}

function writeReview(key, record) {
  try {
    localStorage.setItem(dailyKey + '/' + key, JSON.stringify(record));
    memoryReviews.delete(key);
    return true;
  } catch {
    memoryReviews.set(key, record);
    return false;
  }
}

function observeLesson(course, index, correct) {
  const key = lessonKey(course, index);
  const previous = readReview(key);
  if (correct && previous) return;
  const now = Date.now();
  writeReview(key, {
    ...previous, stage: 0, needsWork: !correct,
    due: correct ? now + dayMs : now
  });
}

function reviewPlan(course, now = Date.now()) {
  const due = [], newTopics = [], upcoming = [];
  course.lessons.forEach((_, index) => {
    if (!levelAvailable(course, levelOfLesson(course, index).index)) return;
    const key = lessonKey(course, index);
    const saved = readReview(key);
    const record = saved ?? (completed.has(key) ? {stage: 0, due: 0} : null);
    const topic = {index, key, record};
    if (!record) newTopics.push(topic);
    else if (record.due <= now) due.push(topic);
    else upcoming.push(topic);
  });
  due.sort((left, right) => Number(Boolean(right.record.needsWork)) - Number(Boolean(left.record.needsWork))
    || left.record.due - right.record.due || left.index - right.index);
  upcoming.sort((left, right) => left.record.due - right.record.due);
  return {due, newTopics, upcoming};
}

function scheduleReview(topic, correct, wasRetry, kind, now = Date.now()) {
  const previous = readReview(topic.key) ?? topic.record;
  const clear = correct && !wasRetry;
  const stage = clear ? Math.min((previous?.stage ?? 0) + 1, reviewIntervals.length) : 0;
  const wait = clear ? reviewIntervals[stage - 1] : 1;
  return writeReview(topic.key, {
    stage, needsWork: !clear, due: now + wait * dayMs, last: now, kind
  });
}

function dailyOverview(course) {
  const {due, newTopics, upcoming} = reviewPlan(course);
  const now = new Date();
  const today = now.toDateString();
  const reviewed = course.lessons.filter((_, index) => {
    const last = readReview(lessonKey(course, index))?.last;
    return last && new Date(last).toDateString() === today;
  }).length;
  const next = upcoming[0]?.record.due;
  const nextLabel = next && new Intl.DateTimeFormat('uz', {dateStyle: 'medium', timeStyle: 'short'}).format(next);
  const available = due.length || newTopics.length;
  return `<div class="study-actions" aria-label="Mashq yo‘nalishi">${courseSwitch('daily', course)}</div>
    <section class="lesson-panel daily-panel">
      <h2>${course.name}</h2>
      <dl class="daily-stats"><div><dt>Takrorlash kerak</dt><dd>${due.length}</dd></div><div><dt>Bugun mashq qilindi</dt><dd>${reviewed}</dd></div><div><dt>Yangi mavzu</dt><dd>${newTopics.length}</dd></div></dl>
      <p>${due.length ? 'Avval xatolar va muddati kelgan mavzular chiqadi.' : 'Hozir muddati kelgan mashq yo‘q.'}</p>
      ${nextLabel ? `<p>Navbatdagi takrorlash — ${nextLabel}.</p>` : ''}
      ${available ? `<button class="button" id="daily-start">${due.length ? 'Takrorlashni boshlash' : 'Yangi mavzularni mashq qilish'} →</button>` : `<a class="button secondary" href="#${course.id}">Kurs mundarijasi →</a>`}
    </section>`;
}

function dailyPage(course) {
  return `<article class="lesson"><a class="back" href="#${course.id}">← ${course.name}</a>
    <h1>Bugungi mashq</h1><div class="study-actions"><a class="button secondary" href="#plan">Kunlik o‘quv rejasi →</a><a class="button secondary" href="#platforms/${course.id}">Mashq platformalari →</a></div><div id="daily-body">${dailyOverview(course)}</div></article>`;
}

const reviewKinds = course => course.id === 'python' ? ['write', 'choice'] : ['write', 'choice', 'listen'];

function reviewQuestion(course, item) {
  const lesson = course.lessons[item.index];
  const material = practice[course.id][item.index];
  if (item.kind === 'listen') {
    const wordIndex = ((item.record?.stage ?? 0) + Number(item.retry)) % material.words.length;
    const [word, meaning] = material.words[wordIndex];
    return {prompt: 'Tinglang va eshitgan so‘z yoki iborani yozing.', answer: word,
      explanation: 'O‘zbekcha ma’nosi — ' + meaning + '.', audio: audioSource(course, item.index, wordIndex + 1)};
  }
  if (item.kind === 'write') {
    return {prompt: material.task[0], answer: material.task[1], explanation: lesson.explanation};
  }
  return {prompt: lesson.question, answer: lesson.options[lesson.answer], choices: lesson.options, explanation: lesson.feedback};
}

function reviewMatch(input, answer, course) {
  const normalize = text => {
    const value = text.normalize('NFC').trim();
    return course.id === 'python' ? value : value.toLowerCase().replace(/[’‘ʼ]/gu, "'")
      .replace(/ё/gu, 'е').replace(/[.!?…]+$/u, '').trim().replace(/\s+/gu, ' ');
  };
  return normalize(input) === normalize(answer);
}

function wireDaily(course) {
  const body = app.querySelector('#daily-body');
  const start = body.querySelector('#daily-start');
  start?.addEventListener('click', () => {
    const {due, newTopics} = reviewPlan(course);
    const kinds = reviewKinds(course);
    const topics = (due.length ? due : newTopics).slice(0, 6);
    const queue = topics.map((topic, index) => {
      const candidate = kinds[index % kinds.length];
      const previous = topic.record?.kind;
      const kind = previous === candidate ? kinds[(index + 1) % kinds.length] : candidate;
      return {...topic, kind, retry: false};
    });
    let firstCorrect = 0;
    let answered = 0;
    let storageAvailable = true;

    function showQuestion() {
      if (!queue.length) {
        body.innerHTML = `<section class="lesson-panel daily-panel"><h2>Mashq yakunlandi</h2>
          <p>${topics.length} mavzu mashq qilindi. Birinchi urinishda ${firstCorrect} tasi to‘g‘ri.</p>
          <p>Xato qilingan mavzular bir kundan keyin yana navbatga qaytadi.</p>
          ${storageAvailable ? '' : '<p>Brauzer natijani doimiy saqlay olmadi.</p>'}
          <a class="button" href="#daily/${course.id}" id="daily-overview">Mashqlar ro‘yxatiga qaytish</a></section>`;
        body.querySelector('#daily-overview').addEventListener('click', event => {
          event.preventDefault();
          body.innerHTML = dailyOverview(course);
          wireDaily(course);
          body.querySelector('h2').setAttribute('tabindex', '-1');
          body.querySelector('h2').focus();
        });
        body.querySelector('a').focus();
        return;
      }
      const item = queue.shift();
      const question = reviewQuestion(course, item);
      const lesson = course.lessons[item.index];
      const kind = {write: 'Yozma mashq', choice: 'Javobni tanlash', listen: 'Tinglab yozish'}[item.kind];
      body.innerHTML = `<section class="lesson-panel daily-panel">
        <p class="level">${kind} · ${item.retry ? 'Xato bo‘yicha qayta mashq' : (answered + 1) + ' / ' + topics.length}</p>
        <h2 tabindex="-1">${escapeText(lesson.title)}</h2>
        <form id="daily-question" class="quiz">
          <fieldset><legend>${escapeText(question.prompt)}</legend>
            ${question.audio ? `<audio controls preload="none" src="${question.audio}" aria-label="Mashq audiosi"></audio>` : ''}
            ${question.choices ? question.choices.map((option, index) => `<label><input type="radio" name="reply" value="${index}" required><span>${escapeText(option)}</span></label>`).join('')
              : '<label for="daily-answer">Javobingiz</label><input id="daily-answer" name="reply" autocomplete="off" maxlength="250" required>'}
          </fieldset>
          <button type="submit" class="button">Tekshirish</button>
          <p id="daily-feedback" class="feedback" role="status"></p>
          <div class="study-actions" id="daily-next-row" hidden>
            <button type="button" class="button" id="daily-next">Davom etish →</button>
            <a class="button secondary" href="${lessonUrl(course, item.index)}" target="_blank" rel="noopener">Darsni ochish ↗</a>
          </div>
        </form>
      </section>`;
      body.querySelector('h2').focus();
      const form = body.querySelector('form');
      form.addEventListener('submit', event => {
        event.preventDefault();
        const fieldset = form.querySelector('fieldset');
        if (fieldset.disabled) return;
        const response = new FormData(form).get('reply');
        const correct = question.choices ? question.choices[Number(response)] === question.answer
          : reviewMatch(response, question.answer, course);
        if (!item.retry) {
          answered++;
          if (correct) firstCorrect++;
          else queue.push({...item, retry: true, kind: kinds[(kinds.indexOf(item.kind) + 1) % kinds.length]});
        }
        storageAvailable = scheduleReview(item, correct, item.retry, item.kind) && storageAvailable;
        fieldset.disabled = true;
        fieldset.querySelector('audio')?.pause();
        form.querySelector('[type="submit"]').hidden = true;
        const feedback = form.querySelector('#daily-feedback');
        feedback.dataset.result = correct ? 'correct' : 'incorrect';
        feedback.textContent = (correct ? '✓ To‘g‘ri! ' : 'To‘g‘ri javob — ' + question.answer + '. ') + question.explanation;
        form.querySelector('#daily-next-row').hidden = false;
        form.querySelector('#daily-next').focus();
      });
      form.querySelector('#daily-next').addEventListener('click', showQuestion);
    }
    if (queue.length) showQuestion();
  });
}
