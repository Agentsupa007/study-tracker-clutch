import { Bell, BellRing } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useData } from '../context/DataContext'
import toast from 'react-hot-toast'

export default function Header() {
  const { saving } = useData()
  const [notifEnabled, setNotifEnabled] = useState(
    typeof Notification !== 'undefined' && Notification.permission === 'granted'
  )

  useEffect(() => {
    if (notifEnabled) {
      const now = new Date()
      const next9 = new Date(now)
      next9.setHours(9, 0, 0, 0)
      if (now >= next9) next9.setDate(next9.getDate() + 1)
      const ms = next9 - now
      const t = setTimeout(() => {
        if (Notification.permission === 'granted') {
          new Notification('Study Plan', { body: 'Good morning! Time to study. Keep your streak going.' })
        }
      }, ms)
      return () => clearTimeout(t)
    }
  }, [notifEnabled])

  const requestNotif = async () => {
    if (typeof Notification === 'undefined') {
      toast.error('Notifications not supported in this browser')
      return
    }
    const perm = await Notification.requestPermission()
    if (perm === 'granted') {
      setNotifEnabled(true)
      toast.success('Reminders enabled — see you at 9 AM!')
      new Notification('Study Plan', { body: 'Reminders are on. Good luck!' })
    } else {
      toast.error('Permission denied')
    }
  }

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  })

  return (
    <div className="flex items-start justify-between flex-wrap gap-4 py-9 border-b border-border1">
      <div>
        <div className="text-[28px] font-extrabold leading-tight tracking-tight">
          Study<span className="text-accent">.</span>plan
        </div>
        <div className="font-mono text-xs text-muted mt-1.5">{today}</div>
      </div>
      <div className="flex items-center gap-2.5 flex-wrap">
        <span
          className={`font-mono text-[11px] text-muted transition-opacity ${saving ? 'opacity-100' : 'opacity-0'}`}
        >
          saving…
        </span>
        <button
          onClick={requestNotif}
          className={`flex items-center gap-1.5 px-3.5 py-2 border rounded-md text-xs transition-colors ${
            notifEnabled ? 'border-accent text-accent' : 'border-border2 text-muted hover:border-accent hover:text-accent'
          }`}
        >
          {notifEnabled ? <BellRing size={14}/> : <Bell size={14}/>}
          {notifEnabled ? 'Reminders on' : 'Enable reminders'}
        </button>
      </div>
    </div>
  )
}
