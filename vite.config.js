import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// In local development there is no Vercel, so this small plugin serves /api/chat
// using the same handler. The key is read from .env.local (never committed).
function localApi(env) {
  return {
    name: 'local-api',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        Object.assign(process.env, env)
        const { default: handler } = await server.ssrLoadModule('/api/chat.js')
        await handler(req, res)
      })
    },
  }
}

// base './' lets the built app run from any folder
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    base: './',
    plugins: [react(), localApi(env)],
    test: { environment: 'node', include: ['src/**/*.test.js'] },
  }
})
