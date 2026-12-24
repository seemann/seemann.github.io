const camelCase = /^[a-z][a-zA-Z0-9]*$/;

export default {
  extends: 'stylelint-config-recommended',
  plugins: ['stylelint-plugin-use-baseline'],
  referenceFiles: ['src/styles/*.css'], // where the tokens are, so that unknown ones are found
  rules: {
    'custom-property-pattern': camelCase,
    'keyframes-name-pattern': camelCase,
    'no-unknown-custom-properties': true,
    // The same limit as in astro.config.ts. Safari lacks forced-color-adjust, but has no forced colors either.
    'plugin/use-baseline': [true, { available: 'widely', ignoreProperties: { 'forced-color-adjust': ['/.*/'] } }],
    'selector-class-pattern': camelCase,
    'selector-pseudo-class-no-unknown': [true, { ignorePseudoClasses: ['global'] }],
  },
  overrides: [{ files: ['**/*.astro'], customSyntax: 'postcss-html' }],
};
