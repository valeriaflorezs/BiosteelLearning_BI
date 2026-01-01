import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/Biosteel_Learning_Hub/', // DEBE SER EL NOMBRE DE TU REPOSITORIO
})
