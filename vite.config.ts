import { defineConfig, transformWithEsbuild } from 'vite'
import vue from '@vitejs/plugin-vue'

// 开发期依赖预处理与生产代码使用相同的浏览器语法基线。
const target = 'chrome77'

export default defineConfig({
  // 本地档案按来源隔离，固定日常学习入口。
  server: { host: '127.0.0.1', port: 5188 },
  plugins: [
    vue(),
    {
      name: 'chrome77-dev',
      apply: 'serve',
      enforce: 'post',
      // Vite 的热更新脚本和 Vue 模板中也可能出现 Chrome 77 不支持的可选链。
      transform(code, id) {
        if ((id.includes('/vite/dist/client/') || id.endsWith('.vue')) && /\?\.|\?\?/.test(code)) {
          return transformWithEsbuild(code, id, { target, loader: 'js' })
        }
      },
    },
  ],
  esbuild: { target },
  optimizeDeps: { esbuildOptions: { target } },
  build: { target, cssTarget: target },
})
