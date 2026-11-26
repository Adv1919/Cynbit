import { useState } from 'react'

export default function WeekCard({ week }) {
  const [expanded, setExpanded] = useState(week.week <= 2)

  return (
    <div className={`border rounded-2xl overflow-hidden transition-all duration-200 bg-white ${expanded ? 'border-[#006067]/40 card-glow' : 'border-[#e2ecec] hover:border-[#006067]/30 card-soft'}`}>
      {/* Header */}
      <button
        onClick={() => setExpanded(e => !e)}
        className="w-full flex items-center justify-between p-4 text-left"
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#f0f7f7] border border-[#dcebeb] flex items-center justify-center text-xl flex-shrink-0">
            {week.emoji}
          </div>
          <div>
            <div className="text-xs text-[#006067] font-mono font-semibold mb-0.5">Week {week.week}</div>
            <div className="font-bold text-[#111827] text-sm">{week.theme}</div>
          </div>
        </div>
        <span className={`text-[#6b7280] text-xs transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}>▼</span>
      </button>

      {/* Body */}
      {expanded && (
        <div className="px-5 pb-5 border-t border-[#f1f5f9] pt-4 space-y-4 animate-fade-in">
          {/* Topics */}
          <div>
            <div className="text-[11px] text-[#6b7280] font-mono uppercase tracking-wider mb-2">Topics</div>
            <div className="flex flex-wrap gap-2">
              {week.topics.map((t, i) => (
                <span key={i} className="px-3 py-1 bg-[#f7fafa] border border-[#e2ecec] rounded-full text-xs text-[#374151] font-medium">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Project */}
          <div className="bg-[#f7fafa] border border-[#e2ecec] rounded-xl p-3.5">
            <div className="text-[11px] text-[#006067] font-mono font-semibold uppercase tracking-wider mb-1">📦 Mini Project</div>
            <div className="text-sm text-[#111827] font-medium">{week.project}</div>
          </div>

          {/* Deliverable */}
          <div className="bg-[#f7fafa] border border-[#e2ecec] rounded-xl p-3.5">
            <div className="text-[11px] text-[#006067] font-mono font-semibold uppercase tracking-wider mb-1">✅ Deliverable</div>
            <div className="text-sm text-[#4b5563]">{week.deliverable}</div>
          </div>

          {/* Resources */}
          <div>
            <div className="text-[11px] text-[#6b7280] font-mono uppercase tracking-wider mb-2">📚 Resources</div>
            <ul className="space-y-1.5">
              {week.resources.map((r, i) => (
                <li key={i} className="text-xs text-[#4b5563] flex items-start gap-2">
                  <span className="text-[#006067] font-bold mt-0.5">→</span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}
