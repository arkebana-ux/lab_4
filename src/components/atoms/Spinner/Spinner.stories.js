import '../../../styles/tokens.css';
import './Spinner.css';
import { createSpinner } from './Spinner';

export default {
  title: 'Atoms/Spinner',
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    label: { control: 'text' },
    inline: { control: 'boolean' },
  },
};

export const Default = {
  args: { size: 'md', label: 'Загрузка…' },
  render: (args) => createSpinner(args),
};

export const Inline = {
  args: { size: 'sm', label: 'Сохраняем…', inline: true },
  render: (args) => createSpinner(args),
};

export const Sizes = {
  render: () => {
    const row = document.createElement('div');
    row.className = 'ds-row';
    row.style.alignItems = 'flex-start';
    row.append(
      createSpinner({ size: 'sm', label: 'Small' }),
      createSpinner({ size: 'md', label: 'Medium' }),
      createSpinner({ size: 'lg', label: 'Large' }),
    );
    return row;
  },
};
