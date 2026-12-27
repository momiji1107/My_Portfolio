import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],

  // GitHub Pages用のベースパス
  base: '/My_Portfolio/',

  build: {
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'index.html'),
        news: resolve(process.cwd(), 'news.html'),

        // 作品詳細ページ
        shinzuiremake: resolve(process.cwd(), 'works/shinzuiremake.html'),
        voxeleditor: resolve(process.cwd(), 'works/voxeleditor.html'),
        slimehero: resolve(process.cwd(), 'works/slimehero.html'),
        shinzui: resolve(process.cwd(), 'works/shinzui.html'),
        puzzleknights: resolve(process.cwd(), 'works/puzzleknights.html'),
        lostofmusic: resolve(process.cwd(), 'works/lostofmusic.html'),
      },
    },
  },
})