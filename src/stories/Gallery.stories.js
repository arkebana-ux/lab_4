import '../styles/tokens.css';
import '../styles/tokens-dark.css';
import '../styles/global.css';
import '../components/atoms/Button/Button.css';
import '../components/atoms/Input/Input.css';
import '../components/atoms/Badge/Badge.css';
import '../components/atoms/Avatar/Avatar.css';
import '../components/atoms/Spinner/Spinner.css';
import '../components/molecules/FormField/FormField.css';
import '../components/molecules/SearchBar/SearchBar.css';
import '../components/molecules/Pagination/Pagination.css';
import '../components/organisms/Header/Header.css';
import '../components/organisms/CourseCard/CourseCard.css';

import { createHeader } from '../components/organisms/Header/Header.js';
import { createCourseCard } from '../components/organisms/CourseCard/CourseCard.js';
import { createSearchBar } from '../components/molecules/SearchBar/SearchBar.js';
import { createFormField } from '../components/molecules/FormField/FormField.js';
import { createPagination } from '../components/molecules/Pagination/Pagination.js';
import { createButton } from '../components/atoms/Button/Button.js';
import { createBadge } from '../components/atoms/Badge/Badge.js';
import { createAvatar } from '../components/atoms/Avatar/Avatar.js';
import avatarA from '../assets/avatar-a.svg';

export default {
  title: 'Overview/Gallery',
  parameters: { layout: 'fullscreen' },
};

const sectionTitle = (text, note) => {
  const el = document.createElement('div');
  el.style.cssText = 'display:flex;align-items:baseline;gap:12px;margin-bottom:16px';
  el.innerHTML = `<h2 style="font-size:22px">${text}</h2>
    <span style="font-size:12px;color:var(--color-semantic-text-muted)">${note}</span>`;
  return el;
};

export const Page = {
  render: () => {
    const page = document.createElement('div');
    page.style.cssText = 'max-width:1120px;margin:0 auto;padding:32px 24px 48px';

    page.append(createHeader({}));

    const intro = document.createElement('div');
    intro.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px;margin:40px 0 32px';
    const introText = document.createElement('div');
    introText.innerHTML = `<h1 style="font-size:34px;max-width:520px">Профессия в IT — без хаоса и лишней теории</h1>
      <p style="margin-top:10px;color:var(--color-semantic-text-muted);max-width:520px">Практика с первого занятия, поддержка наставников и портфолио к выпуску.</p>`;
    const user = document.createElement('div');
    user.style.cssText = 'display:flex;align-items:center;gap:12px';
    user.append(createAvatar({ src: avatarA, alt: 'Студент', size: 'md', status: 'online' }));
    user.append(createBadge({ label: '1 240 студентов онлайн', tone: 'success', size: 'sm', dot: true }));
    intro.append(introText, user);

    const search = createSearchBar({ placeholder: 'Какой навык хотите освоить?', size: 'lg', buttonLabel: 'Подобрать курс' });
    search.style.maxWidth = '640px';
    search.style.marginBottom = '40px';

    const cards = document.createElement('div');
    cards.style.cssText = 'display:flex;flex-wrap:wrap;gap:20px';
    cards.append(
      createCourseCard({}),
      createCourseCard({
        title: 'Python-разработчик',
        description: 'Backend на Django и FastAPI, базы данных и REST API.',
        accent: 'teal',
        level: 'Средний',
        price: '15 400 ₽',
        badge: '',
        lessons: 56,
        duration: '10 месяцев',
      }),
      createCourseCard({
        title: 'UX/UI-дизайнер',
        description: 'Исследования, прототипы и дизайн-системы в Figma.',
        accent: 'rose',
        level: 'Начальный',
        price: '11 200 ₽',
        badge: 'Новинка',
        lessons: 32,
        duration: '6 месяцев',
      }),
    );

    const lower = document.createElement('div');
    lower.style.cssText = 'display:flex;flex-wrap:wrap;gap:32px;align-items:flex-start;margin-top:40px;padding-top:32px;border-top:1px solid var(--color-semantic-border-default)';
    const form = createFormField({
      label: 'Записаться на консультацию',
      type: 'email',
      placeholder: 'student@example.com',
      hint: 'Перезвоним в течение рабочего дня',
      required: true,
    });
    const side = document.createElement('div');
    side.style.cssText = 'display:flex;flex-direction:column;gap:16px';
    side.append(createButton({ label: 'Отправить заявку' }), createPagination({ pages: 5, current: 2 }));

    lower.append(form, side);
    page.append(intro, search, sectionTitle('Программы обучения', 'Organisms / CourseCard'), cards, lower);
    return page;
  },
};
