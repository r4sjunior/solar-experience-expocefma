import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Atom, Cloud, Orbit, Play, Sun, SunMedium, Zap } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { PanelArt, SunArt } from '../components/Art'
import { Button, Card, KeyConcept, Meter, Note, Page, PageHeader, SectionTitle, SimBadge, Slider } from '../components/ui'
import { VoceSabia } from '../components/VoceSabia'
import { ModuleNav } from '../components/ModuleNav'
import { fmtW, potencia } from '../lib/solar'
import { useVisit } from '../lib/storage'

const ETAPAS = [
  {
    t: 'O Sol',
    icon: Sun,
    resumo: 'Uma usina de fusão nuclear',
    texto: 'No núcleo do Sol, a temperatura passa de 15 milhões de °C. Ali, núcleos de hidrogênio se unem e formam hélio. Essa união — a fusão nuclear — libera uma enorme quantidade de energia.',
    destaque: 'Fusão nuclear: hidrogênio + hidrogênio → hélio + energia.',
  },
  {
    t: 'A luz solar',
    icon: Atom,
    resumo: 'Energia em forma de radiação',
    texto: 'A energia sai do Sol como radiação eletromagnética: luz visível, infravermelho (que sentimos como calor) e ultravioleta. Ela é formada por pequenos pacotes de energia chamados fótons.',
    destaque: 'A radiação eletromagnética não precisa de ar: viaja até pelo vácuo do espaço.',
  },
  {
    t: 'A viagem até a Terra',
    icon: Orbit,
    resumo: '150 milhões de km',
    texto: 'A luz percorre cerca de 150 milhões de quilômetros a quase 300 mil km por segundo. A viagem dura aproximadamente 8 minutos e 20 segundos.',
    destaque: 'A luz que você vê agora saiu do Sol há uns 8 minutos!',
  },
  {
    t: 'A atmosfera',
    icon: Cloud,
    resumo: 'Reflete, absorve, espalha',
    texto: 'Ao chegar, parte da radiação é refletida de volta ao espaço (por nuvens e partículas), parte é absorvida pelos gases do ar e parte é espalhada — é esse espalhamento que deixa o céu azul. O restante chega à superfície.',
    destaque: 'Na média do planeta: cerca de 30% é refletida, 23% fica na atmosfera e quase metade chega à superfície (NASA).',
  },
  {
    t: 'A placa solar',
    icon: Zap,
    resumo: 'A luz chega às células',
    texto: 'A luz que atravessa a atmosfera atinge as células fotovoltaicas do painel. Lá, a energia dos fótons é transformada em eletricidade. No Módulo 2, o Miguel explica como!',
    destaque: 'Quanto mais luz chega ao painel, mais eletricidade ele pode gerar.',
  },
]

function JourneyScene({ etapa }: { etapa: number }) {
  // Regiões: Sol (0–18%), espaço (18–62%), atmosfera (62–80%), superfície/painel (80–100%)
  const focus = [
    [0, 22],
    [10, 40],
    [18, 64],
    [60, 82],
    [78, 100],
  ][etapa]
  return (
    <div className="relative aspect-[16/7] w-full overflow-hidden rounded-3xl border border-white/10 bg-space-950">
      <svg viewBox="0 0 1000 440" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="atm" x1="0" x2="1">
            <stop offset="0" stopColor="#1a8cff" stopOpacity="0" />
            <stop offset=".5" stopColor="#3fb0ff" stopOpacity=".35" />
            <stop offset="1" stopColor="#7cc8ff" stopOpacity=".55" />
          </linearGradient>
        </defs>
        {Array.from({ length: 60 }).map((_, i) => (
          <circle key={i} cx={(i * 157) % 640} cy={(i * 89) % 440} r={i % 4 === 0 ? 1.5 : 0.8} fill="#fff" opacity=".4" />
        ))}
        {/* atmosfera e chão */}
        <rect x="620" y="0" width="200" height="440" fill="url(#atm)" />
        <rect x="820" y="0" width="180" height="440" fill="#7cc8ff" opacity=".55" />
        <rect x="820" y="330" width="180" height="110" fill="#16b866" />
        <g opacity=".85">
          <ellipse cx="700" cy="90" rx="46" ry="20" fill="#fff" />
          <ellipse cx="730" cy="80" rx="34" ry="18" fill="#fff" />
          <ellipse cx="690" cy="330" rx="40" ry="16" fill="#fff" />
        </g>
        {/* raios */}
        {[120, 180, 220, 260, 320].map((y, i) => (
          <line key={i} x1="170" y1={y} x2={i === 0 ? 700 : i === 4 ? 690 : 900} y2={i === 0 ? 95 : i === 4 ? 325 : 300} stroke="#ffd84a" strokeWidth="2.5" strokeOpacity=".65" className="flow-dash" />
        ))}
        {/* reflexão e absorção */}
        <line x1="700" y1="95" x2="560" y2="20" stroke="#ffd84a" strokeWidth="2" strokeDasharray="6 8" opacity=".7" />
        <line x1="690" y1="325" x2="560" y2="420" stroke="#ffd84a" strokeWidth="2" strokeDasharray="6 8" opacity=".7" />
        {/* painel */}
        <g transform="translate(860 255) rotate(-20)">
          <rect width="110" height="60" rx="4" fill="#c9d6ea" />
          {Array.from({ length: 12 }).map((_, k) => (
            <rect key={k} x={4 + (k % 4) * 26} y={4 + Math.floor(k / 4) * 17.3} width="24" height="15.5" fill="#123a7a" />
          ))}
        </g>
        <rect x="905" y="300" width="6" height="34" fill="#c9d6ea" />
        <text x="635" y="425" fill="#7cc8ff" fontSize="18" fontFamily="Space Grotesk Variable">atmosfera</text>
        <text x="300" y="425" fill="#7cc8ff" fontSize="18" fontFamily="Space Grotesk Variable" opacity=".7">espaço (vácuo)</text>
      </svg>
      <div className="absolute left-[-6%] top-1/2 w-[26%] -translate-y-1/2">
        <SunArt size="100%" />
      </div>
      {/* recorte de destaque */}
      <motion.div
        className="pointer-events-none absolute inset-y-2 rounded-2xl border-2 border-sun-300 shadow-[0_0_40px_rgba(255,194,26,.45)]"
        animate={{ left: `${focus[0]}%`, width: `${focus[1] - focus[0]}%` }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      />
    </div>
  )
}

/** Animação da viagem: 1 segundo da animação = 1 minuto real. */
function LightTrip() {
  const [t, setT] = useState<number | null>(null)
  const raf = useRef(0)
  const DUR = 8.33 // segundos (= 8,33 minutos reais)
  useEffect(() => () => cancelAnimationFrame(raf.current), [])
  const start = () => {
    cancelAnimationFrame(raf.current)
    const t0 = performance.now()
    const tick = (now: number) => {
      const s = Math.min(DUR, (now - t0) / 1000)
      setT(s)
      if (s < DUR) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
  }
  const p = t === null ? 0 : t / DUR
  const minutos = t === null ? 0 : t
  const km = p * 149.6
  return (
    <Card>
      <SectionTitle kicker="Etapa 3 em ação" title="Corrida da luz: do Sol até a Terra">
        Aperte o botão e acompanhe. Para caber na tela, 1 segundo da animação vale 1 minuto real.
      </SectionTitle>
      <div className="relative h-24 rounded-2xl bg-space-950 px-4">
        <div className="absolute left-3 top-1/2 h-14 w-14 -translate-y-1/2 rounded-full bg-gradient-to-br from-sun-200 to-flare-500 shadow-[0_0_30px_#ffc21a]" />
        <div className="absolute right-3 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-gradient-to-br from-sky-300 to-sky-500 shadow-[0_0_20px_#3fb0ff]" />
        <div className="absolute left-[4.5rem] right-[3rem] top-1/2 h-0.5 -translate-y-1/2 bg-white/10" />
        <div className="absolute left-[4.5rem] right-[3rem] top-1/2 -translate-y-1/2">
          <div className="absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sun-50 shadow-[0_0_16px_6px_#ffc21a]" style={{ left: `${p * 100}%` }} />
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 text-center">
        <div className="rounded-2xl bg-white/5 p-3">
          <div className="text-xs uppercase tracking-widest text-sky-300">Tempo real</div>
          <div className="font-display text-2xl font-bold text-sun-300 md:text-3xl">
            {Math.floor(minutos)} min {String(Math.round((minutos % 1) * 60)).padStart(2, '0')} s
          </div>
        </div>
        <div className="rounded-2xl bg-white/5 p-3">
          <div className="text-xs uppercase tracking-widest text-sky-300">Distância</div>
          <div className="font-display text-2xl font-bold text-sun-300 md:text-3xl">{km.toLocaleString('pt-BR', { maximumFractionDigits: 0 })} mi km</div>
        </div>
      </div>
      <div className="mt-4 flex justify-center">
        <Button onClick={start}>
          <Play className="h-5 w-5" /> {t === null ? 'Disparar a luz' : p >= 1 ? 'Chegou! Disparar de novo' : 'Reiniciar'}
        </Button>
      </div>
    </Card>
  )
}

function IntensityLab() {
  const [pct, setPct] = useState(70)
  const g = pct * 10 // W/m²
  const w = potencia(1, g)
  return (
    <Card glow>
      <SectionTitle kicker="Experimento digital" title="Mude a intensidade da luz solar">
        Arraste o Sol e veja o que acontece com a placa e com a energia gerada.
      </SectionTitle>
      <div className="grid items-center gap-6 md:grid-cols-[1fr_1.2fr]">
        <div className="relative flex flex-col items-center justify-center gap-4 rounded-2xl bg-space-950 p-6">
          <motion.div animate={{ opacity: 0.25 + pct / 133, scale: 0.7 + pct / 333 }}>
            <SunArt size={110} intensity={pct / 100} />
          </motion.div>
          <div className="relative">
            <div className="absolute inset-0 rounded-lg blur-xl" style={{ background: `rgba(255,216,74,${pct / 250})` }} />
            <div className="relative">
              <PanelArt width={180} lit={pct / 100} />
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-2xl" style={{ filter: `grayscale(${1 - pct / 100}) brightness(${0.5 + pct / 100})` }}>
              💡
            </span>
            <span className="text-sky-100/70">{pct === 0 ? 'Sem luz, sem energia.' : 'Lâmpada alimentada pela placa'}</span>
          </div>
        </div>
        <div className="space-y-5">
          <Slider label="Intensidade da luz" value={pct} min={0} max={100} onChange={setPct} format={(v) => `${v}%`} minLabel="Noite" maxLabel="Sol a pino" />
          <Meter label="Luz chegando (irradiância)" value={g} max={1000} display={`${g} W/m²`} color="sky" />
          <Meter label="Energia gerada por 1 painel de 400 W" value={w} max={potencia(1, 1000)} display={fmtW(w)} />
          <KeyConcept term="Conclusão">A geração é praticamente proporcional à luz: com metade da luz, o painel gera mais ou menos metade da energia.</KeyConcept>
          <SimBadge text="Simulação educativa: considera um painel de 400 W e 20% de perdas. Não é uma medição real." />
        </div>
      </div>
    </Card>
  )
}

export default function Modulo1() {
  useVisit('modulo-1')
  const [etapa, setEtapa] = useState(0)
  const E = ETAPAS[etapa]
  return (
    <Page>
      <PageHeader kicker="Módulo 1" title="A viagem da luz até a placa solar" subtitle="Como a energia nasce no Sol e chega até os painéis fotovoltaicos." presenter="Luiz Gustavo" icon={<SunMedium className="h-8 w-8" />} />

      <JourneyScene etapa={etapa} />

      <div className="mt-4 grid grid-cols-5 gap-2" role="tablist" aria-label="Etapas da viagem da luz">
        {ETAPAS.map((e, i) => (
          <button
            key={e.t}
            role="tab"
            aria-selected={i === etapa}
            type="button"
            onClick={() => setEtapa(i)}
            className={`flex min-h-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border p-2 text-center transition ${i === etapa ? 'border-sun-300 bg-sun-400/15 text-sun-50' : 'border-white/10 bg-white/5 text-sky-100/80 hover:border-sky-300/40'}`}
          >
            <e.icon className="h-6 w-6" />
            <span className="text-[11px] font-semibold leading-tight sm:text-sm">
              <span className="hidden sm:inline">Etapa </span>
              {i + 1}
              <span className="hidden md:inline"> · {e.t}</span>
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={etapa} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="mt-4">
          <Card>
            <div className="text-xs font-bold uppercase tracking-[0.25em] text-sun-400">
              Etapa {etapa + 1} de 5 · {E.resumo}
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold md:text-3xl">{E.t}</h2>
            <p className="mt-3 max-w-3xl text-base text-sky-50/90 md:text-lg">{E.texto}</p>
            <div className="mt-4">
              <KeyConcept term="Destaque">{E.destaque}</KeyConcept>
            </div>
            {etapa === 3 && (
              <div className="mt-5 space-y-3">
                <Meter label="Refletida de volta ao espaço" value={29} max={100} display="≈ 29%" color="sky" />
                <Meter label="Absorvida pela atmosfera" value={23} max={100} display="≈ 23%" color="danger" />
                <Meter label="Absorvida pela superfície" value={48} max={100} display="≈ 48%" color="leaf" />
                <p className="text-xs text-sky-100/60">Média global anual da radiação solar que chega ao topo da atmosfera. Fonte: NASA Earth Observatory.</p>
              </div>
            )}
            <div className="mt-5 flex justify-between gap-3">
              <Button variant="ghost" onClick={() => setEtapa(Math.max(0, etapa - 1))} disabled={etapa === 0}>
                <ArrowLeft className="h-5 w-5" /> Anterior
              </Button>
              <Button onClick={() => setEtapa(Math.min(4, etapa + 1))} disabled={etapa === 4}>
                Próxima etapa <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 grid gap-6">
        <LightTrip />
        <IntensityLab />
        <Note tone="sun">
          <b>Fotovoltaica ≠ térmica.</b> Neste trabalho falamos da energia solar <b>fotovoltaica</b>, que transforma luz em eletricidade. A energia solar <b>térmica</b> usa o calor do Sol para aquecer água, como nos aquecedores solares de telhado.
        </Note>
        <VoceSabia start={0} />
      </div>
      <ModuleNav n={1} />
    </Page>
  )
}
