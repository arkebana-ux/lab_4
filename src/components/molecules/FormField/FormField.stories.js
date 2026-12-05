import '../../../styles/tokens.css';
import '../../atoms/Input/Input.css';
import './FormField.css';
import { createFormField } from './FormField';

export default {
  title: 'Molecules/FormField',
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: ['text', 'email', 'password'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
    hint: { control: 'text' },
    error: { control: 'text' },
  },
};

export const Default = {
  args: {
    label: 'Электронная почта',
    type: 'email',
    placeholder: 'student@example.com',
    hint: 'Пришлём ссылку на вступительное занятие',
    required: true,
  },
  render: (args) => createFormField(args),
};

export const WithError = {
  args: {
    label: 'Электронная почта',
    type: 'email',
    value: 'student@',
    error: 'Проверьте формат адреса: имя@домен.ru',
    required: true,
  },
  render: (args) => createFormField(args),
};

export const Password = {
  args: {
    label: 'Пароль',
    type: 'password',
    placeholder: 'Не менее 8 символов',
    required: true,
  },
  render: (args) => createFormField(args),
};

export const Disabled = {
  args: {
    label: 'Группа',
    type: 'text',
    value: 'IT-22',
    hint: 'Поле заполняется автоматически',
    disabled: true,
  },
  render: (args) => createFormField(args),
};

export const Sizes = {
  render: () => {
    const col = document.createElement('div');
    col.className = 'ds-column';
    col.append(
      createFormField({ label: 'Small', size: 'sm', placeholder: '32 px' }),
      createFormField({ label: 'Medium', size: 'md', placeholder: '40 px' }),
      createFormField({ label: 'Large', size: 'lg', placeholder: '48 px' }),
    );
    return col;
  },
};
