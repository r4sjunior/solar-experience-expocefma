import { AnimatePresence, motion } from 'framer-motion'
import { Lightbulb, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import { CURIOSIDADES } from '../data/content'

/** Card "VOCÊ SABIA?" — aparece em várias telas do app. */
export function VoceSabia({ start }: { start?: number }) {
  const [i, setI] = useState(() => (start ?? Math.floor(Math.random() * CURIOSIDADES.length)) % CURIOSIDADES.length)
  const c = CURIOSIDADES[i]
  return (
    <aside className="glass relative overflow-hidden rounded-3xl p-5 md:p-6" aria-live="polite">
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-sun-400/20 blur-3xl" />
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sun-300 to-flare-500 text-space-950">
          <Lightbulb className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <div className="font-display text-sm font-bold uppercase tracking-[0.25em] text-sun-300">Você sabia?</div>
          <AnimatePresence mode="wait">
            <motion.p key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mt-1 text-base text-white md:text-lg">
              {c.texto}
              <span className="mt-1 block text-xs text-sky-100/60">Fonte: {c.fonte}</span>
            </motion.p>
          </AnimatePresence>
        </div>
        <button
          type="button"
          onClick={() => setI((i + 1) % CURIOSIDADES.length)}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-sun-200 transition hover:border-sun-300/60"
          aria-label="Outra curiosidade"
          title="Outra curiosidade"
        >
          <RefreshCw className="h-5 w-5" />
        </button>
      </div>
    </aside>
  )
}
