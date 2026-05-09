import { useData } from '../context/DataContext'
import { Trash2, Download, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Settings() {
  const { weeks, resources, backendTopics, apiTests, stats, resetAll, useApi, apiError } = useData()
  const apiUrl = import.meta.env.VITE_API_URL || '(not set)'

  const exportData = () => {
    const data = { weeks, resources, backendTopics, apiTests, stats, exportedAt: new Date().toISOString() }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `study-plan-backup-${new Date().toISOString().slice(0,10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Backup downloaded')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[24px] font-bold mb-1">Settings</h1>
        <p className="text-sm text-muted">Manage your data and preferences.</p>
      </div>

      <div className="card p-5">
        <div className="text-[14px] font-semibold mb-3">Backend connection</div>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between font-mono text-[12px]">
            <span className="text-muted">Mode</span>
            <span className={useApi ? 'text-accent' : 'text-accent3'}>
              {useApi ? 'API (cross-device sync)' : 'localStorage (this device only)'}
            </span>
          </div>
          <div className="flex items-center justify-between font-mono text-[12px]">
            <span className="text-muted">API URL</span>
            <span className="text-text1 truncate ml-3 max-w-[60%]" title={apiUrl}>
              {apiUrl}
            </span>
          </div>
          <div className="flex items-center justify-between font-mono text-[12px]">
            <span className="text-muted">Status</span>
            {useApi ? (
              apiError ? (
                <span className="text-danger flex items-center gap-1">
                  <XCircle size={12}/> Error
                </span>
              ) : (
                <span className="text-accent flex items-center gap-1">
                  <CheckCircle2 size={12}/> Connected
                </span>
              )
            ) : (
              <span className="text-muted">Offline mode</span>
            )}
          </div>
          {apiError && (
            <div className="font-mono text-[11px] text-danger bg-danger/10 border border-danger/30 rounded-md px-3 py-2 mt-2">
              {apiError}
            </div>
          )}
        </div>
        {!useApi && (
          <p className="text-xs text-muted mt-4 leading-relaxed">
            To enable cross-device sync, deploy the backend to Railway, then set <code className="bg-surface2 px-1.5 py-0.5 rounded">VITE_API_URL</code> in <code className="bg-surface2 px-1.5 py-0.5 rounded">.env</code> and restart the dev server.
          </p>
        )}
      </div>

      <div className="card p-5">
        <div className="text-[14px] font-semibold mb-1">Data backup</div>
        <p className="text-sm text-muted mb-4">
          Export everything as JSON. Useful before switching devices or resetting.
        </p>
        <button onClick={exportData} className="btn btn-ghost flex items-center gap-1.5">
          <Download size={14} /> Download backup
        </button>
      </div>

      <div className="card p-5 border-danger/30">
        <div className="flex items-start gap-3">
          <AlertTriangle size={20} className="text-danger flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <div className="text-[14px] font-semibold mb-1">Reset all data</div>
            <p className="text-sm text-muted mb-4">
              {useApi
                ? 'In API mode, run the backend seed script with --force to reset.'
                : 'Wipe all weeks, tasks, notes, stats — restore the original 9-week plan. This cannot be undone.'}
            </p>
            <button
              onClick={() => {
                resetAll()
                if (!useApi) toast.success('Reset to defaults')
              }}
              className="btn flex items-center gap-1.5 border border-danger/40 text-danger hover:bg-danger/10"
              disabled={useApi}
            >
              <Trash2 size={14} /> Reset everything
            </button>
          </div>
        </div>
      </div>

      <div className="text-center font-mono text-[11px] text-muted pt-4">
        Study.plan v1.0 · 9-week tracker
      </div>
    </div>
  )
}
