import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueRouter from 'vue-router/vite'
import ui from '@nuxt/ui/vite'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  return {
    plugins: [
      vueRouter({
        dts: 'src/route-map.d.ts'
      }),
      vue(),
      ui({
        ui: {
          colors: {
            primary: 'green',
            neutral: 'zinc'
          }
        }
      })
    ],
    server: {
      // The backend has no CORS, so the dev server forwards /api to it.
      proxy: {
        '/api': {
          target: env.VITE_API_PROXY_TARGET || 'http://localhost:3000',
          rewrite: (path) => path.replace(/^\/api/, '')
        }
      }
    }
  }
})
