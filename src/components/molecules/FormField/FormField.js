import { createInput } from '../../atoms/Input/Input.js';

let fieldId = 0;

export const createFormField = ({
  label = 'Email',
  type = 'email',
  placeholder = 'student@example.com',
  value = '',
  hint = '',
  error = '',
  required = false,
  disabled = false,
  size = 'md',
} = {}) => {
  fieldId += 1;
  const id = `field-${fieldId}`;

  const wrap = document.createElement('div');
  wrap.className = 'form-field';

  const labelEl = document.createElement('label');
  labelEl.className = 'form-field__label';
  labelEl.htmlFor = id;
  labelEl.textContent = label;
  if (required) {
    const mark = document.createElement('span');
    mark.className = 'form-field__required';
    mark.textContent = ' *';
    labelEl.append(mark);
  }

  const input = createInput({
    type,
    placeholder,
    value,
    disabled,
    size,
    invalid: Boolean(error),
    name: id,
  });
  input.id = id;

  wrap.append(labelEl, input);

  if (error) {
    const errorEl = document.createElement('span');
    errorEl.className = 'form-field__error';
    errorEl.id = `${id}-error`;
    errorEl.textContent = error;
    input.setAttribute('aria-describedby', errorEl.id);
    wrap.append(errorEl);
  } else if (hint) {
    const hintEl = document.createElement('span');
    hintEl.className = 'form-field__hint';
    hintEl.id = `${id}-hint`;
    hintEl.textContent = hint;
    input.setAttribute('aria-describedby', hintEl.id);
    wrap.append(hintEl);
  }

  return wrap;
};
