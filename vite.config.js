import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// SPA 单一入口 + 每个工具页通过 hash/query 渲染。
// 采用预渲染友好的静态输出，SEO 由每页注入的 meta 标签（运行时 + 构建时）共同保证。
export default defineConfig({
  plugins: [vue()],
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['vue']
        }
      }
    }
  }
})
