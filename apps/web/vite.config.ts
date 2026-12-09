import { defineConfig, type PluginOption } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // <-- Fixed: was 'tailwindcss/vite'

export default defineConfig({
  plugins: [
    ...react(),        // <-- Fixed: removed the spread operator '...'
    tailwindcss()
  ] as PluginOption[]
});