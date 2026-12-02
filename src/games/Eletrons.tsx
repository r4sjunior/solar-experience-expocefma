import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Heart, Play } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { EndScreen, GameShell, ScorePill } from '../components/GameShell'
import { Button, Note } from '../components/ui'
import MAZES from '../data/mazes.json'
import { useProgress } from '../lib/storage'

type Fase = { nome: string; dica: string; mapa: string[]; patrulhas: number[][][] }
const FASES = MAZES as Fase[]
type P = [number, number]

const VIDAS = 3

function findChar(mapa: string[], ch: string): P {
  for (let r = 0; r < mapa.length; r++) {
    const c = mapa[r].indexOf(ch)
    if (c >= 0) return [r, c]
  }
  return [1, 1]
}

function fotonsDe(mapa: string[]) {
  const s = new Set<string>()
  mapa.forEach((row, r) => [...row].forEach((ch, c) => ch === '*' && s.add(`${r},${c}`)))
  return s
}

export default function Eletrons() {
  const { progress, saveScore } = useProgress()
  const [estado, setEstado] = useState<'inicio' | 'jogando' | 'fase-ok' | 'fim'>('inicio')
  const [fase, setFase] = useState(0)
  const [pos, setPos] = useState<P>(() => findChar(FASES[0].mapa, 'S'))
  const [fotons, setFotons] = useState(() => fotonsDe(FASES[0].mapa))
  const [vidas, setVidas] = useState(VIDAS)
  const [pontos, setPontos] = useState(0)
  const [tick, setTick] = useState(0)
  const [flash, setFlash] = useState<string | null>(null)
  const [inicioFase, setInicioFase] = useState(0)
  const [bonus, setBonus] = useState(0)
  const [recorde, setRecorde] = useState(false)
  const invul = useRef(0)
  const touch = useRef<{ x: number; y: number } | null>(null)

  const F = FASES[fase]
  const mapa = F.mapa
  const inimigos: P[] = F.patrulhas.map((rota) => {
    const n = rota.length
    const ciclo = 2 * (n - 1) || 1
    const k = tick % ciclo
    const i = k < n ? k : ciclo - k
    return rota[i] as P
  })

  const iniciarFase = useCallback((f: number) => {
    setFase(f)
    setPos(findChar(FASES[f].mapa, 'S'))
    setFotons(fotonsDe(FASES[f].mapa))
    setTick(0)
    setInicioFase(Date.now())
    invul.current = Date.now() + 800
    setEstado('jogando')
  }, [])

  const novoJogo = () => {
    setVidas(VIDAS)
    setPontos(0)
    setRecorde(false)
    iniciarFase(0)
  }

  const perderVida = useCallback(
    (motivo: string) => {
      if (Date.now() < invul.current) return
      invul.current = Date.now() + 1200
      setFlash(motivo)
      setTimeout(() => setFlash(null), 1400)
      setPontos((p) => Math.max(0, p - 20))
      setPos(findChar(mapa, 'S'))
      setVidas((v) => v - 1)
    },
    [mapa],
  )

  useEffect(() => {
    if (vidas <= 0 && estado === 'jogando') setEstado('fim')
  }, [vidas, estado])

  // patrulhas
  useEffect(() => {
    if (estado !== 'jogando' || F.patrulhas.length === 0) return
    const id = setInterval(() => setTick((t) => t + 1), fase === 2 ? 420 : 520)
    return () => clearInterval(id)
  }, [estado, fase, F.patrulhas.length])

  // colisão com patrulha
  useEffect(() => {
    if (estado !== 'jogando') return
    if (inimigos.some(([r, c]) => r === pos[0] && c === pos[1])) perderVida('Faísca! O elétron voltou para a placa.')
  })

  const mover = useCallback(
    (dr: number, dc: number) => {
      if (estado !== 'jogando') return
      const [r, c] = pos
      const nr = r + dr
      const nc = c + dc
      const ch = mapa[nr]?.[nc]
      if (!ch || ch === '#') return
      setPos([nr, nc])
      const key = `${nr},${nc}`
      if (fotons.has(key)) {
        const s = new Set(fotons)
        s.delete(key)
        setFotons(s)
        setPontos((p) => p + 10)
      }
      if (ch === 'X') perderVida('Curto-circuito! Cuidado com os fios desencapados.')
      if (ch === 'L') {
        const seg = (Date.now() - inicioFase) / 1000
        const b = 100 + Math.max(0, Math.round(60 - seg)) * 2
        setBonus(b)
        setPontos((p) => p + b)
        setEstado('fase-ok')
      }
    },
    [estado, pos, mapa, fotons, perderVida, inicioFase],
  )

  // teclado
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase()
      const map: Record<string, P> = { arrowup: [-1, 0], w: [-1, 0], arrowdown: [1, 0], s: [1, 0], arrowleft: [0, -1], a: [0, -1], arrowright: [0, 1], d: [0, 1] }
      if (map[k]) {
        e.preventDefault()
        mover(...map[k])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mover])

  // salvar pontuação ao terminar
  useEffect(() => {
    if (estado === 'fim') setRecorde(saveScore('eletrons', pontos))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [estado])

  const proxima = () => {
    if (fase + 1 < FASES.length) iniciarFase(fase + 1)
    else setEstado('fim')
  }

  const venceu = estado === 'fim' && vidas > 0

  if (estado === 'fim') {
    return (
      <GameShell kicker="Game 1" title="Caça aos Elétrons">
        <EndScreen
          emoji={venceu ? '💡' : '🔌'}
          title={venceu ? 'Circuito completo!' : 'Fim de jogo'}
          subtitle={venceu ? 'Você levou os elétrons por todas as fases e acendeu as lâmpadas!' : 'Os elétrons não chegaram desta vez. Tente de novo!'}
          score={pontos}
          best={progress.best.eletrons}
          record={recorde}
          onRestart={novoJogo}
        >
          <Note tone="sun">Na placa real, os elétrons não "escolhem" caminho: o campo elétrico da célula e os fios do circuito guiam a corrente até os aparelhos. Um curto-circuito acontece quando a corrente encontra um caminho errado, sem passar pelo aparelho — e isso é perigoso!</Note>
        </EndScreen>
      </GameShell>
    )
  }

  return (
    <GameShell
      kicker="Game 1"
      title="Caça aos Elétrons"
      right={
        <div className="flex gap-2">
          <ScorePill label="Fase" value={`${fase + 1}/${FASES.length}`} />
          <ScorePill label="Pontos" value={pontos} />
          <ScorePill
            label="Vidas"
            value={
              <span className="flex gap-0.5">
                {Array.from({ length: VIDAS }).map((_, i) => (
                  <Heart key={i} className={`h-5 w-5 ${i < vidas ? 'fill-danger text-danger' : 'text-white/20'}`} />
                ))}
              </span>
            }
          />
        </div>
      }
    >
      {estado === 'inicio' ? (
        <div className="glass mx-auto max-w-2xl rounded-3xl p-6 text-center md:p-10">
          <div className="text-6xl">⚡</div>
          <h2 className="mt-3 font-display text-3xl font-bold">Ajude o elétron a chegar à lâmpada!</h2>
          <p className="mt-3 text-sky-50/90">A luz do Sol soltou um elétron na placa solar. Guie-o pelos fios do circuito até a lâmpada. Pegue os fótons para ganhar pontos e fuja dos curtos-circuitos e das faíscas.</p>
          <div className="mt-5 grid grid-cols-2 gap-3 text-left text-sm sm:grid-cols-4">
            <Legenda s="☀" t="Placa (início)" />
            <Legenda s="💡" t="Lâmpada (chegada)" />
            <Legenda s="✦" t="Fóton: +10" />
            <Legenda s="⚡" t="Curto: perde vida" />
          </div>
          <p className="mt-4 text-sm text-sky-100/70">Use as setas do teclado, deslize o dedo no tabuleiro ou toque nos botões.</p>
          <Button size="lg" className="mt-6" onClick={novoJogo}>
            <Play className="h-6 w-6" /> Começar
          </Button>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1fr_auto]">
          <div>
            <Note tone="sun">
              <b>{F.nome}.</b> {F.dica}
            </Note>
            <div
              className="relative mx-auto mt-4 w-full max-w-[640px] touch-none select-none"
              onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
              onTouchEnd={(e) => {
                if (!touch.current) return
                const dx = e.changedTouches[0].clientX - touch.current.x
                const dy = e.changedTouches[0].clientY - touch.current.y
                touch.current = null
                if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return
                if (Math.abs(dx) > Math.abs(dy)) mover(0, dx > 0 ? 1 : -1)
                else mover(dy > 0 ? 1 : -1, 0)
              }}
            >
              <div className="grid gap-[3px] rounded-2xl border border-sky-300/20 bg-space-950 p-2" style={{ gridTemplateColumns: `repeat(${mapa[0].length},1fr)` }}>
                {mapa.flatMap((row, r) =>
                  [...row].map((ch, c) => {
                    const parede = ch === '#'
                    const isPos = pos[0] === r && pos[1] === c
                    const inimigo = inimigos.some(([ir, ic]) => ir === r && ic === c)
                    const adj = Math.abs(pos[0] - r) + Math.abs(pos[1] - c) === 1 && !parede
                    return (
                      <button
                        key={`${r}-${c}`}
                        type="button"
                        tabIndex={-1}
                        onClick={() => adj && mover(r - pos[0], c - pos[1])}
                        className={`relative flex aspect-square items-center justify-center rounded-md text-lg sm:text-2xl ${parede ? 'bg-[#1a2140]' : 'bg-[#0e2a1e] shadow-[inset_0_0_0_1px_rgba(255,166,0,.25)]'} ${adj ? 'cursor-pointer ring-1 ring-sky-300/40' : 'cursor-default'}`}
                        aria-label={parede ? 'isolante' : `caminho ${r},${c}`}
                      >
                        {ch === 'S' && <span>☀</span>}
                        {ch === 'L' && <span style={{ filter: isPos ? 'drop-shadow(0 0 12px #ffe680)' : 'grayscale(.7)' }}>💡</span>}
                        {ch === 'X' && <span className="animate-pulse-glow">⚡</span>}
                        {fotons.has(`${r},${c}`) && <motion.span animate={{ scale: [1, 1.25, 1] }} transition={{ repeat: Infinity, duration: 1.2 }} className="text-sun-300">✦</motion.span>}
                        {inimigo && <span className="absolute inset-0 flex items-center justify-center">🔥</span>}
                        {isPos && (
                          <motion.span layoutId="eletron" className="absolute inset-[12%] flex items-center justify-center rounded-full bg-gradient-to-br from-sky-300 to-sky-500 font-display text-xs font-bold text-space-950 shadow-[0_0_14px_#3fb0ff] sm:text-base" transition={{ type: 'spring', stiffness: 500, damping: 35 }}>
                            e⁻
                          </motion.span>
                        )}
                      </button>
                    )
                  }),
                )}
              </div>
              <AnimatePresence>
                {flash && (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="absolute inset-x-4 top-1/2 -translate-y-1/2 rounded-2xl bg-danger/90 p-4 text-center font-display text-lg font-bold text-white">
                    {flash}
                  </motion.div>
                )}
                {estado === 'fase-ok' && (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl bg-space-950/90 p-4 text-center">
                    <div className="text-6xl">💡</div>
                    <div className="font-display text-3xl font-bold text-sun-300">Lâmpada acesa!</div>
                    <div className="text-sky-100">+{bonus} pontos (100 da fase + bônus de tempo)</div>
                    <Button size="lg" onClick={proxima}>
                      {fase + 1 < FASES.length ? 'Próxima fase' : 'Ver resultado'} <ArrowRight className="h-5 w-5" />
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center gap-2">
            <div className="text-xs uppercase tracking-widest text-sky-300">Controles</div>
            <div className="grid grid-cols-3 gap-2">
              <span />
              <Pad onClick={() => mover(-1, 0)} label="Cima">
                <ArrowUp className="h-7 w-7" />
              </Pad>
              <span />
              <Pad onClick={() => mover(0, -1)} label="Esquerda">
                <ArrowLeft className="h-7 w-7" />
              </Pad>
              <Pad onClick={() => mover(1, 0)} label="Baixo">
                <ArrowDown className="h-7 w-7" />
              </Pad>
              <Pad onClick={() => mover(0, 1)} label="Direita">
                <ArrowRight className="h-7 w-7" />
              </Pad>
            </div>
          </div>
        </div>
      )}
    </GameShell>
  )
}

function Pad({ children, onClick, label }: { children: ReactNode; onClick: () => void; label: string }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className="glass flex h-16 w-16 cursor-pointer items-center justify-center rounded-2xl text-sun-200 active:scale-95 active:bg-sun-400/20">
      {children}
    </button>
  )
}

function Legenda({ s, t }: { s: string; t: string }) {
  return (
    <div className="flex items-center gap-2 rounded-xl bg-white/5 p-2">
      <span className="text-2xl">{s}</span>
      <span>{t}</span>
    </div>
  )
}
