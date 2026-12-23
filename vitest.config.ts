import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    setupFiles: [],
    include: ['tests/**/*.test.ts'],
    // Report to Orangebeard only where a token is configured (the pipelines)
    reporters: process.env.ORANGEBEARD_TOKEN
      ? ['default', '@orangebeard-io/vitest-orangebeard-reporter']
      : ['default'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src/renderer'),
    },
  },
});
