import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Dùng './' để build xong có thể deploy trực tiếp lên GitHub Pages, Vercel, Netlify hoặc thư mục con bất kỳ
  base: './',
  plugins: [react(), tailwindcss()],
});
