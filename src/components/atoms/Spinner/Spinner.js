export const createSpinner = ({
  size = 'md',
  label = 'Загрузка…',
  inline = false,
} = {}) => {
  const wrap = document.createElement('span');
  wrap.className = `spinner-wrap${inline ? ' spinner-wrap--inline' : ''}`;
  wrap.setAttribute('role', 'status');
  wrap.setAttribute('aria-live', 'polite');

  const spinner = document.createElement('span');
  spinner.className = `spinner spinner--${size}`;
  wrap.append(spinner);

  if (label) {
    const text = document.createElement('span');
    text.className = 'spinner__label';
    text.textContent = label;
    wrap.append(text);
  }
  return wrap;
};
