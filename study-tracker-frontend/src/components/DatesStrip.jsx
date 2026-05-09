const dates = [
  { label: 'Jun 1 — College step classes', cls: 'bg-[rgba(123,110,246,0.15)] text-[#b0a6ff] border-[rgba(123,110,246,0.25)]', icon: '📚' },
  { label: 'Jul 15 — Birthday', cls: 'bg-[rgba(245,166,35,0.12)] text-[#f5c06a] border-[rgba(245,166,35,0.2)]', icon: '🎂' },
  { label: 'Jul 20 — Year 4 begins', cls: 'bg-[rgba(184,245,102,0.1)] text-accent border-[rgba(184,245,102,0.2)]', icon: '🎓' }
]

export default function DatesStrip() {
  return (
    <div className="flex gap-2 flex-wrap mb-7">
      {dates.map((d, i) => (
        <div
          key={i}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[11px] border ${d.cls}`}
        >
          <span>{d.icon}</span>{d.label}
        </div>
      ))}
    </div>
  )
}
