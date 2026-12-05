import '../styles/tokens.css';
import '../styles/tokens-dark.css';
import '../styles/global.css';

export default {
  title: 'Foundations/Tokens',
  parameters: { layout: 'fullscreen' },
};

const page = (title, subtitle, content) => {
  const wrap = document.createElement('div');
  wrap.style.padding = '8px 8px 32px';
  wrap.innerHTML = `<h2 style="font-size:24px;margin-bottom:4px">${title}</h2>
    <p style="color:var(--color-semantic-text-muted);margin-bottom:24px;font-size:14px">${subtitle}</p>`;
  wrap.append(content);
  return wrap;
};

const swatch = (name, token) => {
  const item = document.createElement('div');
  item.style.cssText = 'display:flex;flex-direction:column;gap:8px;width:150px';
  item.innerHTML = `
    <div style="height:72px;border-radius:12px;border:1px solid var(--color-semantic-border-default);
      background:var(${token})"></div>
    <code style="font-size:11px;color:var(--color-semantic-text-default)">${name}</code>
    <small style="font-size:10px;color:var(--color-semantic-text-muted)">${token}</small>`;
  return item;
};

const primitiveColors = [
  ['blue-50', '--color-primitive-blue-50'],
  ['blue-100', '--color-primitive-blue-100'],
  ['blue-500', '--color-primitive-blue-500'],
  ['blue-600', '--color-primitive-blue-600'],
  ['blue-700', '--color-primitive-blue-700'],
  ['gray-50', '--color-primitive-gray-50'],
  ['gray-200', '--color-primitive-gray-200'],
  ['gray-500', '--color-primitive-gray-500'],
  ['gray-800', '--color-primitive-gray-800'],
  ['gray-900', '--color-primitive-gray-900'],
  ['green-500', '--color-primitive-green-500'],
  ['red-500', '--color-primitive-red-500'],
];

const semanticColors = [
  ['action-primary', '--color-semantic-action-primary'],
  ['action-secondary', '--color-semantic-action-secondary'],
  ['bg-default', '--color-semantic-background-default'],
  ['bg-surface', '--color-semantic-background-surface'],
  ['bg-muted', '--color-semantic-background-muted'],
  ['text-default', '--color-semantic-text-default'],
  ['text-muted', '--color-semantic-text-muted'],
  ['border-default', '--color-semantic-border-default'],
  ['status-success', '--color-semantic-status-success'],
  ['status-warning', '--color-semantic-status-warning'],
  ['status-error', '--color-semantic-status-error'],
  ['accent-teal', '--color-semantic-accent-teal'],
];

const palette = (items) => {
  const grid = document.createElement('div');
  grid.style.cssText = 'display:flex;flex-wrap:wrap;gap:16px';
  items.forEach(([name, token]) => grid.append(swatch(name, token)));
  return grid;
};

export const Colors = {
  render: () => {
    const block = document.createElement('div');
    const h = document.createElement('h3');
    h.textContent = 'Semantic';
    h.style.cssText = 'font-size:14px;margin:0 0 12px';
    const h2 = document.createElement('h3');
    h2.textContent = 'Primitive';
    h2.style.cssText = 'font-size:14px;margin:28px 0 12px';
    block.append(h, palette(semanticColors), h2, palette(primitiveColors));
    return page('Цвета', 'Семантические токены ссылаются на примитивы; тёмная тема переопределяет только semantic-слой.', block);
  },
};

export const Typography = {
  render: () => {
    const block = document.createElement('div');
    block.style.cssText = 'display:flex;flex-direction:column;gap:18px';
    const rows = [
      ['Display / Manrope 700', '48px', '700', 'Manrope', 'Дизайн-система EduKit'],
      ['Heading 1 / Manrope 700', '36px', '700', 'Manrope', 'Обучение без хаоса'],
      ['Heading 2 / Manrope 700', '28px', '700', 'Manrope', 'Программы курсов'],
      ['Heading 3 / Manrope 600', '20px', '600', 'Manrope', 'Frontend-разработчик'],
      ['Body / Inter 400', '16px', '400', 'Inter', 'Компоненты собираются из токенов и проходят визуальную проверку.'],
      ['Caption / Inter 500', '12px', '500', 'Inter', 'Обновлено 5 декабря 2026'],
    ];
    rows.forEach(([label, size, weight, family, text]) => {
      const row = document.createElement('div');
      row.style.cssText = 'border-bottom:1px solid var(--color-semantic-border-default);padding-bottom:12px';
      row.innerHTML = `<div style="font-family:'${family}',sans-serif;font-size:${size};font-weight:${weight};
        line-height:1.2;color:var(--color-semantic-text-default)">${text}</div>
        <code style="font-size:11px;color:var(--color-semantic-text-muted)">${label} · ${size}</code>`;
      block.append(row);
    });
    return page('Типографика', 'Manrope для заголовков, Inter для текста, JetBrains Mono для кода.', block);
  },
};

export const Spacing = {
  render: () => {
    const steps = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16];
    const block = document.createElement('div');
    block.style.cssText = 'display:flex;flex-direction:column;gap:10px;max-width:720px';
    steps.forEach((step) => {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;align-items:center;gap:16px';
      row.innerHTML = `<code style="width:80px;font-size:12px">space-${step}</code>
        <div style="height:18px;width:var(--space-${step});background:var(--color-semantic-action-primary);border-radius:4px"></div>
        <small style="font-size:11px;color:var(--color-semantic-text-muted)">var(--space-${step})</small>`;
      block.append(row);
    });
    return page('Отступы', 'Единая шкала кратна 4 px; все внутренние отступы компонентов берутся из неё.', block);
  },
};

export const RadiiAndShadows = {
  render: () => {
    const block = document.createElement('div');
    block.style.cssText = 'display:flex;flex-wrap:wrap;gap:24px';

    ['sm', 'md', 'lg', 'xl', 'pill'].forEach((radius) => {
      const card = document.createElement('div');
      card.style.cssText = `width:140px;height:90px;display:flex;align-items:flex-end;padding:10px;
        background:var(--color-semantic-background-surface);
        border:1px solid var(--color-semantic-border-default);border-radius:var(--radius-${radius})`;
      card.innerHTML = `<code style="font-size:11px">radius-${radius}</code>`;
      block.append(card);
    });

    ['sm', 'md', 'lg', 'focus'].forEach((shadow) => {
      const card = document.createElement('div');
      card.style.cssText = `width:140px;height:90px;display:flex;align-items:flex-end;padding:10px;
        background:var(--color-semantic-background-surface);border-radius:12px;
        box-shadow:var(--shadow-${shadow})`;
      card.innerHTML = `<code style="font-size:11px">shadow-${shadow}</code>`;
      block.append(card);
    });

    return page('Радиусы и тени', 'Скругления задают характер интерфейса, тени — глубину без визуального шума.', block);
  },
};

export const Motion = {
  render: () => {
    const block = document.createElement('div');
    block.style.cssText = 'display:flex;flex-direction:column;gap:12px';
    [['fast', '150 ms'], ['base', '250 ms'], ['slow', '400 ms']].forEach(([name, ms]) => {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;align-items:center;gap:16px';
      row.innerHTML = `<code style="width:80px;font-size:12px">duration-${name}</code>
        <div style="font-size:13px;color:var(--color-semantic-text-muted)">${ms} · cubic-bezier(0.4, 0, 0.2, 1)</div>`;
      block.append(row);
    });
    return page('Движение', 'Анимации короткие и функциональные; при prefers-reduced-motion скорость снижается.', block);
  },
};
