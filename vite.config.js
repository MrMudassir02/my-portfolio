import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// ✅ No @tailwindcss/vite import anymore
export default defineConfig({
  plugins: [react()],
});
