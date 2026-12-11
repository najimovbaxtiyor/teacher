const finalChallenges = {
  english: ['Kutubxona jadvalini o‘zgartirish bo‘yicha 100–150 so‘zli taklif yozing. Muammoni ayting, bitta dalil va cheklov keltiring, muqobilni solishtiring va rasmiy iltimos bilan yakunlang.',
    'The library closes at five, but several students have classes until six. In our small survey, six of eight students said that they had missed study time last week. This suggests that a later closing time may help, although the sample is limited. If the library stayed open until seven on two evenings, students could test the new schedule without increasing costs every day. Could you consider a two-week trial and share the results?',
    ['Dalil va shaxsiy fikr alohida ko‘rinsin.', 'Bitta ehtiyotkor ibora va bitta shartli gap ishlating.', 'Natijani o‘lchash uchun qanday ma’lumot kerakligini ayting.']],
  russian: ['Shahar muzeyiga borishni rejalashtiring. Yo‘lni tushuntiring, kechagi voqeani ayting, bitta muqobil rejani taqqoslang va suhbatdoshingizdan fikr so‘rang.',
    'Вчера мы ездили в центр, но музей уже закрылся. Завтра я позвоню сотруднику, которому мы писали. Идите прямо до светофора, затем поверните направо. Если бы у нас было больше времени, мы бы пошли пешком. Хотя автобус быстрее, прогулка мне нравится больше. Что вы думаете?',
    ['Куда? va где? shakllarini ajrating.', 'Bir tugallangan ish va bir davomiy ish keltiring.', 'Если бы yoki хотя bilan murakkab gap qo‘shing.']],
  python: ['CSV matndan o‘quvchi va ballni o‘qing. Ball 0–100 oralig‘ida bo‘lishini tekshiring. Yaroqli ballarni SQLite ga parametr bilan yozing va 60 dan boshlab o‘tganlarni tartiblab qaytaring. Kamida bitta chegaraviy test yozing.',
    `import csv
import sqlite3
from contextlib import closing
from io import StringIO

def passing_names(text):
    with closing(sqlite3.connect(":memory:")) as db:
        db.execute("CREATE TABLE scores (name TEXT, score INTEGER)")
        for row in csv.DictReader(StringIO(text)):
            name = row["name"].strip()
            score = int(row["score"])
            if not name or not 0 <= score <= 100:
                raise ValueError("Invalid row")
            db.execute("INSERT INTO scores VALUES (?, ?)", (name, score))
        return [name for (name,) in db.execute(
            "SELECT name FROM scores WHERE score >= ? ORDER BY name", (60,)
        )]

assert passing_names("name,score\\nAli,60\\nLola,59\\n") == ["Ali"]
assert passing_names("name,score\\n") == []`,
    ['Qiymatni SQL ga parametr sifatida yuboring.', '59 va 60, bo‘sh jadval, hamda yaroqsiz ballni sinang.', 'O‘qish, tekshirish va hisobotni mustaqil tushuntira oling.']]
};

function booksPage(course) {
  return `<a class="back" href="#${course.id}">← ${course.name} mundarijasi</a>
    <section class="page-heading ${course.id}"><h1>Kitoblar mundarijasi</h1>
      <p>Besh darslikning mavzu bloklari va ularning Teacher darajalariga qanday qo‘shilgani. Kitobning bo‘limlarini asl manbadan ochib ko‘rishingiz mumkin.</p></section>
    <div class="course-switch" aria-label="Kitoblar yo‘nalishi">${courseSwitch('books', course)}</div>
    <div class="book-list">${bookGuides[course.id].map(([title, author, url, span, sections, contribution]) =>
      `<section class="lesson-panel book-guide"><p class="level">${span}-darajalar bilan bog‘liq</p><h2>${title}</h2><p>${author}</p>
        <h3>Mavzu bloklari</h3><ol>${sections.map(section => `<li>${section}</li>`).join('')}</ol>
        <p>${contribution}</p><a class="source-link" href="${url}" target="_blank" rel="noopener noreferrer">Kitob yoki asl mundarija ↗</a></section>`).join('')}</div>`;
}

function topicsPage(course) {
  const levels = courseLevels(course);
  return `<a class="back" href="#${course.id}">← ${course.name} mundarijasi</a>
    <section class="page-heading ${course.id}"><h1>Mavzuni darajalab mashq qilish</h1>
      <p>Bir yo‘nalishni tanlang. Har keyingi topshiriq avvalgisidagi bilimni murakkabroq vaziyatga olib o‘tadi.</p></section>
    <div class="course-switch" aria-label="Mashqlar yo‘nalishi">${courseSwitch('topics', course)}</div>
    <div class="topic-grid">${topicTracks[course.id].map(([title, exercises]) => `<section class="lesson-panel">
      <h2>${title}</h2>${exercises.map(([prompt, solution, hint], index) => {
        const level = levels[index];
        return `<details class="unit topic-step" ${index === 0 ? 'open' : ''}><summary>${index + 1}-daraja · ${level.title}</summary>
          <p>${prompt}</p>${levelAvailable(course, index)
          ? `<label>Javobingiz<textarea class="practice-answer" rows="3" maxlength="2400"></textarea></label>
            <details><summary>Yo‘llanma va namuna</summary><p>${hint}</p><pre>${escapeText(solution)}</pre></details>
            <a class="back compact" href="${lessonUrl(course, level.start)}">Darajaning darslari →</a>`
          : `<p>Javobni solishtirish uchun avval ${index}-daraja testidan o‘ting.</p>`}</details>`;
      }).join('')}</section>`).join('')}</div>`;
}

function courseSwitch(route, course) {
  return courses.map(item => `<a class="button secondary" href="#${route}/${item.id}" ${course === item ? 'aria-current="page"' : ''}>${item.name}</a>`).join('');
}

function finalChallenge(course) {
  const [prompt, answer, criteria] = finalChallenges[course.id];
  return `<section class="lesson-panel course-project"><h2>Yakuniy loyiha</h2><p class="level">8-daraja</p><p>${prompt}</p>
    <ul>${criteria.map(item => `<li>${item}</li>`).join('')}</ul>
    ${levelAvailable(course, courseLevels(course).length - 1) ? `<details><summary>Namuna javob</summary><pre><code>${escapeText(answer)}</code></pre></details>` : '<p>Namuna 8-daraja ochilganda ko‘rinadi.</p>'}</section>`;
}

function escapeText(text) {
  return text.replace(/&/gu, '&amp;').replace(/</gu, '&lt;').replace(/>/gu, '&gt;').replace(/"/gu, '&quot;');
}
