export const createButton = ({
  variant = 'primary',
  size = 'md',
  label = 'Кнопка',
  disabled = false,
  fullWidth = false,
  type = 'button',
}) => {
  const btn = document.createElement('button');
  btn.type = type;
  btn.className = `btn btn--${variant} btn--${size}${fullWidth ? ' btn--full' : ''}`;
  btn.textContent = label;
  btn.disabled = disabled;
  return btn;
};
