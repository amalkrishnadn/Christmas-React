import { Link } from 'react-router'
import { GlassCard } from '../components/ui/GlassCard'

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-16 text-center">
      <GlassCard className="w-full p-8 sm:p-10">
        <div className="mx-auto mb-5 w-32" aria-hidden="true">
          <svg viewBox="0 0 140 140" className="h-32 w-32">
            <circle cx="70" cy="90" r="32" fill="#e2e8f0" />
            <circle cx="70" cy="52" r="22" fill="#f1f5f9" />
            <rect x="52" y="25" width="36" height="8" rx="3" fill="#e11d48" />
            <rect x="58" y="10" width="24" height="17" rx="3" fill="#1e293b" />
            <circle cx="63" cy="49" r="2.6" fill="#0f172a" />
            <circle cx="77" cy="49" r="2.6" fill="#0f172a" />
            <polygon points="70,53 84,57 70,60" fill="#f97316" />
            <circle cx="70" cy="78" r="2.6" fill="#e11d48" />
            <circle cx="70" cy="92" r="2.6" fill="#e11d48" />
          </svg>
        </div>
        <p className="text-xs font-semibold tracking-widest text-icy-cyan uppercase">Error 404</p>
        <h1 className="mt-2 text-5xl font-bold text-gradient-festive">Lost in the Snowdrift</h1>
        <p className="mt-3 text-slate-300">
          Even Rudolph couldn&apos;t find this trail. Let&apos;s head back to the warm lights of the village!
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-crimson to-candy-pink px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-crimson/30 transition hover:brightness-110"
        >
          Return to Winter Village
        </Link>
      </GlassCard>
    </section>
  )
}
