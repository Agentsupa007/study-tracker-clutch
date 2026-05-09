import { useState } from 'react'
import { Youtube, Plus, X, ExternalLink, Link as LinkIcon } from 'lucide-react'
import { useData } from '../context/DataContext'

const colorMap = {
  red: 'bg-[rgba(245,102,102,0.12)] text-danger',
  amber: 'bg-[rgba(245,166,35,0.12)] text-accent3',
  purple: 'bg-[rgba(123,110,246,0.15)] text-accent2',
  green: 'bg-[rgba(184,245,102,0.1)] text-accent'
}

export default function ResourceCards() {
  const { resources, addResource, removeResource } = useData()
  const [adding, setAdding] = useState(false)
  const [form, setForm] = useState({ title: '', subtitle: '', url: '', color: 'red' })

  const submit = () => {
    if (!form.title || !form.url) return
    addResource({ ...form, icon: 'youtube' })
    setForm({ title: '', subtitle: '', url: '', color: 'red' })
    setAdding(false)
  }

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 mb-7">
        {resources.map(r => (
          <div key={r.id} className="card card-hover relative flex items-center gap-3 px-3.5 py-3 group">
            <a href={r.url} target="_blank" rel="noreferrer" className="flex items-center gap-3 flex-1 min-w-0">
              <div className={`w-[34px] h-[34px] rounded-lg flex items-center justify-center flex-shrink-0 ${colorMap[r.color] || colorMap.red}`}>
                {r.icon === 'youtube' ? <Youtube size={18} /> : <LinkIcon size={18} />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-semibold truncate">{r.title}</div>
                <div className="font-mono text-[11px] text-muted truncate">{r.subtitle}</div>
              </div>
              <ExternalLink size={14} className="text-muted flex-shrink-0" />
            </a>
            <button
              onClick={() => removeResource(r.id)}
              className="opacity-0 group-hover:opacity-100 absolute top-1.5 right-1.5 p-1 text-muted hover:text-danger transition-opacity"
              aria-label="Remove resource"
            >
              <X size={13} />
            </button>
          </div>
        ))}

        {!adding && (
          <button
            onClick={() => setAdding(true)}
            className="card card-hover flex items-center justify-center gap-2 px-3.5 py-3 text-muted hover:text-accent border-dashed"
          >
            <Plus size={15} /> Add resource
          </button>
        )}
      </div>

      {adding && (
        <div className="card p-4 mb-7 space-y-2">
          <div className="flex items-center justify-between mb-1">
            <div className="text-[13px] font-semibold">New resource</div>
            <button onClick={() => setAdding(false)} className="text-muted hover:text-text1">
              <X size={15} />
            </button>
          </div>
          <input
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            placeholder="Title (e.g. React docs)"
            className="input-base w-full"
          />
          <input
            value={form.subtitle}
            onChange={e => setForm({ ...form, subtitle: e.target.value })}
            placeholder="Subtitle (e.g. Official docs)"
            className="input-base w-full"
          />
          <input
            value={form.url}
            onChange={e => setForm({ ...form, url: e.target.value })}
            placeholder="https://…"
            className="input-base w-full font-mono text-xs"
          />
          <div className="flex gap-2">
            {['red', 'amber', 'purple', 'green'].map(c => (
              <button
                key={c}
                onClick={() => setForm({ ...form, color: c })}
                className={`w-7 h-7 rounded-md ${colorMap[c]} ${form.color === c ? 'ring-2 ring-text1' : ''}`}
              />
            ))}
          </div>
          <div className="flex gap-2 pt-2">
            <button onClick={submit} className="btn btn-primary">Add</button>
            <button onClick={() => setAdding(false)} className="btn btn-ghost">Cancel</button>
          </div>
        </div>
      )}
    </div>
  )
}
