import '../../../styles/tokens.css';
import './Avatar.css';
import { createAvatar } from './Avatar';
import avatarA from '../../../assets/avatar-a.svg';
import avatarB from '../../../assets/avatar-b.svg';

export default {
  title: 'Atoms/Avatar',
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg', 'xl'] },
    status: { control: 'select', options: ['', 'online', 'offline'] },
    initials: { control: 'text' },
  },
};

export const Initials = {
  args: { initials: 'АС', size: 'md' },
  render: (args) => createAvatar(args),
};

export const WithImage = {
  args: { src: avatarA, alt: 'Андрей Соколов', size: 'lg', status: 'online' },
  render: (args) => createAvatar(args),
};

export const Sizes = {
  render: () => {
    const row = document.createElement('div');
    row.className = 'ds-row';
    row.append(
      createAvatar({ src: avatarA, alt: 'Андрей', size: 'sm' }),
      createAvatar({ src: avatarB, alt: 'Мария', size: 'md' }),
      createAvatar({ src: avatarA, alt: 'Андрей', size: 'lg', status: 'online' }),
      createAvatar({ initials: 'МК', size: 'xl' }),
    );
    return row;
  },
};

export const Statuses = {
  render: () => {
    const row = document.createElement('div');
    row.className = 'ds-row';
    row.append(
      createAvatar({ src: avatarA, alt: 'Онлайн', size: 'lg', status: 'online' }),
      createAvatar({ src: avatarB, alt: 'Офлайн', size: 'lg', status: 'offline' }),
    );
    return row;
  },
};
