import { useState, useMemo } from 'react'
import { Check, Code, Server, Layers, Shield, Package, FlaskConical, MessageSquare } from 'lucide-react'
import { useData } from '../context/DataContext'

const SECTION_ICONS = {
  'Spring Boot Basics': Server,
  'Spring Web': Code,
  'Spring Data JPA': Layers,
  'Spring Security': Shield,
  'Build & Deploy': Package,
  'Testing': FlaskConical
}

function TopicRow({ topic, onToggle, onSaveNote }) {
  const [showNote, setShowNote] = useState(!!topic.note)
  const [draftNote, setDraftNote] = useState(topic.note || '')

  return (
    <div className="flex items-start gap-2.5 py-2 border-b border-border1 last:border-b-0">
      <button
        onClick={() => onToggle(topic.id)}
        className={`w-[18px] h-[18px] rounded border-[1.5px] flex-shrink-0 mt-0.5 flex items-center justify-center transition-colors ${
          topic.done
            ? 'bg-accent border-accent'
            : 'border-border2 hover:border-accent'
        }`}
        role="checkbox"
        aria-checked={topic.done}
      >
        {topic.done && <Check size={12} className="text-bg" strokeWidth={3} />}
      </button>
      <div className="flex-1 min-w-0">
        <div className={`text-[13px] leading-snug ${topic.done ? 'text-muted line-through' : ''}`}>
          {topic.topic}
        </div>
        <button
          onClick={() => setShowNote(!showNote)}
          className="font-mono text-[11px] text-muted hover:text-text1 flex items-center gap-1 mt-0.5"
        >
          <MessageSquare size={10} />
          {topic.note ? 'note' : 'add note'}
        </button>
        {showNote && (
          <textarea
            value={draftNote}
            onChange={e => setDraftNote(e.target.value)}
            onBlur={() => onSaveNote(topic.id, draftNote)}
            placeholder="Code snippet, key insight, or summary…"
            className="input-base w-full mt-1.5 font-mono text-[12px] min-h-[60px] resize-y"
          />
        )}
      </div>
    </div>
  )
}

function ApiCard({ api, onToggle, onSaveNote }) {
  const [showNote, setShowNote] = useState(!!api.note)
  const [draftNote, setDraftNote] = useState(api.note || '')

  return (
    <div className={`card p-4 transition-colors ${api.done ? '!border-accent' : ''}`}>
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(api.id)}
          className={`w-5 h-5 rounded border-[1.5px] flex-shrink-0 mt-0.5 flex items-center justify-center transition-colors ${
            api.done
              ? 'bg-accent border-accent'
              : 'border-border2 hover:border-accent'
          }`}
          role="checkbox"
          aria-checked={api.done}
        >
          {api.done && <Check size={13} className="text-bg" strokeWidth={3} />}
        </button>
        <div className="flex-1 min-w-0">
          <div className={`text-[14px] font-semibold ${api.done ? 'text-muted line-through' : ''}`}>
            {api.name}
          </div>
          <div className="text-[12px] text-muted mt-0.5">{api.desc}</div>
          <button
            onClick={() => setShowNote(!showNote)}
            className="font-mono text-[11px] text-muted hover:text-text1 flex items-center gap-1 mt-2"
          >
            <MessageSquare size={10} />
            {api.note ? 'progress notes' : 'add notes'}
          </button>
          {showNote && (
            <textarea
              value={draftNote}
              onChange={e => setDraftNote(e.target.value)}
              onBlur={() => onSaveNote(api.id, draftNote)}
              placeholder="Endpoints built, issues hit, what's next…"
              className="input-base w-full mt-1.5 font-mono text-[12px] min-h-[60px] resize-y"
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default function BackendLearning() {
  const { backendTopics, apiTests, toggleBackendTopic, updateBackendTopicNote, toggleApiTest, updateApiTestNote } = useData()

  const sections = useMemo(() => {
    const map = {}
    backendTopics.forEach(t => {
      if (!map[t.section]) map[t.section] = []
      map[t.section].push(t)
    })
    return map
  }, [backendTopics])

  const totalTopics = backendTopics.length
  const doneTopics = backendTopics.filter(t => t.done).length
  const topicsPct = totalTopics ? Math.round(doneTopics / totalTopics * 100) : 0

  const totalApis = apiTests.length
  const doneApis = apiTests.filter(a => a.done).length
  const apisPct = totalApis ? Math.round(doneApis / totalApis * 100) : 0

  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-[24px] font-bold mb-1">Backend Learning</h1>
        <p className="text-sm text-muted">
          Spring Boot is your highest priority. Track concepts and the 8 test APIs.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="card p-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted mb-2">
            Concepts
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-bold text-accent2 tabular-nums">{topicsPct}%</span>
            <span className="font-mono text-xs text-muted">{doneTopics}/{totalTopics}</span>
          </div>
          <div className="h-1 bg-border1 rounded-full mt-3 overflow-hidden">
            <div className="h-1 bg-accent2 rounded-full transition-all" style={{ width: topicsPct + '%' }} />
          </div>
        </div>
        <div className="card p-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted mb-2">
            APIs built
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-bold text-accent3 tabular-nums">{apisPct}%</span>
            <span className="font-mono text-xs text-muted">{doneApis}/{totalApis}</span>
          </div>
          <div className="h-1 bg-border1 rounded-full mt-3 overflow-hidden">
            <div className="h-1 bg-accent3 rounded-full transition-all" style={{ width: apisPct + '%' }} />
          </div>
        </div>
      </div>

      <div>
        <div className="text-[13px] font-bold uppercase tracking-wider text-muted mb-4">
          Spring Boot — concepts to master
        </div>
        <div className="space-y-3">
          {Object.entries(sections).map(([section, topics]) => {
            const Icon = SECTION_ICONS[section] || Server
            const sectionDone = topics.filter(t => t.done).length
            return (
              <div key={section} className="card p-4">
                <div className="flex items-center justify-between mb-3 pb-3 border-b border-border1">
                  <div className="flex items-center gap-2">
                    <Icon size={16} className="text-accent2" />
                    <span className="text-[14px] font-semibold">{section}</span>
                  </div>
                  <span className="font-mono text-xs text-muted">
                    {sectionDone}/{topics.length}
                  </span>
                </div>
                <div>
                  {topics.map(topic => (
                    <TopicRow
                      key={topic.id}
                      topic={topic}
                      onToggle={toggleBackendTopic}
                      onSaveNote={updateBackendTopicNote}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div>
        <div className="text-[13px] font-bold uppercase tracking-wider text-muted mb-4">
          The 8 test APIs
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {apiTests.map(api => (
            <ApiCard
              key={api.id}
              api={api}
              onToggle={toggleApiTest}
              onSaveNote={updateApiTestNote}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
