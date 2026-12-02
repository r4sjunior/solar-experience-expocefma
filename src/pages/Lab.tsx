import { motion } from 'framer-motion'
import { Cloud, Compass, FlaskConical, Home, Minus, Pause, Play, Plus, RotateCcw, Sun, Trees } from 'lucide-react'
import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from 'react'
import { Button, Card, Chip, KeyConcept, Meter, Note, Page, PageHeader, SectionTitle, SimBadge, Slider } from '../components/ui'
import { VoceSabia } from '../components/VoceSabia'
import { alturaDoSol, APARELHOS_CASA, CLIMAS, FATOR_PERDAS, fatorIncidencia, fmtN, fmtW, fmtWh, HSP_EXEMPLO, irradianciaPorAltura, PAINEL_W, paineisNecessarios, whDia } from '../lib/solar'
import { useVisit } from '../lib/storage'

const TABS = [
  { id: 'angulo', t: 'Ângulo do Sol', icon: Compass },
  { id: 'sombra', t: 'Sombra no painel', icon: Trees },
  { id: 'clima', t: 'Ensolarado × nublado', icon: Cloud },
  { id: 'casa', t: 'Energia para uma casa', icon: Home },
] as const

/* ---------------- EXPERIMENTO 1 ---------------- */
function ExpAngulo() {
  const [sol, setSol] = useState(60) // 0 = nascente, 180 = poente
  const [painel, setPainel] = useState(90) // direção da frente do painel
  const [anim, setAnim] = useState(false)
  useEffect(() => {
    if (!anim) return
    const id = setInterval(() => setSol((s) => (s >= 178 ? 2 : s + 1)), 60)
    return () => clearInterval(id)
  }, [anim])
  const altura = alturaDoSol(sol)
  const I = irradianciaPorAltura(altura)
  const f = fatorIncidencia(sol, painel)
  const w = PAINEL_W * FATOR_PERDAS * (I / 1000) * f
  const wMax = PAINEL_W * FATOR_PERDAS * (irradianciaPorAltura(90) / 1000)
  const R = 150
  const sx = 200 - R * Math.cos((sol * Math.PI) / 180)
  const sy = 190 - R * Math.sin((sol * Math.PI) / 180)
  const tilt = 90 - painel // rotação do desenho do painel
  const hora = 6 + (sol / 180) * 12
  return (
    <div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
      <div className="overflow-hidden rounded-2xl bg-gradient-to-b from-sky-500/40 to-space-950">
        <svg viewBox="0 0 400 230" className="w-full" role="img" aria-label="Sol se movendo no céu e painel solar">
          <path d={`M${200 - R} 190 A ${R} ${R} 0 0 1 ${200 + R} 190`} stroke="#ffffff" strokeOpacity=".2" strokeDasharray="4 6" fill="none" />
          <line x1={sx} y1={sy} x2="200" y2="180" stroke="#ffd84a" strokeWidth="3" strokeOpacity={altura > 0 ? 0.8 : 0} className="flow-dash" />
          <circle cx={sx} cy={sy} r="18" fill="#ffc21a" />
          <circle cx={sx} cy={sy} r="28" fill="#ffc21a" opacity=".25" />
          <rect y="190" width="400" height="40" fill="#16b866" />
          <g transform={`translate(200 180) rotate(${-tilt})`}>
            <rect x="-45" y="-5" width="90" height="10" rx="2" fill="#1c56b0" stroke="#c9d6ea" strokeWidth="2" />
            <line x1="0" y1="-6" x2="0" y2="-30" stroke="#7df0a8" strokeWidth="2" strokeDasharray="3 3" />
            <polygon points="0,-36 -5,-28 5,-28" fill="#7df0a8" />
          </g>
          <rect x="196" y="180" width="8" height="12" fill="#c9d6ea" />
          <text x="12" y="210" fill="#fff" fontSize="12">Leste</text>
          <text x="350" y="210" fill="#fff" fontSize="12">Oeste</text>
        </svg>
      </div>
      <div className="space-y-5">
        <Slider label="Posição do Sol no céu" value={sol} min={0} max={180} onChange={(v) => { setAnim(false); setSol(v) }} format={() => `~${Math.floor(hora)}h${String(Math.round((hora % 1) * 60)).padStart(2, '0')}`} minLabel="Nascer" maxLabel="Pôr do sol" />
        <Slider label="Inclinação do painel" value={painel} min={20} max={160} onChange={setPainel} format={(v) => (v === 90 ? 'deitado' : v < 90 ? `${90 - v}° p/ leste` : `${v - 90}° p/ oeste`)} />
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="ghost" onClick={() => setAnim(!anim)}>
            {anim ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />} {anim ? 'Pausar o dia' : 'Animar o dia'}
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setPainel(Math.min(160, Math.max(20, sol)))}>
            <Sun className="h-4 w-4" /> Apontar para o Sol
          </Button>
        </div>
        <Meter label="Luz que chega de frente ao painel" value={f * 100} max={100} display={`${fmtN(f * 100)}%`} color="sky" />
        <Meter label="Potência do painel" value={w} max={wMax} display={fmtW(w)} />
        <KeyConcept term="Por quê?">Quando os raios chegam de frente (perpendiculares), a luz se concentra numa área menor e o painel gera mais. Com o Sol baixo, a luz chega inclinada e ainda atravessa mais atmosfera.</KeyConcept>
      </div>
    </div>
  )
}

/* ---------------- EXPERIMENTO 2 ---------------- */
const COLS = 6
const ROWS = 10
type Obj = { id: string; emoji: string; nome: string; x: number; y: number; w: number; h: number }
const OBJS0: Obj[] = [
  { id: 'folha', emoji: '🍂', nome: 'Folha', x: 4, y: 6, w: 12, h: 8 },
  { id: 'galho', emoji: '🌿', nome: 'Galho de árvore', x: 82, y: 8, w: 22, h: 22 },
  { id: 'poste', emoji: '🪧', nome: 'Sombra de placa', x: 82, y: 70, w: 16, h: 40 },
]
const LUZ_SOMBRA = 0.15 // fração de luz (difusa) que ainda chega numa célula sombreada

function ExpSombra() {
  const [objs, setObjs] = useState<Obj[]>(OBJS0)
  const [bypass, setBypass] = useState(true)
  const box = useRef<HTMLDivElement>(null)
  const drag = useRef<{ id: string; dx: number; dy: number } | null>(null)

  // painel ocupa de 20% a 80% da largura e de 5% a 95% da altura do quadro
  const P = { x0: 20, x1: 80, y0: 5, y1: 95 }
  const cells = Array.from({ length: COLS * ROWS }, (_, k) => {
    const c = k % COLS
    const r = Math.floor(k / COLS)
    const cw = (P.x1 - P.x0) / COLS
    const ch = (P.y1 - P.y0) / ROWS
    const x0 = P.x0 + c * cw
    const y0 = P.y0 + r * ch
    // célula conta como sombreada se o objeto cobrir pelo menos 30% dela
    const shaded = objs.some((o) => {
      const ox = Math.max(0, Math.min(x0 + cw, o.x + o.w / 2) - Math.max(x0, o.x - o.w / 2))
      const oy = Math.max(0, Math.min(y0 + ch, o.y + o.h / 2) - Math.max(y0, o.y - o.h / 2))
      return ox * oy >= 0.3 * cw * ch
    })
    return { c, r, shaded }
  })
  const nSombra = cells.filter((c) => c.shaded).length
  const area = nSombra / cells.length
  // 3 grupos de células (2 colunas cada), ligados em série, cada um com um diodo de bypass
  const grupos = [0, 1, 2].map((g) => cells.some((c) => c.shaded && Math.floor(c.c / 2) === g))
  let saida: number
  if (nSombra === 0) saida = 1
  else if (bypass) saida = grupos.reduce((s, sh) => s + (sh ? LUZ_SOMBRA : 1), 0) / 3
  else saida = LUZ_SOMBRA
  const w = PAINEL_W * FATOR_PERDAS * saida

  const onDown = (e: RPointerEvent, o: Obj) => {
    const r = box.current!.getBoundingClientRect()
    const px = ((e.clientX - r.left) / r.width) * 100
    const py = ((e.clientY - r.top) / r.height) * 100
    drag.current = { id: o.id, dx: px - o.x, dy: py - o.y }
    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
  }
  const onMove = (e: RPointerEvent) => {
    if (!drag.current) return
    const r = box.current!.getBoundingClientRect()
    const px = Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100 - drag.current.dx))
    const py = Math.min(100, Math.max(0, ((e.clientY - r.top) / r.height) * 100 - drag.current.dy))
    const id = drag.current.id
    setObjs((os) => os.map((o) => (o.id === id ? { ...o, x: px, y: py } : o)))
  }
  const onUp = () => (drag.current = null)

  return (
    <div className="grid gap-6 md:grid-cols-[1.1fr_1fr]">
      <div>
        <div ref={box} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} className="relative aspect-[4/5] w-full touch-none select-none overflow-hidden rounded-2xl bg-gradient-to-b from-sky-500/30 to-space-950">
          <div className="absolute grid gap-[2px] rounded-md bg-[#c9d6ea] p-[3px]" style={{ left: `${P.x0}%`, right: `${100 - P.x1}%`, top: `${P.y0}%`, bottom: `${100 - P.y1}%`, gridTemplateColumns: `repeat(${COLS},1fr)` }}>
            {cells.map((c, k) => {
              const g = Math.floor(c.c / 2)
              const grupoSombreado = grupos[g]
              const luz = c.shaded ? LUZ_SOMBRA : nSombra === 0 ? 1 : bypass ? (grupoSombreado ? 0.25 : 1) : LUZ_SOMBRA + 0.1
              return <div key={k} className="rounded-[2px] transition-colors duration-300" style={{ background: `rgb(${18 + 30 * luz},${58 + 60 * luz},${122 + 100 * luz})`, boxShadow: c.c % 2 === 1 && c.c < 5 ? '2px 0 0 #ffd84a' : undefined }} />
            })}
          </div>
          {objs.map((o) => (
            <div
              key={o.id}
              onPointerDown={(e) => onDown(e, o)}
              role="button"
              aria-label={`Arrastar ${o.nome}`}
              className="absolute flex cursor-grab items-center justify-center rounded-xl border-2 border-dashed border-white/50 bg-black/55 text-3xl active:cursor-grabbing"
              style={{ left: `${o.x - o.w / 2}%`, top: `${o.y - o.h / 2}%`, width: `${o.w}%`, height: `${o.h}%` }}
            >
              <span className="pointer-events-none">{o.emoji}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-center text-sm text-sky-100/70">Arraste os objetos para cima do painel. As linhas amarelas separam os 3 grupos de células.</p>
      </div>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white/5 p-4 text-center">
            <div className="text-xs text-sky-100/70">Área com sombra</div>
            <div className="font-display text-3xl font-bold text-sky-300">{fmtN(area * 100)}%</div>
          </div>
          <div className="rounded-2xl bg-white/5 p-4 text-center">
            <div className="text-xs text-sky-100/70">Queda na geração</div>
            <div className={`font-display text-3xl font-bold ${1 - saida > area + 0.05 ? 'text-danger' : 'text-sun-300'}`}>{fmtN((1 - saida) * 100)}%</div>
          </div>
        </div>
        <Meter label="Potência do painel" value={w} max={PAINEL_W * FATOR_PERDAS} display={fmtW(w)} color={saida < 0.5 ? 'danger' : 'sun'} />
        <div className="flex flex-wrap gap-2">
          <Chip active={bypass} onClick={() => setBypass(true)}>
            Com diodos de bypass
          </Chip>
          <Chip active={!bypass} onClick={() => setBypass(false)}>
            Sem diodos de bypass
          </Chip>
          <Chip onClick={() => setObjs(OBJS0)}>
            <RotateCcw className="mr-1 inline h-4 w-4" /> Tirar a sombra
          </Chip>
        </div>
        <KeyConcept term="Por que uma sombra pequena atrapalha tanto?">As células são ligadas em série, como uma fila: a corrente do grupo fica limitada pela célula com menos luz. Os diodos de bypass criam um "desvio" para o grupo sombreado, salvando o resto do painel.</KeyConcept>
      </div>
    </div>
  )
}

/* ---------------- EXPERIMENTO 3 ---------------- */
function ExpClima() {
  const [id, setId] = useState('sol')
  const c = CLIMAS.find((x) => x.id === id)!
  const paineis = 4
  const curva = (G: number) => {
    // curva do dia (6h–18h) em forma de sino, escalada pela irradiância de pico
    const pts: string[] = []
    for (let i = 0; i <= 48; i++) {
      const t = i / 48
      const y = Math.sin(Math.PI * t) ** 1.5 * (G / 1000)
      pts.push(`${20 + t * 360},${150 - y * 120}`)
    }
    return `M20,150 L${pts.join(' L')} L380,150 Z`
  }
  const diaWh = (G: number) => paineis * PAINEL_W * HSP_EXEMPLO * FATOR_PERDAS * (G / 1000)
  return (
    <div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {CLIMAS.map((x) => (
            <Chip key={x.id} active={id === x.id} onClick={() => setId(x.id)}>
              {x.emoji} {x.nome}
            </Chip>
          ))}
        </div>
        <div className="rounded-2xl bg-space-950 p-3">
          <svg viewBox="0 0 400 175" className="w-full" role="img" aria-label="Curva de geração ao longo do dia">
            <path d={curva(1000)} fill="#ffc21a" opacity=".12" stroke="#ffc21a" strokeOpacity=".4" strokeDasharray="4 4" />
            <motion.path animate={{ d: curva(c.irradiancia) }} transition={{ duration: 0.7 }} fill="#3fb0ff" opacity=".55" stroke="#7cc8ff" strokeWidth="2" />
            <line x1="20" y1="150" x2="380" y2="150" stroke="#fff" strokeOpacity=".3" />
            {['6h', '9h', '12h', '15h', '18h'].map((h, i) => (
              <text key={h} x={20 + i * 90} y="168" fill="#cfe3ff" fontSize="11" textAnchor="middle">
                {h}
              </text>
            ))}
          </svg>
          <div className="flex justify-between px-2 text-xs text-sky-100/60">
            <span>— tracejado: dia de sol forte</span>
            <span>azul: condição escolhida</span>
          </div>
        </div>
        <Note tone="sun">
          {c.emoji} <b>{c.nome}:</b> {c.descricao}
        </Note>
      </div>
      <div className="space-y-3">
        <div className="rounded-2xl bg-white/5 p-4">
          <div className="mb-3 font-display text-sm font-semibold">Energia num dia inteiro com {paineis} painéis (exemplo)</div>
          <div className="space-y-3">
            {CLIMAS.map((x) => (
              <Meter key={x.id} label={`${x.emoji} ${x.nome}`} value={diaWh(x.irradiancia)} max={diaWh(1000)} display={fmtWh(diaWh(x.irradiancia))} color={x.id === id ? 'sun' : 'sky'} />
            ))}
          </div>
        </div>
        <KeyConcept term="Conclusão">Nublado não é zero, mas gera bem menos. À noite, a geração é zero: por isso existem baterias e a troca com a rede elétrica.</KeyConcept>
      </div>
    </div>
  )
}

/* ---------------- EXPERIMENTO 4 ---------------- */
function ExpCasa() {
  const [qtd, setQtd] = useState<Record<string, number>>({ geladeira: 1, tv: 1, lampadas: 1, ventilador: 0, computador: 0, chuveiro: 0 })
  const [horas, setHoras] = useState<Record<string, number>>(Object.fromEntries(APARELHOS_CASA.map((a) => [a.id, a.horas])))
  const linhas = APARELHOS_CASA.map((a) => ({ a, wh: whDia({ watts: a.watts, horas: horas[a.id] }, qtd[a.id]) }))
  const total = linhas.reduce((s, l) => s + l.wh, 0)
  const maxLinha = Math.max(1, ...linhas.map((l) => l.wh))
  const paineis = total > 0 ? paineisNecessarios(total) : 0
  const passoH = (id: string, d: number) => {
    const base = id === 'chuveiro' ? 0.25 : 1
    setHoras({ ...horas, [id]: Math.min(24, Math.max(base, horas[id] + d * base)) })
  }
  return (
    <div className="grid gap-6 md:grid-cols-[1.3fr_1fr]">
      <div className="grid gap-2">
        {linhas.map(({ a, wh }) => {
          const on = qtd[a.id] > 0
          return (
            <div key={a.id} className={`rounded-2xl border p-3 transition ${on ? 'border-sun-300/60 bg-sun-400/10' : 'border-white/10 bg-white/5'}`}>
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => setQtd({ ...qtd, [a.id]: on ? 0 : 1 })} aria-pressed={on} className="flex flex-1 cursor-pointer items-center gap-3 text-left">
                  <span className="text-3xl" style={{ filter: on ? 'none' : 'grayscale(1) opacity(.6)' }}>
                    {a.emoji}
                  </span>
                  <span>
                    <span className="block font-display font-semibold">{a.nome}</span>
                    <span className="block text-xs text-sky-100/70">~{fmtW(a.watts)}</span>
                  </span>
                </button>
                {on && (
                  <div className="flex items-center gap-1">
                    <button type="button" onClick={() => passoH(a.id, -1)} className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-white/10" aria-label={`Menos horas de ${a.nome}`}>
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-16 text-center text-sm font-semibold">{fmtN(horas[a.id], horas[a.id] % 1 ? 2 : 0)} h/dia</span>
                    <button type="button" onClick={() => passoH(a.id, 1)} className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-white/10" aria-label={`Mais horas de ${a.nome}`}>
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
              {on && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                    <motion.div className="h-full rounded-full bg-gradient-to-r from-sun-300 to-flare-500" animate={{ width: `${(wh / maxLinha) * 100}%` }} />
                  </div>
                  <span className="w-20 text-right text-xs font-semibold">{fmtWh(wh)}/dia</span>
                </div>
              )}
              {on && a.nota && <p className="mt-1 text-xs text-sun-200/80">{a.nota}</p>}
            </div>
          )
        })}
      </div>
      <div className="space-y-3">
        <div className="rounded-2xl bg-space-950 p-5 text-center">
          <div className="text-xs uppercase tracking-widest text-sky-300">Consumo estimado</div>
          <div className="font-display text-4xl font-bold text-sun-300">{fmtWh(total)}/dia</div>
          <div className="text-sky-100/70">≈ {fmtN((total * 30) / 1000)} kWh por mês</div>
        </div>
        <div className="rounded-2xl bg-white/5 p-5 text-center">
          <div className="text-xs uppercase tracking-widest text-sky-300">Painéis de {PAINEL_W} W (exemplo)</div>
          <div className="font-display text-4xl font-bold text-leaf-300">{paineis}</div>
          <div className="mt-2 flex flex-wrap justify-center gap-1">
            {Array.from({ length: Math.min(paineis, 24) }).map((_, i) => (
              <motion.div key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} className="h-6 w-9 rounded-sm" style={{ background: 'repeating-linear-gradient(90deg,#1c56b0 0 30%,#c9d6ea 30% 33%)' }} />
            ))}
          </div>
        </div>
        <Note>A conta de luz mostra o consumo em <b>kWh</b>. 1 kWh é a energia de um aparelho de 1.000 W ligado por 1 hora. O selo Procel/Inmetro na etiqueta ajuda a escolher aparelhos mais econômicos.</Note>
      </div>
    </div>
  )
}

export default function Lab() {
  useVisit('lab')
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('angulo')
  const descr: Record<string, string> = {
    angulo: 'Movimente o Sol e incline o painel. Observe como a incidência da luz muda a geração.',
    sombra: 'Coloque objetos entre o Sol e a placa e veja como o sombreamento reduz a geração.',
    clima: 'Compare a geração simulada em diferentes condições do tempo.',
    casa: 'Escolha os aparelhos de uma casa e veja a estimativa de consumo e de painéis.',
  }
  return (
    <Page>
      <PageHeader kicker="Central de experimentos" title="Laboratório Solar" subtitle="Quatro experimentos digitais para testar ideias como um cientista." icon={<FlaskConical className="h-8 w-8" />} />
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4" role="tablist">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`flex min-h-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border p-3 text-center transition ${tab === t.id ? 'border-sun-300 bg-sun-400/15 text-sun-50' : 'border-white/10 bg-white/5 hover:border-sky-300/40'}`}
          >
            <t.icon className="h-6 w-6" />
            <span className="text-xs text-sky-300">Experimento {i + 1}</span>
            <span className="font-display text-sm font-semibold md:text-base">{t.t}</span>
          </button>
        ))}
      </div>
      <Card className="mt-4" glow>
        <SectionTitle kicker={`Experimento ${TABS.findIndex((t) => t.id === tab) + 1}`} title={TABS.find((t) => t.id === tab)!.t}>
          {descr[tab]}
        </SectionTitle>
        {tab === 'angulo' && <ExpAngulo />}
        {tab === 'sombra' && <ExpSombra />}
        {tab === 'clima' && <ExpClima />}
        {tab === 'casa' && <ExpCasa />}
        <div className="mt-5">
          <SimBadge text={`Simulação educativa com modelos simplificados (painel de ${PAINEL_W} W, ${Math.round((1 - FATOR_PERDAS) * 100)}% de perdas, ${HSP_EXEMPLO} horas de sol pleno, potências típicas aproximadas). Não é medição real.`} />
        </div>
      </Card>
      <div className="mt-6">
        <VoceSabia start={8} />
      </div>
    </Page>
  )
}
