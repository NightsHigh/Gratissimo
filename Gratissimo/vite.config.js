import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ command, mode }) => {
  // VITE_API_URL is baked into the bundle at build time, so a build without it
  // would ship a site that calls "undefined/api/...". Stop the build instead.
  const env = loadEnv(mode, process.cwd(), 'VITE_')

  if (command === 'build' && !env.VITE_API_URL) {
    throw new Error('VITE_API_URL is not set. Set it to the public URL of the API, e.g. https://gratissimo-api.example.com')
  }

  return {
    plugins: [vue()],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) }
    }
  }
})
