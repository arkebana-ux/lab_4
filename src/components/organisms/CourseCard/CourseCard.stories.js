import '../../../styles/tokens.css';
import '../../atoms/Badge/Badge.css';
import '../../atoms/Button/Button.css';
import './CourseCard.css';
import { createCourseCard } from './CourseCard';

export default {
  title: 'Organisms/CourseCard',
  tags: ['autodocs'],
  argTypes: {
    accent: { control: 'select', options: ['indigo', 'teal', 'amber', 'rose'] },
    title: { control: 'text' },
    description: { control: 'text' },
    level: { control: 'text' },
    duration: { control: 'text' },
    lessons: { control: 'number' },
    price: { control: 'text' },
    badge: { control: 'text' },
  },
};

export const Frontend = {
  args: {
    title: 'Frontend-разработчик',
    description: 'HTML, CSS, JavaScript и React с нуля до первого оффера.',
    level: 'Начальный',
    duration: '8 месяцев',
    lessons: 42,
    price: '12 900 ₽',
    badge: 'Хит продаж',
    accent: 'indigo',
  },
  render: (args) => createCourseCard(args),
};

export const Python = {
  args: {
    title: 'Python-разработчик',
    description: 'Backend на Django и FastAPI, работа с базами данных и API.',
    level: 'Средний',
    duration: '10 месяцев',
    lessons: 56,
    price: '15 400 ₽',
    badge: '',
    accent: 'teal',
  },
  render: (args) => createCourseCard(args),
};

export const UX = {
  args: {
    title: 'UX/UI-дизайнер',
    description: 'Исследования, прототипы и дизайн-системы в Figma.',
    level: 'Начальный',
    duration: '6 месяцев',
    lessons: 32,
    price: '11 200 ₽',
    badge: 'Новинка',
    accent: 'rose',
  },
  render: (args) => createCourseCard(args),
};

export const Grid = {
  render: () => {
    const grid = document.createElement('div');
    grid.style.display = 'flex';
    grid.style.flexWrap = 'wrap';
    grid.style.gap = '24px';
    grid.append(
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
    return grid;
  },
};
