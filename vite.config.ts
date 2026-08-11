import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Site connectivity is patchy — keep the first paint tiny and push
    // everything that isn't needed to start audio into separate chunks.
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('@supabase')) return 'presence'
        },
      },
    },
  },
})
