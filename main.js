// ===== Twinkling starfield =====
const starfield = document.getElementById('starfield')

function createStars() {
  starfield.innerHTML = ''
  const count = Math.min(160, Math.floor(window.innerWidth / 9))
  for (let i = 0; i < count; i++) {
    const star = document.createElement('span')
    const roll = Math.random()
    star.className = 'star' + (roll < 0.15 ? ' bright' : roll < 0.5 ? ' dim' : '')
    star.style.left = Math.random() * 100 + '%'
    star.style.top = Math.random() * 100 + '%'
    star.style.animationDuration = 2 + Math.random() * 4 + 's'
    star.style.animationDelay = -Math.random() * 6 + 's'
    starfield.appendChild(star)
  }
}

createStars()

let starResizeTimer
window.addEventListener('resize', () => {
  clearTimeout(starResizeTimer)
  starResizeTimer = setTimeout(createStars, 250)
})

// ===== Translations =====
const translations = {
  "en": {
    "nav.about": "About",
    "nav.education": "Education",
    "nav.skills": "Skills",
    "nav.interests": "Interests",
    "nav.contact": "Contact",
    "hero.hello": "> HELLO WORLD! _",
    "hero.name": "AYAZHAN",
    "hero.role": "Information Systems Student at KBTU",
    "hero.ctaContact": "CONTACT ME",
    "hero.scroll": "SCROLL DOWN",
    "about.title": "ABOUT ME",
    "education.title": "EDUCATION",
    "edu.kbtu.name": "KBTU",
    "edu.kbtu.status": "2024 - NOW",
    "edu.kbtu.desc": "Bachelor's degree in Information Systems",
    "skills.title": "SKILLS & COURSES",
    "interests.title": "INTERESTS",
    "footer.title": "LET'S CONNECT!",
    "footer.text": "Feel free to reach out about projects, internships or ideas",
    "meta.title": "Ayazhan | Portfolio",
    "meta.description": "Ayazhan, Information Systems student at KBTU. Data Science and Machine Learning.",
    "a11y.skip": "Skip to content",
    "a11y.language": "Language",
    "a11y.menu": "Menu",
    "nav.projects": "Projects",
    "nav.plans": "Plans",
    "hero.ctaProjects": "VIEW PROJECTS",
    "about.text": "I'm Ayazhan, a third-year Information Systems student at KBTU. My focus is Data Science and Machine Learning.",
    "edu.school.name": "SCHOOL-GYMNASIUM #172",
    "edu.school.status": "2013 - 2024",
    "edu.school.desc": "Almaty, Duman district. Kazakh-language education",
    "projects.title": "PROJECTS",
    "link.code": "View code on GitHub",
    "link.live": "Open live site",
    "proj.voice.name": "VoiceMirror",
    "proj.voice.role": "SOLO ML COURSE PROJECT",
    "proj.voice.desc": "Speech emotion recognition built end to end: audio preprocessing, feature extraction, Wav2Vec2 fine-tuning, CNN-LSTM experiments, SHAP explanations, an API, a web interface and an emotion diary.",
    "proj.kesh.name": "Kesh: ticket booking",
    "proj.kesh.role": "TEAM OF 5 · DATA & DATABASE",
    "proj.kesh.desc": "I handled the database schema and migrations, database tests, booking and refunds, test-mode payments, cinema sessions, the events calendar, reviews and three languages, with help from the Claude AI assistant.",
    "proj.shop.name": "Online shop",
    "proj.shop.role": "TEAM PROJECT · FRONTEND",
    "proj.shop.desc": "An online shop with a backend and an AI assistant. I was responsible for the frontend.",
    "proj.uni.name": "University System",
    "proj.uni.role": "TEAM PROJECT",
    "proj.uni.desc": "A console application with user roles, courses, research, messaging, design patterns, custom exceptions and three languages.",
    "skills.lang": "LANGUAGES",
    "skills.ml": "ML & DATA",
    "skills.web": "WEB & TOOLS",
    "courses.title": "COURSES",
    "courses.cs.name": "PROGRAMMING & CS",
    "courses.cs.list": "Programming Principles I-II, Algorithms and Data Structures, OOP and Design, Discrete Structures, Computer Architecture",
    "courses.data.name": "DATA & ML",
    "courses.data.list": "Calculus 1-2, Linear Algebra, Statistics, Databases, Machine Learning",
    "courses.web.name": "SYSTEMS & WEB",
    "courses.web.list": "Information and Communication Technologies, IT Infrastructure and Computer Networks, Web Development",
    "courses.now.name": "IN PROGRESS",
    "courses.now.list": "Software Engineering, Basics of Information Systems, IT Audit, Cyber Security Fundamentals, Business for IS, Business Communication",
    "interests.game.name": "GAME DEV",
    "interests.game.desc": "Story-driven indie games and how they are made",
    "interests.reading.name": "READING",
    "interests.reading.desc": "Many genres in Kazakh, Russian and sometimes English, especially science and philosophy",
    "interests.drawing.name": "DRAWING",
    "interests.drawing.desc": "Drawing since childhood",
    "plans.title": "FUTURE PLANS",
    "plans.text": "I want to grow in Data Science and Machine Learning. One day I would also like to make a game about the history of Kazakhstan.",
    "privacy.text": "Privacy: only details I chose to share are published. The site stores only your language choice in your browser. Fonts and styles load from third-party services.",
    "skills.next": "NEXT LEVEL: MY LEARNING GOALS"
  },
  "ru": {
    "nav.about": "Обо мне",
    "nav.education": "Образование",
    "nav.skills": "Навыки",
    "nav.interests": "Интересы",
    "nav.contact": "Контакты",
    "hero.hello": "> ПРИВЕТ, МИР! _",
    "hero.name": "АЯЖАН",
    "hero.role": "Студентка КБТУ, «Информационные системы»",
    "hero.ctaContact": "СВЯЗАТЬСЯ",
    "hero.scroll": "ЛИСТАЙ ВНИЗ",
    "about.title": "ОБО МНЕ",
    "education.title": "ОБРАЗОВАНИЕ",
    "edu.kbtu.name": "КБТУ",
    "edu.kbtu.status": "2024 - СЕЙЧАС",
    "edu.kbtu.desc": "Бакалавриат по информационным системам",
    "skills.title": "НАВЫКИ И КУРСЫ",
    "interests.title": "ИНТЕРЕСЫ",
    "footer.title": "ДАВАЙТЕ ОБЩАТЬСЯ!",
    "footer.text": "Пишите о проектах, стажировках и идеях",
    "meta.title": "Аяжан | Портфолио",
    "meta.description": "Аяжан, студентка КБТУ, «Информационные системы». Data Science и машинное обучение.",
    "a11y.skip": "Перейти к содержимому",
    "a11y.language": "Язык",
    "a11y.menu": "Меню",
    "nav.projects": "Проекты",
    "nav.plans": "Планы",
    "hero.ctaProjects": "МОИ ПРОЕКТЫ",
    "about.text": "Я Аяжан, студентка 3 курса КБТУ, специальность «Информационные системы». Моё направление: Data Science и машинное обучение.",
    "edu.school.name": "ШКОЛА-ГИМНАЗИЯ №172",
    "edu.school.status": "2013 - 2024",
    "edu.school.desc": "Алматы, мкр. Думан. Обучение на казахском языке",
    "projects.title": "ПРОЕКТЫ",
    "link.code": "Код на GitHub",
    "link.live": "Открыть сайт",
    "proj.voice.name": "VoiceMirror",
    "proj.voice.role": "СОЛЬНЫЙ ПРОЕКТ ПО ML",
    "proj.voice.desc": "Распознавание эмоций по голосу от начала до конца: обработка аудио, извлечение признаков, дообучение Wav2Vec2, эксперименты с CNN-LSTM, объяснения через SHAP, API, веб-интерфейс и дневник эмоций.",
    "proj.kesh.name": "Kesh: бронирование билетов",
    "proj.kesh.role": "КОМАНДА ИЗ 5 · ДАННЫЕ И БД",
    "proj.kesh.desc": "Отвечала за схему БД и миграции, тесты БД, бронирование и возвраты, тестовые платежи, киносеансы, календарь событий, отзывы и три языка. Работала с помощью AI-ассистента Claude.",
    "proj.shop.name": "Интернет-магазин",
    "proj.shop.role": "КОМАНДНЫЙ ПРОЕКТ · FRONTEND",
    "proj.shop.desc": "Интернет-магазин с бэкендом и AI-ассистентом. Я отвечала за фронтенд.",
    "proj.uni.name": "Система университета",
    "proj.uni.role": "КОМАНДНЫЙ ПРОЕКТ",
    "proj.uni.desc": "Консольное приложение: роли пользователей, курсы, исследования, сообщения, паттерны проектирования, собственные исключения и три языка.",
    "skills.lang": "ЯЗЫКИ КОДА",
    "skills.ml": "ML И ДАННЫЕ",
    "skills.web": "ВЕБ И ТУЛЗЫ",
    "courses.title": "ПРЕДМЕТЫ",
    "courses.cs.name": "ПРОГРАММИРОВАНИЕ",
    "courses.cs.list": "Принципы программирования I-II, алгоритмы и структуры данных, ООП и проектирование, дискретные структуры, архитектура компьютера",
    "courses.data.name": "ДАННЫЕ И ML",
    "courses.data.list": "Матанализ 1-2, линейная алгебра, статистика, базы данных, машинное обучение",
    "courses.web.name": "СИСТЕМЫ И ВЕБ",
    "courses.web.list": "Информационно-коммуникационные технологии, IT-инфраструктура и компьютерные сети, веб-разработка",
    "courses.now.name": "СЕЙЧАС ИЗУЧАЮ",
    "courses.now.list": "Программная инженерия, основы информационных систем, IT-аудит, основы кибербезопасности, основы бизнеса для ИС, деловая коммуникация",
    "interests.game.name": "ГЕЙМДЕВ",
    "interests.game.desc": "Сюжетные инди-игры и то, как их создают",
    "interests.reading.name": "ЧТЕНИЕ",
    "interests.reading.desc": "Разные жанры на казахском, русском и иногда английском, особенно наука и философия",
    "interests.drawing.name": "РИСОВАНИЕ",
    "interests.drawing.desc": "Рисую с детства",
    "plans.title": "ПЛАНЫ",
    "plans.text": "Хочу развиваться в Data Science и машинном обучении. А ещё когда-нибудь сделать игру об истории Казахстана.",
    "privacy.text": "Приватность: опубликовано только то, чем я решила поделиться. Сайт сохраняет в браузере только выбор языка. Шрифты и стили загружаются со сторонних сервисов.",
    "skills.next": "СЛЕДУЮЩИЙ УРОВЕНЬ: ХОЧУ ОСВОИТЬ"
  },
  "kk": {
    "nav.about": "Мен туралы",
    "nav.education": "Білім",
    "nav.skills": "Дағдылар",
    "nav.interests": "Қызығушылықтар",
    "nav.contact": "Байланыс",
    "hero.hello": "> СӘЛЕМ, ӘЛЕМ! _",
    "hero.name": "АЯЖАН",
    "hero.role": "ҚБТУ-дың «Ақпараттық жүйелер» мамандығының студенті",
    "hero.ctaContact": "БАЙЛАНЫС",
    "hero.scroll": "ТӨМЕН ҚАРАЙ",
    "about.title": "МЕН ТУРАЛЫ",
    "education.title": "БІЛІМ",
    "edu.kbtu.name": "ҚБТУ",
    "edu.kbtu.status": "2024 - ҚАЗІР",
    "edu.kbtu.desc": "Ақпараттық жүйелер мамандығы бойынша бакалавриат",
    "skills.title": "ДАҒДЫЛАР МЕН КУРСТАР",
    "interests.title": "ҚЫЗЫҒУШЫЛЫҚТАР",
    "footer.title": "БАЙЛАНЫСАЙЫҚ!",
    "footer.text": "Жобалар, тағылымдама және идеялар туралы жазыңыз",
    "meta.title": "Аяжан | Портфолио",
    "meta.description": "Аяжан, ҚБТУ-дың «Ақпараттық жүйелер» студенті. Data Science және машиналық оқыту.",
    "a11y.skip": "Мазмұнға өту",
    "a11y.language": "Тіл",
    "a11y.menu": "Мәзір",
    "nav.projects": "Жобалар",
    "nav.plans": "Жоспарлар",
    "hero.ctaProjects": "ЖОБАЛАРЫМ",
    "about.text": "Мен Аяжанмын, ҚБТУ-дың «Ақпараттық жүйелер» мамандығының 3-курс студентімін. Бағытым: Data Science және машиналық оқыту.",
    "edu.school.name": "№172 МЕКТЕП-ГИМНАЗИЯ",
    "edu.school.status": "2013 - 2024",
    "edu.school.desc": "Алматы, Думан ықшам ауданы. Қазақ тілінде оқыту",
    "projects.title": "ЖОБАЛАР",
    "link.code": "GitHub-тағы код",
    "link.live": "Сайтты ашу",
    "proj.voice.name": "VoiceMirror",
    "proj.voice.role": "ML БОЙЫНША ЖЕКЕ ЖОБА",
    "proj.voice.desc": "Дауыс арқылы эмоцияны тануды басынан аяғына дейін құрдым: аудионы өңдеу, белгілерді бөліп алу, Wav2Vec2 моделін қосымша оқыту, CNN-LSTM тәжірибелері, SHAP түсіндірмелері, API, веб-интерфейс және эмоция күнделігі.",
    "proj.kesh.name": "Kesh: билет брондау",
    "proj.kesh.role": "5 АДАМДЫҚ ТОП · ДЕРЕКТЕР МЕН ДҚ",
    "proj.kesh.desc": "Дерекқор схемасы мен миграцияларына, дерекқор тесттеріне, брондау мен ақшаны қайтаруға, тест режиміндегі төлемге, кино сеанстарына, іс-шаралар күнтізбесіне, пікірлерге және үш тілге жауап бердім. Claude AI көмекшісін қолдандым.",
    "proj.shop.name": "Интернет-дүкен",
    "proj.shop.role": "ТОПТЫҚ ЖОБА · FRONTEND",
    "proj.shop.desc": "Бэкенді және AI көмекшісі бар интернет-дүкен. Мен фронтендке жауап бердім.",
    "proj.uni.name": "Университет жүйесі",
    "proj.uni.role": "ТОПТЫҚ ЖОБА",
    "proj.uni.desc": "Консольдік қосымша: пайдаланушы рөлдері, курстар, зерттеулер, хабарламалар, жобалау паттерндері, арнайы exceptions және үш тіл.",
    "skills.lang": "БАҒДАРЛАМАЛАУ ТІЛДЕРІ",
    "skills.ml": "ML ЖӘНЕ ДЕРЕКТЕР",
    "skills.web": "ВЕБ ЖӘНЕ ҚҰРАЛДАР",
    "courses.title": "ПӘНДЕР",
    "courses.cs.name": "БАҒДАРЛАМАЛАУ",
    "courses.cs.list": "Бағдарламалау принциптері I-II, алгоритмдер мен деректер құрылымдары, ООП және жобалау, дискретті құрылымдар, компьютер архитектурасы",
    "courses.data.name": "ДЕРЕКТЕР ЖӘНЕ ML",
    "courses.data.list": "Математикалық талдау 1-2, сызықтық алгебра, статистика, дерекқорлар, машиналық оқыту",
    "courses.web.name": "ЖҮЙЕЛЕР ЖӘНЕ ВЕБ",
    "courses.web.list": "Ақпараттық-коммуникациялық технологиялар, IT-инфрақұрылым және компьютерлік желілер, веб-әзірлеу",
    "courses.now.name": "ҚАЗІР ОҚЫП ЖАТЫРМЫН",
    "courses.now.list": "Бағдарламалық инженерия, ақпараттық жүйелер негіздері, IT-аудит, киберқауіпсіздік негіздері, АЖ үшін бизнес негіздері, іскерлік қарым-қатынас",
    "interests.game.name": "ОЙЫН ЖАСАУ",
    "interests.game.desc": "Сюжетті инди ойындар және олардың қалай жасалатыны",
    "interests.reading.name": "КІТАП ОҚУ",
    "interests.reading.desc": "Қазақ, орыс, кейде ағылшын тілдерінде әртүрлі жанр, әсіресе ғылыми және философиялық кітаптар",
    "interests.drawing.name": "СУРЕТ САЛУ",
    "interests.drawing.desc": "Бала кезімнен сурет саламын",
    "plans.title": "ЖОСПАРЛАР",
    "plans.text": "Data Science және машиналық оқыту саласында дамығым келеді. Сондай-ақ болашақта Қазақстан тарихы туралы ойын жасағым келеді.",
    "privacy.text": "Құпиялық: тек өзім бөліскім келген мәліметтер жарияланған. Сайт браузерде тек тіл таңдауын сақтайды. Қаріптер мен стильдер үшінші тарап қызметтерінен жүктеледі.",
    "skills.next": "КЕЛЕСІ ДЕҢГЕЙ: МЕҢГЕРГІМ КЕЛЕДІ"
  }
}

const langButtons = document.querySelectorAll('.lang-btn')
const i18nNodes = document.querySelectorAll('[data-i18n]')

function setLanguage(lang) {
  const dict = translations[lang]
  if (!dict) return
  i18nNodes.forEach((node) => {
    const key = node.getAttribute('data-i18n')
    if (dict[key] !== undefined) {
      node.textContent = dict[key]
    }
  })
  document.documentElement.lang = lang
  document.title = dict['meta.title']
  document.querySelector('meta[name="description"]').content = dict['meta.description']
  document.querySelectorAll('[data-i18n-aria]').forEach((node) => {
    node.setAttribute('aria-label', dict[node.dataset.i18nAria])
  })
  langButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang)
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang))
  })
  try {
    localStorage.setItem('lang', lang)
  } catch {
    /* storage unavailable */
  }
}

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang))
})

let savedLang = null
try {
  savedLang = localStorage.getItem('lang')
} catch {
  /* storage unavailable */
}
setLanguage(savedLang && translations[savedLang] ? savedLang : 'en')

// ===== Mobile menu =====
const menuBtn = document.getElementById('menu-btn')
const mobileNav = document.getElementById('mobile-nav')

function setMenu(open) {
  mobileNav.hidden = !open
  menuBtn.setAttribute('aria-expanded', String(open))
}

menuBtn.addEventListener('click', () => setMenu(mobileNav.hidden))
mobileNav.addEventListener('click', (e) => {
  if (e.target.closest('a')) setMenu(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMenu(false)
})
