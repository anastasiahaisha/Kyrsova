// Імпортуємо метод defineConfig з Vite для конфігурації проєкту
import { defineConfig } from 'vite';

// Імпортуємо плагін для підтримки React в Vite
import react from '@vitejs/plugin-react';

// Експортуємо конфігурацію для Vite, використовуючи метод defineConfig
export default defineConfig({
  // Додаємо плагін для підтримки React
  plugins: [react()],
  
  // Оптимізація залежностей, виключення 'lucide-react'
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  
  // Налаштування локального сервера
  server: {
    // Вказуємо порт, на якому буде запускатися сервер
    port: 8080, 
  },
});
