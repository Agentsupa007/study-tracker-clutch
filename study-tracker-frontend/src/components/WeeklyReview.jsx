import { useData } from '../context/DataContext'

export default function WeeklyReview() {
  const { weeks } = useData()

  return (
    <div className="card p-5 mb-7">
      {weeks.map(w => {
        const total = w.groups.reduce((s, g) => s + g.tasks.length, 0)
        const done = w.groups.reduce((s, g) => s + g.tasks.filter(t => t.done).length, 0)
        const pct = total ? Math.round(done / total * 100) : 0
        return (
          <div
            key={w._id}
            className="flex items-center justify-between py-2 border-b border-border1 last:border-b-0 text-[13px]"
          >
            <span className="font-mono text-xs text-muted truncate">
              W{w.num} — {w.dates}
            </span>
            <div className="flex items-center gap-2.5 flex-shrink-0">
              <div className="w-20 h-[3px] bg-border1 rounded overflow-hidden">
                <div className="h-[3px] bg-accent" style={{ width: pct + '%' }} />
              </div>
              <span
                className={`font-mono text-xs min-w-[34px] text-right tabular-nums ${
                  pct === 100 ? 'text-accent' : 'text-text1'
                }`}
              >
                {pct}%
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
