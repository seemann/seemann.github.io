import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rolldownOptions: {
      input: ['index.html', 'components.html', 'imprint.html', 'privacy.html', '404.html'],
    },
  },
});
