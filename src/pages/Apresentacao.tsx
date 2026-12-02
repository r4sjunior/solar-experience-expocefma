import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ExternalLink, Home, List, Maximize, Minimize, StickyNote, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { EarthArt, PanelArt, SunArt } from '../components/Art'
import { ESCOLA, FEIRA, TURMA } from '../data/content'
import { SECOES, SLIDES, type Visual } from '../data/slides'
import { navigate } from '../lib/router'
import { useVisit } from '../lib/storage'

function Big({ children }: { children: ReactNode }) {
  return <div className="flex h-full w-full items-center justify-center">{children}</div>
}

function Tile({ e, t, c = 'bg-white/5' }: { e: string; t: string; c?: string }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-1 rounded-2xl p-3 text-center ${c}`}>
      <span className="text-4xl md:text-5xl">{e}</span>
      <span className="text-sm font-semibold md:text-base">{t}</span>
    </div>
  )
}

function SlideVisual({ v }: { v: Visual }) {
  switch (v) {
    case 'capa':
    case 'fim':
      return (
        <Big>
          <div className="relative flex w-full items-center justify-around">
            <SunArt size="55%" />
            <motion.div className="w-[25%]" animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}>
              <EarthArt size="100%" />
            </motion.div>
          </div>
        </Big>
      )
    case 'porque':
      return (
        <div className="grid h-full grid-cols-2 gap-3">
          <Tile e="☀️" t="1. A viagem da luz" />
          <Tile e="🔆" t="2. A placa solar" />
          <Tile e="🌍" t="3. O planeta" />
          <Tile e="⛺" t="4. Emergências" />
        </div>
      )
    case 'fusao':
      return (
        <Big>
          <svg viewBox="0 0 300 220" className="w-full">
            <circle cx="150" cy="110" r="100" fill="#ff9233" opacity=".25" />
            <circle cx="150" cy="110" r="60" fill="#ffc21a" opacity=".6" />
            {[
              [90, 80],
              [90, 140],
            ].map(([x, y], i) => (
              <motion.g key={i} animate={{ x: [0, 50, 50], opacity: [1, 1, 0] }} transition={{ duration: 2.4, repeat: Infinity }}>
                <circle cx={x} cy={y} r="14" fill="#ff5470" />
                <text x={x} y={y + 5} textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">H</text>
              </motion.g>
            ))}
            <motion.g animate={{ scale: [0, 0, 1.2, 1], opacity: [0, 0, 1, 1] }} transition={{ duration: 2.4, repeat: Infinity }} style={{ originX: '150px', originY: '110px' }}>
              <circle cx="150" cy="110" r="22" fill="#3fb0ff" />
              <text x="150" y="116" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="bold">He</text>
              <circle cx="150" cy="110" r="45" fill="none" stroke="#fff6c2" strokeWidth="3" strokeDasharray="6 8" />
            </motion.g>
            <text x="150" y="210" textAnchor="middle" fill="#ffe680" fontSize="14">+ energia</text>
          </svg>
        </Big>
      )
    case 'radiacao':
      return (
        <Big>
          <svg viewBox="0 0 320 200" className="w-full">
            <defs>
              <linearGradient id="esp" x1="0" x2="1">
                <stop offset="0" stopColor="#8b5cf6" />
                <stop offset=".2" stopColor="#3fb0ff" />
                <stop offset=".4" stopColor="#3ddc84" />
                <stop offset=".6" stopColor="#ffd84a" />
                <stop offset=".8" stopColor="#ff7a00" />
                <stop offset="1" stopColor="#ff5470" />
              </linearGradient>
            </defs>
            <rect x="20" y="70" width="280" height="40" rx="8" fill="url(#esp)" />
            <text x="10" y="140" fill="#cfe3ff" fontSize="13">ultravioleta</text>
            <text x="135" y="140" fill="#fff" fontSize="13">luz visível</text>
            <text x="235" y="140" fill="#cfe3ff" fontSize="13">infravermelho</text>
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.circle key={i} r="6" cy="40" fill="#fff6c2" animate={{ cx: [0, 320] }} transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.5, ease: 'linear' }} style={{ filter: 'drop-shadow(0 0 6px #ffc21a)' }} />
            ))}
            <text x="160" y="25" textAnchor="middle" fill="#ffe680" fontSize="13">fótons</text>
          </svg>
        </Big>
      )
    case 'viagem':
      return (
        <Big>
          <div className="w-full">
            <div className="relative flex items-center justify-between">
              <SunArt size={110} />
              <div className="relative mx-2 h-1 flex-1 bg-white/10">
                <motion.div className="absolute -top-2 h-5 w-5 rounded-full bg-sun-50 shadow-[0_0_16px_6px_#ffc21a]" animate={{ left: ['0%', '100%'] }} transition={{ duration: 4, repeat: Infinity, ease: 'linear' }} />
              </div>
              <EarthArt size={60} />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-center">
              <div className="rounded-2xl bg-white/5 p-3">
                <div className="font-display text-3xl font-bold text-sun-300">150 mi km</div>
                <div className="text-sm">distância média</div>
              </div>
              <div className="rounded-2xl bg-white/5 p-3">
                <div className="font-display text-3xl font-bold text-sun-300">8 min 20 s</div>
                <div className="text-sm">tempo da viagem</div>
              </div>
            </div>
          </div>
        </Big>
      )
    case 'atmosfera':
      return (
        <div className="flex h-full flex-col justify-center gap-4">
          {[
            ['Refletida para o espaço', 29, 'from-sky-300 to-sky-500'],
            ['Absorvida pela atmosfera', 23, 'from-flare-400 to-danger'],
            ['Absorvida pela superfície', 48, 'from-leaf-300 to-leaf-500'],
          ].map(([t, v, c]) => (
            <div key={t as string}>
              <div className="mb-1 flex justify-between font-semibold">
                <span>{t}</span>
                <span>≈ {v}%</span>
              </div>
              <div className="h-6 overflow-hidden rounded-full bg-white/10">
                <motion.div className={`h-full bg-gradient-to-r ${c}`} initial={{ width: 0 }} animate={{ width: `${v}%` }} transition={{ duration: 1 }} />
              </div>
            </div>
          ))}
          <div className="text-xs text-sky-100/60">Média global. Fonte: NASA Earth Observatory.</div>
        </div>
      )
    case 'celula':
      return (
        <Big>
          <div className="flex flex-col items-center gap-4">
            <PanelArt width={280} />
            <div className="flex items-center gap-3 text-lg">
              <span className="rounded-xl bg-white/10 px-3 py-1">🏖️ Areia (sílica)</span>→<span className="rounded-xl bg-sky-400/20 px-3 py-1">💎 Silício puro</span>→<span className="rounded-xl bg-sun-400/20 px-3 py-1">🔆 Célula</span>
            </div>
          </div>
        </Big>
      )
    case 'camadas':
      return (
        <div className="flex h-full flex-col justify-center gap-1.5">
          {[
            ['Vidro temperado', '#bfe6ff', 0.5],
            ['EVA', '#f3f7ff', 0.35],
            ['Células de silício', '#1c56b0', 1],
            ['EVA', '#f3f7ff', 0.35],
            ['Folha de fundo', '#e8edf5', 0.9],
          ].map(([t, c, o], i) => (
            <motion.div key={i} initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.15 }} className="flex items-center gap-3">
              <div className="h-9 flex-1 rounded-md border border-white/30" style={{ background: c as string, opacity: o as number }} />
              <span className="w-44 text-sm font-semibold">{t}</span>
            </motion.div>
          ))}
        </div>
      )
    case 'efeito':
      return (
        <div className="grid h-full grid-cols-5 items-center gap-2">
          {['☀️', '⚛️', '➡️', '🔁', '🏠'].map((e, i) => (
            <motion.div key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.25 }} className="flex aspect-square items-center justify-center rounded-2xl bg-white/5 text-4xl md:text-5xl">
              {e}
            </motion.div>
          ))}
        </div>
      )
    case 'ccca':
      return (
        <Big>
          <svg viewBox="0 0 320 200" className="w-full">
            <text x="10" y="30" fill="#7cc8ff" fontSize="16" fontWeight="bold">CC — contínua</text>
            <line x1="10" y1="60" x2="310" y2="60" stroke="#7cc8ff" strokeWidth="4" />
            {[0, 1, 2, 3].map((i) => (
              <motion.circle key={i} r="5" cy="60" fill="#fff" animate={{ cx: [10, 310] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.5, ease: 'linear' }} />
            ))}
            <text x="10" y="120" fill="#ffc21a" fontSize="16" fontWeight="bold">CA — alternada</text>
            <path d="M10 160 q 25 -40 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0" stroke="#ffc21a" strokeWidth="4" fill="none" />
            <motion.circle r="6" cy="160" fill="#fff" animate={{ cx: [130, 190, 130] }} transition={{ duration: 1, repeat: Infinity }} />
          </svg>
        </Big>
      )
    case 'casa':
      return (
        <div className="grid h-full grid-cols-3 gap-2">
          {['🔆 Painel', '🔌 Cabos', '🔁 Inversor', '⚡ Quadro', '💡 Tomadas', '📟 Rede'].map((x) => (
            <Tile key={x} e={x.split(' ')[0]} t={x.split(' ')[1]} />
          ))}
        </div>
      )
    case 'renovavel':
      return (
        <div className="grid h-full grid-cols-2 gap-3">
          <Tile e="♻️" t="Renovável" c="bg-leaf-400/15" />
          <Tile e="🌫️" t="Sem fumaça ao gerar" c="bg-leaf-400/15" />
          <Tile e="🏠" t="Gera perto do consumo" c="bg-leaf-400/15" />
          <Tile e="🏝️" t="Chega a lugares isolados" c="bg-leaf-400/15" />
        </div>
      )
    case 'versus':
      return (
        <div className="grid h-full grid-cols-2 gap-3">
          <div className="flex flex-col items-center justify-center rounded-2xl bg-leaf-400/15 p-4 text-center">
            <span className="text-6xl">☀️</span>
            <span className="mt-2 font-display text-xl font-bold text-leaf-300">Solar</span>
            <span className="text-sm">renovável · limpa ao gerar</span>
          </div>
          <div className="flex flex-col items-center justify-center rounded-2xl bg-flare-500/15 p-4 text-center">
            <span className="text-6xl">🏭</span>
            <span className="mt-2 font-display text-xl font-bold text-flare-400">Fóssil</span>
            <span className="text-sm">se esgota · emite CO₂</span>
          </div>
        </div>
      )
    case 'ciclo':
      return (
        <div className="grid h-full grid-cols-2 gap-3">
          <Tile e="🏭" t="Fabricação" />
          <Tile e="🚚" t="Transporte" />
          <Tile e="☀️" t="Uso: 25+ anos" />
          <Tile e="♻️" t="Reciclagem" c="bg-leaf-400/15" />
        </div>
      )
    case 'brasil':
      return (
        <Big>
          <div className="text-center">
            <div className="font-display text-7xl font-bold text-leaf-300 md:text-8xl">+80%</div>
            <div className="mt-2 text-lg">da eletricidade brasileira vem de fontes renováveis</div>
            <div className="mt-4 flex justify-center gap-3 text-4xl">💧🌬️🌾☀️</div>
            <div className="mt-2 text-xs text-sky-100/60">Fonte: EPE — Balanço Energético Nacional</div>
          </div>
        </Big>
      )
    case 'enchente':
      return (
        <Big>
          <div className="text-center">
            <div className="text-8xl">🌧️</div>
            <div className="mt-2 flex justify-center gap-3 text-5xl">
              🏚️<span className="opacity-40">💡</span><span className="opacity-40">📱</span>
            </div>
            <div className="mt-3 text-lg font-semibold text-sky-200">Rede elétrica fora do ar</div>
          </div>
        </Big>
      )
    case 'componentes':
      return (
        <div className="flex h-full flex-col justify-center gap-2">
          {['🔆 Painel portátil', '🎛️ Controlador de carga', '🔋 Bateria', '🔁 Inversor (se precisar)', '💡 Equipamentos'].map((x, i) => (
            <motion.div key={x} initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.15 }} className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-2 text-lg">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sun-400 font-display font-bold text-space-950">{i + 1}</span>
              {x}
            </motion.div>
          ))}
        </div>
      )
    case 'usos':
      return (
        <div className="grid h-full grid-cols-3 gap-2">
          <Tile e="💡" t="Iluminação" />
          <Tile e="📱" t="Celulares" />
          <Tile e="📻" t="Rádios" />
          <Tile e="🩺" t="Equip. médicos" />
          <Tile e="💊" t="Medicamentos" />
          <Tile e="🤝" t="Atendimento" />
        </div>
      )
    case 'noite':
      return (
        <Big>
          <div className="grid w-full grid-cols-2 gap-3 text-center">
            <div className="rounded-2xl bg-sun-400/15 p-4">
              <div className="text-6xl">☀️</div>
              <div className="mt-2 font-semibold">Dia: painel gera e carrega a bateria</div>
            </div>
            <div className="rounded-2xl bg-sky-400/15 p-4">
              <div className="text-6xl">🌙🔋</div>
              <div className="mt-2 font-semibold">Noite: a bateria mantém as luzes</div>
            </div>
          </div>
        </Big>
      )
    case 'lab':
      return (
        <div className="grid h-full grid-cols-2 gap-3">
          <Tile e="🧭" t="Ângulo do Sol" />
          <Tile e="🌳" t="Sombra" />
          <Tile e="☁️" t="Clima" />
          <Tile e="🏠" t="Consumo" />
        </div>
      )
    case 'jogos':
      return (
        <div className="grid h-full grid-cols-2 gap-3">
          <Tile e="⚡" t="Caça aos Elétrons" />
          <Tile e="🤔" t="Mito ou Verdade" />
          <Tile e="👷" t="Engenheiro Solar" />
          <Tile e="🧠" t="Quiz" />
        </div>
      )
    case 'resumo':
      return (
        <div className="grid h-full grid-cols-2 gap-3">
          <Tile e="☀️" t="Fusão → luz" />
          <Tile e="🔆" t="Luz → eletricidade" />
          <Tile e="🌍" t="Planeta mais limpo" />
          <Tile e="⛺" t="Ajuda em emergências" />
        </div>
      )
  }
}

export default function Apresentacao() {
  useVisit('apresentacao')
  const [i, setI] = useState(0)
  const [notas, setNotas] = useState(false)
  const [indice, setIndice] = useState(false)
  const [full, setFull] = useState(false)
  const [dir, setDir] = useState(1)
  const touch = useRef<number | null>(null)
  const s = SLIDES[i]
  const sec = SECOES[s.secao - 1]

  const ir = useCallback((n: number) => {
    setI((cur) => {
      const nx = Math.max(0, Math.min(SLIDES.length - 1, n))
      setDir(nx >= cur ? 1 : -1)
      return nx
    })
  }, [])

  const toggleFull = useCallback(() => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {})
    else document.exitFullscreen?.()
  }, [])

  useEffect(() => {
    const onFs = () => setFull(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) {
        e.preventDefault()
        ir(i + 1)
      } else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) {
        e.preventDefault()
        ir(i - 1)
      } else if (e.key.toLowerCase() === 'f') toggleFull()
      else if (e.key.toLowerCase() === 'n') setNotas((v) => !v)
      else if (e.key === 'Home') ir(0)
      else if (e.key === 'End') ir(SLIDES.length - 1)
      else if (e.key === 'Escape') setIndice(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [i, ir, toggleFull])

  return (
    <div
      className="bg-holo relative flex h-[100dvh] flex-col overflow-hidden text-white"
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return
        const dx = e.changedTouches[0].clientX - touch.current
        touch.current = null
        if (Math.abs(dx) > 60) ir(i + (dx < 0 ? 1 : -1))
      }}
    >
      {/* topo */}
      <div className="flex items-center gap-2 px-3 pt-3 md:px-6 md:pt-4">
        <button type="button" onClick={() => navigate('/')} className="glass flex h-11 cursor-pointer items-center gap-2 rounded-xl px-3 text-sm" aria-label="Sair da apresentação">
          <Home className="h-5 w-5" /> <span className="hidden sm:inline">Sair</span>
        </button>
        <button type="button" onClick={() => setIndice(true)} className="glass flex h-11 cursor-pointer items-center gap-2 rounded-xl px-3 text-sm" aria-label="Roteiro">
          <List className="h-5 w-5" /> <span className="hidden sm:inline">Roteiro</span>
        </button>
        <div className="min-w-0 flex-1 truncate text-center text-xs text-sky-100/70 md:text-sm">
          <span className="font-display font-bold text-sun-300">
            {sec.n}. {sec.nome}
          </span>
          <span className="hidden sm:inline"> · {sec.quem}</span>
        </div>
        <button type="button" onClick={() => setNotas(!notas)} className={`glass flex h-11 cursor-pointer items-center gap-2 rounded-xl px-3 text-sm ${notas ? 'text-sun-300' : ''}`} aria-pressed={notas} aria-label="Mostrar fala sugerida">
          <StickyNote className="h-5 w-5" /> <span className="hidden sm:inline">Fala</span>
        </button>
        <button type="button" onClick={toggleFull} className="glass flex h-11 cursor-pointer items-center gap-2 rounded-xl px-3 text-sm" aria-label="Tela cheia">
          {full ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
        </button>
      </div>

      {/* slide */}
      <div className="relative min-h-0 flex-1 px-3 py-3 md:px-10 md:py-6">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={i}
            custom={dir}
            initial={{ opacity: 0, x: dir * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -60 }}
            transition={{ duration: 0.35 }}
            className="glass scan-line mx-auto grid h-full max-w-7xl grid-rows-[auto_1fr] gap-4 overflow-y-auto rounded-3xl p-5 md:grid-cols-[1.1fr_1fr] md:grid-rows-1 md:gap-10 md:p-10"
          >
            <div className="flex flex-col justify-center">
              {s.visual === 'capa' && (
                <div className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-sky-300 md:text-sm">
                  {FEIRA} · {ESCOLA} · {TURMA}
                </div>
              )}
              {s.visual !== 'capa' && (
                <div className="mb-2 inline-flex items-center gap-2 self-start rounded-full bg-sun-400/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-sun-300">
                  {sec.quem}
                </div>
              )}
              <h1 className={`font-display font-bold leading-tight ${s.visual === 'capa' ? 'text-gradient-sun text-5xl md:text-8xl' : 'text-3xl md:text-5xl'}`}>{s.titulo}</h1>
              <ul className="mt-4 space-y-2 md:mt-6 md:space-y-3">
                {s.topicos.map((t, k) => (
                  <motion.li key={t} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + k * 0.1 }} className="flex gap-3 text-base text-sky-50 md:text-2xl">
                    {s.visual !== 'capa' && <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-sun-400 md:mt-3" />}
                    <span>{t}</span>
                  </motion.li>
                ))}
              </ul>
              {s.destaque && (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 }} className="mt-5 rounded-2xl border-l-4 border-sun-400 bg-sun-400/10 px-4 py-3 font-display text-base font-semibold text-sun-100 md:text-xl">
                  {s.destaque}
                </motion.div>
              )}
              {s.link && (
                <button type="button" onClick={() => navigate(s.link!.rota)} className="mt-5 inline-flex min-h-12 cursor-pointer items-center gap-2 self-start rounded-2xl bg-gradient-to-r from-sky-300 to-sky-500 px-5 font-display font-semibold text-space-950">
                  <ExternalLink className="h-5 w-5" /> {s.link.texto}
                </button>
              )}
            </div>
            <div className="min-h-[180px]">
              <SlideVisual v={s.visual} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* fala sugerida */}
      <AnimatePresence>
        {notas && (
          <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} className="mx-3 mb-2 rounded-2xl border border-sun-400/40 bg-space-800/95 p-4 md:mx-10">
            <div className="text-xs font-bold uppercase tracking-widest text-sun-300">Fala sugerida · {sec.quem}</div>
            <p className="mt-1 text-base md:text-lg">{s.fala}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* rodapé */}
      <div className="flex items-center gap-3 px-3 pb-3 md:px-6 md:pb-4">
        <button type="button" onClick={() => ir(i - 1)} disabled={i === 0} className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-2xl bg-white/10 disabled:opacity-30 md:w-auto md:px-5" aria-label="Voltar slide">
          <ChevronLeft className="h-7 w-7" /> <span className="hidden font-display font-semibold md:inline">Voltar</span>
        </button>
        <div className="flex-1">
          <div className="mb-1 text-center text-xs text-sky-100/60">
            {i + 1} / {SLIDES.length}
          </div>
          <div className="flex gap-1">
            {SECOES.map((sc) => {
              const slidesSec = SLIDES.map((x, k) => ({ x, k })).filter(({ x }) => x.secao === sc.n)
              return (
                <button key={sc.n} type="button" onClick={() => ir(slidesSec[0].k)} className="flex flex-1 cursor-pointer gap-0.5" style={{ flexGrow: slidesSec.length }} aria-label={`Ir para ${sc.nome}`} title={sc.nome}>
                  {slidesSec.map(({ k }) => (
                    <span key={k} className={`h-2 flex-1 rounded-full transition ${k === i ? 'bg-sun-300' : k < i ? 'bg-sun-400/50' : 'bg-white/15'}`} />
                  ))}
                </button>
              )
            })}
          </div>
        </div>
        <button type="button" onClick={() => ir(i + 1)} disabled={i === SLIDES.length - 1} className="flex h-14 min-w-14 cursor-pointer items-center justify-center rounded-2xl bg-gradient-to-r from-sun-300 to-flare-500 px-3 text-space-950 disabled:opacity-30 md:px-5" aria-label="Avançar slide">
          <span className="hidden font-display font-semibold md:inline">Avançar</span> <ChevronRight className="h-7 w-7" />
        </button>
      </div>

      {/* roteiro */}
      <AnimatePresence>
        {indice && (
          <motion.div className="absolute inset-0 z-20 flex items-center justify-center bg-space-950/85 p-4 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIndice(false)}>
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="glass max-h-full w-full max-w-2xl overflow-y-auto rounded-3xl p-5" onClick={(e) => e.stopPropagation()}>
              <div className="mb-3 flex items-center justify-between">
                <div className="font-display text-xl font-bold">Roteiro da apresentação</div>
                <button type="button" onClick={() => setIndice(false)} className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl bg-white/10" aria-label="Fechar">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ol className="space-y-2">
                {SECOES.map((sc) => {
                  const k = SLIDES.findIndex((x) => x.secao === sc.n)
                  return (
                    <li key={sc.n}>
                      <button
                        type="button"
                        onClick={() => {
                          ir(k)
                          setIndice(false)
                        }}
                        className={`flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-2xl px-4 text-left transition ${s.secao === sc.n ? 'bg-sun-400/15' : 'bg-white/5 hover:bg-white/10'}`}
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sun-300 to-flare-500 font-display font-bold text-space-950">{sc.n}</span>
                        <span>
                          <span className="block font-semibold">{sc.nome}</span>
                          <span className="block text-xs text-sky-100/60">{sc.quem}</span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ol>
              <p className="mt-4 text-xs text-sky-100/60">Atalhos: ← → avançar/voltar · F tela cheia · N fala sugerida · deslize o dedo no celular/tablet.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
