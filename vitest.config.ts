import { defineConfig, configDefaults } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/__test__/setup.ts',
    exclude: [...configDefaults.exclude],
    include: ['src/__test__/**/*.{test,spec}.{js,ts,jsx,tsx}'],
  },
});
