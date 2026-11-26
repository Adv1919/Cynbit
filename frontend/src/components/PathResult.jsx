import WeekCard from './WeekCard'
import EnrollCTA from './EnrollCTA'

// ─── Stat Pill ─────────────────────────────────────────
function StatPill({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 bg-white border border-[#e2ecec] rounded-2xl px-4 py-3.5 card-soft">
      <span className="text-xl">{icon}</span>
      <div>
        <div className="text-[11px] text-[#6b7280] font-mono uppercase">{label}</div>
        <div className="font-bold text-[#111827] text-sm">{value}</div>
      </div>
    </div>
  )
}

// ─── Skill Badge ───────────────────────────────────────
function SkillBadge({ skill }) {
  return (
    <span className="px-3.5 py-1.5 bg-[#e6f2f3] border border-[#cce4e6] rounded-full text-xs text-[#006067] font-semibold">
      {skill}
    </span>
  )
}

// ─── PathResult ────────────────────────────────────────
export default function PathResult({ path, onReset }) {
  if (!path) return null

  return (
    <div className="min-h-screen bg-[#f7fafa]">
      {/* Header */}
      <header className="border-b border-[#e2ecec] px-6 py-4 flex items-center justify-between sticky top-0 glass-nav z-10">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-[#006067] text-[#006067] font-extrabold text-xs tracking-wider">
            CYNBIT
          </div>
          <span className="text-[#9ca3af]">×</span>
          <span className="text-[#111827] font-bold text-sm">BitPath</span>
        </div>
        <button
          onClick={onReset}
          className="text-xs font-semibold text-[#4b5563] hover:text-[#111827] bg-white border border-[#e2ecec] hover:border-[#006067]/40 px-4 py-2 rounded-full transition-all"
        >
          ← Regenerate
        </button>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-12 space-y-10 animate-slide-up">

        {/* ── Hero ─────────────────────────────────────────── */}
        <section className="text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#fef3c7] rounded-full text-[#111827] text-[11px] font-bold tracking-wider uppercase mb-5">
            <span className="w-2 h-2 rounded-full bg-[#006067] animate-pulse" />
            PERSONALIZED 60-DAY ROADMAP
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight mb-3 leading-tight">
            {path.title}
          </h1>
          <p className="text-[#006067] text-sm font-semibold mb-4 italic">"{path.tagline}"</p>
          <p className="text-[#4b5563] text-sm leading-relaxed max-w-xl mx-auto">{path.overview}</p>
        </section>

        {/* ── Stats ────────────────────────────────────────── */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <StatPill icon="📅" label="Duration"  value={`${path.totalWeeks} weeks`} />
          <StatPill icon="⏱️" label="Daily"     value={path.weeklyHours} />
          <StatPill icon="🏗️" label="Projects"  value={`${path.estimatedProjects} projects`} />
          <StatPill icon="⚡" label="Skills"    value={`${path.skillsUnlocked?.length || 0} unlocked`} />
        </section>

        {/* ── Skills Unlocked ──────────────────────────────── */}
        <section className="bg-white border border-[#e2ecec] rounded-2xl p-6 card-soft">
          <h2 className="text-xs text-[#6b7280] font-mono uppercase tracking-widest mb-4">Skills You'll Unlock</h2>
          <div className="flex flex-wrap gap-2">
            {path.skillsUnlocked?.map((skill, i) => (
              <SkillBadge key={i} skill={skill} />
            ))}
          </div>
        </section>

        {/* ── 8-Week Curriculum ────────────────────────────── */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-extrabold text-[#111827] tracking-tight">
              Your 60-Day <span className="italic text-[#006067]">curriculum.</span>
            </h2>
            <span className="px-3 py-1 rounded-full bg-white border border-[#e2ecec] text-xs text-[#4b5563] font-mono">
              {path.weeks?.length} weeks
            </span>
          </div>
          <div className="space-y-3">
            {path.weeks?.map(week => (
              <WeekCard key={week.week} week={week} />
            ))}
          </div>
        </section>

        {/* ── Capstone ─────────────────────────────────────── */}
        {path.capstoneProject && (
          <section className="border border-[#e2ecec] rounded-2xl p-6 bg-white card-soft">
            <div className="inline-block px-3 py-1 rounded-full bg-[#fef3c7] text-[#111827] text-[11px] font-bold tracking-wider uppercase mb-3">
              🏆 Capstone Project
            </div>
            <h3 className="text-xl font-extrabold text-[#111827] mb-2">{path.capstoneProject.title}</h3>
            <p className="text-[#4b5563] text-sm leading-relaxed mb-4">{path.capstoneProject.description}</p>
            <div className="flex flex-wrap gap-2">
              {path.capstoneProject.techStack?.map((t, i) => (
                <span key={i} className="px-3 py-1 bg-[#f7fafa] border border-[#e2ecec] rounded-full text-xs text-[#006067] font-mono font-medium">
                  {t}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* ── Enroll CTA ───────────────────────────────────── */}
        <section>
          <EnrollCTA cta={path.enrollmentCTA} />
        </section>

        {/* ── Regenerate ───────────────────────────────────── */}
        <div className="text-center pb-8">
          <button
            onClick={onReset}
            className="text-sm font-semibold text-[#4b5563] hover:text-[#006067] transition-colors underline underline-offset-4"
          >
            Try a different profile → Regenerate path
          </button>
        </div>
      </main>

      <footer className="text-center py-4 text-xs text-[#6b7280] font-mono border-t border-[#e2ecec] bg-white/60">
        BITPATH ADAPTIVE ENGINE · POWERED BY CYNBIT BITELEVATE
      </footer>
    </div>
  )
}
