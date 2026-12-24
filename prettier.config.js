export default {
  singleQuote: true,
  printWidth: 120,
  endOfLine: 'auto', // Git on Windows may check out CRLF
  plugins: ['prettier-plugin-astro'],
  astroCompressHTML: 'none', // must match compressHTML in astro.config.ts, or formatting adds visible spaces
};
