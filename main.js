import './style.css'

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
  en: {
    'nav.about': 'About',
    'nav.education': 'Education',
    'nav.skills': 'Skills',
    'nav.interests': 'Interests',
    'nav.contact': 'Contact',
    'hero.hello': '> HELLO WORLD! _',
    'hero.name': 'AYAZHAN',
    'hero.role': 'Information Systems Student at KBTU',
    'hero.ctaSkills': 'VIEW SKILLS',
    'hero.ctaContact': 'CONTACT ME',
    'hero.scroll': 'SCROLL DOWN',
    'about.title': 'ABOUT ME',
    'about.text':
      "Hi! I'm Ayazhan, an Information Systems student at KBTU. I'm passionate about Machine Learning, Game Development, and creating pixel art. I love turning ideas into code and art.",
    'about.tagML': 'MACHINE LEARNING',
    'about.tagGameDev': 'GAME DEV',
    'about.tagPixelArt': 'PIXEL ART',
    'education.title': 'EDUCATION',
    'edu.kbtu.name': 'KBTU',
    'edu.kbtu.status': '2024 - NOW',
    'edu.kbtu.desc': "Bachelor's degree in Information Systems",
    'edu.school.name': 'SCHOOL #172',
    'edu.school.status': 'GRADUATED',
    'edu.school.desc': 'Secondary education with a focus on mathematics',
    'skills.title': 'SKILLS & COURSES',
    'skills.algo.name': 'ALGORITHMS',
    'skills.algo.desc': 'Data structures, problem solving and complexity',
    'skills.db.name': 'DATABASES',
    'skills.db.desc': 'SQL, data models and query design',
    'skills.oop.name': 'OOP',
    'skills.oop.desc': 'Classes, inheritance and clean design',
    'skills.ml.name': 'MACHINE LEARNING',
    'skills.ml.desc': 'Models, training data and neural networks',
    'skills.web.name': 'WEB DEV',
    'skills.web.desc': 'HTML, CSS, JavaScript and responsive UI',
    'skills.more': '> MORE LOADING... _',
    'interests.title': 'INTERESTS',
    'interests.game.name': 'GAME DEV DREAMS',
    'interests.game.desc': 'I dream of making my own indie games — building worlds pixel by pixel',
    'interests.reading.name': 'READING',
    'interests.reading.desc': 'Fantasy and sci-fi books that fuel my imagination',
    'interests.drawing.name': 'DRAWING',
    'interests.drawing.desc': 'Digital and pixel art, one tiny square at a time',
    'footer.title': "LET'S CONNECT!",
    'footer.text': "Feel free to reach out — I'm always up for a chat about code, games or art",
  },
  ru: {
    'nav.about': 'Обо мне',
    'nav.education': 'Образование',
    'nav.skills': 'Навыки',
    'nav.interests': 'Интересы',
    'nav.contact': 'Контакты',
    'hero.hello': '> ПРИВЕТ, МИР! _',
    'hero.name': 'АЯЖАН',
    'hero.role': 'Студентка специальности «Информационные системы», КБТУ',
    'hero.ctaSkills': 'МОИ НАВЫКИ',
    'hero.ctaContact': 'СВЯЗАТЬСЯ',
    'hero.scroll': 'ЛИСТАЙ ВНИЗ',
    'about.title': 'ОБО МНЕ',
    'about.text':
      'Привет! Я Аяжан, студентка специальности «Информационные системы» в КБТУ. Увлекаюсь машинным обучением, геймдевом и пиксель-артом. Люблю превращать идеи в код и в искусство.',
    'about.tagML': 'МАШИННОЕ ОБУЧЕНИЕ',
    'about.tagGameDev': 'ГЕЙМДЕВ',
    'about.tagPixelArt': 'ПИКСЕЛЬ-АРТ',
    'education.title': 'ОБРАЗОВАНИЕ',
    'edu.kbtu.name': 'КБТУ',
    'edu.kbtu.status': '2024 - СЕЙЧАС',
    'edu.kbtu.desc': 'Бакалавриат по информационным системам',
    'edu.school.name': 'ШКОЛА #172',
    'edu.school.status': 'ВЫПУСКНИЦА',
    'edu.school.desc': 'Среднее образование с уклоном в математику',
    'skills.title': 'НАВЫКИ И КУРСЫ',
    'skills.algo.name': 'АЛГОРИТМЫ',
    'skills.algo.desc': 'Структуры данных, решение задач и сложность',
    'skills.db.name': 'БАЗЫ ДАННЫХ',
    'skills.db.desc': 'SQL, модели данных и проектирование запросов',
    'skills.oop.name': 'ООП',
    'skills.oop.desc': 'Классы, наследование и чистый код',
    'skills.ml.name': 'МАШИННОЕ ОБУЧЕНИЕ',
    'skills.ml.desc': 'Модели, обучающие данные и нейросети',
    'skills.web.name': 'ВЕБ-РАЗРАБОТКА',
    'skills.web.desc': 'HTML, CSS, JavaScript и адаптивный интерфейс',
    'skills.more': '> ЕЩЁ ЗАГРУЖАЕТСЯ... _',
    'interests.title': 'ИНТЕРЕСЫ',
    'interests.game.name': 'МЕЧТА О ГЕЙМДЕВЕ',
    'interests.game.desc': 'Мечтаю делать собственные инди-игры — создавать миры пиксель за пикселем',
    'interests.reading.name': 'ЧТЕНИЕ',
    'interests.reading.desc': 'Фэнтези и научная фантастика, питающие моё воображение',
    'interests.drawing.name': 'РИСОВАНИЕ',
    'interests.drawing.desc': 'Цифровое искусство и пиксель-арт, по одному квадратику за раз',
    'footer.title': 'ДАВАЙТЕ ОБЩАТЬСЯ!',
    'footer.text': 'Пишите — я всегда рада поболтать о коде, играх или искусстве',
  },
  kz: {
    'nav.about': 'Мен туралы',
    'nav.education': 'Білім',
    'nav.skills': 'Дағдылар',
    'nav.interests': 'Қызығушылықтар',
    'nav.contact': 'Байланыс',
    'hero.hello': '> САЛЕМ, ӘЛЕМ! _',
    'hero.name': 'АЯЖАН',
    'hero.role': 'ҚБТУ жанындағы Ақпараттық жүйелер студенті',
    'hero.ctaSkills': 'ДАҒДЫЛАРЫМ',
    'hero.ctaContact': 'БАЙЛАНЫС',
    'hero.scroll': 'ТӨМЕН ҚАРАЙ',
    'about.title': 'МЕН ТУРАЛЫ',
    'about.text':
      'Сәлем! Мен Аяжан, ҚБТУ-де Ақпараттық жүйелер мамандығында оқимын. Машиналық оқыту, ойын жасау және пиксель-артқа қызығамын. Идеяларды код пен өнерге айналдыруды жақсы көремін.',
    'about.tagML': 'МАШИНАЛЫҚ ОҚЫТУ',
    'about.tagGameDev': 'ОЙЫН ЖАСАУ',
    'about.tagPixelArt': 'ПИКСЕЛЬ-АРТ',
    'education.title': 'БІЛІМ',
    'edu.kbtu.name': 'ҚБТУ',
    'edu.kbtu.status': '2024 - ҚАЗІР',
    'edu.kbtu.desc': 'Ақпараттық жүйелер мамандығы бойынша бакалавриат',
    'edu.school.name': '#172 МЕКТЕП',
    'edu.school.status': 'ТҮЛЕК',
    'edu.school.desc': 'Математикалық бағыттағы орта білім',
    'skills.title': 'ДАҒДЫЛАР МЕН КУРСТАР',
    'skills.algo.name': 'АЛГОРИТМДЕР',
    'skills.algo.desc': 'Деректер құрылымдары, есептер шешу және күрделілік',
    'skills.db.name': 'ДЕРЕКТЕР ҚОРЫ',
    'skills.db.desc': 'SQL, деректер модельдері және сұрау жобалау',
    'skills.oop.name': 'ООП',
    'skills.oop.desc': 'Класстар, мұраға алу және таза код',
    'skills.ml.name': 'МАШИНАЛЫҚ ОҚЫТУ',
    'skills.ml.desc': 'Модельдер, оқыту деректері және нейрожелілер',
    'skills.web.name': 'ВЕБ-ӘЗІРЛЕУ',
    'skills.web.desc': 'HTML, CSS, JavaScript және бейімделген интерфейс',
    'skills.more': '> КЕЛЕСІ ЖҮКТЕНУДЕ... _',
    'interests.title': 'ҚЫЗЫҒУШЫЛЫҚТАР',
    'interests.game.name': 'ОЙЫН ЖАСАУ АРМАНЫ',
    'interests.game.desc': 'Өз инди ойындарымды жасауды армандалаймын — әлемді пиксельден пиксельге құрастыруды',
    'interests.reading.name': 'ОҚУ',
    'interests.reading.desc': 'Қиялымды ашатын фэнтези және ғылыми фантастика кітаптары',
    'interests.drawing.name': 'СЫЗУ',
    'interests.drawing.desc': 'Цифрлық өнер және пиксель-арт, бір уақытта бір кішкене шаршы',
    'footer.title': 'БАЙЛАНЫСАЙЫҚ!',
    'footer.text': 'Жазудан тартынбаңыз — код, ойындар немесе өнер туралы әңгіме алуға әрқашан дайынмын',
  },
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
  langButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang)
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
