import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', // จำลอง Browser
    globals: true,
    setupFiles: './src/setupTests.js', // ไฟล์ตั้งค่าเริ่มต้นก่อนรันเทส
  },
});