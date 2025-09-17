import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {    // vite 개발 서버(5173)에서 /api 요청이 오면 Spring Boot(8080)으로 넘김
      '/api': 'http://localhost:8081',
    },
  },
})

