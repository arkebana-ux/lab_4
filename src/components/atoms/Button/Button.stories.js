import '../../../styles/tokens.css';
import './Button.css';
import { createButton } from './Button';

export default {
  title: 'Atoms/Button',
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    label: { control: 'text' },
    disabled: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
  },
};

const wrap = (nodes) => {
  const row = document.createElement('div');
  row.className = 'ds-row';
  row.append(...nodes);
  return row;
};

export const Primary = {
  args: { variant: 'primary', size: 'md', label: 'Записаться на курс' },
  render: (args) => createButton(args),
};

export const Secondary = {
  args: { variant: 'secondary', size: 'md', label: 'Смотреть программу' },
  render: (args) => createButton(args),
};

export const Ghost = {
  args: { variant: 'ghost', size: 'md', label: 'Подробнее' },
  render: (args) => createButton(args),
};

export const Danger = {
  args: { variant: 'danger', size: 'md', label: 'Отменить запись' },
  render: (args) => createButton(args),
};

export const Sizes = {
  render: () => wrap([
    createButton({ size: 'sm', label: 'Small' }),
    createButton({ size: 'md', label: 'Medium' }),
    createButton({ size: 'lg', label: 'Large' }),
  ]),
};

export const AllVariants = {
  render: () => wrap([
    createButton({ variant: 'primary', label: 'Primary' }),
    createButton({ variant: 'secondary', label: 'Secondary' }),
    createButton({ variant: 'ghost', label: 'Ghost' }),
    createButton({ variant: 'danger', label: 'Danger' }),
  ]),
};

export const States = {
  render: () => {
    const hover = createButton({ label: 'Hover' });
    hover.classList.add('is-hover');
    const focus = createButton({ label: 'Focus' });
    focus.classList.add('is-focus');
    return wrap([
      createButton({ label: 'Default' }),
      hover,
      focus,
      createButton({ label: 'Disabled', disabled: true }),
    ]);
  },
};
