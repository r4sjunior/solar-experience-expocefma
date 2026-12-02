import { AnimatePresence, motion } from 'framer-motion'
import { Factory, Home as HomeIcon, Leaf, MapPin, PiggyBank, Plug, Recycle, RotateCcw, Sprout, Sun, Truck, Zap } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ModuleNav } from '../components/ModuleNav'
import { Button, Card, Chip, KeyConcept, Note, Page, PageHeader, SectionTitle, SimBadge } from '../components/ui'
import { VoceSabia } from '../components/VoceSabia'
import { FATOR_PERDAS, fmtN, HSP_EXEMPLO, PAINEL_W } from '../lib/solar'
import { useVisit } from '../lib/storage'

const BENEFICIOS = [
  { icon: Sun, t: 'Fonte renovável', d: 'A luz do Sol se renova todos os dias. Não se esgota como o petróleo ou o carvão.' },
  { icon: Leaf, t: 'Menos gases de efeito estufa', d: 'Ao gerar energia, a placa não queima nada. Quando substitui fontes fósseis, reduz as emissões.' },
  { icon: Factory, t: 'Menos dependência de fósseis', d: 'Cada kWh solar pode ser um kWh a menos vindo de carvão, petróleo ou gás.' },
  { icon: MapPin, t: 'Geração perto do consumo', d: 'No telhado, a energia é produzida onde é usada, com menos perdas no transporte.' },
  { icon: PiggyBank, t: 'Economia ao longo do tempo', d: 'Pode reduzir a conta de luz com os anos, dependendo do sistema, do local e do uso.' },
  { icon: Plug, t: 'Energia para lugares isolados', d: 'Com baterias, leva eletricidade a comunidades onde a rede elétrica não chega.' },
]

const CRITERIOS = [
  { id: 'origem', nome: 'Origem da energia', solar: 'Luz do Sol, que chega todos os dias.', fossil: 'Restos de seres vivos soterrados há milhões de anos (carvão, petróleo, gás).' },
  { id: 'emissoes', nome: 'Emissões na geração', solar: 'Não queima combustível: não solta fumaça nem CO₂ enquanto gera.', fossil: 'A queima libera CO₂ e outros poluentes no ar.' },
  { id: 'disponibilidade', nome: 'Disponibilidade', solar: 'Renovável, mas varia: não gera à noite e cai com nuvens.', fossil: 'Gera a qualquer hora, mas as reservas são limitadas e um dia acabam.' },
  { id: 'impactos', nome: 'Impactos ambientais', solar: 'Fabricação, transporte, uso de área e descarte dos painéis.', fossil: 'Mineração, extração, poluição do ar, vazamentos e aquecimento global.' },
  { id: 'sustentabilidade', nome: 'Sustentabilidade', solar: 'Alta, especialmente com reciclagem e descarte correto.', fossil: 'Baixa: fonte que se esgota e polui.' },
]

function Comparacao() {
  const [c, setC] = useState(CRITERIOS[0].id)
  const cur = CRITERIOS.find((x) => x.id === c)!
  return (
    <Card>
      <SectionTitle kicker="Comparação interativa" title="Energia solar × combustíveis fósseis">
        Escolha um critério para comparar.
      </SectionTitle>
      <div className="flex flex-wrap gap-2">
        {CRITERIOS.map((x) => (
          <Chip key={x.id} active={c === x.id} onClick={() => setC(x.id)}>
            {x.nome}
          </Chip>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={c} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-leaf-400/40 bg-leaf-400/10 p-5">
            <div className="flex items-center gap-2 font-display text-lg font-bold text-leaf-300">
              <Sun className="h-6 w-6" /> Energia solar
            </div>
            <p className="mt-2 text-lg text-white">{cur.solar}</p>
          </div>
          <div className="rounded-2xl border border-flare-500/40 bg-flare-500/10 p-5">
            <div className="flex items-center gap-2 font-display text-lg font-bold text-flare-400">
              <Factory className="h-6 w-6" /> Combustíveis fósseis
            </div>
            <p className="mt-2 text-lg text-white">{cur.fossil}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </Card>
  )
}

type Predio = { x: number; w: number; h: number; tipo: 'casa' | 'escola' | 'predio'; paineis: number }
const CIDADE: Predio[] = [
  { x: 20, w: 70, h: 60, tipo: 'casa', paineis: 2 },
  { x: 100, w: 90, h: 150, tipo: 'predio', paineis: 6 },
  { x: 200, w: 70, h: 60, tipo: 'casa', paineis: 2 },
  { x: 280, w: 150, h: 85, tipo: 'escola', paineis: 10 },
  { x: 440, w: 70, h: 60, tipo: 'casa', paineis: 2 },
  { x: 520, w: 80, h: 190, tipo: 'predio', paineis: 6 },
  { x: 610, w: 70, h: 60, tipo: 'casa', paineis: 2 },
  { x: 690, w: 90, h: 120, tipo: 'predio', paineis: 6 },
]

const KWH_CASA_DIA_EXEMPLO = 5 // ≈ 150 kWh/mês
const KG_CO2_POR_KWH_EXEMPLO = 0.5 // fator de exemplo para uma usina fóssil

function CidadeLimpa() {
  const [n, setN] = useState(0) // prédios com painéis
  const [running, setRunning] = useState(false)
  useEffect(() => {
    if (!running) return
    if (n >= CIDADE.length) {
      setRunning(false)
      return
    }
    const id = setTimeout(() => setN((v) => v + 1), 550)
    return () => clearTimeout(id)
  }, [running, n])
  const paineis = CIDADE.slice(0, n).reduce((s, p) => s + p.paineis, 0)
  const kwhDia = (paineis * PAINEL_W * HSP_EXEMPLO * FATOR_PERDAS) / 1000
  const casas = kwhDia / KWH_CASA_DIA_EXEMPLO
  const co2 = kwhDia * KG_CO2_POR_KWH_EXEMPLO
  const limpo = n / CIDADE.length
  return (
    <Card glow>
      <SectionTitle kicker="Transformação ambiental" title="Aperte ENERGIA LIMPA e transforme a cidade" />
      <div className="overflow-hidden rounded-2xl">
        <svg viewBox="0 0 800 300" className="w-full" role="img" aria-label="Cidade recebendo painéis solares">
          <defs>
            <linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1">
              <motion.stop offset="0" animate={{ stopColor: limpo > 0.5 ? '#3fb0ff' : '#5b6378' }} />
              <motion.stop offset="1" animate={{ stopColor: limpo > 0.5 ? '#bfe6ff' : '#8f8f86' }} />
            </linearGradient>
          </defs>
          <rect width="800" height="300" fill="url(#ceu)" />
          <circle cx="700" cy="55" r="32" fill="#ffd84a" opacity={0.5 + limpo * 0.5} />
          {/* usina fóssil com fumaça */}
          <g transform="translate(20 0)" opacity={1 - limpo * 0.6}>
            {[0, 1, 2].map((i) => (
              <motion.circle key={i} cx={760} cy={110} r={14 + i * 6} fill="#555" animate={{ cy: [120, 40], opacity: [(1 - limpo) * 0.7, 0] }} transition={{ duration: 3, repeat: Infinity, delay: i }} />
            ))}
          </g>
          <rect x="765" y="120" width="22" height="140" fill="#6b6b6b" opacity={1 - limpo * 0.6} />
          {CIDADE.map((p, i) => {
            const y = 260 - p.h
            const has = i < n
            const cor = p.tipo === 'casa' ? '#ff9233' : p.tipo === 'escola' ? '#16b866' : '#3a4f86'
            return (
              <g key={i}>
                {p.tipo === 'casa' && <path d={`M${p.x - 5} ${y} L${p.x + p.w / 2} ${y - 30} L${p.x + p.w + 5} ${y} Z`} fill="#c2410c" />}
                <rect x={p.x} y={y} width={p.w} height={p.h} fill={cor} />
                {Array.from({ length: Math.floor(p.h / 30) }).map((_, r) =>
                  Array.from({ length: Math.max(1, Math.floor(p.w / 30)) }).map((__, c) => <rect key={`${r}-${c}`} x={p.x + 8 + c * 28} y={y + 10 + r * 28} width="14" height="14" fill={has ? '#ffe680' : '#1b2440'} />),
                )}
                {p.tipo === 'escola' && (
                  <text x={p.x + p.w / 2} y={y - 6} textAnchor="middle" fontSize="13" fill="#fff" fontWeight="bold">
                    ESCOLA
                  </text>
                )}
                <AnimatePresence>
                  {has && (
                    <motion.g initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 160, damping: 14 }}>
                      {Array.from({ length: Math.min(p.paineis, Math.floor(p.w / 16)) }).map((_, k) => (
                        <rect key={k} x={p.x + 4 + k * 16} y={p.tipo === 'casa' ? y - 16 : y - 9} width="13" height="7" fill="#1c56b0" stroke="#c9d6ea" strokeWidth="1" />
                      ))}
                    </motion.g>
                  )}
                </AnimatePresence>
              </g>
            )
          })}
          <rect y="260" width="800" height="40" fill={limpo > 0.5 ? '#16b866' : '#4b4b3f'} />
          {limpo > 0.5 &&
            [60, 250, 470, 640].map((x) => (
              <motion.g key={x} initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ originX: `${x}px`, originY: '262px' }}>
                <rect x={x - 2} y="245" width="4" height="17" fill="#7a4a1c" />
                <circle cx={x} cy="240" r="11" fill="#3ddc84" />
              </motion.g>
            ))}
        </svg>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-[auto_1fr]">
        <div className="flex flex-col gap-3">
          <Button size="lg" variant="leaf" disabled={running || n >= CIDADE.length} onClick={() => setRunning(true)}>
            <Sprout className="h-6 w-6" /> ENERGIA LIMPA
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              setRunning(false)
              setN(0)
            }}
          >
            <RotateCcw className="h-5 w-5" /> Recomeçar
          </Button>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <Indicador icon={Zap} label="Energia gerada (exemplo)" valor={`${fmtN(kwhDia, 1)} kWh/dia`} />
          <Indicador icon={Leaf} label="Emissões evitadas estimadas (exemplo)" valor={`${fmtN(co2, 1)} kg CO₂/dia`} />
          <Indicador icon={HomeIcon} label="Casas abastecidas (exemplo)" valor={`≈ ${fmtN(casas, 1)}`} />
        </div>
      </div>
      <div className="mt-4">
        <SimBadge
          text={`Números SIMULADOS, apenas exemplos — não são dados científicos. Conta usada: ${paineis} painéis × ${PAINEL_W} W × ${HSP_EXEMPLO} horas de sol pleno × ${FATOR_PERDAS} (perdas). "Casas" = ${KWH_CASA_DIA_EXEMPLO} kWh/dia cada. "Emissões" usa um fator de exemplo de ${String(KG_CO2_POR_KWH_EXEMPLO).replace('.', ',')} kg de CO₂ por kWh, como se substituísse uma usina fóssil.`}
        />
      </div>
    </Card>
  )
}

function Indicador({ icon: Icon, label, valor }: { icon: typeof Zap; label: string; valor: string }) {
  return (
    <div className="rounded-2xl bg-space-950 p-4">
      <div className="flex items-center gap-2 text-xs text-sky-100/70">
        <Icon className="h-4 w-4 text-leaf-400" />
        {label}
      </div>
      <motion.div key={valor} initial={{ scale: 1.15, color: '#7df0a8' }} animate={{ scale: 1, color: '#ffffff' }} className="mt-1 font-display text-2xl font-bold">
        {valor}
      </motion.div>
    </div>
  )
}

function CicloDeVida() {
  const etapas = [
    { icon: Factory, t: 'Fabricação', d: 'Extrair e purificar o silício e fabricar vidro e alumínio gasta energia e recursos.' },
    { icon: Truck, t: 'Transporte e instalação', d: 'Os painéis viajam até o local e precisam de estrutura e cabos.' },
    { icon: Sun, t: 'Uso: 25 anos ou mais', d: 'Gerando energia por décadas sem queimar combustível.' },
    { icon: Recycle, t: 'Reciclagem', d: 'Vidro, alumínio, cobre e silício podem ser recuperados. Painel não é lixo comum!' },
  ]
  return (
    <Card>
      <SectionTitle kicker="Pensamento crítico" title="Nenhuma energia tem impacto zero">
        A energia solar é muito mais limpa durante o uso, mas tem impactos na fabricação, no transporte e no descarte.
      </SectionTitle>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {etapas.map((e, i) => (
          <motion.div key={e.t} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="relative rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-leaf-300 to-leaf-500 text-space-950">
              <e.icon className="h-6 w-6" />
            </div>
            <div className="mt-3 font-display font-bold">
              {i + 1}. {e.t}
            </div>
            <p className="mt-1 text-sm text-sky-100/80">{e.d}</p>
          </motion.div>
        ))}
      </div>
      <div className="mt-4">
        <KeyConcept term="Por isso">Reciclar e descartar os painéis corretamente é essencial para que a energia solar seja realmente sustentável.</KeyConcept>
      </div>
    </Card>
  )
}

export default function Modulo3() {
  useVisit('modulo-3')
  return (
    <Page>
      <PageHeader kicker="Módulo 3" title="Como a energia solar beneficia o planeta?" subtitle="Sustentabilidade, menos poluição e um futuro com mais energia limpa." presenter="Arthur Gabriel" icon={<Leaf className="h-8 w-8" />} />
      <div className="grid gap-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFICIOS.map((b, i) => (
            <motion.div key={b.t} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} whileHover={{ y: -4 }} className="glass rounded-3xl p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-leaf-300 to-leaf-500 text-space-950">
                <b.icon className="h-6 w-6" />
              </div>
              <div className="mt-3 font-display text-lg font-bold">{b.t}</div>
              <p className="mt-1 text-sky-100/80">{b.d}</p>
            </motion.div>
          ))}
        </div>
        <Comparacao />
        <CidadeLimpa />
        <CicloDeVida />
        <Note tone="leaf">
          <b>E no Brasil?</b> Mais de 80% da nossa eletricidade já vem de fontes renováveis, principalmente das hidrelétricas (EPE, Balanço Energético Nacional). A energia solar ajuda a diversificar a matriz, gerando perto de quem consome e economizando água dos reservatórios quando o Sol está forte.
        </Note>
        <VoceSabia start={7} />
      </div>
      <ModuleNav n={3} />
    </Page>
  )
}
