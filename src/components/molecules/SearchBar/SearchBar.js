import { createButton } from '../../atoms/Button/Button.js';

const searchIcon = `
<svg class="search-bar__icon" width="18" height="18" viewBox="0 0 24 24" fill="none"
     stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
  <circle cx="11" cy="11" r="7"></circle>
  <path d="m20 20-3.5-3.5"></path>
</svg>`;

export const createSearchBar = ({
  placeholder = 'Поиск курсов и статей',
  value = '',
  buttonLabel = 'Найти',
  size = 'md',
  disabled = false,
} = {}) => {
  const form = document.createElement('form');
  form.className = `search-bar search-bar--${size}`;
  form.setAttribute('role', 'search');
  form.addEventListener('submit', (event) => event.preventDefault());

  const icon = document.createElement('span');
  icon.className = 'search-bar__icon-wrap';
  icon.innerHTML = searchIcon;

  const input = document.createElement('input');
  input.type = 'search';
  input.className = 'search-bar__input';
  input.placeholder = placeholder;
  input.value = value;
  input.disabled = disabled;
  input.setAttribute('aria-label', placeholder);

  form.append(icon, input);

  if (buttonLabel) {
    const button = createButton({
      label: buttonLabel,
      variant: 'primary',
      size: size === 'lg' ? 'md' : 'sm',
      type: 'submit',
      disabled,
    });
    button.classList.add('search-bar__button');
    form.append(button);
  }

  return form;
};
