import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'

import { connectDB } from './config/db.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'

import weeksRouter from './routes/weeks.js'
import resourcesRouter from './routes/resources.js'
import backendRouter from './routes/backend.js'
import statsRouter from './routes/stats.js'

import Week from './models/Week.js'
import Resource from './models/Resource.js'
import BackendTopic from './models/BackendTopic.js'
import ApiTest from './models/ApiTest.js'
import Stats from './models/Stats.js'
import {
  SEED_WEEKS, SEED_RESOURCES, SEED_BACKEND_TOPICS, SEED_API_TESTS
} from './utils/seedData.js'

const app = express()
const PORT = process.env.PORT || 5000

const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map(s => s.trim())

app.use(helmet())
app.use(cors({
  origin: (origin, cb) => {
    if (!origin) return cb(null, true)
    if (allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
      return cb(null, true)
    }
    cb(new Error(`CORS blocked: ${origin}`))
  },
  credentials: true
}))
app.use(express.json({ limit: '1mb' }))
app.use(morgan('dev'))

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false
})
app.use('/api', limiter)

app.get('/', (req, res) => {
  res.json({
    name: 'Study Tracker API',
    version: '1.0.0',
    status: 'running',
    docs: '/api',
    health: '/health'
  })
})

app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime(), timestamp: new Date().toISOString() })
})

app.use('/api/weeks', weeksRouter)
app.use('/api/resources', resourcesRouter)
app.use('/api/backend', backendRouter)
app.use('/api/stats', statsRouter)

app.get('/api', (req, res) => {
  res.json({
    endpoints: {
      weeks: 'GET/POST /api/weeks, PUT/DELETE /api/weeks/:id, /api/weeks/:id/groups, /api/weeks/:id/groups/:groupId/tasks',
      resources: 'GET/POST /api/resources, DELETE /api/resources/:id',
      backend: 'GET /api/backend/topics, /api/backend/apis (PATCH /toggle, /note)',
      stats: 'GET /api/stats, POST /api/stats/pomodoro'
    }
  })
})

app.use(notFound)
app.use(errorHandler)

async function autoSeedIfEmpty() {
  try {
    const weekCount = await Week.countDocuments()
    if (weekCount === 0) {
      console.log('🌱 Database empty — seeding initial data...')
      await Week.insertMany(SEED_WEEKS.map((w, i) => ({ ...w, order: i })))
      await Resource.insertMany(SEED_RESOURCES.map((r, i) => ({ ...r, order: i })))
      await BackendTopic.insertMany(SEED_BACKEND_TOPICS)
      await ApiTest.insertMany(SEED_API_TESTS)
      await Stats.getOrCreate()
      console.log('✅ Seed complete')
    }
  } catch (err) {
    console.error('Auto-seed warning:', err.message)
  }
}

async function start() {
  await connectDB()
  await autoSeedIfEmpty()
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`)
    console.log(`   API: http://localhost:${PORT}/api`)
    console.log(`   Allowed origins: ${allowedOrigins.join(', ')}`)
  })
}

start().catch(err => {
  console.error('Failed to start server:', err)
  process.exit(1)
})
