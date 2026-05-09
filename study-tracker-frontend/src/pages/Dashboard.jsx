import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import StatsGrid from '../components/StatsGrid'
import DatesStrip from '../components/DatesStrip'
import ResourceCards from '../components/ResourceCards'
import Pomodoro from '../components/Pomodoro'
import WeeklyReview from '../components/WeeklyReview'
import WeekCard from '../components/WeekCard'
import { useData } from '../context/DataContext'

function isCurrentWeek(week) {
  if (!week.startDate || !week.endDate) return false
  const now = new Date()
  const start = new Date(week.startDate)
  const end = new Date(week.endDate)
  end.setHours(23, 59, 59)
  return now >= start && now <= end
}

export default function Dashboard() {
  const { weeks, addWeek } = useData()
  const [adding, setAdding] = useState(false)
  const [draft, setDraft] = useState({ label: '', dates: '', startDate: '', endDate: '' })

  const submit = () => {
    if (draft.label.trim()) {
      addWeek(draft)
      setDraft({ label: '', dates: '', startDate: '', endDate: '' })
      setAdding(false)
    }
  }

  return (
    <>
      <StatsGrid />
      <DatesStrip />
      <ResourceCards />
      <Pomodoro />

      <div className="text-[13px] font-bold uppercase tracking-wider text-muted mb-4">
        Weekly summary
      </div>
      <WeeklyReview />

      <div className="flex items-center justify-between mt-7 mb-4">
        <div className="text-[13px] font-bold uppercase tracking-wider text-muted">
          All weeks
        </div>
        {!adding && (
          <button
            onClick={() => setAdding(true)}
            className="btn btn-ghost flex items-center gap-1.5"
          >
            <Plus size={13} /> New week
          </button>
        )}
      </div>

      {adding && (
        <div className="card p-4 mb-3 space-y-2">
          <div className="flex items-center justify-between mb-1">
            <div className="text-[13px] font-semibold">Add new week</div>
            <button onClick={() => setAdding(false)} className="text-muted hover:text-text1">
              <X size={15} />
            </button>
          </div>
          <input
            value={draft.label}
            onChange={e => setDraft({ ...draft, label: e.target.value })}
            placeholder="Week label (e.g. Graphs deep dive)"
            className="input-base w-full"
          />
          <input
            value={draft.dates}
            onChange={e => setDraft({ ...draft, dates: e.target.value })}
            placeholder="Date label (e.g. Jul 27–Aug 2)"
            className="input-base w-full font-mono text-xs"
          />
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-mono text-[10px] text-muted uppercase tracking-wider">Start</label>
              <input
                type="date"
                value={draft.startDate}
                onChange={e => setDraft({ ...draft, startDate: e.target.value })}
                className="input-base w-full mt-1 text-xs"
              />
            </div>
            <div>
              <label className="font-mono text-[10px] text-muted uppercase tracking-wider">End</label>
              <input
                type="date"
                value={draft.endDate}
                onChange={e => setDraft({ ...draft, endDate: e.target.value })}
                className="input-base w-full mt-1 text-xs"
              />
            </div>
          </div>
          <div className="flex gap-2 pt-2">
            <button onClick={submit} className="btn btn-primary">Add week</button>
            <button onClick={() => setAdding(false)} className="btn btn-ghost">Cancel</button>
          </div>
        </div>
      )}

      <div>
        {weeks.map(w => (
          <WeekCard
            key={w._id}
            week={w}
            isCurrent={isCurrentWeek(w)}
          />
        ))}
      </div>
    </>
  )
}
