import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, FlaskConical, Gamepad2, MonitorPlay, Play, Trophy } from 'lucide-react'
import { EarthArt, SunArt } from '../components/Art'
import { Button, Page } from '../components/ui'
import { VoceSabia } from '../components/VoceSabia'
import { ESCOLA, FEIRA, MODULOS, SLOGAN, TURMA } from '../data/content'
import { navigate } from '../lib/router'
import { useProgress } from '../lib/storage'

function HeroScene() {
  // Sol à esquerda emitindo raios até a Terra à direita.
  const rays = [-26, -13, 0, 13, 26]
  return (
    <div className="relative mx-auto aspect-[16/7] w-full max-w-4xl">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 800 350" preserveAspectRatio="xMidYMid meet" aria-hidden>
        <defs>
          <linearGradient id="ray" x1="0" x2="1">
            <stop offset="0" stopColor="#ffd84a" stopOpacity=".9" />
            <stop offset="1" stopColor="#ffd84a" stopOpacity=".1" />
          </linearGradient>
        </defs>
        {/* estrelas */}
        {Array.from({ length: 40 }).map((_, i) => (
          <circle key={i} cx={(i * 137) % 800} cy={(i * 71) % 350} r={i % 3 === 0 ? 1.4 : 0.8} fill="#fff" opacity={0.25 + ((i * 13) % 10) / 20} />
        ))}
        {rays.map((dy, i) => (
          <g key={i}>
            <line x1="200" y1={175 + dy * 2} x2="640" y2={175 + dy * 0.6} stroke="url(#ray)" strokeWidth="2" className="flow-dash" />
            <motion.circle
              r="4"
              fill="#fff6c2"
              style={{ filter: 'drop-shadow(0 0 6px #ffc21a)' }}
              initial={{ cx: 210, cy: 175 + dy * 2 }}
              animate={{ cx: [210, 630], cy: [175 + dy * 2, 175 + dy * 0.6], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.45, ease: 'linear' }}
            />
          </g>
        ))}
      </svg>
      <div className="absolute left-0 top-1/2 w-[34%] -translate-y-1/2 sm:left-[2%]">
        <SunArt size="100%" />
      </div>
      <motion.div className="absolute right-[4%] top-1/2 w-[17%] -translate-y-1/2" animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}>
        <EarthArt size="100%" />
      </motion.div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full border border-sky-300/30 bg-space-900/70 px-3 py-1 text-[11px] text-sky-100/80 sm:text-xs">
        ~150 milhões de km · a luz leva ~8 min 20 s
      </div>
    </div>
  )
}

export default function Home() {
  const { progress } = useProgress()
  return (
    <Page>
      <section className="text-center">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-sun-400/40 bg-sun-400/10 px-4 py-1.5 text-xs font-semibold text-sun-100 md:text-sm">
          <span>{FEIRA}</span>
          <span className="text-sun-400">•</span>
          <span>{ESCOLA}</span>
          <span className="text-sun-400">•</span>
          <span>{TURMA}</span>
        </motion.div>

        <HeroScene />

        <motion.h1 initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 }} className="text-gradient-sun font-display text-5xl font-bold tracking-tight sm:text-6xl md:text-8xl">
          ENERGIA SOLAR
        </motion.h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-sky-50 md:text-2xl">Descubra como a energia do Sol pode transformar o nosso futuro!</p>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-sky-100/60 md:text-base">Do Sol até nossas casas: como a luz se transforma em energia e transforma o planeta.</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" to="/modulo/1">
            <Play className="h-6 w-6" /> INICIAR EXPERIÊNCIA
          </Button>
          <Button size="lg" variant="ghost" to="/apresentacao">
            <MonitorPlay className="h-6 w-6" /> Modo Apresentação
          </Button>
        </div>
      </section>

      <section className="mt-16">
        <div className="mb-5 flex items-end justify-between gap-3">
          <div>
            <div className="font-display text-xs font-bold uppercase tracking-[0.3em] text-sun-400">4 caminhos do conhecimento</div>
            <h2 className="font-display text-2xl font-bold md:text-3xl">Escolha uma pesquisa para explorar</h2>
          </div>
          <div className="hidden text-sm text-sky-100/60 sm:block">
            {MODULOS.filter((m) => progress.visited.includes(`modulo-${m.n}`)).length}/4 visitados
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {MODULOS.map((m, i) => {
            const visto = progress.visited.includes(`modulo-${m.n}`)
            return (
              <motion.button
                key={m.n}
                type="button"
                onClick={() => navigate(m.rota)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="glass group relative flex cursor-pointer items-start gap-4 overflow-hidden rounded-3xl p-5 text-left md:p-6"
              >
                <div className={`pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${m.cor} opacity-20 blur-2xl transition group-hover:opacity-40`} />
                <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${m.cor} font-display text-3xl font-bold text-space-950`}>{m.n}</div>
                <div className="flex-1">
                  <div className="text-xs font-semibold uppercase tracking-widest text-sky-300">{m.aluno}</div>
                  <div className="font-display text-xl font-bold text-white md:text-2xl">{m.titulo}</div>
                  <p className="mt-1 text-sm text-sky-100/70 md:text-base">{m.resumo}</p>
                  <div className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-sun-300">
                    {visto ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-leaf-400" /> Visitado · rever
                      </>
                    ) : (
                      <>
                        Explorar <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                      </>
                    )}
                  </div>
                </div>
              </motion.button>
            )
          })}
        </div>
      </section>

      <section className="mt-12 grid gap-4 md:grid-cols-3">
        {[
          { to: '/lab', icon: FlaskConical, t: 'Laboratório Solar', d: 'Ângulo do Sol, sombra, clima e consumo de uma casa.', c: 'from-sky-300 to-sky-500' },
          { to: '/jogos', icon: Gamepad2, t: 'Games educativos', d: 'Caça aos Elétrons, Mito ou Verdade, Engenheiro Solar e Quiz.', c: 'from-leaf-300 to-leaf-500' },
          { to: '/desafio', icon: Trophy, t: 'Desafio Final', d: 'Você é o futuro da energia! Junte tudo o que aprendeu.', c: 'from-sun-300 to-flare-500' },
        ].map((x) => (
          <button key={x.to} type="button" onClick={() => navigate(x.to)} className="glass group flex cursor-pointer items-center gap-4 rounded-3xl p-5 text-left transition hover:-translate-y-1">
            <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${x.c} text-space-950`}>
              <x.icon className="h-7 w-7" />
            </span>
            <span>
              <span className="block font-display text-lg font-bold">{x.t}</span>
              <span className="block text-sm text-sky-100/70">{x.d}</span>
            </span>
          </button>
        ))}
      </section>

      <section className="mt-12">
        <VoceSabia start={0} />
      </section>

      <p className="mt-12 text-center font-display text-sm font-bold tracking-[0.2em] text-sun-300/90 md:text-base">{SLOGAN}</p>
    </Page>
  )
}
