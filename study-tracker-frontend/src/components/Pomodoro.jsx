import { useState, useEffect, useRef } from 'react'
import { useData } from '../context/DataContext'
import toast from 'react-hot-toast'

const DURATIONS = { focus: 25 * 60, short: 5 * 60, long: 15 * 60 }
const MODE_LABEL = { focus: 'FOCUS', short: 'SHORT BREAK', long: 'LONG BREAK' }

export default function Pomodoro() {
  const { stats, completePomodoro } = useData()
  const [mode, setMode] = useState('focus')
  const [secs, setSecs] = useState(DURATIONS.focus)
  const [running, setRunning] = useState(false)
  const [sessions, setSessions] = useState(0)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSecs(s => {
          if (s <= 1) {
            clearInterval(intervalRef.current)
            handleSessionEnd()
            return 0
          }
          return s - 1
        })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [running])

  const handleSessionEnd = () => {
    setRunning(false)
    if (mode === 'focus') {
      completePomodoro()
      const newSessions = sessions + 1
      setSessions(newSessions)
      const nextMode = newSessions % 4 === 0 ? 'long' : 'short'
      setMode(nextMode)
      setSecs(DURATIONS[nextMode])
      toast.success('Focus session done! Take a break 🎉')
      if (Notification.permission === 'granted') {
        new Notification('Pomodoro', { body: 'Focus session complete! Time for a break.' })
      }
    } else {
      setMode('focus')
      setSecs(DURATIONS.focus)
      toast('Break over — back to focus!', { icon: '⚡' })
      if (Notification.permission === 'granted') {
        new Notification('Pomodoro', { body: 'Break over — time to focus!' })
      }
    }
  }

  const reset = () => {
    setRunning(false)
    setMode('focus')
    setSecs(DURATIONS.focus)
  }

  const skip = () => {
    setRunning(false)
    const next = mode === 'focus' ? 'short' : 'focus'
    setMode(next)
    setSecs(DURATIONS[next])
  }

  const m = Math.floor(secs / 60)
  const s = secs % 60
  const display = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`

  return (
    <div className="card p-6 my-7 flex items-center gap-6 flex-wrap">
      <div className="text-center flex-shrink-0">
        <div className="font-mono text-[44px] font-medium tracking-[2px] leading-none text-accent tabular-nums">
          {display}
        </div>
        <div className="font-mono text-[10px] text-muted uppercase tracking-wider mt-1.5">
          {MODE_LABEL[mode]}
        </div>
      </div>
      <div className="flex-1 min-w-[160px] flex flex-col gap-2">
        <div className="font-mono text-[13px] text-muted">
          {running
            ? mode === 'focus' ? 'Focus — stay on task' : 'Break time — rest!'
            : `Ready — ${DURATIONS[mode] / 60} min ${mode === 'focus' ? 'focus' : 'break'}`}
        </div>
        <div className="flex gap-2 flex-wrap">
          <button onClick={() => setRunning(!running)} className="btn btn-primary">
            {running ? 'Pause' : 'Start'}
          </button>
          <button onClick={reset} className="btn btn-ghost">Reset</button>
          <button onClick={skip} className="btn btn-ghost">Skip</button>
        </div>
        <div className="flex gap-1.5 mt-1">
          {[0, 1, 2, 3].map(i => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full border ${
                i < (stats.pomosToday || 0) % 4
                  ? 'bg-accent border-accent'
                  : 'border-border2'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
