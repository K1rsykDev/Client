const views = document.querySelectorAll('.view');
const langButtons = document.querySelectorAll('.lang-btn');
const navLinks = document.querySelectorAll('[data-route]');
const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout');
const resetHwidBtn = document.getElementById('reset-hwid');
const activateBtn = document.getElementById('activate-key');
const keyInput = document.getElementById('key-input');

const translations = {
  en: {
    'hero.eyebrow': 'Premium gaming platform',
    'hero.title': 'About us',
    'hero.description':
      'NovaPlay brings a next-generation launcher with lightning-fast updates, polished UI, and reliable security. Join thousands of creators earning more with every launch.',
    'hero.buy': 'Buy now',
    'hero.read': 'Read more',
    'hero.stats': 'Live sessions',
    'hero.substats': '90 countries | 240 partners',
    'advantages.eyebrow': 'Why gamers choose us',
    'advantages.title': 'Advantages',
    'adv.p1.title': 'Seamless launcher',
    'adv.p1.text': 'Optimized for fast updates and instant patch delivery.',
    'adv.p2.title': 'Secure ecosystem',
    'adv.p2.text': 'HWID binding and fraud detection protect your assets.',
    'adv.p3.title': 'Earn per view',
    'adv.p3.text': 'Flexible monetization for streamers and media partners.',
    'adv.p4.title': 'Cloud speed',
    'adv.p4.text': 'Global CDN ensures smooth downloads worldwide.',
    'adv.p5.title': 'Premium support',
    'adv.p5.text': '24/7 assistance for partners and key accounts.',
    'video.eyebrow': 'See it in action',
    'video.title': 'Video review',
    'stats.users': 'Users',
    'stats.launches': 'Client launches',
    'stats.updates': 'Updates',
    'stats.days': 'Days from opening',
    'login.title': 'Demo login',
    'login.subtitle': 'Sign in to preview the personal account.',
    'login.button': 'Enter account',
    'login.hint': 'No backend required. Data is stored locally.',
    'account.eyebrow': 'Profile',
    'account.title': 'Personal account',
    'account.uid': 'UID',
    'account.login': 'Login',
    'account.group': 'Group',
    'account.reg': 'Registration date',
    'account.last': 'Last login',
    'account.email': 'Email',
    'account.hwid': 'HWID',
    'account.reset': 'Reset',
    'account.license': 'License expiration',
    'account.activate': 'Key activation',
    'account.activateBtn': 'Activate',
    'account.actions': 'Actions',
    'account.promos': 'My promo codes',
    'account.purchases': 'Purchased goods',
    'account.download': 'Download launcher',
    'account.password': 'Change password',
    'account.logout': 'Log out',
  },
  ru: {
    'hero.eyebrow': 'Премиальная игровая платформа',
    'hero.title': 'О нас',
    'hero.description':
      'NovaPlay — лаунчер нового поколения с молниеносными обновлениями, полированным интерфейсом и надежной защитой. Присоединяйтесь к тысячам создателей и зарабатывайте больше с каждым запуском.',
    'hero.buy': 'Купить',
    'hero.read': 'Подробнее',
    'hero.stats': 'Активные сессии',
    'hero.substats': '90 стран | 240 партнеров',
    'advantages.eyebrow': 'Почему выбирают нас',
    'advantages.title': 'Преимущества',
    'adv.p1.title': 'Бесшовный лаунчер',
    'adv.p1.text': 'Оптимизирован для быстрых обновлений и мгновенных патчей.',
    'adv.p2.title': 'Безопасная экосистема',
    'adv.p2.text': 'Привязка HWID и защита от мошенничества сохраняют ваши активы.',
    'adv.p3.title': 'Доход за просмотры',
    'adv.p3.text': 'Гибкая монетизация для стримеров и медиа-партнеров.',
    'adv.p4.title': 'Скорость облака',
    'adv.p4.text': 'Глобальный CDN обеспечивает плавные загрузки по всему миру.',
    'adv.p5.title': 'Премиум поддержка',
    'adv.p5.text': 'Круглосуточная помощь для партнеров и ключевых клиентов.',
    'video.eyebrow': 'Смотрите в деле',
    'video.title': 'Видео-обзор',
    'stats.users': 'Пользователи',
    'stats.launches': 'Запусков клиента',
    'stats.updates': 'Обновлений',
    'stats.days': 'Дней с открытия',
    'login.title': 'Демо вход',
    'login.subtitle': 'Войдите, чтобы увидеть личный кабинет.',
    'login.button': 'Перейти в кабинет',
    'login.hint': 'Бэкенд не нужен. Данные сохраняются локально.',
    'account.eyebrow': 'Профиль',
    'account.title': 'Личный кабинет',
    'account.uid': 'UID',
    'account.login': 'Логин',
    'account.group': 'Группа',
    'account.reg': 'Дата регистрации',
    'account.last': 'Последний вход',
    'account.email': 'Email',
    'account.hwid': 'HWID',
    'account.reset': 'Сбросить',
    'account.license': 'Окончание лицензии',
    'account.activate': 'Активация ключа',
    'account.activateBtn': 'Активировать',
    'account.actions': 'Действия',
    'account.promos': 'Мои промокоды',
    'account.purchases': 'Купленные товары',
    'account.download': 'Скачать лаунчер',
    'account.password': 'Сменить пароль',
    'account.logout': 'Выйти',
  },
};

function setLanguage(lang) {
  const dictionary = translations[lang] || translations.en;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    if (dictionary[key]) {
      node.textContent = dictionary[key];
    }
  });
  langButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  localStorage.setItem('novaplay-lang', lang);
}

function navigate(hash) {
  const route = hash.replace('#/', '') || 'home';
  views.forEach((view) => view.classList.remove('active'));
  const target = document.getElementById(route);
  if (!target) return;

  if (route === 'account' && !getUser()) {
    window.location.hash = '#/home';
    return;
  }

  target.classList.add('active');
}

function getUser() {
  const raw = localStorage.getItem('novaplay-user');
  return raw ? JSON.parse(raw) : null;
}

function setUser(user) {
  localStorage.setItem('novaplay-user', JSON.stringify(user));
}

function clearUser() {
  localStorage.removeItem('novaplay-user');
}

function renderAccount() {
  const user = getUser();
  if (!user) return;
  document.getElementById('uid-cell').textContent = user.uid;
  document.getElementById('login-cell').textContent = user.login;
  document.getElementById('group-cell').textContent = user.group;
  document.getElementById('reg-cell').textContent = user.registration;
  document.getElementById('last-cell').textContent = user.lastLogin;
  document.getElementById('email-cell').textContent = user.email;
  document.getElementById('hwid-cell').textContent = user.hwid;
  document.getElementById('license-cell').textContent = user.license;
}

function randomHwid() {
  return 'HW-' + Math.random().toString(16).substring(2, 10).toUpperCase();
}

function demoLogin() {
  const login = document.getElementById('login-username').value || 'guest';
  const user = {
    uid: Math.floor(Math.random() * 1000000),
    login,
    group: 'Premium',
    registration: '2024-01-02',
    lastLogin: new Date().toISOString().split('T')[0],
    email: `${login}@novaplay.gg`,
    hwid: randomHwid(),
    license: '2025-12-31',
  };
  setUser(user);
  renderAccount();
  window.location.hash = '#/account';
}

function resetHwid() {
  const user = getUser();
  if (!user) return;
  user.hwid = randomHwid();
  setUser(user);
  renderAccount();
  resetHwidBtn.textContent = 'Done';
  setTimeout(() => (resetHwidBtn.textContent = translations[document.documentElement.lang]?.['account.reset'] || 'Reset'), 1200);
}

function activateKey() {
  activateBtn.textContent = '✓';
  activateBtn.disabled = true;
  setTimeout(() => {
    activateBtn.textContent = translations[document.documentElement.lang]?.['account.activateBtn'] || 'Activate';
    activateBtn.disabled = false;
    keyInput.value = '';
  }, 1000);
}

function handleNavigation(event) {
  if (event.target.matches('[data-route]')) {
    event.preventDefault();
    const href = event.target.getAttribute('href');
    window.location.hash = href;
  }
}

document.addEventListener('click', handleNavigation);

window.addEventListener('hashchange', () => navigate(window.location.hash));

langButtons.forEach((btn) =>
  btn.addEventListener('click', () => {
    setLanguage(btn.dataset.lang);
  })
);

if (loginBtn) loginBtn.addEventListener('click', demoLogin);
if (logoutBtn)
  logoutBtn.addEventListener('click', () => {
    clearUser();
    window.location.hash = '#/home';
  });
if (resetHwidBtn) resetHwidBtn.addEventListener('click', resetHwid);
if (activateBtn) activateBtn.addEventListener('click', activateKey);

function init() {
  const storedLang = localStorage.getItem('novaplay-lang') || 'en';
  setLanguage(storedLang);
  const user = getUser();
  if (user) {
    renderAccount();
  }
  navigate(window.location.hash || '#/home');
}

init();
