import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Play, RotateCcw, Trophy, Undo2, XCircle } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Button, Note, Page, PageHeader } from '../components/ui'
import { MODULOS, SLOGAN } from '../data/content'
import { shuffle } from '../lib/solar'
import { useProgress, useVisit } from '../lib/storage'

const PONTOS_ETAPA = 25

/* ---------- Etapa 1: ordenar a viagem da luz ---------- */
const ORDEM_LUZ = ['Fusão nuclear no núcleo do Sol', 'A energia sai como radiação (luz)', 'A luz viaja ~150 milhões de km pelo espaço', 'Parte é refletida e absorvida pela atmosfera', 'A luz atinge as células da placa solar']

function EtapaOrdem({ onDone }: { onDone: (pts: number) => void }) {
  const embaralhado = useMemo(() => shuffle(ORDEM_LUZ), [])
  const [ordem, setOrdem] = useState<string[]>([])
  const [checado, setChecado] = useState(false)
  const restantes = embaralhado.filter((x) => !ordem.includes(x))
  const certas = ordem.filter((x, i) => ORDEM_LUZ[i] === x).length
  return (
    <div>
      <p className="mb-4 text-lg">Toque nas etapas <b>na ordem certa</b>, do Sol até a placa.</p>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          {restantes.map((x) => (
            <motion.button layout key={x} type="button" onClick={() => !checado && setOrdem([...ordem, x])} className="flex min-h-14 w-full cursor-pointer items-center rounded-2xl border border-white/15 bg-white/5 px-4 text-left font-semibold hover:border-sun-300">
              {x}
            </motion.button>
          ))}
          {restantes.length === 0 && <div className="rounded-2xl border border-dashed border-white/15 p-4 text-center text-sky-100/60">Todas as etapas foram colocadas.</div>}
        </div>
        <ol className="space-y-2">
          {ORDEM_LUZ.map((_, i) => {
            const x = ordem[i]
            const ok = checado && x === ORDEM_LUZ[i]
            const bad = checado && x !== ORDEM_LUZ[i]
            return (
              <li key={i} className={`flex min-h-14 items-center gap-3 rounded-2xl border px-4 ${ok ? 'border-leaf-400 bg-leaf-400/15' : bad ? 'border-danger bg-danger/15' : x ? 'border-sun-300/50 bg-sun-400/10' : 'border-dashed border-white/15'}`}>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 font-display font-bold">{i + 1}</span>
                <span className="font-semibold">{x ?? '…'}</span>
                {bad && <span className="ml-auto text-xs text-sky-100/80">certo: {ORDEM_LUZ[i]}</span>}
              </li>
            )
          })}
        </ol>
      </div>
      <div className="mt-5 flex flex-wrap justify-end gap-3">
        {!checado && (
          <Button variant="ghost" onClick={() => setOrdem(ordem.slice(0, -1))} disabled={ordem.length === 0}>
            <Undo2 className="h-5 w-5" /> Desfazer
          </Button>
        )}
        {!checado ? (
          <Button onClick={() => setChecado(true)} disabled={ordem.length < ORDEM_LUZ.length}>
            Conferir
          </Button>
        ) : (
          <Button onClick={() => onDone(Math.round((certas / ORDEM_LUZ.length) * PONTOS_ETAPA))}>
            {certas}/5 certas · Continuar <ArrowRight className="h-5 w-5" />
          </Button>
        )}
      </div>
    </div>
  )
}

/* ---------- Etapa 2: ligar peça → função ---------- */
const PARES = [
  { a: 'Silício', b: 'Material semicondutor das células' },
  { a: 'Fótons', b: 'Liberam elétrons ao atingir a célula' },
  { a: 'Inversor', b: 'Transforma corrente contínua em alternada' },
  { a: 'Vidro temperado', b: 'Protege as células e deixa a luz passar' },
]

function EtapaPares({ onDone }: { onDone: (pts: number) => void }) {
  const direita = useMemo(() => shuffle(PARES.map((p) => p.b)), [])
  const [sel, setSel] = useState<string | null>(null)
  const [lig, setLig] = useState<Record<string, string>>({})
  const [checado, setChecado] = useState(false)
  const certas = PARES.filter((p) => lig[p.a] === p.b).length
  const ligarB = (b: string) => {
    if (!sel || checado) return
    const novo = Object.fromEntries(Object.entries(lig).filter(([, v]) => v !== b))
    novo[sel] = b
    setLig(novo)
    setSel(null)
  }
  const cores = ['#ffc21a', '#3fb0ff', '#3ddc84', '#ff5470']
  const corDe = (a: string) => cores[PARES.findIndex((p) => p.a === a)]
  return (
    <div>
      <p className="mb-4 text-lg">Toque numa peça à esquerda e depois na função dela à direita.</p>
      <div className="grid grid-cols-2 gap-3 md:gap-6">
        <div className="space-y-2">
          {PARES.map((p) => {
            const ok = checado && lig[p.a] === p.b
            const bad = checado && lig[p.a] !== p.b
            return (
              <button key={p.a} type="button" onClick={() => !checado && setSel(p.a)} className={`flex min-h-16 w-full cursor-pointer items-center gap-2 rounded-2xl border-2 px-3 text-left font-display font-bold transition ${sel === p.a ? 'border-sun-300 bg-sun-400/20' : ok ? 'border-leaf-400' : bad ? 'border-danger' : 'border-white/15 bg-white/5'}`}>
                <span className="h-4 w-4 shrink-0 rounded-full" style={{ background: lig[p.a] ? corDe(p.a) : 'transparent', border: `2px solid ${corDe(p.a)}` }} />
                {p.a}
                {ok && <CheckCircle2 className="ml-auto h-5 w-5 text-leaf-400" />}
                {bad && <XCircle className="ml-auto h-5 w-5 text-danger" />}
              </button>
            )
          })}
        </div>
        <div className="space-y-2">
          {direita.map((b) => {
            const dono = Object.entries(lig).find(([, v]) => v === b)?.[0]
            return (
              <button key={b} type="button" onClick={() => ligarB(b)} className={`flex min-h-16 w-full cursor-pointer items-center gap-2 rounded-2xl border-2 px-3 text-left text-sm font-semibold transition md:text-base ${sel ? 'border-sky-300/60 hover:bg-sky-400/10' : 'border-white/15'} bg-white/5`}>
                <span className="h-4 w-4 shrink-0 rounded-full" style={{ background: dono ? corDe(dono) : 'transparent', border: '2px solid rgba(255,255,255,.3)' }} />
                {b}
              </button>
            )
          })}
        </div>
      </div>
      {checado && certas < PARES.length && (
        <div className="mt-4">
          <Note>
            {PARES.map((p) => (
              <div key={p.a}>
                <b>{p.a}</b> → {p.b}
              </div>
            ))}
          </Note>
        </div>
      )}
      <div className="mt-5 flex justify-end">
        {!checado ? (
          <Button onClick={() => setChecado(true)} disabled={Object.keys(lig).length < PARES.length}>
            Conferir
          </Button>
        ) : (
          <Button onClick={() => onDone(Math.round((certas / PARES.length) * PONTOS_ETAPA))}>
            {certas}/4 certas · Continuar <ArrowRight className="h-5 w-5" />
          </Button>
        )}
      </div>
    </div>
  )
}

/* ---------- Etapa 3: classificar fontes ---------- */
const FONTES: { n: string; e: string; renov: boolean }[] = [
  { n: 'Sol', e: '☀️', renov: true },
  { n: 'Vento', e: '🌬️', renov: true },
  { n: 'Carvão mineral', e: '⚫', renov: false },
  { n: 'Petróleo', e: '🛢️', renov: false },
  { n: 'Água dos rios', e: '💧', renov: true },
  { n: 'Gás natural', e: '🔥', renov: false },
  { n: 'Biomassa (bagaço de cana)', e: '🌾', renov: true },
  { n: 'Óleo diesel', e: '⛽', renov: false },
]

function EtapaClassificar({ onDone }: { onDone: (pts: number) => void }) {
  const lista = useMemo(() => shuffle(FONTES), [])
  const [i, setI] = useState(0)
  const [certas, setCertas] = useState(0)
  const [feedback, setFeedback] = useState<boolean | null>(null)
  const f = lista[i]
  const escolher = (renov: boolean) => {
    if (feedback !== null) return
    const ok = renov === f.renov
    setFeedback(ok)
    if (ok) setCertas((c) => c + 1)
    setTimeout(() => {
      setFeedback(null)
      setI((x) => x + 1)
    }, 1100)
  }
  if (!f) {
    return (
      <div className="text-center">
        <div className="text-5xl">🌍</div>
        <p className="mt-2 text-lg">
          Você classificou <b>{certas} de {FONTES.length}</b> fontes corretamente.
        </p>
        <p className="text-sky-100/70">Renováveis se renovam na natureza. Fósseis levaram milhões de anos para se formar e um dia acabam.</p>
        <Button className="mt-4" onClick={() => onDone(Math.round((certas / FONTES.length) * PONTOS_ETAPA))}>
          Continuar <ArrowRight className="h-5 w-5" />
        </Button>
      </div>
    )
  }
  return (
    <div className="text-center">
      <p className="mb-4 text-lg">Essa fonte de energia é renovável ou fóssil?</p>
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: -20 }} className={`mx-auto max-w-sm rounded-3xl border-2 p-6 ${feedback === null ? 'border-white/15 bg-white/5' : feedback ? 'border-leaf-400 bg-leaf-400/15' : 'border-danger bg-danger/15'}`}>
          <div className="text-6xl">{f.e}</div>
          <div className="mt-2 font-display text-2xl font-bold">{f.n}</div>
          {feedback !== null && <div className="mt-1 font-semibold">{feedback ? 'Certo!' : `Ops! É ${f.renov ? 'renovável' : 'fóssil'}.`}</div>}
        </motion.div>
      </AnimatePresence>
      <div className="mx-auto mt-5 grid max-w-lg grid-cols-2 gap-3">
        <Button size="lg" variant="leaf" onClick={() => escolher(true)}>
          🌱 Renovável
        </Button>
        <Button size="lg" variant="danger" onClick={() => escolher(false)}>
          🏭 Fóssil
        </Button>
      </div>
      <div className="mt-3 text-sm text-sky-100/60">
        {i + 1} de {FONTES.length}
      </div>
    </div>
  )
}

/* ---------- Etapa 4: abrigo à noite ---------- */
const ITENS_ABRIGO = [
  { n: 'Painel solar', e: '🔆', certo: true, porque: 'Gera a energia durante o dia.' },
  { n: 'Bateria', e: '🔋', certo: true, porque: 'Guarda a energia para a noite.' },
  { n: 'Controlador de carga', e: '🎛️', certo: true, porque: 'Protege a bateria.' },
  { n: 'Lâmpadas LED', e: '💡', certo: true, porque: 'Iluminam gastando pouca energia.' },
  { n: 'Aquecedor solar térmico', e: '♨️', certo: false, porque: 'Aquece água, mas não gera eletricidade.' },
  { n: 'Gerador a diesel', e: '🛢️', certo: false, porque: 'Queima combustível fóssil: não é energia solar.' },
  { n: 'Chuveiro elétrico ligado à noite', e: '🚿', certo: false, porque: 'Gastaria muita energia e esvaziaria a bateria rapidinho.' },
]

function EtapaAbrigo({ onDone }: { onDone: (pts: number) => void }) {
  const lista = useMemo(() => shuffle(ITENS_ABRIGO), [])
  const [sel, setSel] = useState<Set<string>>(new Set())
  const [checado, setChecado] = useState(false)
  const acertos = ITENS_ABRIGO.filter((x) => sel.has(x.n) === x.certo).length
  return (
    <div>
      <p className="mb-4 text-lg">Um abrigo precisa de <b>luz à noite</b> usando energia solar. Selecione <b>tudo</b> o que é necessário.</p>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {lista.map((x) => {
          const on = sel.has(x.n)
          const ok = checado && on === x.certo
          return (
            <button
              key={x.n}
              type="button"
              onClick={() => {
                if (checado) return
                const s = new Set(sel)
                if (s.has(x.n)) s.delete(x.n)
                else s.add(x.n)
                setSel(s)
              }}
              aria-pressed={on}
              className={`flex min-h-32 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-2 p-2 text-center transition ${checado ? (ok ? 'border-leaf-400 bg-leaf-400/10' : 'border-danger bg-danger/10') : on ? 'border-sun-300 bg-sun-400/15' : 'border-white/15 bg-white/5'}`}
            >
              <span className="text-4xl">{x.e}</span>
              <span className="font-display text-sm font-bold">{x.n}</span>
              {checado && <span className="text-xs text-sky-100/80">{x.porque}</span>}
            </button>
          )
        })}
      </div>
      <div className="mt-5 flex justify-end">
        {!checado ? (
          <Button onClick={() => setChecado(true)} disabled={sel.size === 0}>
            Conferir
          </Button>
        ) : (
          <Button onClick={() => onDone(Math.round((acertos / ITENS_ABRIGO.length) * PONTOS_ETAPA))}>
            {acertos}/{ITENS_ABRIGO.length} certas · Finalizar <Trophy className="h-5 w-5" />
          </Button>
        )}
      </div>
    </div>
  )
}

const ETAPAS = [
  { titulo: 'A chegada da luz solar', C: EtapaOrdem },
  { titulo: 'O funcionamento da placa fotovoltaica', C: EtapaPares },
  { titulo: 'Os benefícios para o planeta', C: EtapaClassificar },
  { titulo: 'Energia solar em emergências', C: EtapaAbrigo },
]

export default function Desafio() {
  useVisit('desafio')
  const { progress, saveScore } = useProgress()
  const [etapa, setEtapa] = useState(-1)
  const [pontos, setPontos] = useState<number[]>([])
  const [recorde, setRecorde] = useState(false)
  const total = pontos.reduce((a, b) => a + b, 0)
  const fim = etapa >= ETAPAS.length

  useEffect(() => {
    if (fim) setRecorde(saveScore('desafio', total))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fim])

  const reiniciar = () => {
    setPontos([])
    setRecorde(false)
    setEtapa(0)
  }

  return (
    <Page>
      <PageHeader kicker="Desafio final" title="Você é o futuro da energia!" subtitle="Quatro desafios, um de cada pesquisa. Junte tudo o que aprendeu." icon={<Trophy className="h-8 w-8" />} />
      {etapa >= 0 && !fim && (
        <div className="mb-5 grid grid-cols-4 gap-2">
          {ETAPAS.map((e, i) => (
            <div key={e.titulo} className={`rounded-2xl border p-2 text-center text-xs md:text-sm ${i === etapa ? 'border-sun-300 bg-sun-400/15' : i < etapa ? 'border-leaf-400/50 bg-leaf-400/10' : 'border-white/10 bg-white/5 opacity-60'}`}>
              <div className="font-display font-bold">{i < etapa ? `✓ ${pontos[i]} pts` : `Desafio ${i + 1}`}</div>
              <div className="hidden text-sky-100/70 sm:block">{MODULOS[i].aluno}</div>
            </div>
          ))}
        </div>
      )}
      <AnimatePresence mode="wait">
        {etapa < 0 && (
          <motion.div key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="glass mx-auto max-w-3xl rounded-3xl p-6 text-center md:p-10">
            <div className="text-6xl">🚀</div>
            <h2 className="mt-3 font-display text-3xl font-bold">Pronto para a missão final?</h2>
            <div className="mt-5 grid gap-2 text-left sm:grid-cols-2">
              {ETAPAS.map((e, i) => (
                <div key={e.titulo} className="flex items-center gap-3 rounded-2xl bg-white/5 p-3">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${MODULOS[i].cor} font-display font-bold text-space-950`}>{i + 1}</span>
                  <span>
                    <span className="block font-semibold">{e.titulo}</span>
                    <span className="block text-xs text-sky-100/60">Pesquisa de {MODULOS[i].aluno}</span>
                  </span>
                </div>
              ))}
            </div>
            {progress.best.desafio !== undefined && <p className="mt-4 text-sm text-sky-100/70">Melhor pontuação neste dispositivo: {progress.best.desafio}/100</p>}
            <Button size="lg" className="mt-6" onClick={reiniciar}>
              <Play className="h-6 w-6" /> Começar o desafio
            </Button>
          </motion.div>
        )}
        {etapa >= 0 &&
          !fim &&
          (() => {
            const E = ETAPAS[etapa]
            return (
              <motion.div key={etapa} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="glass rounded-3xl p-5 md:p-8">
                <div className="text-xs font-bold uppercase tracking-[0.25em] text-sun-400">
                  Desafio {etapa + 1} de 4 · {MODULOS[etapa].aluno}
                </div>
                <h2 className="mb-4 mt-1 font-display text-2xl font-bold md:text-3xl">{E.titulo}</h2>
                <E.C
                  onDone={(p) => {
                    setPontos((ps) => [...ps, p])
                    setEtapa((e) => e + 1)
                  }}
                />
              </motion.div>
            )
          })()}
        {fim && (
          <motion.div key="fim" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass glow-sun relative mx-auto max-w-3xl overflow-hidden rounded-3xl p-6 text-center md:p-12">
            {Array.from({ length: 24 }).map((_, i) => (
              <motion.span key={i} className="pointer-events-none absolute text-2xl" style={{ left: `${(i * 37) % 100}%`, top: '-10%' }} animate={{ y: ['0vh', '120vh'], rotate: [0, 360] }} transition={{ duration: 3 + (i % 5), repeat: Infinity, delay: (i % 7) * 0.4, ease: 'linear' }}>
                {['☀️', '⚡', '🌱', '✨'][i % 4]}
              </motion.span>
            ))}
            <div className="relative">
              <motion.div className="text-8xl" animate={{ rotate: [0, 10, -10, 0] }} transition={{ repeat: Infinity, duration: 3 }}>
                ☀️
              </motion.div>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-gradient-sun md:text-5xl">PARABÉNS! VOCÊ DESCOBRIU O PODER DA ENERGIA SOLAR!</h2>
              <div className="mx-auto mt-6 inline-block rounded-3xl bg-space-950 px-8 py-4">
                <div className="text-xs uppercase tracking-widest text-sky-300">Sua pontuação</div>
                <div className="font-display text-6xl font-bold text-sun-300">
                  {total}
                  <span className="text-2xl text-sky-100/60">/100</span>
                </div>
              </div>
              {recorde && <div className="mt-3 font-semibold text-leaf-300">🏆 Novo recorde neste dispositivo!</div>}
              <div className="mx-auto mt-4 grid max-w-xl grid-cols-2 gap-2 sm:grid-cols-4">
                {ETAPAS.map((e, i) => (
                  <div key={e.titulo} className="rounded-xl bg-white/5 p-2 text-xs">
                    <div className="font-display text-lg font-bold">{pontos[i]}/25</div>
                    {MODULOS[i].aluno}
                  </div>
                ))}
              </div>
              <p className="mx-auto mt-6 max-w-xl text-lg text-sky-50">
                Economize energia, desligue o que não está usando e compartilhe o que aprendeu. Cada atitude conta para um planeta mais sustentável! 🌱
              </p>
              <p className="mt-4 font-display text-sm font-bold tracking-[0.2em] text-sun-300">{SLOGAN}</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button size="lg" onClick={reiniciar}>
                  <RotateCcw className="h-5 w-5" /> Jogar de novo
                </Button>
                <Button size="lg" variant="ghost" to="/">
                  Voltar ao início
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Page>
  )
}
