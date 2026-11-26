import { useState } from 'react'
import Quiz from './components/Quiz'
import PathResult from './components/PathResult'

// ─── Loading Screen ──────────────────────────────────────
function LoadingScreen() {
  const steps = ['Analyzing profile', 'Mapping curriculum', 'Structuring 8 weeks', 'Finalizing roadmap']
  return (
    <div className="min-h-screen bg-[#f7fafa] flex flex-col items-center justify-center gap-8 px-4">
      {/* Spinner */}
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 rounded-full border-4 border-[#d6e7e8]" />
        <div className="absolute inset-0 rounded-full border-4 border-t-[#006067] border-r-transparent border-b-transparent border-l-transparent animate-spin" />
        <div className="absolute inset-4 rounded-full border-2 border-[#e2ecec] border-t-[#007a82]/60 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.2s' }} />
        <div className="absolute inset-0 flex items-center justify-center text-2xl">🧭</div>
      </div>

      {/* Text */}
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight mb-2">
          Architecting your <span className="italic text-[#006067]">custom path.</span>
        </h2>
        <p className="text-[#4b5563] text-sm">AI is crafting your personalized 60-day BitElevate curriculum</p>
      </div>

      {/* Steps */}
      <div className="flex flex-wrap justify-center gap-3 mt-1">
        {steps.map((msg, i) => (
          <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#e2ecec] text-xs text-[#4b5563] font-mono card-soft">
            <span
              className="w-2 h-2 rounded-full bg-[#006067] animate-pulse"
              style={{ animationDelay: `${i * 0.35}s` }}
            />
            {msg}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Error Toast ─────────────────────────────────────────
function ErrorBanner({ message, onDismiss }) {
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-lg px-4 animate-slide-up">
      <div className="bg-red-50 border border-red-200 rounded-2xl px-5 py-4 flex items-start gap-3 shadow-lg">
        <span className="text-xl mt-0.5">⚠️</span>
        <div className="flex-1">
          <div className="font-bold text-red-900 text-sm">Generation failed</div>
          <div className="text-red-700 text-xs mt-1 break-words">{message}</div>
        </div>
        <button onClick={onDismiss} className="text-red-500 hover:text-red-800 text-lg leading-none mt-0.5">×</button>
      </div>
    </div>
  )
}

// ─── App ─────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen]     = useState('quiz')   // 'quiz' | 'loading' | 'result'
  const [pathData, setPathData] = useState(null)
  const [error, setError]       = useState(null)

  async function handleQuizComplete(profile) {
    setScreen('loading')
    setError(null)

    const API_BASE = import.meta.env.VITE_API_URL || ''

    try {
      const res = await fetch(`${API_BASE}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      })

      const data = await res.json()

      if (!res.ok) throw new Error(data.error || 'Generation failed')

      setPathData(data.path)
      setScreen('result')
    } catch (err) {
      setError(err.message)
      setScreen('quiz')
    }
  }

  function handleReset() {
    setScreen('quiz')
    setPathData(null)
    setError(null)
  }

  return (
    <div className="min-h-screen bg-[#f7fafa] text-[#111827]">
      {error && <ErrorBanner message={error} onDismiss={() => setError(null)} />}

      {screen === 'quiz'    && <Quiz onComplete={handleQuizComplete} />}
      {screen === 'loading' && <LoadingScreen />}
      {screen === 'result'  && pathData && <PathResult path={pathData} onReset={handleReset} />}
    </div>
  )
}
