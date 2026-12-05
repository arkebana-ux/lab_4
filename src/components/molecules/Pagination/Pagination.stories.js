import '../../../styles/tokens.css';
import './Pagination.css';
import { createPagination } from './Pagination';

export default {
  title: 'Molecules/Pagination',
  tags: ['autodocs'],
  argTypes: {
    pages: { control: { type: 'number', min: 2, max: 9 } },
    current: { control: { type: 'number', min: 1, max: 9 } },
  },
};

export const Default = {
  args: { pages: 5, current: 2 },
  render: (args) => createPagination(args),
};

export const FirstPage = {
  args: { pages: 5, current: 1 },
  render: (args) => createPagination(args),
};

export const LastPage = {
  args: { pages: 5, current: 5 },
  render: (args) => createPagination(args),
};
