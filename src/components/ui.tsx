import { motion } from 'framer-motion'
import { FlaskConical, Info } from 'lucide-react'
import type { ReactNode } from 'react'
import { navigate } from '../lib/router'

type BtnVariant = 'sun' | 'ghost' | 'leaf' | 'sky' | 'danger'

const btnStyles: Record<BtnVariant, string> = {
  sun: 'bg-gradient-to-r from-sun-300 via-sun-400 to-flare-500 text-space-950 shadow-[0_0_24px_rgba(255,194,26,.35)] hover:brightness-110',
  ghost: 'glass text-white hover:border-sky-300/50',
  leaf: 'bg-gradient-to-r from-leaf-300 to-leaf-500 text-space-950 hover:brightness-110',
  sky: 'bg-gradient-to-r from-sky-300 to-sky-500 text-space-950 hover:brightness-110',
  danger: 'bg-danger text-white hover:brightness-110',
}

export function Button({
  children,
  onClick,
  to,
  variant = 'sun',
  size = 'md',
  className = '',
  disabled,
  active,
  ariaLabel,
}: {
  children: ReactNode
  onClick?: () => void
  to?: string
  variant?: BtnVariant
  size?: 'sm' | 'md' | 'lg'
  className?: string
  disabled?: boolean
  active?: boolean
  ariaLabel?: string
}) {
  const sizes = {
    sm: 'min-h-10 px-4 text-sm',
    md: 'min-h-12 px-5 text-base',
    lg: 'min-h-16 px-8 text-lg md:text-xl',
  }
  return (
    <motion.button
      type="button"
      whileTap={disabled ? undefined : { scale: 0.96 }}
      onClick={() => {
        if (disabled) return
        if (to) navigate(to)
        onClick?.()
      }}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-pressed={active}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl font-display font-semibold tracking-wide transition select-none disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer ${sizes[size]} ${btnStyles[variant]} ${active ? 'ring-2 ring-sun-300' : ''} ${className}`}
    >
      {children}
    </motion.button>
  )
}

export function Card({ children, className = '', glow }: { children: ReactNode; className?: string; glow?: boolean }) {
  return <div className={`glass rounded-3xl p-5 md:p-6 ${glow ? 'glow-sun' : ''} ${className}`}>{children}</div>
}

/** Selo obrigatório em todos os simuladores. */
export function SimBadge({ text = 'Simulação educativa — valores ilustrativos, não são medições reais.' }: { text?: string }) {
  return (
    <div className="inline-flex items-start gap-2 rounded-xl border border-sun-400/40 bg-sun-400/10 px-3 py-2 text-xs text-sun-200 md:text-sm">
      <FlaskConical className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{text}</span>
    </div>
  )
}

export function Note({ children, tone = 'sky' }: { children: ReactNode; tone?: 'sky' | 'sun' | 'leaf' | 'danger' }) {
  const tones = {
    sky: 'border-sky-300/40 bg-sky-400/10 text-sky-100',
    sun: 'border-sun-400/40 bg-sun-400/10 text-sun-50',
    leaf: 'border-leaf-400/40 bg-leaf-400/10 text-leaf-300',
    danger: 'border-danger/50 bg-danger/10 text-red-100',
  }
  return (
    <div className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm md:text-base ${tones[tone]}`}>
      <Info className="mt-0.5 h-5 w-5 shrink-0" />
      <div>{children}</div>
    </div>
  )
}

export function SectionTitle({ kicker, title, children }: { kicker?: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-5">
      {kicker && <div className="mb-1 font-display text-xs font-bold uppercase tracking-[0.25em] text-sun-400">{kicker}</div>}
      <h2 className="font-display text-2xl font-bold text-white md:text-3xl">{title}</h2>
      {children && <p className="mt-2 max-w-3xl text-base text-sky-100/80 md:text-lg">{children}</p>}
    </div>
  )
}

export function PageHeader({
  kicker,
  title,
  subtitle,
  presenter,
  icon,
}: {
  kicker: string
  title: string
  subtitle?: string
  presenter?: string
  icon?: ReactNode
}) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
    >
      <div className="flex items-start gap-4">
        {icon && <div className="glow-sun hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sun-300 to-flare-500 text-space-950 sm:flex">{icon}</div>}
        <div>
          <div className="font-display text-xs font-bold uppercase tracking-[0.3em] text-sun-400 md:text-sm">{kicker}</div>
          <h1 className="font-display text-3xl font-bold leading-tight text-white md:text-5xl">{title}</h1>
          {subtitle && <p className="mt-2 max-w-2xl text-base text-sky-100/80 md:text-lg">{subtitle}</p>}
        </div>
      </div>
      {presenter && (
        <div className="glass inline-flex items-center gap-3 self-start rounded-2xl px-4 py-3 md:self-auto">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-sky-300 to-sky-500 font-display font-bold text-space-950">
            {presenter
              .split(' ')
              .map((p) => p[0])
              .slice(0, 2)
              .join('')}
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-sky-300">Apresentador</div>
            <div className="font-display font-semibold">{presenter}</div>
          </div>
        </div>
      )}
    </motion.header>
  )
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  format,
  minLabel,
  maxLabel,
}: {
  label: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (v: number) => void
  format?: (v: number) => string
  minLabel?: string
  maxLabel?: string
}) {
  const fill = ((value - min) / (max - min)) * 100
  return (
    <label className="block">
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <span className="font-display text-sm font-semibold text-sky-100 md:text-base">{label}</span>
        <span className="font-display text-lg font-bold text-sun-300">{format ? format(value) : value}</span>
      </div>
      <input
        className="range"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ ['--fill' as string]: `${fill}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
      />
      {(minLabel || maxLabel) && (
        <div className="mt-1 flex justify-between text-xs text-sky-100/60">
          <span>{minLabel}</span>
          <span>{maxLabel}</span>
        </div>
      )}
    </label>
  )
}

/** Barra de medição animada. */
export function Meter({ value, max, label, display, color = 'sun' }: { value: number; max: number; label: string; display: string; color?: 'sun' | 'leaf' | 'sky' | 'danger' }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100))
  const colors = {
    sun: 'from-sun-300 to-flare-500',
    leaf: 'from-leaf-300 to-leaf-500',
    sky: 'from-sky-300 to-sky-500',
    danger: 'from-flare-400 to-danger',
  }
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between text-sm">
        <span className="text-sky-100/80">{label}</span>
        <span className="font-display font-bold text-white">{display}</span>
      </div>
      <div className="h-4 overflow-hidden rounded-full bg-white/10" role="meter" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} aria-label={label}>
        <motion.div className={`h-full rounded-full bg-gradient-to-r ${colors[color]}`} animate={{ width: `${pct}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
      </div>
    </div>
  )
}

export function Chip({ children, active, onClick, className = '' }: { children: ReactNode; active?: boolean; onClick?: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`min-h-11 cursor-pointer rounded-xl border px-3 py-2 text-sm font-semibold transition md:text-base ${
        active ? 'border-sun-300 bg-sun-400/20 text-sun-50 shadow-[0_0_16px_rgba(255,194,26,.25)]' : 'border-white/15 bg-white/5 text-sky-100 hover:border-sky-300/50'
      } ${className}`}
    >
      {children}
    </button>
  )
}

export function Page({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-6 md:px-8 md:pt-10">{children}</div>
}

export function KeyConcept({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border-l-4 border-sun-400 bg-sun-400/5 px-4 py-3">
      <div className="font-display text-sm font-bold uppercase tracking-wider text-sun-300">{term}</div>
      <div className="mt-1 text-sky-50/90">{children}</div>
    </div>
  )
}
