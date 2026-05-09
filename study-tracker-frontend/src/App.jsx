import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Nav from './components/Nav'
import Dashboard from './pages/Dashboard'
import BackendLearning from './pages/BackendLearning'
import Settings from './pages/Settings'
import { useData } from './context/DataContext'

function LoadingScreen() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
      <div className="w-8 h-8 border-2 border-border1 border-t-accent rounded-full animate-spin" />
      <div className="font-mono text-xs text-muted">Connecting to backend…</div>
    </div>
  )
}

export default function App() {
  const { loading } = useData()

  return (
    <div className="relative z-10 max-w-[860px] mx-auto px-5 pb-20">
      <Header />
      <Nav />
      {loading ? (
        <LoadingScreen />
      ) : (
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/backend" element={<BackendLearning />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      )}
    </div>
  )
}
