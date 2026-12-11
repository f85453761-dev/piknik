import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// LOKAL SINASH UCHUN: `npm run dev` da ham /api/send-order ishlashi uchun kichik "vosita".
// Vercel'da bu kerak emas (u yerda api/send-order.js o'zi funksiya bo'lib ishlaydi).
// Token va chat id loyiha papkasidagi .env.local faylidan o'qiladi (u gitga tushmaydi).
function localApi(env) {
  return {
    name: 'piknik-local-api',
    configureServer(server) {
      server.middlewares.use('/api/send-order', async (req, res) => {
        // Faqat TELEGRAM_ bilan boshlanadigan qiymatlarni funksiyaga beramiz
        for (const key of Object.keys(env)) {
          if (key.startsWith('TELEGRAM_')) process.env[key] = env[key]
        }

        // Vercel dagidek res.status(...).json(...) ishlashi uchun
        res.status = (code) => {
          res.statusCode = code
          return res
        }
        res.json = (data) => {
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(data))
        }

        // So'rov tanasini (JSON) o'qiymiz, hajmi 100 KB dan oshmasin
        let raw = ''
        for await (const chunk of req) {
          raw += chunk
          if (raw.length > 100_000) return res.status(413).json({ ok: false, error: 'invalid' })
        }
        try {
          req.body = raw ? JSON.parse(raw) : null
        } catch {
          req.body = null
        }

        try {
          const mod = await server.ssrLoadModule('/api/send-order.js')
          await mod.default(req, res)
        } catch (err) {
          console.error('api/send-order xatosi:', err)
          if (!res.writableEnded) res.status(500).json({ ok: false, error: 'server' })
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), localApi(env)],
  }
})
