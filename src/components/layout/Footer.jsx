import { Link } from 'react-router'

export function Footer() {
  return (
    <footer className="relative z-10 mt-16 border-t border-white/10 bg-[#050814]/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-7 text-center text-sm text-slate-300 sm:flex-row sm:px-6 sm:text-left">
        <div>
          <p className="font-display text-xl text-amber-200">Winter Wonderland</p>
          <p className="text-xs text-slate-400">
            Crafted with SVG, Canvas &amp; Web Audio magic. Saved locally in your browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-300">
          <Link to="/tree" className="hover:text-icy-cyan transition">
            Decorate Tree
          </Link>
          <Link to="/advent" className="hover:text-amber-200 transition">
            Advent Calendar
          </Link>
          <Link to="/game" className="hover:text-emerald-300 transition">
            Catch Gifts
          </Link>
          <Link to="/gift" className="hover:text-candy-pink transition">
            Secret Gift
          </Link>
          <Link to="/card" className="hover:text-purple-300 transition">
            Wish Card
          </Link>
        </div>
      </div>
    </footer>
  )
}
