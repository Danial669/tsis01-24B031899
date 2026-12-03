---
id: 2
date: 2026-12-03
tool: Claude (claude.ai agent session with file, shell and browser-test tools)
model: claude-sonnet-5-5 (configured model id; the serving model may differ)
stage: implementation
---
## Prompt summary

I gave the assistant my real personal facts (ID, name, school, major, previous school, interests, six subjects, project, plans, email, AI tools). It then built the first working version of the site and the repository structure.

## Exact prompt

Message 3 (Thu 2026-12-03 15:51), copied exactly including my typing mistakes:

```
1)24B031899, Mukhtarbek Daniyal , thu 14:00-16:50
2)School of information engeneering and technology,  course is information system 
3)The special school of internat 2,  City Shymkent
4)Gaming ,music, anime, sport
5)1.Priciples of programing : to write a code on C++
   2.Databases : to work with Postgres
    3.Web programing :to create web site with front and back
    4.Principles of programing 2 : to create a game on python 
    5.ИТ инфраструктура и Компьтерные сети : learn basics of networking 
     6. Object oriented programing :to write a clean code 
6)University system . this is the analog of wsp 
7) going to work 
8)muhtarbekdanial@gmail.com
9)claude,chatgpt,gemini,codex
```

Standing context from exchange 01: dark technical minimalism, plain HTML/CSS/JS, no login.

## Complete response

The only text shown to me during this stage was a short status line: "Сайт собран, теперь пишу реальные автотесты и запускаю их." The rest of the response consisted of tool calls: a task list, copying the template zip into a new folder `tsis01-24B031899`, `git init`, and creating the files below. The first commit of the site is `22e9620`. One small edit (translating the `01 / education` labels, see exchange-04) was made by the assistant before that first commit, so the files below already contain it.

Files produced in this stage (full content):

#### `src/index.html` (as committed in 22e9620)

```
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; base-uri 'none'; form-action 'none'">
  <title>Daniyal Mukhtarbek — personal website</title>
  <meta name="description" content="Daniyal Mukhtarbek is an Information Systems student at KBTU. Education, subjects, interests, projects, plans and contact.">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#0b0d10">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="css/style.css">
  <script src="js/translations.js" defer></script>
  <script src="js/app.js" defer></script>
</head>
<body>
  <a class="skip" href="#main" data-i18n="ui.skip">Skip to content</a>

  <header class="site-header">
    <div class="bar">
      <a class="brand" href="#intro" aria-label="Daniyal Mukhtarbek">
        <span class="brand-mark" aria-hidden="true">&gt;_</span><span class="brand-name">dm</span>
      </a>

      <nav class="nav" id="site-nav" aria-label="Main" data-i18n-aria="ui.nav">
        <a href="#education" data-i18n="nav.education">Education</a>
        <a href="#subjects" data-i18n="nav.subjects">Subjects</a>
        <a href="#activities" data-i18n="nav.activities">Interests</a>
        <a href="#projects" data-i18n="nav.projects">Projects</a>
        <a href="#plans" data-i18n="nav.plans">Plans</a>
        <a href="#contact" data-i18n="nav.contact">Contact</a>
        <a href="#privacy" data-i18n="nav.privacy">Privacy</a>
      </nav>

      <div class="tools">
        <div class="lang" role="group" aria-label="Language" data-i18n-aria="ui.lang">
          <button type="button" class="lang-btn" data-testid="lang-kk" data-lang="kk" lang="kk" aria-pressed="false">KK</button>
          <button type="button" class="lang-btn" data-testid="lang-ru" data-lang="ru" lang="ru" aria-pressed="false">RU</button>
          <button type="button" class="lang-btn" data-testid="lang-en" data-lang="en" lang="en" aria-pressed="true">EN</button>
        </div>
        <button type="button" class="menu-btn" data-testid="menu" aria-expanded="false" aria-controls="site-nav" aria-label="Menu" data-i18n-aria="ui.menu">
          <span class="menu-icon" aria-hidden="true"></span>
        </button>
      </div>
    </div>
  </header>

  <main id="main">
    <section class="hero" id="intro" data-section="intro" aria-labelledby="intro-title">
      <div class="wrap hero-grid">
        <div class="hero-text">
          <p class="eyebrow" data-i18n="intro.eyebrow">Personal website · KBTU</p>
          <h1 id="intro-title" data-i18n="intro.name">Daniyal Mukhtarbek</h1>
          <p class="role" data-i18n="intro.role">Information Systems student at KBTU</p>
          <p class="lead" data-i18n="intro.lead">I am learning databases, web programming and computer networks. This site is a short introduction to me.</p>
          <p class="cta">
            <a class="btn primary" href="#contact" data-i18n="intro.cta1">Contact me</a>
            <a class="btn" href="#subjects" data-i18n="intro.cta2">See my subjects</a>
          </p>
        </div>

        <div class="hero-side">
          <img class="mono" src="assets/monogram.svg" width="120" height="120" alt="Monogram with the letters DM, a graphic made by the author" data-i18n-alt="intro.monoAlt">
          <div class="term" aria-hidden="true">
            <p class="term-line l1"><span class="prompt">$</span> whoami</p>
            <p class="term-out l2">daniyal</p>
            <p class="term-line l3"><span class="prompt">$</span> cat education.txt</p>
            <p class="term-out l4" data-i18n="intro.term1">Information Systems @ KBTU</p>
            <p class="term-line l5"><span class="prompt">$</span> ls interests/</p>
            <p class="term-out l6" data-i18n="intro.term2">gaming  music  anime  sport</p>
            <p class="term-line l7"><span class="prompt">$</span> <span class="cursor"></span></p>
          </div>
        </div>
      </div>
    </section>

    <section class="block" id="education" data-section="education" aria-labelledby="education-title">
      <div class="wrap">
        <p class="idx" data-i18n="idx.education">01 / education</p>
        <h2 id="education-title" data-i18n="education.title">Education</h2>
        <div class="grid two">
          <article class="card reveal">
            <h3 data-i18n="education.uniLabel">University</h3>
            <p class="strong" data-i18n="education.uni">Kazakh-British Technical University (KBTU)</p>
            <p data-i18n="education.unit">School of Information Technology and Engineering</p>
            <p data-i18n="education.major">Major: Information Systems</p>
          </article>
          <article class="card reveal">
            <h3 data-i18n="education.schoolLabel">Previous school</h3>
            <p class="strong" data-i18n="education.school">Specialized boarding school (internat) No. 2</p>
            <p data-i18n="education.city">Shymkent, Kazakhstan</p>
          </article>
        </div>
      </div>
    </section>

    <section class="block" id="subjects" data-section="subjects" aria-labelledby="subjects-title">
      <div class="wrap">
        <p class="idx" data-i18n="idx.subjects">02 / subjects</p>
        <h2 id="subjects-title" data-i18n="subjects.title">Completed subjects</h2>
        <p class="sub" data-i18n="subjects.sub">University subjects I have completed and what I learned in each.</p>
        <ol class="grid three list-reset">
          <li class="card reveal"><h3 data-i18n="subjects.s1.name">Principles of Programming 1</h3><p data-i18n="subjects.s1.text">Writing code in C++.</p></li>
          <li class="card reveal"><h3 data-i18n="subjects.s2.name">Databases</h3><p data-i18n="subjects.s2.text">Working with PostgreSQL.</p></li>
          <li class="card reveal"><h3 data-i18n="subjects.s3.name">Web Programming</h3><p data-i18n="subjects.s3.text">Building a website with a front end and a back end.</p></li>
          <li class="card reveal"><h3 data-i18n="subjects.s4.name">Principles of Programming 2</h3><p data-i18n="subjects.s4.text">Creating a game in Python.</p></li>
          <li class="card reveal"><h3 data-i18n="subjects.s5.name">IT Infrastructure and Computer Networks</h3><p data-i18n="subjects.s5.text">Learning the basics of networking.</p></li>
          <li class="card reveal"><h3 data-i18n="subjects.s6.name">Object-Oriented Programming</h3><p data-i18n="subjects.s6.text">Writing clean code.</p></li>
        </ol>
      </div>
    </section>

    <section class="block" id="activities" data-section="activities" aria-labelledby="activities-title">
      <div class="wrap">
        <p class="idx" data-i18n="idx.activities">03 / interests</p>
        <h2 id="activities-title" data-i18n="activities.title">Interests and activities</h2>
        <p class="sub" data-i18n="activities.sub">What I enjoy in my free time.</p>
        <ul class="chips list-reset">
          <li class="chip reveal" data-i18n="activities.gaming">Gaming</li>
          <li class="chip reveal" data-i18n="activities.music">Music</li>
          <li class="chip reveal" data-i18n="activities.anime">Anime</li>
          <li class="chip reveal" data-i18n="activities.sport">Sport</li>
        </ul>
      </div>
    </section>

    <section class="block" id="projects" data-section="projects" aria-labelledby="projects-title">
      <div class="wrap">
        <p class="idx" data-i18n="idx.projects">04 / projects</p>
        <h2 id="projects-title" data-i18n="projects.title">Projects</h2>
        <article class="card reveal">
          <p class="tag" data-i18n="projects.tag">Study project</p>
          <h3 data-i18n="projects.p1.name">University system</h3>
          <p data-i18n="projects.p1.text">A university information system, an analogue of the KBTU WSP portal.</p>
          <p class="muted" data-i18n="projects.p1.link">There is no public link.</p>
        </article>
      </div>
    </section>

    <section class="block" id="plans" data-section="plans" aria-labelledby="plans-title">
      <div class="wrap">
        <p class="idx" data-i18n="idx.plans">05 / plans</p>
        <h2 id="plans-title" data-i18n="plans.title">Future plans</h2>
        <p class="plan reveal" data-i18n="plans.text">After graduation I plan to start working in IT.</p>
      </div>
    </section>

    <section class="block" id="contact" data-section="contact" aria-labelledby="contact-title">
      <div class="wrap">
        <p class="idx" data-i18n="idx.contact">06 / contact</p>
        <h2 id="contact-title" data-i18n="contact.title">Contact</h2>
        <p data-i18n="contact.text">You can write to me by email:</p>
        <p class="mail">
          <a class="mail-link" href="mailto:muhtarbekdanial@gmail.com">muhtarbekdanial@gmail.com</a>
          <button type="button" class="btn small" id="copy-mail" data-i18n="contact.copy">Copy</button>
          <span class="copy-status" id="copy-status" role="status" aria-live="polite"></span>
        </p>
      </div>
    </section>

    <section class="block" id="privacy" data-section="privacy" aria-labelledby="privacy-title">
      <div class="wrap">
        <p class="idx" data-i18n="idx.privacy">07 / privacy</p>
        <h2 id="privacy-title" data-i18n="privacy.title">Privacy</h2>
        <p data-i18n="privacy.text">This site shows only what I chose to publish: my name, study, school, interests and email. I do not publish a phone number, home address, grades or documents. The site has no cookies, trackers or forms. The language you choose is stored only in your own browser.</p>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="wrap">
      <p data-i18n="footer.text">© 2026 Daniyal Mukhtarbek. Built with AI assistance and reviewed by the author.</p>
    </div>
  </footer>
</body>
</html>
```

#### `src/js/translations.js` (as committed in 22e9620)

```
/* All visible text, in three languages. Presentation lives in css/style.css, behavior in js/app.js. */
window.I18N = {
  kk: {
    "idx.education": "01 / білім",
    "idx.subjects": "02 / пәндер",
    "idx.activities": "03 / қызығушылықтар",
    "idx.projects": "04 / жобалар",
    "idx.plans": "05 / жоспарлар",
    "idx.contact": "06 / байланыс",
    "idx.privacy": "07 / құпиялылық",
    "meta.title": "Даниял Мухтарбек — жеке сайт",
    "meta.description": "Даниял Мухтарбек — ҚБТУ-дың «Ақпараттық жүйелер» мамандығының студенті. Білімі, пәндері, қызығушылықтары, жобалары, жоспарлары және байланыс.",
    "ui.skip": "Мазмұнға өту",
    "ui.nav": "Негізгі мәзір",
    "ui.lang": "Тіл",
    "ui.menu": "Мәзір",
    "nav.education": "Білім",
    "nav.subjects": "Пәндер",
    "nav.activities": "Қызығушылықтар",
    "nav.projects": "Жобалар",
    "nav.plans": "Жоспарлар",
    "nav.contact": "Байланыс",
    "nav.privacy": "Құпиялылық",
    "intro.eyebrow": "Жеке сайт · ҚБТУ",
    "intro.name": "Даниял Мухтарбек",
    "intro.role": "ҚБТУ-дың «Ақпараттық жүйелер» мамандығының студенті",
    "intro.lead": "Мен деректер қорымен, веб-бағдарламалаумен және компьютерлік желілермен жұмыс істеуді үйреніп жатырмын. Бұл сайт — өзім туралы қысқаша таныстыру.",
    "intro.cta1": "Маған жазу",
    "intro.cta2": "Пәндерімді көру",
    "intro.monoAlt": "DM әріптерінен тұратын монограмма, автор жасаған графика",
    "intro.term1": "Ақпараттық жүйелер @ ҚБТУ",
    "intro.term2": "ойындар  музыка  аниме  спорт",
    "education.title": "Білім",
    "education.uniLabel": "Университет",
    "education.uni": "Қазақстан-Британ техникалық университеті (ҚБТУ)",
    "education.unit": "Ақпараттық технологиялар және инженерия мектебі",
    "education.major": "Мамандығы: Ақпараттық жүйелер",
    "education.schoolLabel": "Бұрынғы мектеп",
    "education.school": "№2 мамандандырылған интернат-мектеп",
    "education.city": "Шымкент қаласы, Қазақстан",
    "subjects.title": "Оқыған пәндер",
    "subjects.sub": "Университетте оқыған пәндерім және әр пәннен не үйренгенім.",
    "subjects.s1.name": "Бағдарламалау негіздері 1",
    "subjects.s1.text": "C++ тілінде код жазу.",
    "subjects.s2.name": "Деректер қорлары",
    "subjects.s2.text": "PostgreSQL-мен жұмыс істеу.",
    "subjects.s3.name": "Веб-бағдарламалау",
    "subjects.s3.text": "Front end және back end бөлігі бар веб-сайт жасау.",
    "subjects.s4.name": "Бағдарламалау негіздері 2",
    "subjects.s4.text": "Python тілінде ойын жасау.",
    "subjects.s5.name": "АТ инфрақұрылымы және компьютерлік желілер",
    "subjects.s5.text": "Желілердің негіздерін үйрену.",
    "subjects.s6.name": "Объектіге бағытталған бағдарламалау",
    "subjects.s6.text": "Таза код жазу.",
    "activities.title": "Қызығушылықтар мен қызметтер",
    "activities.sub": "Бос уақытымда не істегенді ұнатамын.",
    "activities.gaming": "Ойындар",
    "activities.music": "Музыка",
    "activities.anime": "Аниме",
    "activities.sport": "Спорт",
    "projects.title": "Жобалар",
    "projects.tag": "Оқу жобасы",
    "projects.p1.name": "Университеттік жүйе",
    "projects.p1.text": "Университеттік ақпараттық жүйе, ҚБТУ-дың WSP порталының аналогы.",
    "projects.p1.link": "Ашық сілтеме жоқ.",
    "plans.title": "Болашақ жоспарлар",
    "plans.text": "Университетті бітіргеннен кейін АТ саласында жұмыс істеуді жоспарлап отырмын.",
    "contact.title": "Байланыс",
    "contact.text": "Маған электрондық пошта арқылы жаза аласыз:",
    "contact.copy": "Көшіру",
    "contact.copied": "Көшірілді",
    "contact.failed": "Көшіру мүмкін болмады, поштаны қолмен көшіріңіз",
    "privacy.title": "Құпиялылық",
    "privacy.text": "Бұл сайтта тек мен жариялауды өзім таңдаған ақпарат бар: аты-жөнім, оқуым, мектебім, қызығушылықтарым және электрондық поштам. Телефон нөмірін, үй мекенжайын, бағаларды және құжаттарды жарияламаймын. Сайтта cookie, трекерлер және формалар жоқ. Таңдалған тіл тек сіздің браузеріңізде сақталады.",
    "footer.text": "© 2026 Даниял Мухтарбек. Сайт жасанды интеллект көмегімен жасалды, автор тексерген."
  },
  ru: {
    "idx.education": "01 / образование",
    "idx.subjects": "02 / предметы",
    "idx.activities": "03 / интересы",
    "idx.projects": "04 / проекты",
    "idx.plans": "05 / планы",
    "idx.contact": "06 / контакты",
    "idx.privacy": "07 / конфиденциальность",
    "meta.title": "Даниял Мухтарбек — личный сайт",
    "meta.description": "Даниял Мухтарбек — студент специальности «Информационные системы» КБТУ. Образование, предметы, интересы, проекты, планы и контакты.",
    "ui.skip": "Перейти к содержимому",
    "ui.nav": "Главное меню",
    "ui.lang": "Язык",
    "ui.menu": "Меню",
    "nav.education": "Образование",
    "nav.subjects": "Предметы",
    "nav.activities": "Интересы",
    "nav.projects": "Проекты",
    "nav.plans": "Планы",
    "nav.contact": "Контакты",
    "nav.privacy": "Конфиденциальность",
    "intro.eyebrow": "Личный сайт · КБТУ",
    "intro.name": "Даниял Мухтарбек",
    "intro.role": "Студент специальности «Информационные системы», КБТУ",
    "intro.lead": "Я изучаю базы данных, веб-программирование и компьютерные сети. Этот сайт — короткое знакомство со мной.",
    "intro.cta1": "Написать мне",
    "intro.cta2": "Мои предметы",
    "intro.monoAlt": "Монограмма из букв DM, графика, созданная автором",
    "intro.term1": "Информационные системы @ КБТУ",
    "intro.term2": "игры  музыка  аниме  спорт",
    "education.title": "Образование",
    "education.uniLabel": "Университет",
    "education.uni": "Казахстанско-Британский технический университет (КБТУ)",
    "education.unit": "Школа информационных технологий и инженерии",
    "education.major": "Специальность: Информационные системы",
    "education.schoolLabel": "Предыдущая школа",
    "education.school": "Специализированная школа-интернат №2",
    "education.city": "г. Шымкент, Казахстан",
    "subjects.title": "Пройденные предметы",
    "subjects.sub": "Университетские предметы, которые я прошёл, и чему научился в каждом.",
    "subjects.s1.name": "Основы программирования 1",
    "subjects.s1.text": "Написание кода на C++.",
    "subjects.s2.name": "Базы данных",
    "subjects.s2.text": "Работа с PostgreSQL.",
    "subjects.s3.name": "Веб-программирование",
    "subjects.s3.text": "Создание сайта с фронтендом и бэкендом.",
    "subjects.s4.name": "Основы программирования 2",
    "subjects.s4.text": "Создание игры на Python.",
    "subjects.s5.name": "ИТ-инфраструктура и компьютерные сети",
    "subjects.s5.text": "Изучение основ работы сетей.",
    "subjects.s6.name": "Объектно-ориентированное программирование",
    "subjects.s6.text": "Написание чистого кода.",
    "activities.title": "Интересы и увлечения",
    "activities.sub": "Чем я занимаюсь в свободное время.",
    "activities.gaming": "Игры",
    "activities.music": "Музыка",
    "activities.anime": "Аниме",
    "activities.sport": "Спорт",
    "projects.title": "Проекты",
    "projects.tag": "Учебный проект",
    "projects.p1.name": "Университетская система",
    "projects.p1.text": "Университетская информационная система, аналог портала WSP КБТУ.",
    "projects.p1.link": "Публичной ссылки нет.",
    "plans.title": "Планы на будущее",
    "plans.text": "После окончания университета я планирую работать в сфере IT.",
    "contact.title": "Контакты",
    "contact.text": "Вы можете написать мне на электронную почту:",
    "contact.copy": "Копировать",
    "contact.copied": "Скопировано",
    "contact.failed": "Не удалось скопировать, скопируйте адрес вручную",
    "privacy.title": "Конфиденциальность",
    "privacy.text": "На этом сайте только то, что я сам решил опубликовать: имя, учёба, школа, интересы и электронная почта. Я не публикую номер телефона, домашний адрес, оценки и документы. На сайте нет cookie, трекеров и форм. Выбранный язык хранится только в вашем браузере.",
    "footer.text": "© 2026 Даниял Мухтарбек. Сайт создан с помощью ИИ и проверен автором."
  },
  en: {
    "idx.education": "01 / education",
    "idx.subjects": "02 / subjects",
    "idx.activities": "03 / interests",
    "idx.projects": "04 / projects",
    "idx.plans": "05 / plans",
    "idx.contact": "06 / contact",
    "idx.privacy": "07 / privacy",
    "meta.title": "Daniyal Mukhtarbek — personal website",
    "meta.description": "Daniyal Mukhtarbek is an Information Systems student at KBTU. Education, subjects, interests, projects, plans and contact.",
    "ui.skip": "Skip to content",
    "ui.nav": "Main menu",
    "ui.lang": "Language",
    "ui.menu": "Menu",
    "nav.education": "Education",
    "nav.subjects": "Subjects",
    "nav.activities": "Interests",
    "nav.projects": "Projects",
    "nav.plans": "Plans",
    "nav.contact": "Contact",
    "nav.privacy": "Privacy",
    "intro.eyebrow": "Personal website · KBTU",
    "intro.name": "Daniyal Mukhtarbek",
    "intro.role": "Information Systems student at KBTU",
    "intro.lead": "I am learning databases, web programming and computer networks. This site is a short introduction to me.",
    "intro.cta1": "Contact me",
    "intro.cta2": "See my subjects",
    "intro.monoAlt": "Monogram with the letters DM, a graphic made by the author",
    "intro.term1": "Information Systems @ KBTU",
    "intro.term2": "gaming  music  anime  sport",
    "education.title": "Education",
    "education.uniLabel": "University",
    "education.uni": "Kazakh-British Technical University (KBTU)",
    "education.unit": "School of Information Technology and Engineering",
    "education.major": "Major: Information Systems",
    "education.schoolLabel": "Previous school",
    "education.school": "Specialized boarding school (internat) No. 2",
    "education.city": "Shymkent, Kazakhstan",
    "subjects.title": "Completed subjects",
    "subjects.sub": "University subjects I have completed and what I learned in each.",
    "subjects.s1.name": "Principles of Programming 1",
    "subjects.s1.text": "Writing code in C++.",
    "subjects.s2.name": "Databases",
    "subjects.s2.text": "Working with PostgreSQL.",
    "subjects.s3.name": "Web Programming",
    "subjects.s3.text": "Building a website with a front end and a back end.",
    "subjects.s4.name": "Principles of Programming 2",
    "subjects.s4.text": "Creating a game in Python.",
    "subjects.s5.name": "IT Infrastructure and Computer Networks",
    "subjects.s5.text": "Learning the basics of networking.",
    "subjects.s6.name": "Object-Oriented Programming",
    "subjects.s6.text": "Writing clean code.",
    "activities.title": "Interests and activities",
    "activities.sub": "What I enjoy in my free time.",
    "activities.gaming": "Gaming",
    "activities.music": "Music",
    "activities.anime": "Anime",
    "activities.sport": "Sport",
    "projects.title": "Projects",
    "projects.tag": "Study project",
    "projects.p1.name": "University system",
    "projects.p1.text": "A university information system, an analogue of the KBTU WSP portal.",
    "projects.p1.link": "There is no public link.",
    "plans.title": "Future plans",
    "plans.text": "After graduation I plan to start working in IT.",
    "contact.title": "Contact",
    "contact.text": "You can write to me by email:",
    "contact.copy": "Copy",
    "contact.copied": "Copied",
    "contact.failed": "Could not copy, please copy the address by hand",
    "privacy.title": "Privacy",
    "privacy.text": "This site shows only what I chose to publish: my name, study, school, interests and email. I do not publish a phone number, home address, grades or documents. The site has no cookies, trackers or forms. The language you choose is stored only in your own browser.",
    "footer.text": "© 2026 Daniyal Mukhtarbek. Built with AI assistance and reviewed by the author."
  }
};
```

#### `src/js/app.js` (as committed in 22e9620)

```
/* Behavior: language switching, mobile menu, copy-email button, scroll reveal. No dependencies. */
(function () {
  'use strict';

  var LANGS = ['kk', 'ru', 'en'];
  var DEFAULT_LANG = 'en';
  var STORAGE_KEY = 'site-lang';
  var root = document.documentElement;

  function safeGet() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function safeSet(value) {
    try { window.localStorage.setItem(STORAGE_KEY, value); } catch (e) { /* storage may be blocked: ignore */ }
  }

  function pickInitialLang() {
    var fromUrl = null;
    try { fromUrl = new URLSearchParams(window.location.search).get('lang'); } catch (e) { /* ignore */ }
    if (LANGS.indexOf(fromUrl) !== -1) { return fromUrl; }
    var stored = safeGet();
    if (LANGS.indexOf(stored) !== -1) { return stored; }
    var nav = String(navigator.language || '').slice(0, 2).toLowerCase();
    return LANGS.indexOf(nav) !== -1 ? nav : DEFAULT_LANG;
  }

  function text(lang, key) {
    var dict = (window.I18N && window.I18N[lang]) || {};
    if (dict[key] !== undefined) { return dict[key]; }
    var fallback = (window.I18N && window.I18N[DEFAULT_LANG]) || {};
    return fallback[key];
  }

  var current = DEFAULT_LANG;

  function applyLanguage(lang, remember) {
    if (LANGS.indexOf(lang) === -1 || !window.I18N) { return; }
    current = lang;
    root.setAttribute('lang', lang);

    var title = text(lang, 'meta.title');
    if (title) { document.title = title; }
    var meta = document.querySelector('meta[name="description"]');
    var desc = text(lang, 'meta.description');
    if (meta && desc) { meta.setAttribute('content', desc); }

    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) {
      var value = text(lang, el.getAttribute('data-i18n'));
      if (value !== undefined) { el.textContent = value; }
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-aria]'), function (el) {
      var value = text(lang, el.getAttribute('data-i18n-aria'));
      if (value !== undefined) { el.setAttribute('aria-label', value); }
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-alt]'), function (el) {
      var value = text(lang, el.getAttribute('data-i18n-alt'));
      if (value !== undefined) { el.setAttribute('alt', value); }
    });
    Array.prototype.forEach.call(document.querySelectorAll('.lang-btn'), function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    var status = document.getElementById('copy-status');
    if (status) { status.textContent = ''; }

    if (remember) { safeSet(lang); }
  }

  function initLanguage() {
    Array.prototype.forEach.call(document.querySelectorAll('.lang-btn'), function (btn) {
      btn.addEventListener('click', function () {
        applyLanguage(btn.getAttribute('data-lang'), true);
      });
    });
    applyLanguage(pickInitialLang(), false);
  }

  function initMenu() {
    var btn = document.querySelector('.menu-btn');
    var nav = document.getElementById('site-nav');
    if (!btn || !nav) { return; }
    function setOpen(open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      nav.classList.toggle('open', open);
    }
    btn.addEventListener('click', function () {
      setOpen(btn.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (event) {
      if (event.target && event.target.tagName === 'A') { setOpen(false); }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { setOpen(false); }
    });
  }

  function initCopy() {
    var button = document.getElementById('copy-mail');
    var link = document.querySelector('.mail-link');
    var status = document.getElementById('copy-status');
    if (!button || !link || !status) { return; }
    button.addEventListener('click', function () {
      var address = link.textContent.trim();
      function done(ok) {
        status.textContent = text(current, ok ? 'contact.copied' : 'contact.failed') || '';
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(address).then(function () { done(true); }, function () { done(false); });
      } else {
        done(false);
      }
    });
  }

  function initReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (!items.length) { return; }
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) { return; }
    root.classList.add('anim');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { observer.observe(el); });
    // Safety net: never leave content hidden if the observer does not fire.
    window.setTimeout(function () {
      items.forEach(function (el) { el.classList.add('in'); });
    }, 3000);
  }

  initLanguage();
  initMenu();
  initCopy();
  initReveal();
})();
```

#### `src/css/style.css` (as committed in 22e9620)

```
/* Dark tech-minimal theme. Tokens first, then base, layout, components. */
:root {
  --bg: #0b0d10;
  --surface: #12161b;
  --surface-2: #171c23;
  --border: #232b36;
  --text: #e6edf3;
  --muted: #9aa7b4;
  --accent: #7cffb2;
  --accent-ink: #06130c;
  --radius: 12px;
  --mono: ui-monospace, "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace;
  --sans: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", "Helvetica Neue", Arial, sans-serif;
  color-scheme: dark;
}

*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 72px; -webkit-text-size-adjust: 100%; }
body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font: 1rem/1.65 var(--sans);
  overflow-x: hidden;
}
img { max-width: 100%; height: auto; }
a { color: var(--accent); text-underline-offset: 3px; }
a:hover { text-decoration-thickness: 2px; }
:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; border-radius: 6px; }
.list-reset { list-style: none; margin: 0; padding: 0; }
.wrap { width: 100%; max-width: 960px; margin: 0 auto; padding: 0 16px; }

.skip {
  position: absolute; left: 8px; top: -60px; z-index: 100;
  background: var(--accent); color: var(--accent-ink);
  padding: 8px 14px; border-radius: 8px; font-weight: 700; text-decoration: none;
}
.skip:focus { top: 8px; }

/* Header */
.site-header {
  position: sticky; top: 0; z-index: 50;
  background: rgba(11, 13, 16, 0.92);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--border);
}
.bar {
  max-width: 960px; margin: 0 auto; padding: 8px 16px;
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  min-height: 56px; position: relative;
}
.brand { display: inline-flex; align-items: center; gap: 6px; font-family: var(--mono); font-weight: 700; color: var(--text); text-decoration: none; min-height: 44px; }
.brand-mark { color: var(--accent); }
.tools { display: flex; align-items: center; gap: 8px; }

.lang { display: inline-flex; border: 1px solid var(--border); border-radius: 10px; overflow: hidden; }
.lang-btn {
  font: 700 0.8125rem/1 var(--mono); letter-spacing: 0.04em;
  background: transparent; color: var(--muted);
  border: 0; padding: 0 12px; min-width: 44px; min-height: 44px; cursor: pointer;
}
.lang-btn + .lang-btn { border-left: 1px solid var(--border); }
.lang-btn:hover { color: var(--text); background: var(--surface-2); }
.lang-btn[aria-pressed="true"] { background: var(--accent); color: var(--accent-ink); }

.menu-btn {
  display: inline-flex; align-items: center; justify-content: center;
  width: 44px; height: 44px; background: transparent; color: var(--text);
  border: 1px solid var(--border); border-radius: 10px; cursor: pointer;
}
.menu-icon, .menu-icon::before, .menu-icon::after {
  display: block; width: 18px; height: 2px; background: currentColor; border-radius: 2px; content: "";
  position: relative; transition: transform 0.2s ease, opacity 0.2s ease;
}
.menu-icon::before { position: absolute; top: -6px; }
.menu-icon::after { position: absolute; top: 6px; }
.menu-btn[aria-expanded="true"] .menu-icon { background: transparent; }
.menu-btn[aria-expanded="true"] .menu-icon::before { transform: translateY(6px) rotate(45deg); }
.menu-btn[aria-expanded="true"] .menu-icon::after { transform: translateY(-6px) rotate(-45deg); }

.nav {
  display: none;
  position: absolute; left: 0; right: 0; top: 100%;
  flex-direction: column; background: var(--surface);
  border-bottom: 1px solid var(--border); padding: 8px 16px 12px;
}
.nav.open { display: flex; }
.nav a { color: var(--text); text-decoration: none; padding: 12px 4px; min-height: 44px; border-bottom: 1px solid var(--border); font-family: var(--mono); font-size: 0.9375rem; }
.nav a:last-child { border-bottom: 0; }
.nav a:hover { color: var(--accent); }

/* Hero */
.hero { padding: 40px 0 24px; }
.hero-grid { display: grid; gap: 28px; align-items: center; }
.eyebrow { font-family: var(--mono); color: var(--accent); font-size: 0.875rem; margin: 0 0 8px; }
h1 { font-size: clamp(2rem, 8vw, 3.25rem); line-height: 1.1; margin: 0 0 12px; letter-spacing: -0.02em; overflow-wrap: anywhere; }
.role { font-size: 1.125rem; margin: 0 0 12px; color: var(--text); }
.lead { color: var(--muted); max-width: 52ch; margin: 0 0 20px; }
.cta { display: flex; flex-wrap: wrap; gap: 12px; margin: 0; }

.btn {
  display: inline-flex; align-items: center; justify-content: center;
  min-height: 44px; padding: 0 18px; border-radius: 10px;
  border: 1px solid var(--border); background: var(--surface); color: var(--text);
  font: 600 0.9375rem var(--sans); text-decoration: none; cursor: pointer;
  transition: transform 0.15s ease, border-color 0.15s ease;
}
.btn:hover { border-color: var(--accent); transform: translateY(-1px); }
.btn.primary { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); }
.btn.small { min-height: 40px; padding: 0 14px; }

.hero-side { display: grid; gap: 16px; justify-items: start; }
.mono { border-radius: 24px; border: 1px solid var(--border); background: var(--surface); }
.term {
  width: 100%; max-width: 420px; background: var(--surface);
  border: 1px solid var(--border); border-radius: var(--radius);
  padding: 14px 16px; font: 0.875rem/1.7 var(--mono); overflow: hidden;
}
.term p { margin: 0; overflow-wrap: anywhere; }
.term .prompt { color: var(--accent); }
.term-out { color: var(--muted); }
.cursor { display: inline-block; width: 8px; height: 1em; background: var(--accent); vertical-align: text-bottom; animation: blink 1.1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }
@keyframes line-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
.term p { animation: line-in 0.4s ease both; }
.l1 { animation-delay: 0.1s; } .l2 { animation-delay: 0.35s; } .l3 { animation-delay: 0.7s; }
.l4 { animation-delay: 0.95s; } .l5 { animation-delay: 1.3s; } .l6 { animation-delay: 1.55s; } .l7 { animation-delay: 1.9s; }

/* Sections */
.block { padding: 40px 0; border-top: 1px solid var(--border); }
.idx { font-family: var(--mono); color: var(--accent); font-size: 0.8125rem; margin: 0 0 6px; }
h2 { font-size: clamp(1.5rem, 5vw, 2rem); line-height: 1.2; margin: 0 0 12px; letter-spacing: -0.01em; }
h3 { font-size: 1.0625rem; line-height: 1.3; margin: 0 0 8px; overflow-wrap: anywhere; }
.sub { color: var(--muted); margin: 0 0 20px; }
.grid { display: grid; gap: 16px; margin-top: 16px; }
.card {
  background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
  padding: 18px; transition: border-color 0.2s ease, transform 0.2s ease;
}
.card:hover { border-color: var(--accent); transform: translateY(-2px); }
.card p { margin: 0 0 6px; color: var(--muted); }
.card .strong { color: var(--text); font-weight: 600; }
.tag { display: inline-block; font-family: var(--mono); font-size: 0.75rem; color: var(--accent); border: 1px solid var(--border); border-radius: 999px; padding: 2px 10px; margin: 0 0 10px; }
.muted { color: var(--muted); }

.chips { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 8px; }
.chip { font-family: var(--mono); font-size: 1rem; padding: 10px 18px; border: 1px solid var(--border); border-radius: 999px; background: var(--surface); }
.chip::before { content: "# "; color: var(--accent); }

.plan { font-size: 1.125rem; max-width: 56ch; margin: 0; }
.mail { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin: 8px 0 0; }
.mail-link { font-family: var(--mono); font-size: 1rem; overflow-wrap: anywhere; }
.copy-status { color: var(--muted); font-size: 0.875rem; }

.site-footer { border-top: 1px solid var(--border); padding: 24px 0 40px; color: var(--muted); font-size: 0.875rem; }
.site-footer p { margin: 0; }

/* Scroll reveal: only when JS marked the page as animated. */
.anim .reveal { opacity: 0; transform: translateY(14px); transition: opacity 0.5s ease, transform 0.5s ease; }
.anim .reveal.in { opacity: 1; transform: none; }

/* 404 page */
.notfound { min-height: 70vh; display: grid; align-content: center; gap: 12px; padding: 40px 16px; max-width: 640px; margin: 0 auto; }
.notfound h1 { font-size: 3rem; }
.notfound p { margin: 0; color: var(--muted); }

@media (min-width: 720px) {
  .menu-btn { display: none; }
  .nav { display: flex; position: static; flex-direction: row; gap: 4px; background: transparent; border: 0; padding: 0; }
  .nav a { border: 0; padding: 0 10px; display: inline-flex; align-items: center; font-size: 0.8125rem; }
  .bar { gap: 16px; }
  .hero { padding: 72px 0 40px; }
  .hero-grid { grid-template-columns: 1.2fr 1fr; gap: 40px; }
  .grid.two { grid-template-columns: 1fr 1fr; }
  .grid.three { grid-template-columns: repeat(3, 1fr); }
  .block { padding: 64px 0; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .anim .reveal { opacity: 1; transform: none; }
}
```

#### `src/404.html` (as committed in 22e9620)

```
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>404 — Page not found / Бет табылмады / Страница не найдена</title>
  <meta name="robots" content="noindex">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>
  <main class="notfound">
    <h1>404</h1>
    <p lang="en">This page does not exist. <a href="/">Go to the home page</a>.</p>
    <p lang="ru">Такой страницы нет. <a href="/">Перейти на главную</a>.</p>
    <p lang="kk">Мұндай бет жоқ. <a href="/">Басты бетке өту</a>.</p>
  </main>
</body>
</html>
```

#### `src/.htaccess` (as committed in 22e9620)

```
# Safe defaults for Apache hosting (InfinityFree). No redirects, to avoid redirect loops.
ErrorDocument 404 /404.html
Options -Indexes
<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>
```


## Output used

All of it as the starting point: page structure with the eight required `data-section` blocks, `data-testid` language buttons, the dictionary in `translations.js`, mobile menu, copy-email button, scroll reveal, 404 page and `.htaccess`. I kept the visual direction I had chosen.

## Problems found

- Section labels were English in ru and kk (found while looking at a screenshot, exchange-04).
- A layout flaw on tablet widths and several accessibility details that the first version had not handled (found by the review in exchange-06).
- The group field: I had given the lecture time slot, not a group code.
- The project description and subject outcomes are only what I wrote; the assistant did not invent anything beyond them, but some of my one-line outcomes are very short (for example "writing clean code").

## Changes made

See exchange-04 (debugging) and exchange-05 (refactoring). I still need to read the Kazakh and Russian text myself.

## Verification sources

Submission guide (required markers and structure), the lecture slides (required content), MDN-style behaviour of `lang`, `localStorage` and Content-Security-Policy were applied from the assistant's knowledge; correctness was checked by tests in exchange-03, not by the assistant's word.
