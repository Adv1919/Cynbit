import { useState } from 'react'

// ─── Step Definitions ────────────────────────────────────
const STEPS = [
  {
    id: 'skillLevel',
    step: 1,
    badge: 'STEP 01 · CALIBRATION',
    titlePrefix: "What's your current",
    titleAccent: 'skill level?',
    subtitle: 'Be honest — your 60-day curriculum is calibrated to your starting point.',
    type: 'cards',
    options: [
      { value: 'Beginner',     emoji: '🌱', label: 'Beginner',     desc: 'Just starting out — learning core fundamentals' },
      { value: 'Intermediate', emoji: '⚡', label: 'Intermediate', desc: 'Comfortable with basics, ready to build real systems' },
      { value: 'Advanced',     emoji: '🚀', label: 'Advanced',     desc: 'Strong foundation, ready for production complexity' },
    ],
  },
  {
    id: 'track',
    step: 2,
    badge: 'STEP 02 · ENGINEERING TRACK',
    titlePrefix: 'Choose your',
    titleAccent: 'BitElevate track.',
    subtitle: 'Select the engineering domain you want to master over the next 60 days.',
    type: 'cards',
    options: [
      { value: 'Full Stack SaaS',          emoji: '🏗️', label: 'Full Stack SaaS',    desc: 'Build complete web apps end-to-end' },
      { value: 'Python Backend',           emoji: '🐍', label: 'Python Backend',      desc: 'APIs, data pipelines, server architecture' },
      { value: 'AI & Vector Intelligence', emoji: '🧠', label: 'AI & Vectors',        desc: 'LLMs, embeddings, AI-powered systems' },
      { value: 'Frontend Architecture',    emoji: '🎨', label: 'Frontend',            desc: 'UI systems, performance, design engineering' },
      { value: 'QA & Automation',          emoji: '🧪', label: 'QA & Automation',     desc: 'Testing frameworks, CI/CD, quality systems' },
      { value: 'UI/UX & Design Systems',   emoji: '✏️', label: 'UI/UX Design',        desc: 'User research, Figma, design systems' },
    ],
  },
  {
    id: 'hoursPerDay',
    step: 3,
    badge: 'STEP 03 · DAILY COMMITMENT',
    titlePrefix: 'How much time can you',
    titleAccent: 'commit daily?',
    subtitle: 'Your weekly milestones adapt to your real-world schedule.',
    type: 'cards',
    options: [
      { value: '1 hour',    emoji: '⏱️', label: '1 hour / day',   desc: 'Light track — focused deep-work sprints' },
      { value: '2-3 hours', emoji: '🕐', label: '2–3 hours / day', desc: 'Standard pace — steady daily progress' },
      { value: '4+ hours',  emoji: '🔥', label: '4+ hours / day',  desc: 'Intensive — maximum output mode' },
    ],
  },
  {
    id: 'goal',
    step: 4,
    badge: 'STEP 04 · CAREER OUTCOME',
    titlePrefix: "What's your",
    titleAccent: 'primary goal?',
    subtitle: 'This shapes your weekly deliverables and final capstone project.',
    type: 'cards',
    options: [
      { value: 'Get placed at a tech company', emoji: '💼', label: 'Get Placed',      desc: 'Interview-ready, portfolio-first path' },
      { value: 'Go freelance',                 emoji: '🌐', label: 'Go Freelance',    desc: 'Client-ready skills and shipped work' },
      { value: 'Build my own startup',         emoji: '🚀', label: 'Build a Startup', desc: 'Product thinking + full ownership' },
      { value: 'Level up my current skills',   emoji: '📈', label: 'Level Up',        desc: 'Deepen expertise in your chosen track' },
    ],
  },
  {
    id: 'technologies',
    step: 5,
    badge: 'STEP 05 · TECH STACK (OPTIONAL)',
    titlePrefix: 'Any specific',
    titleAccent: 'technologies?',
    subtitle: "Tell us what tools you're excited to learn or already know.",
    type: 'text',
    placeholder: 'e.g. React, TypeScript, FastAPI, LangChain, Docker, AWS...',
  },
]

// ─── Option Card ─────────────────────────────────────────
function OptionCard({ option, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`
        relative w-full text-left rounded-2xl border p-5 transition-all duration-200
        ${selected
          ? 'border-[#006067] bg-white card-glow'
          : 'border-[#e2ecec] bg-white hover:border-[#006067]/40 card-soft'
        }
      `}
    >
      {selected && (
        <span className="absolute top-3.5 right-3.5 w-5 h-5 rounded-full bg-[#006067] flex items-center justify-center text-xs text-white font-bold">
          ✓
        </span>
      )}
      <div className="flex items-start gap-3.5">
        <span className="text-2xl mt-0.5 leading-none">{option.emoji}</span>
        <div>
          <div className={`font-bold text-sm mb-1 ${selected ? 'text-[#006067]' : 'text-[#111827]'}`}>
            {option.label}
          </div>
          <div className="text-[#4b5563] text-xs leading-relaxed">{option.desc}</div>
        </div>
      </div>
    </button>
  )
}

// ─── Progress Bar ─────────────────────────────────────────
function ProgressBar({ current, total }) {
  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs text-[#6b7280] font-mono">Step {current} of {total}</span>
        <span className="text-xs text-[#006067] font-mono font-semibold">{Math.round((current / total) * 100)}%</span>
      </div>
      <div className="h-1.5 bg-[#e2ecec] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#006067] rounded-full transition-all duration-500"
          style={{ width: `${(current / total) * 100}%` }}
        />
      </div>
    </div>
  )
}

// ─── Quiz Component ───────────────────────────────────────
export default function Quiz({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers]         = useState({})

  const step = STEPS[currentStep]
  const isLast = currentStep === STEPS.length - 1
  const canProceed = step.type === 'text' ? true : !!answers[step.id]

  function selectOption(value) {
    setAnswers(prev => ({ ...prev, [step.id]: value }))
  }

  function handleNext() {
    if (!canProceed && step.type !== 'text') return
    if (isLast) {
      onComplete(answers)
    } else {
      setCurrentStep(i => i + 1)
    }
  }

  function handleBack() {
    if (currentStep > 0) setCurrentStep(i => i - 1)
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f7fafa]">
      {/* Header matching cynbit.in */}
      <header className="sticky top-0 z-20 glass-nav border-b border-[#e2ecec] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-[#006067] text-[#006067] font-extrabold text-xs tracking-wider">
            CYNBIT
          </div>
          <span className="text-[#9ca3af]">×</span>
          <span className="text-[#111827] font-bold text-sm">BitPath</span>
          <span className="hidden sm:inline-block ml-1 px-2.5 py-0.5 bg-[#fef3c7] text-[#92400e] rounded-full text-[11px] font-bold tracking-wide">
            ADAPTIVE ENGINE
          </span>
        </div>
        <a
          href="https://cynbit.in/bitelevate"
          target="_blank"
          rel="noreferrer"
          className="px-4 py-2 rounded-full bg-[#006067] hover:bg-[#004f55] text-white text-xs font-bold tracking-wide transition-colors"
        >
          BITELEVATE →
        </a>
      </header>

      {/* Body */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl animate-fade-in">
          {/* Progress */}
          <div className="mb-8">
            <ProgressBar current={currentStep + 1} total={STEPS.length} />
          </div>

          {/* Warm Pill Badge + Editorial Headline */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fef3c7] text-[#111827] text-[11px] font-bold tracking-wider uppercase mb-4">
              <span>🧭</span>
              {step.badge}
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight mb-2 leading-tight">
              {step.titlePrefix}{' '}
              <span className="italic text-[#006067]">{step.titleAccent}</span>
            </h1>
            <p className="text-[#4b5563] text-sm">{step.subtitle}</p>
          </div>

          {/* Options */}
          {step.type === 'cards' && (
            <div className={`grid gap-3.5 mb-8 ${step.options.length > 3 ? 'sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-3'}`}>
              {step.options.map(opt => (
                <OptionCard
                  key={opt.value}
                  option={opt}
                  selected={answers[step.id] === opt.value}
                  onClick={() => selectOption(opt.value)}
                />
              ))}
            </div>
          )}

          {step.type === 'text' && (
            <div className="mb-8">
              <input
                type="text"
                value={answers[step.id] || ''}
                onChange={e => setAnswers(prev => ({ ...prev, [step.id]: e.target.value }))}
                placeholder={step.placeholder}
                className="w-full bg-white border border-[#d1dfdf] rounded-2xl px-5 py-4 text-[#111827] placeholder-[#9ca3af] text-sm focus:outline-none focus:border-[#006067] focus:ring-2 focus:ring-[#006067]/15 transition-all card-soft"
                onKeyDown={e => e.key === 'Enter' && handleNext()}
              />
              <p className="text-[#6b7280] text-xs mt-2.5">Press Enter or click Generate to skip this step.</p>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={handleBack}
              disabled={currentStep === 0}
              className="px-5 py-2.5 text-sm font-semibold text-[#4b5563] hover:text-[#111827] bg-white border border-[#e2ecec] hover:border-[#cbd5e1] rounded-full transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              ← Back
            </button>

            <button
              onClick={handleNext}
              disabled={!canProceed && step.type !== 'text'}
              className={`
                px-7 py-3 text-sm font-bold rounded-full transition-all
                ${canProceed || step.type === 'text'
                  ? 'bg-[#006067] hover:bg-[#004f55] text-white shadow-md shadow-[#006067]/20 animate-pulse-teal'
                  : 'bg-[#e5e7eb] text-[#9ca3af] cursor-not-allowed'
                }
              `}
            >
              {isLast ? '✨ Generate My Custom Path' : 'Continue →'}
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-4 text-xs text-[#6b7280] font-mono border-t border-[#e2ecec] bg-white/60">
        BITPATH ADAPTIVE ENGINE · POWERED BY CYNBIT BITELEVATE
      </footer>
    </div>
  )
}
