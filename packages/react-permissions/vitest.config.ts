import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Use jsdom to simulate a browser environment. React needs a DOM to render into.
    environment: 'jsdom',
    // Run this file before each test suite to set up global matchers
    setupFiles: ['./src/test/setup.ts'],
  },
});
