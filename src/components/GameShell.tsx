import { motion } from 'framer-motion'
import { ArrowLeft, Medal, RotateCcw, Trophy } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button, Page } from './ui'

export function GameShell({ title, kicker, children, right }: { title: string; kicker: string; children: ReactNode; right?: ReactNode }) {
  return (
    <Page>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" to="/jogos" ariaLabel="Voltar para os jogos">
            <ArrowLeft className="h-5 w-5" /> Jogos
          </Button>
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.25em] text-sun-400">{kicker}</div>
            <h1 className="font-display text-2xl font-bold md:text-3xl">{title}</h1>
          </div>
        </div>
        {right}
      </div>
      {children}
    </Page>
  )
}

export function ScorePill({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="glass rounded-2xl px-4 py-2 text-center">
      <div className="text-[10px] uppercase tracking-widest text-sky-300">{label}</div>
      <div className="font-display text-xl font-bold text-sun-300">{value}</div>
    </div>
  )
}

export function EndScreen({
  emoji,
  title,
  subtitle,
  score,
  best,
  record,
  children,
  onRestart,
}: {
  emoji: string
  title: string
  subtitle?: string
  score: number
  best?: number
  record?: boolean
  children?: ReactNode
  onRestart: () => void
}) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass glow-sun mx-auto max-w-2xl rounded-3xl p-6 text-center md:p-10">
      <motion.div className="text-7xl" initial={{ rotate: -20, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 10 }}>
        {emoji}
      </motion.div>
      <h2 className="mt-3 font-display text-3xl font-bold text-gradient-sun md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-2 text-lg text-sky-50/90">{subtitle}</p>}
      <div className="mt-6 flex items-center justify-center gap-4">
        <div className="rounded-2xl bg-space-950 px-6 py-3">
          <div className="text-xs uppercase tracking-widest text-sky-300">Pontuação</div>
          <div className="font-display text-4xl font-bold text-sun-300">{score}</div>
        </div>
        {best !== undefined && (
          <div className="rounded-2xl bg-space-950 px-6 py-3">
            <div className="text-xs uppercase tracking-widest text-sky-300">Recorde</div>
            <div className="flex items-center justify-center gap-1 font-display text-4xl font-bold text-white">
              <Medal className="h-7 w-7 text-sun-300" /> {best}
            </div>
          </div>
        )}
      </div>
      {record && (
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-leaf-400/20 px-4 py-1.5 font-semibold text-leaf-300">
          <Trophy className="h-4 w-4" /> Novo recorde neste dispositivo!
        </div>
      )}
      {children && <div className="mt-6 text-left">{children}</div>}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button size="lg" onClick={onRestart}>
          <RotateCcw className="h-5 w-5" /> Jogar de novo
        </Button>
        <Button size="lg" variant="ghost" to="/jogos">
          Outros jogos
        </Button>
      </div>
    </motion.div>
  )
}
