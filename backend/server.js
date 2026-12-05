import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import mongoose from 'mongoose'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import contact from './routes/contact.js'
import projects from './routes/projects.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const app = express()
const {
  PORT = 5000,
  MONGO_URI,
  CLIENT_ORIGIN = 'https://syedadmad.site,https://www.syedadmad.site',
} = process.env

const allowedOrigins = CLIENT_ORIGIN.split(',')
  .map((o) => o.trim())
  .filter(Boolean)

app.set('trust proxy', 1)
app.use(
  cors({
    origin(origin, cb) {
      // Allow same-origin requests and configured live domains
      if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
        return cb(null, true)
      }
      return cb(new Error('Origin not allowed by CORS'))
    },
  }),
)
app.use(express.json({ limit: '20kb' }))

app.get('/api/health', (_req, res) =>
  res.json({ ok: true, db: mongoose.connection.readyState === 1 ? 'connected' : 'offline' }),
)
app.use('/api/contact', contact)
app.use('/api/projects', projects)

// Serve built production frontend on the same live domain when frontend/dist exists
const distDir = join(__dirname, '..', 'frontend', 'dist')
if (existsSync(distDir)) {
  app.use(express.static(distDir, { maxAge: '7d', index: false }))
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(join(distDir, 'index.html'))
  })
}

app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({ ok: false, error: 'Something broke on the server.' })
})

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`))

if (MONGO_URI) {
  mongoose
    .connect(MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch((e) => console.warn('MongoDB offline:', e.message))
} else {
  console.warn('No MONGO_URI set. Configure MONGO_URI in your production environment variables.')
}
