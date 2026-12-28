import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  server: { port: 36410, strictPort: true },
  oxc: { jsx: { runtime: 'automatic' } },
})
