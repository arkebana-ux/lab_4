import StyleDictionary from 'style-dictionary';

const toVar = (ref) => `var(--${ref.replace(/[{}]/g, '').replace(/\./g, '-')})`;

StyleDictionary.registerFormat({
  name: 'css/dark-variables',
  format: ({ dictionary }) => {
    const lines = dictionary.allTokens
      .filter((token) => token.path[1] === 'semantic')
      .map((token) => {
        const raw = String(token.original.value);
        const value = /^\{[^}]+\}$/.test(raw) ? toVar(raw) : token.value;
        return `  --${token.name}: ${value};`;
      });
    return `[data-theme="dark"] {\n${lines.join('\n')}\n}\n`;
  },
});

const light = [
  'tokens/colors.json',
  'tokens/semantic-light.json',
  'tokens/typography.json',
  'tokens/spacing.json',
  'tokens/radii.json',
  'tokens/shadows.json',
  'tokens/motion.json',
];

const sdLight = new StyleDictionary({
  source: light,
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'src/styles/',
      files: [
        {
          destination: 'tokens.css',
          format: 'css/variables',
          options: { outputReferences: true, selector: ':root' },
        },
      ],
    },
  },
});

await sdLight.buildAllPlatforms();

const sdDark = new StyleDictionary({
  source: ['tokens/colors.json', 'tokens/semantic-dark.json'],
  platforms: {
    dark: {
      transformGroup: 'css',
      buildPath: 'src/styles/',
      files: [
        {
          destination: 'tokens-dark.css',
          format: 'css/dark-variables',
        },
      ],
    },
  },
});

await sdDark.buildAllPlatforms();
console.log('Design tokens built: src/styles/tokens.css, src/styles/tokens-dark.css');
