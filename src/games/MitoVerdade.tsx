import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Play, XCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { EndScreen, GameShell, ScorePill } from '../components/GameShell'
import { Button } from '../components/ui'
import { MITOS, type Mito } from '../data/games'
import { shuffle } from '../lib/solar'
import { useProgress } from '../lib/storage'

const RODADA = 10

export default function MitoVerdade() {
  const { progress, saveScore } = useProgress()
  const [lista, setLista] = useState<Mito[]>([])
  const [i, setI] = useState(0)
  const [resp, setResp] = useState<boolean | null>(null)
  const [acertos, setAcertos] = useState(0)
  const [seq, setSeq] = useState(0)
  const [pontos, setPontos] = useState(0)
  const [fim, setFim] = useState(false)
  const [recorde, setRecorde] = useState(false)

  const iniciar = () => {
    setLista(shuffle(MITOS).slice(0, RODADA))
    setI(0)
    setResp(null)
    setAcertos(0)
    setSeq(0)
    setPontos(0)
    setFim(false)
    setRecorde(false)
  }

  useEffect(() => {
    if (fim) setRecorde(saveScore('mito', pontos))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fim])

  const atual = lista[i]
  const responder = (v: boolean) => {
    if (resp !== null || !atual) return
    setResp(v)
    if (v === atual.verdade) {
      setAcertos((a) => a + 1)
      setPontos((p) => p + 10 + seq * 2)
      setSeq((s) => s + 1)
    } else setSeq(0)
  }
  const proxima = () => {
    if (i + 1 >= lista.length) setFim(true)
    else {
      setI(i + 1)
      setResp(null)
    }
  }

  if (fim) {
    return (
      <GameShell kicker="Game 2" title="Mito ou Verdade?">
        <EndScreen
          emoji={acertos >= 8 ? '🌟' : acertos >= 5 ? '👏' : '📚'}
          title={`${acertos} de ${lista.length} acertos`}
          subtitle={acertos >= 8 ? 'Caçador de mitos oficial!' : acertos >= 5 ? 'Muito bem! Você já separa fatos de mitos.' : 'Os módulos têm todas as respostas. Tente de novo!'}
          score={pontos}
          best={progress.best.mito}
          record={recorde}
          onRestart={iniciar}
        />
      </GameShell>
    )
  }

  if (!atual) {
    return (
      <GameShell kicker="Game 2" title="Mito ou Verdade?">
        <div className="glass mx-auto max-w-2xl rounded-3xl p-6 text-center md:p-10">
          <div className="text-6xl">🤔</div>
          <h2 className="mt-3 font-display text-3xl font-bold">Mito ou verdade?</h2>
          <p className="mt-3 text-sky-50/90">Leia cada afirmação sobre energia solar e decida: é MITO ou VERDADE? Depois de cada resposta, você descobre o porquê. Acertos seguidos valem bônus!</p>
          <Button size="lg" className="mt-6" onClick={iniciar}>
            <Play className="h-6 w-6" /> Começar ({RODADA} afirmações)
          </Button>
        </div>
      </GameShell>
    )
  }

  const certo = resp !== null && resp === atual.verdade
  return (
    <GameShell
      kicker="Game 2"
      title="Mito ou Verdade?"
      right={
        <div className="flex gap-2">
          <ScorePill label="Afirmação" value={`${i + 1}/${lista.length}`} />
          <ScorePill label="Pontos" value={pontos} />
          <ScorePill label="Sequência" value={`🔥 ${seq}`} />
        </div>
      }
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-4 h-2 overflow-hidden rounded-full bg-white/10">
          <motion.div className="h-full bg-gradient-to-r from-sun-300 to-flare-500" animate={{ width: `${((i + (resp !== null ? 1 : 0)) / lista.length) * 100}%` }} />
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, rotateY: -20, y: 20 }} animate={{ opacity: 1, rotateY: 0, y: 0 }} exit={{ opacity: 0, x: -40 }} className="glass glow-sun rounded-3xl p-6 text-center md:p-10">
            <div className="text-xs font-bold uppercase tracking-[0.3em] text-sun-400">Afirmação</div>
            <p className="mt-3 font-display text-2xl font-bold leading-snug md:text-4xl">“{atual.frase}”</p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <BigChoice label="MITO" emoji="❌" onClick={() => responder(false)} state={resp === null ? 'idle' : !atual.verdade ? 'right' : resp === false ? 'wrong' : 'dim'} />
              <BigChoice label="VERDADE" emoji="✅" onClick={() => responder(true)} state={resp === null ? 'idle' : atual.verdade ? 'right' : resp === true ? 'wrong' : 'dim'} />
            </div>
            <AnimatePresence>
              {resp !== null && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`mt-6 rounded-2xl border p-4 text-left ${certo ? 'border-leaf-400/60 bg-leaf-400/10' : 'border-danger/60 bg-danger/10'}`}>
                  <div className="flex items-center gap-2 font-display text-lg font-bold">
                    {certo ? <CheckCircle2 className="h-6 w-6 text-leaf-400" /> : <XCircle className="h-6 w-6 text-danger" />}
                    {certo ? 'Acertou!' : 'Não foi dessa vez.'} É {atual.verdade ? 'VERDADE' : 'MITO'}.
                  </div>
                  <p className="mt-2 text-sky-50/90">{atual.porque}</p>
                  <div className="mt-4 flex justify-end">
                    <Button onClick={proxima}>
                      {i + 1 >= lista.length ? 'Ver resultado' : 'Próxima'} <ArrowRight className="h-5 w-5" />
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>
    </GameShell>
  )
}

function BigChoice({ label, emoji, onClick, state }: { label: string; emoji: string; onClick: () => void; state: 'idle' | 'right' | 'wrong' | 'dim' }) {
  const styles = {
    idle: 'border-white/20 bg-white/5 hover:border-sun-300 hover:bg-sun-400/10',
    right: 'border-leaf-400 bg-leaf-400/20',
    wrong: 'border-danger bg-danger/20',
    dim: 'border-white/10 bg-white/5 opacity-40',
  }
  return (
    <motion.button type="button" whileTap={{ scale: 0.95 }} onClick={onClick} disabled={state !== 'idle'} className={`flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-3xl border-2 font-display text-2xl font-bold transition disabled:cursor-default md:text-3xl ${styles[state]}`}>
      <span className="text-4xl">{emoji}</span>
      {label}
    </motion.button>
  )
}
