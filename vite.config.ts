import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Deployed at https://abhishek-sain.github.io/bigcreater65-demo-restaurant/
export default defineConfig({
  base: '/bigcreater65-demo-restaurant/',
  plugins: [react(), tailwindcss()],
})
