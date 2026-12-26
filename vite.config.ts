import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

function scanProjectMedia() {
  const dir = path.resolve(__dirname, 'public', 'projects');
  const map: Record<string, { mp4?: boolean; webm?: boolean; webp?: boolean }> = {};
  if (!fs.existsSync(dir)) return map;

  for (const file of fs.readdirSync(dir)) {
    const match = file.match(/^(.+)\.(mp4|webm|webp)$/i);
    if (!match) continue;
    const id = match[1];
    const ext = match[2].toLowerCase() as 'mp4' | 'webm' | 'webp';
    map[id] = { ...(map[id] ?? {}), [ext]: true };
  }
  return map;
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './',
  define: {
    __PROJECT_MEDIA__: JSON.stringify(scanProjectMedia()),
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          icons: ['lucide-react'],
        },
      },
    },
  },
});
