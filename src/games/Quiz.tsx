import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Play, Timer, XCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { EndScreen, GameShell, ScorePill } from '../components/GameShell'
import { Button, Chip } from '../components/ui'
import { MODULOS } from '../data/content'
import { NIVEIS, nivelPor, PERGUNTAS, type Pergunta } from '../data/games'
import { shuffle } from '../lib/solar'
import { useProgress } from '../lib/storage'

const N = 15
const TEMPO = 20

type Q = Pergunta & { ordem: number[] }

export default function Quiz() {
  const { progress, saveScore } = useProgress()
  const [qs, setQs] = useState<Q[]>([])
  const [i, setI] = useState(0)
  const [escolha, setEscolha] = useState<number | null>(null)
  const [acertos, setAcertos] = useState(0)
  const [pontos, setPontos] = useState(0)
  const [cronometro, setCronometro] = useState(true)
  const [resta, setResta] = useState(TEMPO)
  const [fim, setFim] = useState(false)
  const [recorde, setRecorde] = useState(false)
  const [erros, setErros] = useState<Q[]>([])

  const iniciar = () => {
    setQs(shuffle(PERGUNTAS).slice(0, N).map((p) => ({ ...p, ordem: shuffle([0, 1, 2, 3]) })))
    setI(0)
    setEscolha(null)
    setAcertos(0)
    setPontos(0)
    setResta(TEMPO)
    setFim(false)
    setRecorde(false)
    setErros([])
  }

  const q = qs[i]

  // cronômetro opcional
  useEffect(() => {
    if (!q || !cronometro || escolha !== null || fim) return
    if (resta <= 0) {
      setEscolha(-1) // tempo esgotado
      setErros((e) => [...e, q])
      return
    }
    const id = setTimeout(() => setResta((r) => r - 1), 1000)
    return () => clearTimeout(id)
  }, [q, cronometro, escolha, resta, fim])

  useEffect(() => {
    if (fim) setRecorde(saveScore('quiz', pontos))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fim])

  const responder = (op: number) => {
    if (escolha !== null || !q) return
    setEscolha(op)
    if (op === q.certa) {
      setAcertos((a) => a + 1)
      setPontos((p) => p + 10 + (cronometro ? Math.ceil(resta / 2) : 0))
    } else setErros((e) => [...e, q])
  }

  const proxima = () => {
    if (i + 1 >= qs.length) setFim(true)
    else {
      setI(i + 1)
      setEscolha(null)
      setResta(TEMPO)
    }
  }

  if (fim) {
    const pct = Math.round((acertos / qs.length) * 100)
    const nivel = nivelPor(pct)
    return (
      <GameShell kicker="Game 4" title="Quiz EXPOCEFMA">
        <EndScreen emoji={nivel.emoji} title={nivel.nome} subtitle={`${acertos} de ${qs.length} acertos (${pct}%). ${nivel.msg}`} score={pontos} best={progress.best.quiz} record={recorde} onRestart={iniciar}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[...NIVEIS].reverse().map((n) => (
                <div key={n.nome} className={`rounded-2xl border p-3 text-center ${n.nome === nivel.nome ? 'border-sun-300 bg-sun-400/15' : 'border-white/10 bg-white/5 opacity-60'}`}>
                  <div className="text-2xl">{n.emoji}</div>
                  <div className="font-display text-sm font-bold">{n.nome}</div>
                  <div className="text-xs text-sky-100/70">a partir de {n.min}%</div>
                </div>
              ))}
            </div>
            {erros.length > 0 && (
              <div className="rounded-2xl bg-white/5 p-4">
                <div className="mb-2 font-display font-bold">Para revisar:</div>
                <ul className="space-y-2 text-sm">
                  {erros.map((e) => (
                    <li key={e.q}>
                      <b>{e.q}</b> — {e.opcoes[e.certa]}. <span className="text-sky-100/70">(Módulo {e.modulo})</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </EndScreen>
      </GameShell>
    )
  }

  if (!q) {
    return (
      <GameShell kicker="Game 4" title="Quiz EXPOCEFMA">
        <div className="glass mx-auto max-w-2xl rounded-3xl p-6 text-center md:p-10">
          <div className="text-6xl">🧠</div>
          <h2 className="mt-3 font-display text-3xl font-bold">Quiz EXPOCEFMA</h2>
          <p className="mt-3 text-sky-50/90">{N} perguntas sorteadas sobre os quatro módulos, com quatro alternativas cada. Responda rápido para ganhar bônus!</p>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[...NIVEIS].reverse().map((n) => (
              <div key={n.nome} className="rounded-2xl bg-white/5 p-3">
                <div className="text-2xl">{n.emoji}</div>
                <div className="font-display text-sm font-bold">{n.nome}</div>
              </div>
            ))}
          </div>
          <div className="mt-5 flex justify-center gap-2">
            <Chip active={cronometro} onClick={() => setCronometro(true)}>
              <Timer className="mr-1 inline h-4 w-4" /> Com cronômetro ({TEMPO}s)
            </Chip>
            <Chip active={!cronometro} onClick={() => setCronometro(false)}>
              Sem cronômetro
            </Chip>
          </div>
          <Button size="lg" className="mt-6" onClick={iniciar}>
            <Play className="h-6 w-6" /> Começar
          </Button>
        </div>
      </GameShell>
    )
  }

  const mod = MODULOS.find((m) => m.n === q.modulo)!
  return (
    <GameShell
      kicker="Game 4"
      title="Quiz EXPOCEFMA"
      right={
        <div className="flex gap-2">
          <ScorePill label="Pergunta" value={`${i + 1}/${qs.length}`} />
          <ScorePill label="Pontos" value={pontos} />
          {cronometro && <ScorePill label="Tempo" value={<span className={resta <= 5 ? 'text-danger' : ''}>{resta}s</span>} />}
        </div>
      }
    >
      <div className="mx-auto max-w-3xl">
        {cronometro && (
          <div className="mb-4 h-2 overflow-hidden rounded-full bg-white/10">
            <motion.div className={`h-full ${resta <= 5 ? 'bg-danger' : 'bg-gradient-to-r from-sky-300 to-sky-500'}`} animate={{ width: `${(resta / TEMPO) * 100}%` }} transition={{ ease: 'linear', duration: 1 }} />
          </div>
        )}
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -30 }} className="glass rounded-3xl p-6 md:p-8">
            <div className="text-xs font-bold uppercase tracking-[0.25em] text-sun-400">
              Módulo {mod.n} · {mod.curto}
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">{q.q}</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {q.ordem.map((op, k) => {
                const isCerta = op === q.certa
                const st = escolha === null ? 'idle' : isCerta ? 'right' : op === escolha ? 'wrong' : 'dim'
                const styles = {
                  idle: 'border-white/15 bg-white/5 hover:border-sun-300 hover:bg-sun-400/10',
                  right: 'border-leaf-400 bg-leaf-400/20',
                  wrong: 'border-danger bg-danger/20',
                  dim: 'border-white/10 bg-white/5 opacity-40',
                }
                return (
                  <motion.button key={op} type="button" whileTap={{ scale: 0.97 }} disabled={escolha !== null} onClick={() => responder(op)} className={`flex min-h-16 cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-base font-semibold transition disabled:cursor-default md:text-lg ${styles[st]}`}>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 font-display">{'ABCD'[k]}</span>
                    {q.opcoes[op]}
                  </motion.button>
                )
              })}
            </div>
            <AnimatePresence>
              {escolha !== null && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`mt-5 rounded-2xl border p-4 ${escolha === q.certa ? 'border-leaf-400/60 bg-leaf-400/10' : 'border-danger/50 bg-danger/10'}`}>
                  <div className="flex items-center gap-2 font-display text-lg font-bold">
                    {escolha === q.certa ? <CheckCircle2 className="h-6 w-6 text-leaf-400" /> : <XCircle className="h-6 w-6 text-danger" />}
                    {escolha === q.certa ? 'Correto!' : escolha === -1 ? 'O tempo acabou!' : 'Resposta incorreta.'}
                  </div>
                  <p className="mt-1 text-sky-50/90">{q.explica}</p>
                  <div className="mt-3 flex justify-end">
                    <Button onClick={proxima}>
                      {i + 1 >= qs.length ? 'Ver resultado' : 'Próxima'} <ArrowRight className="h-5 w-5" />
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
