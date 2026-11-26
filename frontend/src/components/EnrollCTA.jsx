export default function EnrollCTA({ cta }) {
  return (
    <div className="rounded-3xl bg-[#006067] p-8 sm:p-10 text-center text-white shadow-xl shadow-[#006067]/20">
      <div className="inline-block px-3.5 py-1 rounded-full bg-white/15 text-white text-[11px] font-bold tracking-wider uppercase mb-4">
        🎯 NEXT STEP
      </div>
      <h3 className="text-2xl font-extrabold mb-3 tracking-tight">
        Ready to build this path <span className="italic text-[#fde68a]">for real?</span>
      </h3>
      <p className="text-white/85 text-sm mb-6 max-w-md mx-auto leading-relaxed">{cta}</p>
      <a
        href="https://cynbit.in/bitelevate"
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 px-8 py-3.5 bg-white hover:bg-[#f7fafa] text-[#006067] font-extrabold rounded-full text-sm transition-all shadow-lg hover:-translate-y-0.5"
      >
        Enroll in BitElevate — ₹1,499
        <span>→</span>
      </a>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-xs text-white/80">
        <span>✓ 60-day program</span>
        <span>✓ GitHub PR workflow</span>
        <span>✓ ISO 9001:2015 certificate</span>
      </div>
    </div>
  )
}
