import '../../../styles/tokens.css';
import './Badge.css';
import { createBadge } from './Badge';

export default {
  title: 'Atoms/Badge',
  tags: ['autodocs'],
  argTypes: {
    tone: { control: 'select', options: ['info', 'success', 'warning', 'error', 'neutral'] },
    size: { control: 'select', options: ['sm', 'md'] },
    dot: { control: 'boolean' },
    label: { control: 'text' },
  },
};

export const Info = {
  args: { label: 'Новинка', tone: 'info', size: 'md' },
  render: (args) => createBadge(args),
};

export const Success = {
  args: { label: 'Записан', tone: 'success', size: 'md', dot: true },
  render: (args) => createBadge(args),
};

export const Warning = {
  args: { label: 'Осталось 2 места', tone: 'warning', size: 'md' },
  render: (args) => createBadge(args),
};

export const Error = {
  args: { label: 'Набор закрыт', tone: 'error', size: 'md' },
  render: (args) => createBadge(args),
};

export const AllTones = {
  render: () => {
    const row = document.createElement('div');
    row.className = 'ds-row';
    row.append(
      createBadge({ label: 'Info', tone: 'info' }),
      createBadge({ label: 'Success', tone: 'success', dot: true }),
      createBadge({ label: 'Warning', tone: 'warning' }),
      createBadge({ label: 'Error', tone: 'error' }),
      createBadge({ label: 'Neutral', tone: 'neutral' }),
    );
    return row;
  },
};
