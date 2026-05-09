import { useData } from '../context/DataContext'

function totalsFromWeeks(weeks) {
  let total = 0, done = 0
  weeks.forEach(w => w.groups.forEach(g => g.tasks.forEach(t => {
    total++
    if (t.done) done++
  })))
  return { total, done }
}

export default function StatsGrid() {
  const { weeks, stats, backendTopics, apiTests } = useData()
  const { total, done } = totalsFromWeeks(weeks)
  const backendDone = backendTopics.filter(t => t.done).length + apiTests.filter(t => t.done).length
  const backendTotal = backendTopics.length + apiTests.length

  const cards = [
    { val: stats.streak || 0, label: 'day streak', color: 'text-accent' },
    { val: total ? Math.round(done / total * 100) + '%' : '0%', label: 'overall', color: 'text-accent2' },
    { val: `${done}/${total}`, label: 'tasks done', color: 'text-text1' },
    { val: stats.pomosToday || 0, label: 'pomos today', color: 'text-accent3' }
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border1 border border-border1 rounded-[10px] overflow-hidden my-7">
      {cards.map((c, i) => (
        <div key={i} className="bg-surface px-4 py-[18px] text-center">
          <div className={`text-3xl font-bold leading-none tabular-nums ${c.color}`}>{c.val}</div>
          <div className="font-mono text-[10px] text-muted mt-1.5 uppercase tracking-wider">
            {c.label}
          </div>
        </div>
      ))}
    </div>
  )
}
