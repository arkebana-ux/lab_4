import '../../../styles/tokens.css';
import '../../atoms/Button/Button.css';
import './SearchBar.css';
import { createSearchBar } from './SearchBar';

export default {
  title: 'Molecules/SearchBar',
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    placeholder: { control: 'text' },
    value: { control: 'text' },
    buttonLabel: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};

export const Default = {
  args: { placeholder: 'Поиск курсов и статей', size: 'md', buttonLabel: 'Найти' },
  render: (args) => createSearchBar(args),
};

export const Filled = {
  args: { value: 'React', size: 'md', buttonLabel: 'Найти' },
  render: (args) => createSearchBar(args),
};

export const Large = {
  args: { placeholder: 'Найти курс по направлению', size: 'lg', buttonLabel: 'Подобрать' },
  render: (args) => createSearchBar(args),
};

export const Compact = {
  args: { placeholder: 'Поиск', size: 'sm', buttonLabel: '' },
  render: (args) => createSearchBar(args),
};

export const Disabled = {
  args: { value: 'HTML и CSS', size: 'md', buttonLabel: 'Найти', disabled: true },
  render: (args) => createSearchBar(args),
};
