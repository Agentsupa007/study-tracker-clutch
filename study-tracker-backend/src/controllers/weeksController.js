import Week from '../models/Week.js'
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

export const getAllWeeks = async (req, res, next) => {
  try {
    const weeks = await Week.find().sort({ order: 1, num: 1 }).lean()
    const transformed = weeks.map(w => ({
      _id: w._id.toString(),
      num: w.num,
      label: w.label,
      dates: w.dates,
      startDate: w.startDate,
      endDate: w.endDate,
      groups: w.groups.map(g => ({
        _id: g._id.toString(),
        label: g.label,
        tasks: g.tasks.map(t => ({
          _id: t._id.toString(),
          text: t.text,
          done: t.done,
          note: t.note
        }))
      }))
    }))
    res.json(transformed)
  } catch (err) { next(err) }
}

export const createWeek = async (req, res, next) => {
  try {
    const { label, dates, startDate, endDate, groups } = req.body
    if (!label) return res.status(400).json({ error: 'label is required' })
    const count = await Week.countDocuments()
    const week = await Week.create({
      num: count + 1,
      label,
      dates: dates || '',
      startDate: startDate || '',
      endDate: endDate || '',
      groups: groups || [],
      order: count
    })
    res.status(201).json(week)
  } catch (err) { next(err) }
}

export const updateWeek = async (req, res, next) => {
  try {
    const { id } = req.params
    const updates = req.body
    delete updates._id
    delete updates.groups
    const week = await Week.findByIdAndUpdate(id, updates, { new: true })
    if (!week) return res.status(404).json({ error: 'Week not found' })
    res.json(week)
  } catch (err) { next(err) }
}

export const deleteWeek = async (req, res, next) => {
  try {
    const { id } = req.params
    const week = await Week.findByIdAndDelete(id)
    if (!week) return res.status(404).json({ error: 'Week not found' })
    res.json({ success: true })
  } catch (err) { next(err) }
}

export const addGroup = async (req, res, next) => {
  try {
    const { id } = req.params
    const { label } = req.body
    if (!label) return res.status(400).json({ error: 'label is required' })
    const week = await Week.findById(id)
    if (!week) return res.status(404).json({ error: 'Week not found' })
    week.groups.push({ label, tasks: [] })
    await week.save()
    res.status(201).json(week.groups[week.groups.length - 1])
  } catch (err) { next(err) }
}

export const deleteGroup = async (req, res, next) => {
  try {
    const { id, groupId } = req.params
    const week = await Week.findById(id)
    if (!week) return res.status(404).json({ error: 'Week not found' })
    week.groups = week.groups.filter(g => g._id.toString() !== groupId)
    await week.save()
    res.json({ success: true })
  } catch (err) { next(err) }
}

export const addTask = async (req, res, next) => {
  try {
    const { id, groupId } = req.params
    const { text } = req.body
    if (!text) return res.status(400).json({ error: 'text is required' })
    const week = await Week.findById(id)
    if (!week) return res.status(404).json({ error: 'Week not found' })
    const group = week.groups.id(groupId)
    if (!group) return res.status(404).json({ error: 'Group not found' })
    group.tasks.push({ text, done: false, note: '' })
    await week.save()
    res.status(201).json(group.tasks[group.tasks.length - 1])
  } catch (err) { next(err) }
}

export const updateTask = async (req, res, next) => {
  try {
    const { id, groupId, taskId } = req.params
    const { text, note, done } = req.body
    const week = await Week.findById(id)
    if (!week) return res.status(404).json({ error: 'Week not found' })
    const group = week.groups.id(groupId)
    if (!group) return res.status(404).json({ error: 'Group not found' })
    const task = group.tasks.id(taskId)
    if (!task) return res.status(404).json({ error: 'Task not found' })
    if (text !== undefined) task.text = text
    if (note !== undefined) task.note = note
    if (done !== undefined) task.done = done
    await week.save()
    res.json(task)
  } catch (err) { next(err) }
}

export const toggleTask = async (req, res, next) => {
  try {
    const { id, groupId, taskId } = req.params
    const week = await Week.findById(id)
    if (!week) return res.status(404).json({ error: 'Week not found' })
    const group = week.groups.id(groupId)
    if (!group) return res.status(404).json({ error: 'Group not found' })
    const task = group.tasks.id(taskId)
    if (!task) return res.status(404).json({ error: 'Task not found' })
    task.done = !task.done
    await week.save()
    if (task.done) {
      await bumpStreak()
      await Stats.findOneAndUpdate({}, { $inc: { totalTasksCompleted: 1 } })
    }
    res.json(task)
  } catch (err) { next(err) }
}

export const deleteTask = async (req, res, next) => {
  try {
    const { id, groupId, taskId } = req.params
    const week = await Week.findById(id)
    if (!week) return res.status(404).json({ error: 'Week not found' })
    const group = week.groups.id(groupId)
    if (!group) return res.status(404).json({ error: 'Group not found' })
    group.tasks = group.tasks.filter(t => t._id.toString() !== taskId)
    await week.save()
    res.json({ success: true })
  } catch (err) { next(err) }
}
