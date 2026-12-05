import '../../../styles/tokens.css';
import './Input.css';
import { createInput } from './Input';

export default {
  title: 'Atoms/Input',
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: ['text', 'email', 'password', 'search'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    placeholder: { control: 'text' },
    value: { control: 'text' },
    invalid: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
};

export const Default = {
  args: { type: 'email', placeholder: 'student@example.com', size: 'md' },
  render: (args) => createInput(args),
};

export const WithValue = {
  args: { type: 'text', value: 'Андрей Соколов', size: 'md' },
  render: (args) => createInput(args),
};

export const Invalid = {
  args: { type: 'email', value: 'student@', invalid: true, size: 'md' },
  render: (args) => createInput(args),
};

export const Disabled = {
  args: { type: 'text', value: 'Недоступно', disabled: true, size: 'md' },
  render: (args) => createInput(args),
};

export const Sizes = {
  render: () => {
    const col = document.createElement('div');
    col.className = 'ds-column';
    col.style.maxWidth = '360px';
    col.append(
      createInput({ size: 'sm', placeholder: 'Small — 32 px' }),
      createInput({ size: 'md', placeholder: 'Medium — 40 px' }),
      createInput({ size: 'lg', placeholder: 'Large — 48 px' }),
    );
    return col;
  },
};
