import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    // fail loudly instead of silently moving to another port if 3000 is taken
    strictPort: true,
    open: true,
    // forward API calls to the Express server during development
    proxy: {
      '/graphql': 'http://localhost:3001',
    },
  },
  build: {
    // server/server.js serves the production build from client/build
    outDir: 'build',
  },
});
