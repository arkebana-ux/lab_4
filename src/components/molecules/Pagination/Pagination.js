export const createPagination = ({
  pages = 5,
  current = 2,
} = {}) => {
  const nav = document.createElement('nav');
  nav.className = 'pagination';
  nav.setAttribute('aria-label', 'Постраничная навигация');

  const makeButton = (label, page, opts = {}) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `pagination__item${opts.active ? ' is-active' : ''}${opts.nav ? ' pagination__item--nav' : ''}`;
    button.textContent = label;
    if (opts.active) button.setAttribute('aria-current', 'page');
    if (opts.disabled) button.disabled = true;
    if (opts.ariaLabel) button.setAttribute('aria-label', opts.ariaLabel);
    button.dataset.page = String(page);
    return button;
  };

  nav.append(
    makeButton('‹', current - 1, {
      nav: true,
      disabled: current <= 1,
      ariaLabel: 'Предыдущая страница',
    }),
  );

  for (let page = 1; page <= pages; page += 1) {
    nav.append(makeButton(String(page), page, { active: page === current }));
  }

  nav.append(
    makeButton('›', current + 1, {
      nav: true,
      disabled: current >= pages,
      ariaLabel: 'Следующая страница',
    }),
  );

  return nav;
};
