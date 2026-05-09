import BackendTopic from '../models/BackendTopic.js'
import ApiTest from '../models/ApiTest.js'
import Stats from '../models/Stats.js'

const todayStr = () => new Date().toISOString().slice(0, 10)

async function bumpStreak() {
  const stats = await Stats.getOrCreate()
  const today = todayStr()
  if (stats.lastActiveDate === today) return
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  const yStr = yesterday.toISOString().slice(0, 10)
  if (stats.lastActiveDate === yStr) stats.streak = (stats.streak || 0) + 1
  else stats.streak = 1
  stats.lastActiveDate = today
  await stats.save()
}

const mapTopic = (t) => ({
  id: t._id.toString(),
  section: t.section,
  topic: t.topic,
  done: t.done,
  note: t.note
})

const mapApi = (a) => ({
  id: a._id.toString(),
  name: a.name,
  desc: a.desc,
  done: a.done,
  note: a.note
})

export const getTopics = async (req, res, next) => {
  try {
    const topics = await BackendTopic.find().sort({ order: 1 }).lean()
    res.json(topics.map(mapTopic))
  } catch (err) { next(err) }
}

export const toggleTopic = async (req, res, next) => {
  try {
    const { id } = req.params
    const topic = await BackendTopic.findById(id)
    if (!topic) return res.status(404).json({ error: 'Topic not found' })
    topic.done = !topic.done
    await topic.save()
    if (topic.done) await bumpStreak()
    res.json(mapTopic(topic))
  } catch (err) { next(err) }
}

export const updateTopicNote = async (req, res, next) => {
  try {
    const { id } = req.params
    const { note } = req.body
    const topic = await BackendTopic.findByIdAndUpdate(
      id, { note: note || '' }, { new: true }
    )
    if (!topic) return res.status(404).json({ error: 'Topic not found' })
    res.json(mapTopic(topic))
  } catch (err) { next(err) }
}

export const getApis = async (req, res, next) => {
  try {
    const apis = await ApiTest.find().sort({ order: 1 }).lean()
    res.json(apis.map(mapApi))
  } catch (err) { next(err) }
}

export const toggleApi = async (req, res, next) => {
  try {
    const { id } = req.params
    const api = await ApiTest.findById(id)
    if (!api) return res.status(404).json({ error: 'API not found' })
    api.done = !api.done
    await api.save()
    if (api.done) await bumpStreak()
    res.json(mapApi(api))
  } catch (err) { next(err) }
}

export const updateApiNote = async (req, res, next) => {
  try {
    const { id } = req.params
    const { note } = req.body
    const api = await ApiTest.findByIdAndUpdate(
      id, { note: note || '' }, { new: true }
    )
    if (!api) return res.status(404).json({ error: 'API not found' })
    res.json(mapApi(api))
  } catch (err) { next(err) }
}
