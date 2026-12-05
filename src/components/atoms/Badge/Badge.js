export const createBadge = ({
  label = 'Badge',
  tone = 'info',
  size = 'md',
  dot = false,
} = {}) => {
  const badge = document.createElement('span');
  badge.className = `badge badge--${tone} badge--${size}`;
  if (dot) {
    const marker = document.createElement('span');
    marker.className = 'badge__dot';
    badge.append(marker);
  }
  badge.append(document.createTextNode(label));
  return badge;
};
