import { motion } from 'framer-motion'

const GLOW_STYLES = {
  cyan: 'hover:border-icy-cyan/45 hover:shadow-[0_0_28px_-6px_rgba(56,189,248,0.4)]',
  gold: 'hover:border-gold/45 hover:shadow-[0_0_28px_-6px_rgba(251,191,36,0.4)]',
  crimson: 'hover:border-crimson/45 hover:shadow-[0_0_28px_-6px_rgba(225,29,72,0.4)]',
  emerald: 'hover:border-emerald-festive/45 hover:shadow-[0_0_28px_-6px_rgba(16,185,129,0.4)]',
  pink: 'hover:border-candy-pink/45 hover:shadow-[0_0_28px_-6px_rgba(244,114,182,0.4)]',
  purple: 'hover:border-magic-purple/45 hover:shadow-[0_0_28px_-6px_rgba(168,85,247,0.4)]',
}

export function GlassCard({
  children,
  className = '',
  glow = 'cyan',
  interactive = false,
  ...props
}) {
  const glowClass = interactive ? GLOW_STYLES[glow] || GLOW_STYLES.cyan : ''

  if (interactive) {
    return (
      <motion.div
        whileHover={{ y: -4, scale: 1.015 }}
        whileTap={{ scale: 0.985 }}
        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
        className={`glass-card rounded-2xl transition-colors duration-200 ${glowClass} ${className}`}
        {...props}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div className={`glass-card rounded-2xl ${className}`} {...props}>
      {children}
    </div>
  )
}
