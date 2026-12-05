import { createButton } from '../../atoms/Button/Button.js';

const logoMark = `
<svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
  <rect width="34" height="34" rx="9" fill="url(#edukit-grad)"/>
  <path d="M11 10h12v3.4h-8.2v2.9h7.3v3.3h-7.3v4.4H23V24H11V10Z" fill="white"/>
  <defs>
    <linearGradient id="edukit-grad" x1="0" y1="0" x2="34" y2="34">
      <stop stop-color="#6366F1"/>
      <stop offset="1" stop-color="#4338CA"/>
    </linearGradient>
  </defs>
</svg>`;

export const createHeader = ({
  brand = 'EduKit',
  tagline = 'Школа IT',
  items = ['Курсы', 'Преподаватели', 'Блог', 'О школе'],
  active = 'Курсы',
  login = 'Войти',
  cta = 'Начать обучение',
} = {}) => {
  const header = document.createElement('header');
  header.className = 'site-header';

  const inner = document.createElement('div');
  inner.className = 'site-header__inner';

  const logo = document.createElement('a');
  logo.className = 'site-header__logo';
  logo.href = '#';
  logo.innerHTML = `${logoMark}<span class="site-header__brand">${brand}<small>${tagline}</small></span>`;

  const nav = document.createElement('nav');
  nav.className = 'site-header__nav';
  nav.setAttribute('aria-label', 'Основная навигация');
  items.forEach((item) => {
    const link = document.createElement('a');
    link.href = '#';
    link.className = `site-header__link${item === active ? ' is-active' : ''}`;
    link.textContent = item;
    if (item === active) link.setAttribute('aria-current', 'page');
    nav.append(link);
  });

  const actions = document.createElement('div');
  actions.className = 'site-header__actions';
  const loginLink = document.createElement('a');
  loginLink.href = '#';
  loginLink.className = 'site-header__login';
  loginLink.textContent = login;
  actions.append(loginLink, createButton({ label: cta, size: 'sm' }));

  inner.append(logo, nav, actions);
  header.append(inner);
  return header;
};
