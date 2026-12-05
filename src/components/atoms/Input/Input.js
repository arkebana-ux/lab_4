export const createInput = ({
  type = 'text',
  placeholder = '',
  value = '',
  size = 'md',
  invalid = false,
  disabled = false,
  name = '',
} = {}) => {
  const input = document.createElement('input');
  input.type = type;
  input.className = `input input--${size}${invalid ? ' input--invalid' : ''}`;
  input.placeholder = placeholder;
  input.value = value;
  input.disabled = disabled;
  if (name) input.name = name;
  if (invalid) input.setAttribute('aria-invalid', 'true');
  return input;
};
