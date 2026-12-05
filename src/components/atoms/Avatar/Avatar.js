export const createAvatar = ({
  src = '',
  initials = 'АС',
  alt = '',
  size = 'md',
  status = '',
} = {}) => {
  const avatar = document.createElement('span');
  avatar.className = `avatar avatar--${size}${status ? ` avatar--${status}` : ''}`;
  if (src) {
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt || initials;
    avatar.append(img);
  } else {
    avatar.textContent = initials;
    avatar.setAttribute('aria-label', alt || initials);
  }
  return avatar;
};
