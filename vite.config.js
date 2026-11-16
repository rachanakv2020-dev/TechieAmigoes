import { defineConfig } from 'vite';

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  server: { watch: { ignored: ['**/.qa-browser*/**', '**/.npm-cache/**', '**/qa/**'] } },
});
