import Stats from '../models/Stats.js'

const todayStr = () => new Date().toISOString().slice(0, 10)

export const getStats = async (req, res, next) => {
  try {
    const stats = await Stats.getOrCreate()
    if (stats.pomosDate !== todayStr()) {
      stats.pomosToday = 0
      stats.pomosDate = todayStr()
      await stats.save()
    }
    res.json({
      streak: stats.streak,
      lastActiveDate: stats.lastActiveDate,
      pomosToday: stats.pomosToday,
      pomosDate: stats.pomosDate,
      totalPomos: stats.totalPomos,
      totalTasksCompleted: stats.totalTasksCompleted
    })
  } catch (err) { next(err) }
}

export const completePomodoro = async (req, res, next) => {
  try {
    const stats = await Stats.getOrCreate()
    const today = todayStr()
    if (stats.pomosDate !== today) {
      stats.pomosToday = 1
      stats.pomosDate = today
    } else {
      stats.pomosToday = (stats.pomosToday || 0) + 1
    }
    stats.totalPomos = (stats.totalPomos || 0) + 1
    await stats.save()
    res.json({
      streak: stats.streak,
      pomosToday: stats.pomosToday,
      totalPomos: stats.totalPomos
    })
  } catch (err) { next(err) }
}
