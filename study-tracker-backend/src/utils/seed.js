import 'dotenv/config'
import mongoose from 'mongoose'
import { connectDB } from '../config/db.js'
import Week from '../models/Week.js'
import Resource from '../models/Resource.js'
import BackendTopic from '../models/BackendTopic.js'
import ApiTest from '../models/ApiTest.js'
import Stats from '../models/Stats.js'
import { SEED_WEEKS, SEED_RESOURCES, SEED_BACKEND_TOPICS, SEED_API_TESTS } from './seedData.js'

async function seed() {
  await connectDB()

  const force = process.argv.includes('--force')

  const weekCount = await Week.countDocuments()
  if (weekCount === 0 || force) {
    if (force) await Week.deleteMany({})
    const weeksData = SEED_WEEKS.map((w, i) => ({ ...w, order: i }))
    await Week.insertMany(weeksData)
    console.log(`✅ Seeded ${weeksData.length} weeks`)
  } else {
    console.log(`⏭️  Skipped weeks (${weekCount} already exist) — use --force to overwrite`)
  }

  const resourceCount = await Resource.countDocuments()
  if (resourceCount === 0 || force) {
    if (force) await Resource.deleteMany({})
    const resourcesData = SEED_RESOURCES.map((r, i) => ({ ...r, order: i }))
    await Resource.insertMany(resourcesData)
    console.log(`✅ Seeded ${resourcesData.length} resources`)
  } else {
    console.log(`⏭️  Skipped resources (${resourceCount} already exist)`)
  }

  const topicCount = await BackendTopic.countDocuments()
  if (topicCount === 0 || force) {
    if (force) await BackendTopic.deleteMany({})
    await BackendTopic.insertMany(SEED_BACKEND_TOPICS)
    console.log(`✅ Seeded ${SEED_BACKEND_TOPICS.length} backend topics`)
  } else {
    console.log(`⏭️  Skipped backend topics (${topicCount} already exist)`)
  }

  const apiCount = await ApiTest.countDocuments()
  if (apiCount === 0 || force) {
    if (force) await ApiTest.deleteMany({})
    await ApiTest.insertMany(SEED_API_TESTS)
    console.log(`✅ Seeded ${SEED_API_TESTS.length} API tests`)
  } else {
    console.log(`⏭️  Skipped API tests (${apiCount} already exist)`)
  }

  await Stats.getOrCreate()
  console.log('✅ Stats document ready')

  console.log('\n🎉 Seeding complete!')
  await mongoose.connection.close()
  process.exit(0)
}

seed().catch(err => {
  console.error('❌ Seed failed:', err)
  process.exit(1)
})
