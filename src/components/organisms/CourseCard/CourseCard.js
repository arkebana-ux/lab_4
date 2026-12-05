import { createBadge } from '../../atoms/Badge/Badge.js';
import { createButton } from '../../atoms/Button/Button.js';

const clockIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`;
const lessonsIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 5h16v14H4z"/><path d="M8 5v14M4 10h4"/></svg>`;

export const createCourseCard = ({
  title = 'Frontend-разработчик',
  description = 'HTML, CSS, JavaScript и React с нуля до первого оффера.',
  level = 'Начальный',
  duration = '8 месяцев',
  lessons = 42,
  price = '12 900 ₽',
  priceNote = 'или 1 075 ₽/мес',
  badge = 'Хит продаж',
  accent = 'indigo',
  buttonLabel = 'Записаться',
} = {}) => {
  const card = document.createElement('article');
  card.className = `course-card course-card--${accent}`;

  const cover = document.createElement('div');
  cover.className = 'course-card__cover';
  cover.innerHTML = `
    <span class="course-card__glyph">&lt;/&gt;</span>
    <span class="course-card__stack">HTML · CSS · JS · React</span>`;

  const top = document.createElement('div');
  top.className = 'course-card__top';
  top.append(createBadge({ label: level, tone: 'neutral', size: 'sm' }));
  if (badge) top.append(createBadge({ label: badge, tone: 'warning', size: 'sm', dot: true }));
  cover.append(top);

  const body = document.createElement('div');
  body.className = 'course-card__body';

  const heading = document.createElement('h3');
  heading.className = 'course-card__title';
  heading.textContent = title;

  const text = document.createElement('p');
  text.className = 'course-card__text';
  text.textContent = description;

  const meta = document.createElement('div');
  meta.className = 'course-card__meta';
  meta.innerHTML = `
    <span class="course-card__meta-item">${clockIcon}${duration}</span>
    <span class="course-card__meta-item">${lessonsIcon}${lessons} уроков</span>`;

  const footer = document.createElement('div');
  footer.className = 'course-card__footer';
  const priceBox = document.createElement('div');
  priceBox.className = 'course-card__price';
  priceBox.innerHTML = `${price}<small>${priceNote}</small>`;
  footer.append(priceBox, createButton({ label: buttonLabel, size: 'sm' }));

  body.append(heading, text, meta, footer);
  card.append(cover, body);
  return card;
};
