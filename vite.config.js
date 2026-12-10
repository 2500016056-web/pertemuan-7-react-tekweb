import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/pertemuan-7-react-tekweb/',
  devtools: { apply: 'serve' },
  plugins: [react(), tailwindcss()],
})