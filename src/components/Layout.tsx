import { AnimatePresence, motion } from 'framer-motion'
import { BookOpen, FlaskConical, Gamepad2, Home, Menu, MonitorPlay, Sun, Trophy, X } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { MODULOS, SLOGAN } from '../data/content'
import { navigate } from '../lib/router'

const NAV = [
  { to: '/', label: 'Início', icon: Home },
  { to: '/lab', label: 'Laboratório', icon: FlaskConical },
  { to: '/jogos', label: 'Jogos', icon: Gamepad2 },
  { to: '/desafio', label: 'Desafio Final', icon: Trophy },
  { to: '/apresentacao', label: 'Apresentação', icon: MonitorPlay },
  { to: '/referencias', label: 'Fontes', icon: BookOpen },
]

function isActive(path: string, to: string) {
  if (to === '/') return path === '/'
  return path === to || path.startsWith(to + '/')
}

export function Layout({ path, children }: { path: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const go = (to: string) => {
    setOpen(false)
    navigate(to)
  }

  return (
    <div className="bg-holo flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-space-900/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 md:px-8">
          <button type="button" onClick={() => go('/')} className="flex cursor-pointer items-center gap-2" aria-label="Ir para o início">
            <span className="glow-sun flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sun-300 to-flare-500 text-space-950">
              <Sun className="h-5 w-5" />
            </span>
            <span className="text-left font-display leading-none">
              <span className="block text-sm font-bold tracking-wide text-white">SOLAR EXPERIENCE</span>
              <span className="block text-[10px] tracking-[0.3em] text-sun-300">EXPOCEFMA</span>
            </span>
          </button>

          <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
            <div className="group relative">
              <button
                type="button"
                className={`flex min-h-10 cursor-pointer items-center gap-2 rounded-xl px-3 text-sm font-semibold transition ${path.startsWith('/modulo') ? 'bg-sun-400/15 text-sun-200' : 'text-sky-100/80 hover:text-white'}`}
              >
                Módulos
              </button>
              <div className="invisible absolute left-0 top-full w-72 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <div className="glass rounded-2xl p-2">
                  {MODULOS.map((m) => (
                    <button key={m.n} type="button" onClick={() => go(m.rota)} className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-left hover:bg-white/10">
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${m.cor} font-display font-bold text-space-950`}>{m.n}</span>
                      <span>
                        <span className="block text-sm font-semibold text-white">{m.titulo}</span>
                        <span className="block text-xs text-sky-100/60">{m.aluno}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            {NAV.slice(1).map((n) => (
              <button
                key={n.to}
                type="button"
                onClick={() => go(n.to)}
                className={`flex min-h-10 cursor-pointer items-center gap-2 rounded-xl px-3 text-sm font-semibold transition ${isActive(path, n.to) ? 'bg-sun-400/15 text-sun-200' : 'text-sky-100/80 hover:text-white'}`}
              >
                <n.icon className="h-4 w-4" />
                {n.label}
              </button>
            ))}
          </nav>

          <button type="button" onClick={() => setOpen(true)} className="ml-auto flex h-12 w-12 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 lg:hidden" aria-label="Abrir menu">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 bg-space-950/80 backdrop-blur lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 260 }}
              className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col gap-2 overflow-y-auto border-l border-white/10 bg-space-800 p-5"
              onClick={(e) => e.stopPropagation()}
              aria-label="Menu"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="font-display font-bold text-sun-300">Menu</span>
                <button type="button" onClick={() => setOpen(false)} className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl bg-white/5" aria-label="Fechar menu">
                  <X className="h-6 w-6" />
                </button>
              </div>
              <MobileItem active={path === '/'} onClick={() => go('/')} icon={<Home className="h-5 w-5" />} label="Início" />
              <div className="mt-2 text-xs font-bold uppercase tracking-widest text-sky-300">Módulos</div>
              {MODULOS.map((m) => (
                <MobileItem
                  key={m.n}
                  active={path === m.rota}
                  onClick={() => go(m.rota)}
                  icon={<span className={`flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br ${m.cor} font-display text-sm font-bold text-space-950`}>{m.n}</span>}
                  label={m.titulo}
                  sub={m.aluno}
                />
              ))}
              <div className="mt-2 text-xs font-bold uppercase tracking-widest text-sky-300">Explorar</div>
              {NAV.slice(1).map((n) => (
                <MobileItem key={n.to} active={isActive(path, n.to)} onClick={() => go(n.to)} icon={<n.icon className="h-5 w-5" />} label={n.label} />
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-white/10 py-6 text-center text-xs text-sky-100/50">
        <div className="font-display tracking-widest text-sun-300/80">{SLOGAN}</div>
        <div className="mt-1">Escola Flores de Maria · 8º Ano Vespertino · EXPOCEFMA</div>
      </footer>
    </div>
  )
}

function MobileItem({ active, onClick, icon, label, sub }: { active: boolean; onClick: () => void; icon: ReactNode; label: string; sub?: string }) {
  return (
    <button type="button" onClick={onClick} className={`flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-2xl px-3 text-left transition ${active ? 'bg-sun-400/15 text-sun-100' : 'hover:bg-white/5'}`}>
      {icon}
      <span>
        <span className="block font-semibold">{label}</span>
        {sub && <span className="block text-xs text-sky-100/60">{sub}</span>}
      </span>
    </button>
  )
}
