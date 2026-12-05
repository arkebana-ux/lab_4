import '../src/styles/tokens.css';
import '../src/styles/tokens-dark.css';
import '../src/styles/global.css';

export const globalTypes = {
  theme: {
    name: 'Theme',
    description: 'Цветовая тема дизайн-системы',
    defaultValue: 'light',
    toolbar: {
      icon: 'paintbrush',
      items: [
        { value: 'light', title: 'Светлая' },
        { value: 'dark', title: 'Тёмная' },
      ],
      dynamicTitle: true,
    },
  },
};

export const decorators = [
  (story, context) => {
    const theme = context.globals.theme || 'light';
    document.documentElement.setAttribute('data-theme', theme);
    document.body.style.background = 'var(--color-semantic-background-default)';
    return story();
  },
];

export const parameters = {
  backgrounds: { disable: true },
  controls: { expanded: true },
  layout: 'padded',
  options: {
    showPanel: false,
  },
};
