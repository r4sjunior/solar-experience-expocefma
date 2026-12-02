import { ArrowLeft, ArrowRight, FlaskConical } from 'lucide-react'
import { MODULOS } from '../data/content'
import { navigate } from '../lib/router'

/** Navegação entre módulos no rodapé de cada um. */
export function ModuleNav({ n }: { n: 1 | 2 | 3 | 4 }) {
  const prev = MODULOS.find((m) => m.n === n - 1)
  const next = MODULOS.find((m) => m.n === n + 1)
  return (
    <nav className="mt-10 grid gap-3 sm:grid-cols-2" aria-label="Navegação entre módulos">
      {prev ? (
        <button type="button" onClick={() => navigate(prev.rota)} className="glass flex min-h-20 cursor-pointer items-center gap-3 rounded-2xl p-4 text-left transition hover:-translate-y-0.5">
          <ArrowLeft className="h-6 w-6 shrink-0 text-sun-300" />
          <span>
            <span className="block text-xs uppercase tracking-widest text-sky-300">Módulo {prev.n} · {prev.aluno}</span>
            <span className="block font-display font-semibold">{prev.titulo}</span>
          </span>
        </button>
      ) : (
        <span className="hidden sm:block" />
      )}
      {next ? (
        <button type="button" onClick={() => navigate(next.rota)} className="glass flex min-h-20 cursor-pointer items-center justify-end gap-3 rounded-2xl p-4 text-right transition hover:-translate-y-0.5">
          <span>
            <span className="block text-xs uppercase tracking-widest text-sky-300">Próximo: Módulo {next.n} · {next.aluno}</span>
            <span className="block font-display font-semibold">{next.titulo}</span>
          </span>
          <ArrowRight className="h-6 w-6 shrink-0 text-sun-300" />
        </button>
      ) : (
        <button type="button" onClick={() => navigate('/lab')} className="glass flex min-h-20 cursor-pointer items-center justify-end gap-3 rounded-2xl p-4 text-right transition hover:-translate-y-0.5">
          <span>
            <span className="block text-xs uppercase tracking-widest text-sky-300">Próximo</span>
            <span className="block font-display font-semibold">Laboratório Solar</span>
          </span>
          <FlaskConical className="h-6 w-6 shrink-0 text-sun-300" />
        </button>
      )}
    </nav>
  )
}
