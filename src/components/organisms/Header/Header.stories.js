import '../../../styles/tokens.css';
import '../../atoms/Button/Button.css';
import './Header.css';
import { createHeader } from './Header';

export default {
  title: 'Organisms/Header',
  tags: ['autodocs'],
  argTypes: {
    brand: { control: 'text' },
    active: { control: 'text' },
    cta: { control: 'text' },
    login: { control: 'text' },
  },
};

export const Default = {
  render: (args) => createHeader(args),
};

export const TeachersActive = {
  args: { active: 'Преподаватели' },
  render: (args) => createHeader(args),
};

export const Product = {
  args: { brand: 'EduKit', tagline: 'Платформа', cta: 'Попробовать бесплатно', login: 'Вход' },
  render: (args) => createHeader(args),
};
