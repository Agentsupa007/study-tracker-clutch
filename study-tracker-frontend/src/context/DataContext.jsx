import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { SEED_WEEKS, SEED_RESOURCES, SEED_BACKEND_TOPICS, SEED_API_TESTS } from '../utils/seedData'
import { weeksApi, resourcesApi, backendApi, statsApi } from '../api/client'
import toast from 'react-hot-toast'

const DataContext = createContext()
export const useData = () => useContext(DataContext)

const USE_API = !!import.meta.env.VITE_API_URL

const STORAGE = {
  weeks: 'st_weeks_v1',
  resources: 'st_resources_v1',
  backendTopics: 'st_backend_topics_v1',
  apiTests: 'st_api_tests_v1',
  stats: 'st_stats_v1'
}

const uid = () => Math.random().toString(36).slice(2, 10)

const seedWeeks = () => SEED_WEEKS.map((w, wi) => ({
  _id: 'w' + (wi + 1),
  num: w.num,
  label: w.label,
  dates: w.dates,
  startDate: w.startDate,
  endDate: w.endDate,
  groups: w.groups.map((g, gi) => ({
    _id: `w${wi+1}g${gi}`,
    label: g.label,
    tasks: g.tasks.map((t, ti) => ({
      _id: `w${wi+1}g${gi}t${ti}`,
      text: t,
      done: false,
      note: ''
    }))
  }))
}))

const loadLS = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch { return fallback }
}
const saveLS = (key, val) => {
  try { localStorage.setItem(key, JSON.stringify(val)) } catch {}
}

export function DataProvider({ children }) {
  const [weeks, setWeeks] = useState(() => USE_API ? [] : loadLS(STORAGE.weeks, seedWeeks()))
  const [resources, setResources] = useState(() => USE_API ? [] : loadLS(STORAGE.resources, SEED_RESOURCES))
  const [backendTopics, setBackendTopics] = useState(() => USE_API ? [] : loadLS(STORAGE.backendTopics, SEED_BACKEND_TOPICS))
  const [apiTests, setApiTests] = useState(() => USE_API ? [] : loadLS(STORAGE.apiTests, SEED_API_TESTS))
  const [stats, setStats] = useState(() => USE_API ? { streak: 0, pomosToday: 0 } : loadLS(STORAGE.stats, {
    streak: 0, lastActiveDate: '', pomosToday: 0, pomosDate: ''
  }))
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(USE_API)
  const [apiError, setApiError] = useState(null)

  useEffect(() => {
    if (!USE_API) return
    let mounted = true
    async function bootstrap() {
      try {
        setLoading(true)
        const [w, r, t, a, s] = await Promise.all([
          weeksApi.getAll(),
          resourcesApi.getAll(),
          backendApi.getTopics(),
          backendApi.getApis(),
          statsApi.get()
        ])
        if (!mounted) return
        setWeeks(w)
        setResources(r)
        setBackendTopics(t)
        setApiTests(a)
        setStats(s)
        setApiError(null)
      } catch (err) {
        if (!mounted) return
        setApiError(err.message)
        toast.error(`API connection failed — ${err.message}`)
      } finally {
        if (mounted) setLoading(false)
      }
    }
    bootstrap()
    return () => { mounted = false }
  }, [])

  useEffect(() => { if (!USE_API) saveLS(STORAGE.weeks, weeks) }, [weeks])
  useEffect(() => { if (!USE_API) saveLS(STORAGE.resources, resources) }, [resources])
  useEffect(() => { if (!USE_API) saveLS(STORAGE.backendTopics, backendTopics) }, [backendTopics])
  useEffect(() => { if (!USE_API) saveLS(STORAGE.apiTests, apiTests) }, [apiTests])
  useEffect(() => { if (!USE_API) saveLS(STORAGE.stats, stats) }, [stats])

  const flashSaving = useCallback(() => {
    setSaving(true)
    setTimeout(() => setSaving(false), 600)
  }, [])

  const todayStr = () => new Date().toISOString().slice(0, 10)

  const updateStreakOnActivity = useCallback(() => {
    if (USE_API) return
    setStats(prev => {
      const today = todayStr()
      if (prev.lastActiveDate === today) return prev
      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      const yStr = yesterday.toISOString().slice(0, 10)
      let newStreak = 1
      if (prev.lastActiveDate === yStr) newStreak = (prev.streak || 0) + 1
      return { ...prev, streak: newStreak, lastActiveDate: today }
    })
  }, [])

  const refreshStats = useCallback(async () => {
    if (!USE_API) return
    try { setStats(await statsApi.get()) } catch {}
  }, [])

  const toggleTask = useCallback(async (weekId, groupId, taskId) => {
    setWeeks(prev => prev.map(w => w._id !== weekId ? w : {
      ...w,
      groups: w.groups.map(g => g._id !== groupId ? g : {
        ...g,
        tasks: g.tasks.map(t => t._id !== taskId ? t : { ...t, done: !t.done })
      })
    }))
    flashSaving()
    if (USE_API) {
      try { await weeksApi.toggleTask(weekId, groupId, taskId); await refreshStats() }
      catch (e) { toast.error('Failed to save'); }
    } else {
      updateStreakOnActivity()
    }
  }, [flashSaving, updateStreakOnActivity, refreshStats])

  const updateTaskNote = useCallback(async (weekId, groupId, taskId, note) => {
    setWeeks(prev => prev.map(w => w._id !== weekId ? w : {
      ...w,
      groups: w.groups.map(g => g._id !== groupId ? g : {
        ...g,
        tasks: g.tasks.map(t => t._id !== taskId ? t : { ...t, note })
      })
    }))
    flashSaving()
    if (USE_API) {
      try { await weeksApi.updateTask(weekId, groupId, taskId, { note }) }
      catch (e) { toast.error('Failed to save note') }
    }
  }, [flashSaving])

  const updateTaskText = useCallback(async (weekId, groupId, taskId, text) => {
    setWeeks(prev => prev.map(w => w._id !== weekId ? w : {
      ...w,
      groups: w.groups.map(g => g._id !== groupId ? g : {
        ...g,
        tasks: g.tasks.map(t => t._id !== taskId ? t : { ...t, text })
      })
    }))
    flashSaving()
    if (USE_API) {
      try { await weeksApi.updateTask(weekId, groupId, taskId, { text }) }
      catch (e) { toast.error('Failed to update task') }
    }
  }, [flashSaving])

  const addTask = useCallback(async (weekId, groupId, text) => {
    if (!text.trim()) return
    flashSaving()
    if (USE_API) {
      try {
        const created = await weeksApi.addTask(weekId, groupId, text.trim())
        setWeeks(prev => prev.map(w => w._id !== weekId ? w : {
          ...w,
          groups: w.groups.map(g => g._id !== groupId ? g : {
            ...g,
            tasks: [...g.tasks, { _id: created._id || created.id, text: created.text, done: created.done, note: created.note }]
          })
        }))
      } catch (e) { toast.error('Failed to add task') }
    } else {
      const newTask = { _id: 't' + uid(), text: text.trim(), done: false, note: '' }
      setWeeks(prev => prev.map(w => w._id !== weekId ? w : {
        ...w,
        groups: w.groups.map(g => g._id !== groupId ? g : { ...g, tasks: [...g.tasks, newTask] })
      }))
    }
  }, [flashSaving])

  const removeTask = useCallback(async (weekId, groupId, taskId) => {
    setWeeks(prev => prev.map(w => w._id !== weekId ? w : {
      ...w,
      groups: w.groups.map(g => g._id !== groupId ? g : {
        ...g,
        tasks: g.tasks.filter(t => t._id !== taskId)
      })
    }))
    flashSaving()
    if (USE_API) {
      try { await weeksApi.removeTask(weekId, groupId, taskId) }
      catch (e) { toast.error('Failed to delete task') }
    }
  }, [flashSaving])

  const addGroup = useCallback(async (weekId, label) => {
    if (!label.trim()) return
    flashSaving()
    if (USE_API) {
      try {
        const created = await weeksApi.addGroup(weekId, label.trim())
        setWeeks(prev => prev.map(w => w._id !== weekId ? w : {
          ...w,
          groups: [...w.groups, { _id: created._id || created.id, label: created.label, tasks: [] }]
        }))
      } catch (e) { toast.error('Failed to add group') }
    } else {
      const newGroup = { _id: 'g' + uid(), label: label.trim(), tasks: [] }
      setWeeks(prev => prev.map(w => w._id !== weekId ? w : { ...w, groups: [...w.groups, newGroup] }))
    }
  }, [flashSaving])

  const removeGroup = useCallback(async (weekId, groupId) => {
    setWeeks(prev => prev.map(w => w._id !== weekId ? w : {
      ...w, groups: w.groups.filter(g => g._id !== groupId)
    }))
    flashSaving()
    if (USE_API) {
      try { await weeksApi.removeGroup(weekId, groupId) }
      catch (e) { toast.error('Failed to delete group') }
    }
  }, [flashSaving])

  const addWeek = useCallback(async (data) => {
    flashSaving()
    if (USE_API) {
      try {
        const created = await weeksApi.create(data)
        setWeeks(prev => [...prev, { ...created, _id: created._id || created.id }])
      } catch (e) { toast.error('Failed to add week') }
    } else {
      const num = weeks.length + 1
      setWeeks(prev => [...prev, {
        _id: 'w' + uid(), num,
        label: data.label || `Week ${num}`,
        dates: data.dates || '',
        startDate: data.startDate || '',
        endDate: data.endDate || '',
        groups: []
      }])
    }
  }, [weeks.length, flashSaving])

  const updateWeekMeta = useCallback(async (weekId, data) => {
    setWeeks(prev => prev.map(w => w._id !== weekId ? w : { ...w, ...data }))
    flashSaving()
    if (USE_API) {
      try { await weeksApi.update(weekId, data) }
      catch (e) { toast.error('Failed to update week') }
    }
  }, [flashSaving])

  const removeWeek = useCallback(async (weekId) => {
    setWeeks(prev => prev.filter(w => w._id !== weekId))
    flashSaving()
    if (USE_API) {
      try { await weeksApi.remove(weekId) }
      catch (e) { toast.error('Failed to delete week') }
    }
  }, [flashSaving])

  const addResource = useCallback(async (res) => {
    flashSaving()
    if (USE_API) {
      try {
        const created = await resourcesApi.create(res)
        setResources(prev => [...prev, created])
      } catch (e) { toast.error('Failed to add resource') }
    } else {
      setResources(prev => [...prev, { ...res, id: 'r' + uid() }])
    }
  }, [flashSaving])

  const removeResource = useCallback(async (id) => {
    setResources(prev => prev.filter(r => r.id !== id))
    flashSaving()
    if (USE_API) {
      try { await resourcesApi.remove(id) }
      catch (e) { toast.error('Failed to delete resource') }
    }
  }, [flashSaving])

  const toggleBackendTopic = useCallback(async (id) => {
    setBackendTopics(prev => prev.map(t => t.id !== id ? t : { ...t, done: !t.done }))
    flashSaving()
    if (USE_API) {
      try { await backendApi.toggleTopic(id); await refreshStats() }
      catch (e) { toast.error('Failed to save') }
    } else {
      updateStreakOnActivity()
    }
  }, [flashSaving, updateStreakOnActivity, refreshStats])

  const updateBackendTopicNote = useCallback(async (id, note) => {
    setBackendTopics(prev => prev.map(t => t.id !== id ? t : { ...t, note }))
    flashSaving()
    if (USE_API) {
      try { await backendApi.saveTopicNote(id, note) }
      catch (e) { toast.error('Failed to save note') }
    }
  }, [flashSaving])

  const toggleApiTest = useCallback(async (id) => {
    setApiTests(prev => prev.map(t => t.id !== id ? t : { ...t, done: !t.done }))
    flashSaving()
    if (USE_API) {
      try { await backendApi.toggleApi(id); await refreshStats() }
      catch (e) { toast.error('Failed to save') }
    } else {
      updateStreakOnActivity()
    }
  }, [flashSaving, updateStreakOnActivity, refreshStats])

  const updateApiTestNote = useCallback(async (id, note) => {
    setApiTests(prev => prev.map(t => t.id !== id ? t : { ...t, note }))
    flashSaving()
    if (USE_API) {
      try { await backendApi.saveApiNote(id, note) }
      catch (e) { toast.error('Failed to save note') }
    }
  }, [flashSaving])

  const completePomodoro = useCallback(async () => {
    flashSaving()
    if (USE_API) {
      try {
        const updated = await statsApi.pomodoroComplete()
        setStats(prev => ({ ...prev, ...updated }))
      } catch (e) { toast.error('Failed to record pomodoro') }
    } else {
      setStats(prev => {
        const today = todayStr()
        if (prev.pomosDate !== today) return { ...prev, pomosToday: 1, pomosDate: today }
        return { ...prev, pomosToday: (prev.pomosToday || 0) + 1 }
      })
    }
  }, [flashSaving])

  const resetAll = useCallback(() => {
    if (USE_API) {
      toast.error('Reset disabled in API mode — use the backend seed script with --force')
      return
    }
    if (!confirm('Reset all data? This cannot be undone.')) return
    Object.values(STORAGE).forEach(k => localStorage.removeItem(k))
    setWeeks(seedWeeks())
    setResources(SEED_RESOURCES)
    setBackendTopics(SEED_BACKEND_TOPICS)
    setApiTests(SEED_API_TESTS)
    setStats({ streak: 0, lastActiveDate: '', pomosToday: 0, pomosDate: '' })
  }, [])

  return (
    <DataContext.Provider value={{
      weeks, resources, backendTopics, apiTests, stats, saving, loading, apiError, useApi: USE_API,
      toggleTask, updateTaskNote, updateTaskText, addTask, removeTask,
      addGroup, removeGroup,
      addWeek, updateWeekMeta, removeWeek,
      addResource, removeResource,
      toggleBackendTopic, updateBackendTopicNote,
      toggleApiTest, updateApiTestNote,
      completePomodoro,
      resetAll
    }}>
      {children}
    </DataContext.Provider>
  )
}
