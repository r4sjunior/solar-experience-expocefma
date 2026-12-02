import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Cpu, Layers, Pause, Play, Power, RotateCcw } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ModuleNav } from '../components/ModuleNav'
import { Button, Card, Chip, KeyConcept, Meter, Note, Page, PageHeader, SectionTitle, SimBadge, Slider } from '../components/ui'
import { VoceSabia } from '../components/VoceSabia'
import { CLIMAS, fmtN, fmtW, potencia } from '../lib/solar'
import { useVisit } from '../lib/storage'

const PERGUNTAS = [
  { q: 'O que é uma placa solar?', a: 'É um equipamento que transforma a luz do Sol diretamente em eletricidade. Também é chamada de painel ou módulo fotovoltaico.' },
  { q: 'O que são células fotovoltaicas?', a: 'São as pecinhas azuis ou pretas que formam o painel. Cada célula gera uma pequena quantidade de eletricidade; ligadas juntas, geram mais.' },
  { q: 'De que materiais elas são feitas?', a: 'A maioria é feita de silício purificado. O painel ainda tem vidro, moldura de alumínio, plástico protetor (EVA), fios de cobre e contatos metálicos.' },
  { q: 'Qual é o papel do silício?', a: 'O silício é um semicondutor. Ele recebe pequenas quantidades de outros elementos (como fósforo e boro), formando duas camadas — "n" e "p". Entre elas surge um campo elétrico que empurra os elétrons sempre para o mesmo lado.' },
  { q: 'Como a luz vira eletricidade?', a: 'Os fótons da luz entregam energia aos elétrons do silício, que se soltam. O campo elétrico da célula organiza esse movimento, e os elétrons saem pelos fios: isso é corrente elétrica. É o efeito fotovoltaico.' },
  { q: 'O que é corrente elétrica?', a: 'É o movimento ordenado de cargas elétricas (como os elétrons) por um condutor, como um fio de cobre.' },
  { q: 'Corrente contínua x alternada?', a: 'Na contínua (CC), as cargas andam sempre no mesmo sentido — como em pilhas e na placa solar. Na alternada (CA), o sentido muda muitas vezes por segundo (60 vezes no Brasil) — é a corrente das tomadas.' },
  { q: 'Para que serve o inversor solar?', a: 'Ele transforma a corrente contínua da placa em corrente alternada, igual à da rede elétrica, para que os aparelhos da casa possam usá-la com segurança.' },
  { q: 'Como a energia chega aos aparelhos?', a: 'Painel → cabos → inversor → quadro de luz da casa → tomadas e lâmpadas. Se sobrar energia, ela pode ir para a rede elétrica e virar créditos na conta de luz.' },
]

const CAMADAS = [
  { id: 'moldura', nome: 'Moldura de alumínio', cor: '#c9d6ea', texto: 'Dá firmeza ao painel e permite prendê-lo no telhado. O alumínio é leve e não enferruja.' },
  { id: 'vidro', nome: 'Vidro temperado', cor: '#bfe6ff', texto: 'Deixa a luz passar e protege as células da chuva, do granizo e da poeira. Costuma ter tratamento antirreflexo.' },
  { id: 'eva1', nome: 'EVA (encapsulante)', cor: '#f3f7ff', texto: 'Uma película plástica transparente que "abraça" as células, colando as camadas e protegendo contra umidade.' },
  { id: 'celulas', nome: 'Células de silício', cor: '#123a7a', texto: 'O coração do painel! Cada célula tem uma camada tipo "n" e outra tipo "p". Na junção entre elas, a luz libera elétrons e gera corrente.' },
  { id: 'fitas', nome: 'Contatos metálicos', cor: '#ffd84a', texto: 'Fios e fitas finíssimas que recolhem os elétrons de cada célula e ligam as células umas às outras.' },
  { id: 'eva2', nome: 'EVA (traseiro)', cor: '#f3f7ff', texto: 'Outra camada de encapsulante, protegendo as células por trás.' },
  { id: 'fundo', nome: 'Folha de fundo', cor: '#e8edf5', texto: 'Camada traseira que isola eletricamente e protege o painel contra umidade e raios ultravioleta.' },
  { id: 'caixa', nome: 'Caixa de junção', cor: '#1d2433', texto: 'Fica atrás do painel. É de onde saem os cabos que levam a eletricidade. Tem diodos que ajudam quando há sombra.' },
]

function Cutaway() {
  const [sel, setSel] = useState('celulas')
  const [explode, setExplode] = useState(true)
  const c = CAMADAS.find((x) => x.id === sel)!
  const stack = CAMADAS.filter((x) => x.id !== 'moldura' && x.id !== 'caixa')
  return (
    <Card>
      <SectionTitle kicker="Placa em corte" title="Por dentro de um painel solar">
        Toque em cada camada para descobrir para que ela serve.
      </SectionTitle>
      <div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
        <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-2xl bg-space-950 p-4" style={{ perspective: 900 }}>
          <div className="relative h-[300px] w-full max-w-[420px]" style={{ transformStyle: 'preserve-3d', transform: 'translateY(40px) scale(.8) rotateX(55deg) rotateZ(-30deg)' }}>
            {stack.map((l, i) => {
              const z = explode ? (stack.length - i) * 26 : (stack.length - i) * 3
              const active = sel === l.id
              return (
                <motion.button
                  key={l.id}
                  type="button"
                  onClick={() => setSel(l.id)}
                  aria-label={l.nome}
                  animate={{ z }}
                  transition={{ type: 'spring', stiffness: 90, damping: 16 }}
                  className="absolute inset-[12%] cursor-pointer rounded-md border-2"
                  style={{
                    background: l.id === 'celulas' ? 'repeating-linear-gradient(90deg,#123a7a 0 22%,#c9d6ea 22% 23.5%), #123a7a' : l.id === 'fitas' ? 'repeating-linear-gradient(90deg,transparent 0 10%,#ffd84a 10% 11.5%)' : l.cor,
                    opacity: l.id.startsWith('eva') ? 0.35 : l.id === 'vidro' ? 0.45 : 1,
                    borderColor: active ? '#ffc21a' : 'rgba(255,255,255,.25)',
                    boxShadow: active ? '0 0 30px #ffc21a' : 'none',
                  }}
                />
              )
            })}
            <motion.button
              type="button"
              onClick={() => setSel('moldura')}
              aria-label="Moldura de alumínio"
              animate={{ z: explode ? stack.length * 26 + 26 : stack.length * 3 + 3 }}
              className="absolute inset-[10%] cursor-pointer rounded-md"
              style={{ border: `10px solid ${sel === 'moldura' ? '#ffc21a' : '#c9d6ea'}`, background: 'transparent' }}
            />
            <motion.button
              type="button"
              onClick={() => setSel('caixa')}
              aria-label="Caixa de junção"
              animate={{ z: explode ? -20 : 0 }}
              className="absolute bottom-[30%] left-[42%] h-10 w-16 cursor-pointer rounded border-2"
              style={{ background: '#1d2433', borderColor: sel === 'caixa' ? '#ffc21a' : '#56607a' }}
            />
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            {CAMADAS.map((l) => (
              <Chip key={l.id} active={sel === l.id} onClick={() => setSel(l.id)}>
                {l.nome}
              </Chip>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={sel} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="rounded-2xl border border-sun-400/30 bg-sun-400/5 p-4">
              <div className="flex items-center gap-2 font-display text-xl font-bold text-sun-200">
                <span className="h-4 w-4 rounded" style={{ background: c.cor }} /> {c.nome}
              </div>
              <p className="mt-2 text-sky-50/90">{c.texto}</p>
            </motion.div>
          </AnimatePresence>
          <Button variant="ghost" onClick={() => setExplode(!explode)}>
            <Layers className="h-5 w-5" /> {explode ? 'Juntar camadas' : 'Separar camadas'}
          </Button>
        </div>
      </div>
    </Card>
  )
}

const PASSOS = [
  { t: 'Fótons chegam', d: 'Os fótons da luz solar atingem as células fotovoltaicas.' },
  { t: 'Elétrons se soltam', d: 'A energia dos fótons libera elétrons no silício, que passam a se movimentar.' },
  { t: 'Corrente contínua', d: 'O campo elétrico da célula organiza o movimento: surge a corrente contínua (CC).' },
  { t: 'Inversor', d: 'O inversor transforma a corrente contínua em corrente alternada (CA).' },
  { t: 'Casa alimentada', d: 'A eletricidade chega ao quadro de luz e alimenta os aparelhos da casa.' },
]

function Sequence() {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    if (!playing) return
    if (step >= 4) {
      setPlaying(false)
      return
    }
    const id = setTimeout(() => setStep((s) => Math.min(4, s + 1)), 2600)
    return () => clearTimeout(id)
  }, [playing, step])
  const on = (n: number) => step >= n
  return (
    <Card glow>
      <SectionTitle kicker="Sequência animada" title="Da luz até a tomada em 5 passos" />
      <div className="overflow-hidden rounded-2xl bg-space-950">
        <svg viewBox="0 0 900 300" className="w-full" role="img" aria-label="Diagrama: Sol, painel, cabos, inversor e casa">
          {/* sol */}
          <circle cx="70" cy="60" r="40" fill="#ffc21a" />
          <circle cx="70" cy="60" r="55" fill="#ffc21a" opacity=".2" className="animate-pulse-glow" />
          {/* fótons */}
          {on(0) &&
            [0, 1, 2, 3].map((i) => (
              <motion.circle key={i} r="5" fill="#fff6c2" style={{ filter: 'drop-shadow(0 0 6px #ffc21a)' }} animate={{ cx: [100, 210 + i * 20], cy: [80, 150], opacity: [0, 1, 0] }} transition={{ duration: 1.3, repeat: Infinity, delay: i * 0.3 }} />
            ))}
          {/* painel */}
          <g transform="translate(170 140)">
            <rect width="160" height="90" rx="4" fill="#c9d6ea" />
            {Array.from({ length: 8 }).map((_, k) => (
              <rect key={k} x={5 + (k % 4) * 38} y={5 + Math.floor(k / 4) * 41} width="35" height="38" fill={on(0) ? '#1c56b0' : '#123a7a'} />
            ))}
            {on(1) &&
              [0, 1, 2, 3, 4, 5].map((i) => (
                <motion.circle key={i} r="4" fill="#7cc8ff" animate={{ cx: [20 + i * 22, 30 + i * 22, 20 + i * 22], cy: [30, 60, 30] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }} />
              ))}
            <text x="80" y="115" textAnchor="middle" fill="#c9d6ea" fontSize="16">Painel</text>
          </g>
          {/* cabo CC */}
          <path d="M330 185 H 470" stroke={on(2) ? '#7cc8ff' : '#334'} strokeWidth="6" className={on(2) ? 'flow-dash' : ''} />
          {on(2) && <text x="400" y="170" textAnchor="middle" fill="#7cc8ff" fontSize="18" fontWeight="bold">CC ⟶</text>}
          {/* inversor */}
          <g transform="translate(470 140)">
            <rect width="110" height="90" rx="10" fill={on(3) ? '#16b866' : '#1d2433'} stroke="#7df0a8" strokeOpacity={on(3) ? 1 : 0.2} strokeWidth="3" />
            <text x="55" y="40" textAnchor="middle" fill="#fff" fontSize="14">INVERSOR</text>
            <text x="55" y="66" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="bold">
              CC→CA
            </text>
          </g>
          {/* cabo CA */}
          <path d="M580 185 H 690" stroke={on(3) ? '#ffc21a' : '#334'} strokeWidth="6" className={on(3) ? 'flow-dash' : ''} />
          {on(3) && <path d="M600 160 q 10 -20 20 0 t 20 0 t 20 0 t 20 0" stroke="#ffc21a" strokeWidth="3" fill="none" />}
          {/* casa */}
          <g transform="translate(690 90)">
            <path d="M0 80 L90 10 L180 80 Z" fill="#ff7a00" />
            <rect x="15" y="80" width="150" height="110" fill={on(4) ? '#2a3c6e' : '#151d33'} />
            <rect x="35" y="105" width="40" height="35" fill={on(4) ? '#ffe680' : '#0a1533'} />
            <rect x="105" y="105" width="40" height="35" fill={on(4) ? '#ffe680' : '#0a1533'} />
            <rect x="75" y="150" width="30" height="40" fill="#0a1533" />
            {on(4) && <circle cx="55" cy="122" r="30" fill="#ffe680" opacity=".25" className="animate-pulse-glow" />}
          </g>
        </svg>
      </div>
      <ol className="mt-4 grid gap-2 sm:grid-cols-5">
        {PASSOS.map((p, i) => (
          <li key={p.t}>
            <button
              type="button"
              onClick={() => {
                setPlaying(false)
                setStep(i)
              }}
              className={`h-full w-full cursor-pointer rounded-2xl border p-3 text-left transition ${i === step ? 'border-sun-300 bg-sun-400/15' : i < step ? 'border-leaf-400/40 bg-leaf-400/5' : 'border-white/10 bg-white/5'}`}
            >
              <div className="font-display text-sm font-bold text-sun-300">
                {i + 1}. {p.t}
              </div>
              <div className="mt-1 text-xs text-sky-100/80 sm:text-sm">{p.d}</div>
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <Button
          onClick={() => {
            if (!playing && step >= 4) setStep(0)
            setPlaying(!playing)
          }}
        >
          {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />} {playing ? 'Pausar' : 'Reproduzir sequência'}
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            setPlaying(false)
            setStep(0)
          }}
        >
          <RotateCcw className="h-5 w-5" /> Recomeçar
        </Button>
      </div>
    </Card>
  )
}

const DEVICES = [
  { id: 'geladeira', nome: 'Geladeira', emoji: '🧊', w: 50 },
  { id: 'tv', nome: 'Televisão', emoji: '📺', w: 90 },
  { id: 'lampadas', nome: 'Lâmpadas', emoji: '💡', w: 45 },
  { id: 'ventilador', nome: 'Ventilador', emoji: '🌀', w: 100 },
  { id: 'computador', nome: 'Computador', emoji: '💻', w: 150 },
]

function DigitalHouse() {
  const [ativo, setAtivo] = useState(false)
  const [on, setOn] = useState<Record<string, boolean>>(() => Object.fromEntries(DEVICES.map((d) => [d.id, true])))
  const total = DEVICES.reduce((s, d) => s + (ativo && on[d.id] ? d.w : 0), 0)
  return (
    <Card>
      <SectionTitle kicker="Casa digital" title="Ligue a placa solar e veja a casa ganhar energia" />
      <div className="grid gap-6 md:grid-cols-[1.3fr_1fr]">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-sky-500/30 to-space-950 p-4">
          <div className="mx-auto max-w-md">
            <div className="relative mx-auto h-16 w-[86%]" style={{ clipPath: 'polygon(50% 0,100% 100%,0 100%)', background: '#ff7a00' }}>
              <motion.div animate={{ opacity: ativo ? 1 : 0.4 }} className="absolute bottom-1 left-[54%] h-7 w-24 -skew-x-12 rounded-sm" style={{ background: 'repeating-linear-gradient(90deg,#1c56b0 0 22%,#c9d6ea 22% 25%)', boxShadow: ativo ? '0 0 20px #ffc21a' : 'none' }} />
            </div>
            <div className={`grid grid-cols-3 gap-3 rounded-b-xl border-x-4 border-b-4 border-[#ff7a00]/70 p-3 transition-colors ${ativo ? 'bg-[#2a3c6e]' : 'bg-[#121a30]'}`}>
              {DEVICES.map((d) => {
                const live = ativo && on[d.id]
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setOn({ ...on, [d.id]: !on[d.id] })}
                    disabled={!ativo}
                    aria-pressed={live}
                    className={`relative flex min-h-24 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border p-2 text-center transition disabled:cursor-not-allowed ${live ? 'border-sun-300/70 bg-sun-400/15' : 'border-white/10 bg-black/30'}`}
                  >
                    <motion.span
                      className="text-4xl"
                      animate={live && d.id === 'ventilador' ? { rotate: 360 } : { rotate: 0 }}
                      transition={live && d.id === 'ventilador' ? { repeat: Infinity, duration: 0.8, ease: 'linear' } : { duration: 0.2 }}
                      style={{ filter: live ? `drop-shadow(0 0 10px ${d.id === 'lampadas' ? '#ffe680' : '#7cc8ff'})` : 'grayscale(1) brightness(.5)' }}
                    >
                      {d.emoji}
                    </motion.span>
                    <span className="text-xs font-semibold">{d.nome}</span>
                    <span className={`text-[10px] ${live ? 'text-leaf-300' : 'text-sky-100/40'}`}>{live ? `ligado · ~${d.w} W` : ativo ? 'desligado' : 'sem energia'}</span>
                  </button>
                )
              })}
              <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-black/30 p-2 text-center">
                <span className="text-xs text-sky-100/70">Consumo agora</span>
                <span className="font-display text-xl font-bold text-sun-300">{total} W</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-4">
          <Button size="lg" variant={ativo ? 'danger' : 'leaf'} onClick={() => setAtivo(!ativo)}>
            <Power className="h-6 w-6" /> {ativo ? 'Desligar a placa solar' : 'Ativar a placa solar'}
          </Button>
          <p className="text-sky-100/80">{ativo ? 'Toque em cada aparelho para ligar ou desligar. Repare como o consumo muda.' : 'Sem energia, nenhum aparelho funciona. Ative a placa!'}</p>
          <SimBadge text="Potências típicas aproximadas. O valor real fica na etiqueta de cada aparelho." />
          <Note>Numa casa ligada à rede, se a placa gera mais do que a casa usa, a sobra vai para a rede e vira créditos na conta. À noite, a casa usa energia da rede.</Note>
        </div>
      </div>
    </Card>
  )
}

function Simulator() {
  const [clima, setClima] = useState('sol')
  const [incid, setIncid] = useState(100)
  const [n, setN] = useState(4)
  const G = CLIMAS.find((c) => c.id === clima)!.irradiancia
  const w = potencia(n, G) * (incid / 100)
  const max = potencia(12, 1000)
  const comparar = CLIMAS.filter((c) => ['sol', 'nublado', 'sombra'].includes(c.id))
  return (
    <Card glow>
      <SectionTitle kicker="Interação especial" title="Simulador de geração solar">
        Mude a luz, a quantidade de painéis e o clima. Observe a energia gerada.
      </SectionTitle>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-5">
          <div>
            <div className="mb-2 font-display text-sm font-semibold text-sky-100">Condição do céu</div>
            <div className="flex flex-wrap gap-2">
              {comparar.map((c) => (
                <Chip key={c.id} active={clima === c.id} onClick={() => setClima(c.id)}>
                  {c.emoji} {c.nome}
                </Chip>
              ))}
            </div>
          </div>
          <Slider label="Incidência de luz no painel" value={incid} min={0} max={100} onChange={setIncid} format={(v) => `${v}%`} minLabel="Nada" maxLabel="Total" />
          <Slider label="Quantidade de painéis" value={n} min={1} max={12} onChange={setN} format={(v) => `${v} ${v === 1 ? 'painel' : 'painéis'}`} />
          <div className="flex flex-wrap gap-1.5" aria-hidden>
            {Array.from({ length: n }).map((_, i) => (
              <motion.div key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} className="h-8 w-12 rounded-sm border border-white/30" style={{ background: 'repeating-linear-gradient(90deg,#1c56b0 0 30%,#c9d6ea 30% 33%)', opacity: 0.4 + 0.6 * (G / 1000) * (incid / 100) }} />
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-2xl bg-space-950 p-5 text-center">
            <div className="text-xs uppercase tracking-widest text-sky-300">Potência gerada agora</div>
            <div className="font-display text-5xl font-bold text-sun-300">{fmtW(w)}</div>
            <div className="mt-1 text-sm text-sky-100/60">{fmtN((w / max) * 100)}% do máximo deste simulador</div>
          </div>
          <Meter label="Geração" value={w} max={max} display={fmtW(w)} />
          <div className="rounded-2xl bg-white/5 p-4">
            <div className="mb-3 font-display text-sm font-semibold">Comparação com {n} {n === 1 ? 'painel' : 'painéis'}</div>
            <div className="space-y-3">
              {comparar.map((c) => (
                <Meter key={c.id} label={`${c.emoji} ${c.nome}`} value={potencia(n, c.irradiancia)} max={potencia(n, 1000)} display={fmtW(potencia(n, c.irradiancia))} color={c.id === 'sol' ? 'sun' : c.id === 'nublado' ? 'sky' : 'danger'} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-3">
        <KeyConcept term="O que aprendemos">Mais painéis e mais luz = mais energia. Nuvens e sombra reduzem muito a geração.</KeyConcept>
        <SimBadge text="Simulação educativa, não é uma medição real. Usa painéis de exemplo de 400 W, perdas de 20% e irradiâncias típicas aproximadas." />
      </div>
    </Card>
  )
}

export default function Modulo2() {
  useVisit('modulo-2')
  const [open, setOpen] = useState<number | null>(0)
  return (
    <Page>
      <PageHeader kicker="Módulo 2" title="Como funciona uma placa solar?" subtitle="A luz do Sol vira eletricidade graças ao efeito fotovoltaico." presenter="Miguel Seabra" icon={<Cpu className="h-8 w-8" />} />

      <div className="grid gap-6">
        <Card>
          <SectionTitle kicker="Perguntas e respostas" title="Entendendo a placa solar" />
          <div className="grid gap-2 md:grid-cols-2">
            {PERGUNTAS.map((p, i) => (
              <div key={p.q} className={`rounded-2xl border transition ${open === i ? 'border-sun-300/60 bg-sun-400/5' : 'border-white/10 bg-white/5'}`}>
                <button type="button" onClick={() => setOpen(open === i ? null : i)} className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-3 px-4 text-left font-display font-semibold" aria-expanded={open === i}>
                  {p.q}
                  <ChevronDown className={`h-5 w-5 shrink-0 transition ${open === i ? 'rotate-180 text-sun-300' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden px-4 pb-4 text-sky-50/90">
                      {p.a}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </Card>
        <Cutaway />
        <Sequence />
        <DigitalHouse />
        <Simulator />
        <VoceSabia start={2} />
      </div>
      <ModuleNav n={2} />
    </Page>
  )
}
