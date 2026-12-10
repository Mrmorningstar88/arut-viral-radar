// All copy for yoomp.com in one place. EN is the main site (UK company), RU mirrors it.
// Brand facts come from the brands' own sites (brainax.io, perpetuas.io, freekonomist.com).

export type Locale = "en" | "ru";

export type Brand = {
  id: "freekonomist" | "brainax" | "perpetuas";
  icon: string;
  name: string;
  url: string;
  domain: string;
  color: string;
  ink: string; // text colour on the brand colour, AA contrast
  role: string; // one word: the step on the ladder
  line: string; // one line under the name in the hero
  about: string;
  facts: string[];
  visit: string;
};

export type Content = {
  locale: Locale;
  htmlLang: string;
  meta: { title: string; description: string };
  nav: { brands: string; how: string; company: string; contact: string; switchTo: string; switchHref: string; switchLabel: string };
  hero: { title: string; lead: string; primary: string; secondary: string; ladderLabel: string };
  brands: { title: string; lead: string; next: { name: string; status: string; about: string } };
  flywheel: { title: string; lead: string; links: { from: string; to: string; text: string }[] };
  how: { title: string; steps: { title: string; text: string }[] };
  directions: { title: string; lead: string; items: { id: "online" | "physical"; name: string; status: string; text: string; soon: boolean }[] };
  vision: { title: string; statement: string; points: { title: string; text: string }[] };
  office: { title: string; city: string; mapLabel: string };
  scrollHint: string;
  liveCount: string;
  company: { title: string; lead: string; rows: { label: string; value: string }[] };
  contact: { title: string; lead: string; cta: string };
  footer: { rights: string };
  brandList: Brand[];
};

export const MAP_URL = "https://www.google.com/maps/search/?api=1&query=124-128+City+Road+London";

export const EMAIL = "hello@yoomp.com";

const LEGAL = {
  name: "YOOMP LTD",
  number: "17628148",
  address: "124–128 City Road, London",
};

const brandBase = {
  freekonomist: { id: "freekonomist", icon: "/3d/freekonomist.webp", name: "Freekonomist", url: "https://freekonomist.com", domain: "freekonomist.com", color: "#ffa94d", ink: "#161a2e" },
  brainax: { id: "brainax", icon: "/3d/brainax.webp", name: "Brainax", url: "https://brainax.io", domain: "brainax.io", color: "#f06595", ink: "#161a2e" },
  perpetuas: { id: "perpetuas", icon: "/3d/perpetuas.webp", name: "Perpetuas Club", url: "https://perpetuas.io", domain: "perpetuas.io", color: "#7048e8", ink: "#ffffff" },
} as const;

export const en: Content = {
  locale: "en",
  htmlLang: "en",
  meta: {
    title: "YOOMP Group — a London venture studio",
    description:
      "YOOMP builds and runs its own brands: Freekonomist, Brainax and Perpetuas Club. One audience, three steps: read the market, learn the skill, get rewarded for trading.",
  },
  nav: { brands: "Brands", how: "How we build", company: "Company", contact: "Contact us", switchTo: "RU", switchHref: "/ru", switchLabel: "Русская версия" },
  hero: {
    title: "We build brands that lift each other up.",
    lead: "YOOMP is a venture studio in London. We start brands in-house, run them ourselves and connect every new one to the ones before it, so each launch starts with an audience.",
    primary: "See our brands",
    secondary: "Contact us",
    ladderLabel: "Our brands, from first read to daily habit",
  },
  brands: {
    title: "Three brands live. More on the way.",
    lead: "Each one solves a single problem for people who want to understand money. Together they form a path.",
    next: {
      name: "Physical products",
      status: "In development",
      about: "The next brands leave the screen: goods for the same audience, built with the same playbook.",
    },
  },
  flywheel: {
    title: "One audience, three steps",
    lead: "A reader who starts with the news finds a lesson, then a reason to trade with discipline. Every brand sends people to the next one.",
    links: [
      { from: "Freekonomist", to: "Brainax", text: "Readers who want to go deeper get free Brainax lessons on trading and AI." },
      { from: "Brainax", to: "Perpetuas Club", text: "Stars earned in lessons turn into Perpetuas Club points and prizes." },
      { from: "Perpetuas Club", to: "Freekonomist", text: "Club trading data powers Freekonomist's public ranking of trading bloggers." },
    ],
  },
  how: {
    title: "How we build a brand",
    steps: [
      { title: "Find the gap", text: "We start from a question people keep asking and nobody answers simply." },
      { title: "Ship in weeks", text: "A small team and our own AI tooling get a working product live fast." },
      { title: "Grow with our own media", text: "Short video and content we make ourselves, not bought traffic." },
      { title: "Connect it to the group", text: "The new brand plugs into the others: shared accounts, rewards and audience." },
    ],
  },
  directions: {
    title: "Two directions",
    lead: "We started online, where a brand can reach millions in a year. Physical products are next.",
    items: [
      { id: "online", name: "Online products", status: "3 brands live", text: "Media, education and fintech for people who want to understand money.", soon: false },
      { id: "physical", name: "Physical products", status: "Coming soon", text: "Goods for the same audience, launched with the same playbook and the same community.", soon: true },
    ],
  },
  vision: {
    title: "Our vision",
    statement: "Money is the most important subject nobody teaches. We are building the group of brands people grow with financially: first they understand, then they learn, then they act.",
    points: [
      { title: "A brand for every step", text: "From the first market headline to a trader's daily routine, a YOOMP brand meets people at each stage." },
      { title: "Brands that share", text: "One account, one rewards system and one audience across the whole group. Every launch starts warm." },
      { title: "From screen to shelf", text: "The same community gets physical products next, made with the same care." },
    ],
  },
  office: { title: "Where we are", city: "London", mapLabel: "Open in Google Maps" },
  scrollHint: "Scroll to explore",
  liveCount: "3 brands live, 1 coming",
  company: {
    title: "The company",
    lead: "YOOMP is a private company registered in England and Wales. It owns and operates every brand on this page.",
    rows: [
      { label: "Legal name", value: LEGAL.name },
      { label: "Company number", value: LEGAL.number },
      { label: "Registered office", value: LEGAL.address },
    ],
  },
  contact: {
    title: "Want to build the next one with us?",
    lead: "Partners, investors, people with a brand idea for our audience: write to us.",
    cta: `Email ${EMAIL}`,
  },
  footer: { rights: "All rights reserved." },
  brandList: [
    {
      ...brandBase.freekonomist,
      role: "Read",
      line: "The market in 30 seconds",
      about: "Live prices and the day's three key events, from the Fed to your wallet, in plain words. What happened, why, and where it leads.",
      facts: ["Free daily market brief", "Crypto, stocks, gold, oil and the dollar", "Six languages"],
      visit: "Visit freekonomist.com",
    },
    {
      ...brandBase.brainax,
      role: "Learn",
      line: "10 minutes instead of the feed",
      about: "A free online academy in the format of a feed: 3-minute animated lessons with questions and points. AI, vibe coding, money, trading and security.",
      facts: ["23 courses from zero", "First lesson without signup", "Streaks, points and rewards"],
      visit: "Visit brainax.io",
    },
    {
      ...brandBase.perpetuas,
      role: "Trade",
      line: "The club on the trader's side",
      about: "A rewards club for crypto and Forex traders. Every trade earns points for USDT and prizes. Money stays on the trader's own exchange.",
      facts: ["Works across exchanges and brokers", "Free to join", "Never holds member funds"],
      visit: "Visit perpetuas.io",
    },
  ],
};

export const ru: Content = {
  locale: "ru",
  htmlLang: "ru",
  meta: {
    title: "YOOMP Group — венчурная студия из Лондона",
    description:
      "YOOMP создаёт и ведёт собственные бренды: Freekonomist, Brainax и Perpetuas Club. Одна аудитория, три шага: понять рынок, научиться, получать награды за торговлю.",
  },
  nav: { brands: "Бренды", how: "Как строим", company: "Компания", contact: "Написать нам", switchTo: "EN", switchHref: "/", switchLabel: "English version" },
  hero: {
    title: "Мы строим бренды, которые поднимают друг друга.",
    lead: "YOOMP — венчурная студия в Лондоне. Мы запускаем бренды сами, сами ими управляем и связываем каждый новый с предыдущими, чтобы запуск сразу начинался с аудитории.",
    primary: "Смотреть бренды",
    secondary: "Написать нам",
    ladderLabel: "Наши бренды: от первого прочтения до ежедневной привычки",
  },
  brands: {
    title: "Три бренда работают. Следующие в пути.",
    lead: "Каждый решает одну задачу для людей, которые хотят понимать деньги. Вместе они складываются в путь.",
    next: {
      name: "Физические продукты",
      status: "В разработке",
      about: "Следующие бренды выходят за пределы экрана: товары для той же аудитории по тому же сценарию.",
    },
  },
  flywheel: {
    title: "Одна аудитория, три шага",
    lead: "Читатель приходит за новостями, находит урок, а потом повод торговать с дисциплиной. Каждый бренд приводит людей в следующий.",
    links: [
      { from: "Freekonomist", to: "Brainax", text: "Кто хочет разобраться глубже, получает бесплатные уроки Brainax по трейдингу и ИИ." },
      { from: "Brainax", to: "Perpetuas Club", text: "Звёзды за уроки превращаются в баллы и призы Perpetuas Club." },
      { from: "Perpetuas Club", to: "Freekonomist", text: "Данные клуба питают публичный рейтинг трейдинг-блогеров на Freekonomist." },
    ],
  },
  how: {
    title: "Как мы строим бренд",
    steps: [
      { title: "Находим пробел", text: "Начинаем с вопроса, который люди задают постоянно, а простого ответа нет." },
      { title: "Запускаем за недели", text: "Небольшая команда и собственные ИИ-инструменты быстро выводят рабочий продукт." },
      { title: "Растим своими медиа", text: "Короткие видео и контент делаем сами, а не покупаем трафик." },
      { title: "Подключаем к группе", text: "Новый бренд встраивается в остальные: общий аккаунт, награды и аудитория." },
    ],
  },
  directions: {
    title: "Два направления",
    lead: "Мы начали с онлайна, где бренд за год доходит до миллионов людей. Следующие — физические продукты.",
    items: [
      { id: "online", name: "Онлайн-продукты", status: "3 бренда работают", text: "Медиа, обучение и финтех для людей, которые хотят понимать деньги.", soon: false },
      { id: "physical", name: "Физические продукты", status: "Скоро", text: "Товары для той же аудитории, по тому же сценарию и с тем же сообществом.", soon: true },
    ],
  },
  vision: {
    title: "Наше видение",
    statement: "Деньги — самый важный предмет, которому никто не учит. Мы строим группу брендов, с которыми люди растут финансово: сначала понимают, потом учатся, потом действуют.",
    points: [
      { title: "Бренд на каждый шаг", text: "От первого заголовка о рынке до ежедневной рутины трейдера: на каждом этапе человека встречает бренд YOOMP." },
      { title: "Бренды, которые делятся", text: "Один аккаунт, одна система наград и одна аудитория на всю группу. Каждый запуск стартует не с нуля." },
      { title: "С экрана на полку", text: "Следующим шагом та же аудитория получит физические продукты, сделанные с той же заботой." },
    ],
  },
  office: { title: "Где мы", city: "Лондон", mapLabel: "Открыть в Google Maps" },
  scrollHint: "Листайте вниз",
  liveCount: "3 бренда работают, 1 в пути",
  company: {
    title: "Компания",
    lead: "YOOMP — частная компания, зарегистрированная в Англии и Уэльсе. Ей принадлежат и ею управляются все бренды на этой странице.",
    rows: [
      { label: "Юридическое название", value: LEGAL.name },
      { label: "Номер компании", value: LEGAL.number },
      { label: "Юридический адрес", value: LEGAL.address },
    ],
  },
  contact: {
    title: "Хотите построить следующий бренд вместе?",
    lead: "Партнёры, инвесторы, люди с идеей бренда для нашей аудитории: пишите.",
    cta: `Написать на ${EMAIL}`,
  },
  footer: { rights: "Все права защищены." },
  brandList: [
    {
      ...brandBase.freekonomist,
      role: "Понять",
      line: "Рынок за 30 секунд",
      about: "Живые цены и три главных события дня, от ФРС до твоего кошелька, простыми словами. Что случилось, почему и к чему ведёт.",
      facts: ["Бесплатный ежедневный обзор", "Крипта, акции, золото, нефть и доллар", "Шесть языков"],
      visit: "Открыть freekonomist.com",
    },
    {
      ...brandBase.brainax,
      role: "Научиться",
      line: "10 минут вместо ленты",
      about: "Бесплатная онлайн-академия в формате ленты: уроки по 3 минуты с анимацией, вопросами и баллами. ИИ, вайбкодинг, деньги, трейдинг и безопасность.",
      facts: ["23 курса с нуля", "Первый урок без регистрации", "Серии, баллы и награды"],
      visit: "Открыть brainax.io",
    },
    {
      ...brandBase.perpetuas,
      role: "Торговать",
      line: "Клуб на стороне трейдера",
      about: "Клуб наград для крипто- и Forex-трейдеров. Каждая сделка приносит баллы на USDT и призы. Деньги остаются на бирже самого трейдера.",
      facts: ["Работает с разными биржами и брокерами", "Вступление бесплатно", "Не хранит деньги участников"],
      visit: "Открыть perpetuas.io",
    },
  ],
};
