import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    host: true,
  },
  build: {
    target: 'esnext',
    // Hardened production build: no source maps, console/debugger stripped, terser minified.
    sourcemap: false,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        passes: 2,
      },
      format: {
        comments: false,
      },
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) {
            // KH Digital concept engine (60 site configs + renderer) → own chunk
            if (id.replace(/\\/g, '/').includes('/src/sites/')) return 'concept';
            return undefined;
          }
          if (/node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler|@remix-run)[\\/]/.test(id)) {
            return 'vendor';
          }
          if (/node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/.test(id)) {
            return 'motion';
          }
          if (/node_modules[\\/](gsap|lenis|animejs|@formkit)[\\/]/.test(id)) {
            return 'restaurantMotion';
          }
          return undefined;
        },
      },
    },
  },
});
