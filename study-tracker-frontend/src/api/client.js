import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000
})

api.interceptors.response.use(
  r => r,
  err => {
    const msg = err.response?.data?.error || err.message || 'Network error'
    console.error('API error:', msg)
    return Promise.reject(new Error(msg))
  }
)

export const weeksApi = {
  getAll: () => api.get('/weeks').then(r => r.data),
  create: (w) => api.post('/weeks', w).then(r => r.data),
  update: (id, data) => api.put(`/weeks/${id}`, data).then(r => r.data),
  remove: (id) => api.delete(`/weeks/${id}`).then(r => r.data),

  addGroup: (weekId, label) =>
    api.post(`/weeks/${weekId}/groups`, { label }).then(r => r.data),
  removeGroup: (weekId, groupId) =>
    api.delete(`/weeks/${weekId}/groups/${groupId}`).then(r => r.data),

  addTask: (weekId, groupId, text) =>
    api.post(`/weeks/${weekId}/groups/${groupId}/tasks`, { text }).then(r => r.data),
  updateTask: (weekId, groupId, taskId, data) =>
    api.put(`/weeks/${weekId}/groups/${groupId}/tasks/${taskId}`, data).then(r => r.data),
  toggleTask: (weekId, groupId, taskId) =>
    api.patch(`/weeks/${weekId}/groups/${groupId}/tasks/${taskId}/toggle`).then(r => r.data),
  removeTask: (weekId, groupId, taskId) =>
    api.delete(`/weeks/${weekId}/groups/${groupId}/tasks/${taskId}`).then(r => r.data)
}

export const resourcesApi = {
  getAll: () => api.get('/resources').then(r => r.data),
  create: (r) => api.post('/resources', r).then(res => res.data),
  remove: (id) => api.delete(`/resources/${id}`).then(r => r.data)
}

export const backendApi = {
  getTopics: () => api.get('/backend/topics').then(r => r.data),
  toggleTopic: (id) => api.patch(`/backend/topics/${id}/toggle`).then(r => r.data),
  saveTopicNote: (id, note) =>
    api.patch(`/backend/topics/${id}/note`, { note }).then(r => r.data),

  getApis: () => api.get('/backend/apis').then(r => r.data),
  toggleApi: (id) => api.patch(`/backend/apis/${id}/toggle`).then(r => r.data),
  saveApiNote: (id, note) =>
    api.patch(`/backend/apis/${id}/note`, { note }).then(r => r.data)
}

export const statsApi = {
  get: () => api.get('/stats').then(r => r.data),
  pomodoroComplete: () => api.post('/stats/pomodoro').then(r => r.data)
}

export default api
