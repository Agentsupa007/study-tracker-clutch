import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Plus, Trash2, Edit2, Check, X, MessageSquare, MoreVertical } from 'lucide-react'
import { useData } from '../context/DataContext'
import toast from 'react-hot-toast'

function ConfettiBurst() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    const ctx = canvas.getContext('2d')
    const pieces = Array.from({ length: 100 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.3,
      r: Math.random() * 6 + 3,
      vx: (Math.random() - 0.5) * 4,
      vy: Math.random() * 4 + 2,
      color: ['#b8f566', '#7b6ef6', '#f5a623', '#f56666', '#66d4f5'][Math.floor(Math.random() * 5)],
      angle: Math.random() * 360,
      spin: (Math.random() - 0.5) * 8
    }))
    let frame = 0
    let raf
    function animate() {
      if (frame++ > 180 || !canvasRef.current) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      pieces.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.angle += p.spin; p.vy += 0.08
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.angle * Math.PI / 180)
        ctx.fillStyle = p.color
        ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r)
        ctx.restore()
      })
      raf = requestAnimationFrame(animate)
    }
    animate()
    return () => cancelAnimationFrame(raf)
  }, [])
  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[9999]"
    />
  )
}

function TaskRow({ task, weekId, groupId }) {
  const { toggleTask, updateTaskText, updateTaskNote, removeTask } = useData()
  const [editing, setEditing] = useState(false)
  const [draftText, setDraftText] = useState(task.text)
  const [showNote, setShowNote] = useState(!!task.note)
  const [draftNote, setDraftNote] = useState(task.note || '')
  const [menuOpen, setMenuOpen] = useState(false)

  const saveText = () => {
    if (draftText.trim() && draftText !== task.text) {
      updateTaskText(weekId, groupId, task._id, draftText.trim())
    } else {
      setDraftText(task.text)
    }
    setEditing(false)
  }

  const saveNote = () => {
    if (draftNote !== (task.note || '')) {
      updateTaskNote(weekId, groupId, task._id, draftNote)
    }
  }

  return (
    <div className="flex items-start gap-2.5 py-1.5 border-b border-border1 last:border-b-0 group">
      <button
        onClick={() => toggleTask(weekId, groupId, task._id)}
        className={`w-[18px] h-[18px] rounded border-[1.5px] flex-shrink-0 mt-1 flex items-center justify-center transition-colors ${
          task.done
            ? 'bg-accent border-accent'
            : 'border-border2 hover:border-accent bg-transparent'
        }`}
        role="checkbox"
        aria-checked={task.done}
      >
        {task.done && <Check size={12} className="text-bg" strokeWidth={3} />}
      </button>

      <div className="flex-1 min-w-0">
        {editing ? (
          <div className="flex gap-1.5">
            <input
              autoFocus
              value={draftText}
              onChange={e => setDraftText(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') saveText()
                if (e.key === 'Escape') { setDraftText(task.text); setEditing(false) }
              }}
              className="input-base flex-1 py-1 text-[13px]"
            />
            <button onClick={saveText} className="text-accent hover:text-text1 p-1">
              <Check size={15} />
            </button>
            <button
              onClick={() => { setDraftText(task.text); setEditing(false) }}
              className="text-muted hover:text-danger p-1"
            >
              <X size={15} />
            </button>
          </div>
        ) : (
          <div className={`text-[13px] leading-snug ${task.done ? 'text-muted line-through' : ''}`}>
            {task.text}
          </div>
        )}

        {!editing && (
          <div className="flex items-center gap-2 mt-0.5">
            <button
              onClick={() => setShowNote(!showNote)}
              className="font-mono text-[11px] text-muted hover:text-text1 flex items-center gap-1"
            >
              <MessageSquare size={10} />
              {task.note ? 'note' : 'add note'}
            </button>
          </div>
        )}

        {showNote && !editing && (
          <textarea
            value={draftNote}
            onChange={e => setDraftNote(e.target.value)}
            onBlur={saveNote}
            placeholder="What did you learn?"
            className="input-base w-full mt-1.5 font-mono text-[12px] min-h-[52px] resize-y"
          />
        )}
      </div>

      {!editing && (
        <div className="relative flex-shrink-0">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="opacity-0 group-hover:opacity-100 p-1 text-muted hover:text-text1 transition-opacity"
            aria-label="Task options"
          >
            <MoreVertical size={14} />
          </button>
          {menuOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setMenuOpen(false)}
              />
              <div className="absolute right-0 top-full mt-1 z-50 bg-surface2 border border-border2 rounded-md shadow-lg py-1 min-w-[120px]">
                <button
                  onClick={() => { setEditing(true); setMenuOpen(false) }}
                  className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-text1 hover:bg-surface"
                >
                  <Edit2 size={12} /> Edit
                </button>
                <button
                  onClick={() => {
                    if (confirm('Delete this task?')) {
                      removeTask(weekId, groupId, task._id)
                      toast.success('Task deleted')
                    }
                    setMenuOpen(false)
                  }}
                  className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-danger hover:bg-surface"
                >
                  <Trash2 size={12} /> Delete
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}

function GroupSection({ group, weekId }) {
  const { addTask, removeGroup } = useData()
  const [adding, setAdding] = useState(false)
  const [draft, setDraft] = useState('')

  const submit = () => {
    if (draft.trim()) {
      addTask(weekId, group._id, draft)
      setDraft('')
      setAdding(false)
    }
  }

  return (
    <div className="mt-3.5 group/grp">
      <div className="flex items-center justify-between mb-2">
        <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-accent2">
          {group.label}
        </div>
        <button
          onClick={() => {
            if (confirm(`Delete entire group "${group.label}"?`)) {
              removeGroup(weekId, group._id)
              toast.success('Group deleted')
            }
          }}
          className="opacity-0 group-hover/grp:opacity-100 text-muted hover:text-danger transition-opacity"
          aria-label="Delete group"
        >
          <Trash2 size={11} />
        </button>
      </div>

      {group.tasks.map(t => (
        <TaskRow key={t._id} task={t} weekId={weekId} groupId={group._id} />
      ))}

      {adding ? (
        <div className="flex gap-1.5 mt-2">
          <input
            autoFocus
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') submit()
              if (e.key === 'Escape') { setDraft(''); setAdding(false) }
            }}
            placeholder="New task…"
            className="input-base flex-1 py-1 text-[13px]"
          />
          <button onClick={submit} className="text-accent p-1">
            <Check size={15} />
          </button>
          <button
            onClick={() => { setDraft(''); setAdding(false) }}
            className="text-muted hover:text-danger p-1"
          >
            <X size={15} />
          </button>
        </div>
      ) : (
        <button
          onClick={() => setAdding(true)}
          className="font-mono text-[11px] text-muted hover:text-accent flex items-center gap-1 mt-2"
        >
          <Plus size={11} /> add task
        </button>
      )}
    </div>
  )
}

export default function WeekCard({ week, isCurrent, defaultOpen }) {
  const { addGroup, updateWeekMeta, removeWeek } = useData()
  const [open, setOpen] = useState(defaultOpen || isCurrent)
  const [editingMeta, setEditingMeta] = useState(false)
  const [meta, setMeta] = useState({ label: week.label, dates: week.dates })
  const [addingGroup, setAddingGroup] = useState(false)
  const [groupDraft, setGroupDraft] = useState('')
  const [confettiKey, setConfettiKey] = useState(null)
  const prevPctRef = useRef(null)

  const total = week.groups.reduce((s, g) => s + g.tasks.length, 0)
  const done = week.groups.reduce((s, g) => s + g.tasks.filter(t => t.done).length, 0)
  const pct = total ? Math.round(done / total * 100) : 0

  useEffect(() => {
    if (prevPctRef.current !== null && prevPctRef.current < 100 && pct === 100 && total > 0) {
      setConfettiKey(Date.now())
      toast.success(`Week ${week.num} complete! 🎉`)
      setTimeout(() => setConfettiKey(null), 3500)
    }
    prevPctRef.current = pct
  }, [pct, total, week.num])

  const saveMeta = () => {
    if (meta.label.trim()) {
      updateWeekMeta(week._id, { label: meta.label.trim(), dates: meta.dates.trim() })
      setEditingMeta(false)
      toast.success('Week updated')
    }
  }

  const submitGroup = () => {
    if (groupDraft.trim()) {
      addGroup(week._id, groupDraft)
      setGroupDraft('')
      setAddingGroup(false)
    }
  }

  return (
    <>
      {confettiKey && <ConfettiBurst key={confettiKey} />}
      <div
        className={`card card-hover mb-2 overflow-hidden ${
          isCurrent ? '!border-accent' : ''
        }`}
      >
        <div className="flex items-center gap-3 px-4 py-3.5">
          <div
            className={`font-mono text-[11px] font-medium w-7 flex-shrink-0 ${
              isCurrent ? 'text-accent' : 'text-muted'
            }`}
          >
            W{week.num}
          </div>

          <div className="flex-1 min-w-0 cursor-pointer" onClick={() => !editingMeta && setOpen(!open)}>
            {editingMeta ? (
              <div className="space-y-1.5">
                <input
                  value={meta.label}
                  onChange={e => setMeta({ ...meta, label: e.target.value })}
                  className="input-base w-full text-sm py-1"
                />
                <input
                  value={meta.dates}
                  onChange={e => setMeta({ ...meta, dates: e.target.value })}
                  placeholder="e.g. May 20–24"
                  className="input-base w-full text-xs py-1 font-mono"
                />
              </div>
            ) : (
              <>
                <div className="text-sm font-semibold truncate">{week.label}</div>
                <div className="font-mono text-[11px] text-muted">
                  {week.dates}
                  {isCurrent && <span className="text-accent ml-2">· current week</span>}
                </div>
              </>
            )}
          </div>

          {editingMeta ? (
            <div className="flex gap-1 flex-shrink-0">
              <button onClick={saveMeta} className="text-accent p-1">
                <Check size={15} />
              </button>
              <button
                onClick={() => { setMeta({ label: week.label, dates: week.dates }); setEditingMeta(false) }}
                className="text-muted hover:text-danger p-1"
              >
                <X size={15} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className={`font-mono text-xs ${pct === 100 ? 'text-accent' : 'text-muted'}`}>
                {pct}%
              </span>
              <button
                onClick={(e) => { e.stopPropagation(); setEditingMeta(true) }}
                className="text-muted hover:text-text1 p-1"
                aria-label="Edit week"
              >
                <Edit2 size={13} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  if (confirm(`Delete Week ${week.num}? This removes all tasks.`)) {
                    removeWeek(week._id)
                    toast.success('Week deleted')
                  }
                }}
                className="text-muted hover:text-danger p-1"
                aria-label="Delete week"
              >
                <Trash2 size={13} />
              </button>
              <ChevronDown
                size={16}
                className={`text-muted transition-transform ${open ? 'rotate-180' : ''}`}
                onClick={(e) => { e.stopPropagation(); setOpen(!open) }}
              />
            </div>
          )}
        </div>

        <div className="h-0.5 bg-border1 overflow-hidden">
          <div
            className="h-0.5 bg-accent transition-all duration-500"
            style={{ width: pct + '%' }}
          />
        </div>

        {open && (
          <div className="px-4 pb-4">
            {week.groups.map(g => (
              <GroupSection key={g._id} group={g} weekId={week._id} />
            ))}

            {addingGroup ? (
              <div className="flex gap-1.5 mt-4">
                <input
                  autoFocus
                  value={groupDraft}
                  onChange={e => setGroupDraft(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') submitGroup()
                    if (e.key === 'Escape') { setGroupDraft(''); setAddingGroup(false) }
                  }}
                  placeholder="Group name (e.g. DSA, Project)"
                  className="input-base flex-1 py-1 text-[13px]"
                />
                <button onClick={submitGroup} className="text-accent p-1">
                  <Check size={15} />
                </button>
                <button
                  onClick={() => { setGroupDraft(''); setAddingGroup(false) }}
                  className="text-muted hover:text-danger p-1"
                >
                  <X size={15} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setAddingGroup(true)}
                className="font-mono text-[11px] text-muted hover:text-accent flex items-center gap-1 mt-4 border border-dashed border-border2 px-3 py-1.5 rounded-md w-full justify-center hover:border-accent transition-colors"
              >
                <Plus size={11} /> add group
              </button>
            )}
          </div>
        )}
      </div>
    </>
  )
}
