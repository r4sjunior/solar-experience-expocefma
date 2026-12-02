import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, ArrowRight, CheckCircle2, ClipboardCheck, Play, XCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { EndScreen, GameShell, ScorePill } from '../components/GameShell'
import { Button, Note, SimBadge, Slider } from '../components/ui'
import { FATOR_PERDAS, fmtWh, HSP_EXEMPLO, PAINEL_W, paineisNecessarios } from '../lib/solar'
import { useProgress } from '../lib/storage'

type CompId = 'paineis' | 'inversor' | 'bateria' | 'controlador' | 'equipamentos' | 'medidor' | 'termico' | 'diesel'

const COMPS: { id: CompId; nome: string; emoji: string; desc: string }[] = [
  { id: 'paineis', nome: 'Painéis solares', emoji: '🔆', desc: 'Transformam luz em eletricidade (CC).' },
  { id: 'inversor', nome: 'Inversor', emoji: '🔁', desc: 'Converte CC em CA.' },
  { id: 'bateria', nome: 'Bateria', emoji: '🔋', desc: 'Guarda energia para depois.' },
  { id: 'controlador', nome: 'Controlador de carga', emoji: '🎛️', desc: 'Protege a bateria.' },
  { id: 'equipamentos', nome: 'Equipamentos elétricos', emoji: '💡', desc: 'Usam a energia.' },
  { id: 'medidor', nome: 'Medidor bidirecional', emoji: '📟', desc: 'Mede a energia que entra e sai da rede.' },
  { id: 'termico', nome: 'Aquecedor solar térmico', emoji: '♨️', desc: 'Usa o calor do Sol para aquecer água.' },
  { id: 'diesel', nome: 'Gerador a diesel', emoji: '🛢️', desc: 'Gera energia queimando combustível.' },
]

type Regra = 'obrigatorio' | 'opcional' | 'desnecessario' | 'errado'
type Cenario = {
  titulo: string
  emoji: string
  historia: string
  whDia: number
  regras: Record<CompId, { r: Regra; porque: string }>
}

const CENARIOS: Cenario[] = [
  {
    titulo: 'Casa na cidade, ligada à rede elétrica',
    emoji: '🏙️',
    historia: 'A família quer gerar a própria energia durante o dia. À noite, a casa continua usando a rede elétrica. A sobra do dia vira créditos na conta.',
    whDia: 6000,
    regras: {
      paineis: { r: 'obrigatorio', porque: 'Sem painéis não há geração solar.' },
      inversor: { r: 'obrigatorio', porque: 'A casa e a rede usam corrente alternada. O inversor converte a CC dos painéis.' },
      equipamentos: { r: 'obrigatorio', porque: 'São eles que usam a energia gerada.' },
      medidor: { r: 'opcional', porque: 'A distribuidora instala o medidor bidirecional para registrar a energia enviada à rede.' },
      bateria: { r: 'opcional', porque: 'Em casas ligadas à rede, a bateria é opcional: à noite a energia vem da rede.' },
      controlador: { r: 'desnecessario', porque: 'O controlador de carga serve para proteger baterias. Num sistema sem bateria ele não tem função.' },
      termico: { r: 'errado', porque: 'O aquecedor solar térmico aquece água, mas não gera eletricidade. É outra tecnologia!' },
      diesel: { r: 'errado', porque: 'Gerador a diesel queima combustível fóssil. Não faz parte de um sistema solar.' },
    },
  },
  {
    titulo: 'Sítio isolado, sem rede elétrica',
    emoji: '🌄',
    historia: 'A rede elétrica não chega até o sítio. A energia solar precisa funcionar sozinha, de dia e de noite, para geladeira, TV e lâmpadas comuns de tomada.',
    whDia: 3000,
    regras: {
      paineis: { r: 'obrigatorio', porque: 'Sem painéis não há geração.' },
      bateria: { r: 'obrigatorio', porque: 'Sem rede, só a bateria garante energia à noite.' },
      controlador: { r: 'obrigatorio', porque: 'Protege a bateria contra carga e descarga excessivas.' },
      inversor: { r: 'obrigatorio', porque: 'Geladeira, TV e lâmpadas de tomada usam corrente alternada.' },
      equipamentos: { r: 'obrigatorio', porque: 'São eles que usam a energia.' },
      medidor: { r: 'desnecessario', porque: 'Sem ligação com a rede, não há energia para medir entrando e saindo.' },
      termico: { r: 'errado', porque: 'Aquecedor térmico não gera eletricidade.' },
      diesel: { r: 'errado', porque: 'O desafio é montar um sistema solar, sem queimar combustível fóssil.' },
    },
  },
  {
    titulo: 'Abrigo de emergência com aparelhos de 12 V e USB',
    emoji: '⛺',
    historia: 'Depois de uma enchente, um abrigo precisa de lâmpadas de LED de 12 V e de carregadores USB para celulares, inclusive à noite.',
    whDia: 400,
    regras: {
      paineis: { r: 'obrigatorio', porque: 'Sem painéis não há geração.' },
      bateria: { r: 'obrigatorio', porque: 'A iluminação é usada principalmente à noite, quando o painel não gera.' },
      controlador: { r: 'obrigatorio', porque: 'Protege a bateria e normalmente já oferece saídas de 12 V e USB.' },
      equipamentos: { r: 'obrigatorio', porque: 'Lâmpadas e carregadores são o objetivo do sistema.' },
      inversor: { r: 'desnecessario', porque: 'Aparelhos de 12 V e USB funcionam em corrente contínua. Sem inversor, o sistema fica mais simples e perde menos energia.' },
      medidor: { r: 'desnecessario', porque: 'O abrigo não está ligado à rede.' },
      termico: { r: 'errado', porque: 'Aquecedor térmico não gera eletricidade.' },
      diesel: { r: 'errado', porque: 'O desafio é montar um sistema solar.' },
    },
  },
]

type Resultado = { erros: { comp: string; msg: string; tipo: 'falta' | 'sobra' | 'errado' | 'qtd' }[]; acertos: string[]; pontos: number }

function avaliar(c: Cenario, sel: Set<CompId>, n: number): Resultado {
  const erros: Resultado['erros'] = []
  const acertos: string[] = []
  for (const comp of COMPS) {
    const { r, porque } = c.regras[comp.id]
    const tem = sel.has(comp.id)
    if (r === 'obrigatorio' && !tem) erros.push({ comp: comp.nome, msg: porque, tipo: 'falta' })
    else if (r === 'obrigatorio') acertos.push(`${comp.nome}: ${porque}`)
    else if (r === 'errado' && tem) erros.push({ comp: comp.nome, msg: porque, tipo: 'errado' })
    else if (r === 'desnecessario' && tem && !(comp.id === 'controlador' && sel.has('bateria'))) erros.push({ comp: comp.nome, msg: porque, tipo: 'sobra' })
    else if (r === 'opcional' && tem) acertos.push(`${comp.nome} (opcional): ${porque}`)
  }
  const req = paineisNecessarios(c.whDia)
  if (sel.has('paineis')) {
    if (n < req) erros.push({ comp: 'Quantidade de painéis', msg: `Com ${n} painel(is) a geração não cobre o consumo de ${fmtWh(c.whDia)}/dia. Seriam necessários ao menos ${req} no exemplo.`, tipo: 'qtd' })
    else if (n > req + 2) erros.push({ comp: 'Quantidade de painéis', msg: `${n} painéis é muito mais do que o necessário (${req}). Seria gastar dinheiro à toa.`, tipo: 'qtd' })
    else acertos.push(`Quantidade de painéis: ${n} atende o consumo (mínimo ${req} no exemplo).`)
  }
  return { erros, acertos, pontos: Math.max(0, 100 - erros.length * 20) }
}

export default function Engenheiro() {
  const { progress, saveScore } = useProgress()
  const [idx, setIdx] = useState(-1)
  const [sel, setSel] = useState<Set<CompId>>(new Set())
  const [n, setN] = useState(1)
  const [res, setRes] = useState<Resultado | null>(null)
  const [total, setTotal] = useState(0)
  const [tentativas, setTentativas] = useState(0)
  const [fim, setFim] = useState(false)
  const [recorde, setRecorde] = useState(false)

  useEffect(() => {
    if (fim) setRecorde(saveScore('engenheiro', total))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fim])

  const iniciar = () => {
    setIdx(0)
    setSel(new Set())
    setN(1)
    setRes(null)
    setTotal(0)
    setTentativas(0)
    setFim(false)
  }

  const toggle = (id: CompId) => {
    if (res && res.erros.length === 0) return
    const s = new Set(sel)
    if (s.has(id)) s.delete(id)
    else s.add(id)
    setSel(s)
    setRes(null)
  }

  const verificar = () => {
    const r = avaliar(CENARIOS[idx], sel, n)
    // cada nova tentativa no mesmo cenário vale um pouco menos
    const pts = Math.max(0, r.pontos - tentativas * 10)
    setRes({ ...r, pontos: pts })
    setTentativas(tentativas + 1)
    if (r.erros.length === 0) setTotal((t) => t + pts)
  }

  const proximo = () => {
    if (idx + 1 >= CENARIOS.length) setFim(true)
    else {
      setIdx(idx + 1)
      setSel(new Set())
      setN(1)
      setRes(null)
      setTentativas(0)
    }
  }

  if (fim) {
    return (
      <GameShell kicker="Game 3" title="Desafio do Engenheiro Solar">
        <EndScreen emoji="👷" title="Engenheiro(a) Solar aprovado(a)!" subtitle="Você montou sistemas para a cidade, para o campo e para uma emergência." score={total} best={progress.best.engenheiro} record={recorde} onRestart={iniciar}>
          <Note>Resumo: ligado à rede → painéis + inversor. Isolado → painéis + controlador + bateria + inversor. Só aparelhos de 12 V/USB → dá para dispensar o inversor.</Note>
        </EndScreen>
      </GameShell>
    )
  }

  if (idx < 0) {
    return (
      <GameShell kicker="Game 3" title="Desafio do Engenheiro Solar">
        <div className="glass mx-auto max-w-2xl rounded-3xl p-6 text-center md:p-10">
          <div className="text-6xl">👷</div>
          <h2 className="mt-3 font-display text-3xl font-bold">Monte o sistema solar certo!</h2>
          <p className="mt-3 text-sky-50/90">São 3 clientes com necessidades diferentes. Escolha os componentes, defina quantos painéis e clique em “Verificar projeto”. Cuidado: alguns itens são pegadinhas!</p>
          <Button size="lg" className="mt-6" onClick={iniciar}>
            <Play className="h-6 w-6" /> Começar
          </Button>
        </div>
      </GameShell>
    )
  }

  const c = CENARIOS[idx]
  const ok = res && res.erros.length === 0
  const geracao = n * PAINEL_W * HSP_EXEMPLO * FATOR_PERDAS
  return (
    <GameShell
      kicker="Game 3"
      title="Desafio do Engenheiro Solar"
      right={
        <div className="flex gap-2">
          <ScorePill label="Cliente" value={`${idx + 1}/${CENARIOS.length}`} />
          <ScorePill label="Pontos" value={total} />
        </div>
      }
    >
      <AnimatePresence mode="wait">
        <motion.div key={idx} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-4">
            <div className="glass rounded-3xl p-5">
              <div className="text-5xl">{c.emoji}</div>
              <h2 className="mt-2 font-display text-2xl font-bold">{c.titulo}</h2>
              <p className="mt-2 text-sky-50/90">{c.historia}</p>
              <div className="mt-3 inline-flex rounded-xl bg-sun-400/15 px-3 py-1.5 font-semibold text-sun-200">Consumo: {fmtWh(c.whDia)} por dia</div>
            </div>
            <div className="glass rounded-3xl p-5">
              <Slider label="Quantidade de painéis de 400 W" value={n} min={1} max={10} onChange={(v) => { setN(v); if (!ok) setRes(null) }} format={(v) => `${v}`} />
              <div className="mt-3 text-sm text-sky-100/80">
                Geração estimada: <b className="text-sun-300">{fmtWh(geracao)}/dia</b> {geracao >= c.whDia ? '✅ cobre o consumo' : '⚠️ abaixo do consumo'}
              </div>
              <div className="mt-3">
                <SimBadge text={`Exemplo educativo: cada painel gera ≈ ${fmtWh(PAINEL_W * HSP_EXEMPLO * FATOR_PERDAS)}/dia (${HSP_EXEMPLO} h de sol pleno, 20% de perdas).`} />
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {COMPS.map((k) => {
                const on = sel.has(k.id)
                return (
                  <motion.button key={k.id} type="button" whileTap={{ scale: 0.95 }} onClick={() => toggle(k.id)} aria-pressed={on} className={`flex min-h-32 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-2 p-2 text-center transition ${on ? 'border-sun-300 bg-sun-400/15' : 'border-white/10 bg-white/5 hover:border-sky-300/40'}`}>
                    <span className="text-3xl">{k.emoji}</span>
                    <span className="font-display text-sm font-bold leading-tight">{k.nome}</span>
                    <span className="text-[11px] leading-tight text-sky-100/70">{k.desc}</span>
                  </motion.button>
                )
              })}
            </div>
            {!ok && (
              <Button size="lg" className="w-full" onClick={verificar} disabled={sel.size === 0}>
                <ClipboardCheck className="h-6 w-6" /> Verificar projeto
              </Button>
            )}
            <AnimatePresence>
              {res && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`rounded-3xl border p-5 ${ok ? 'border-leaf-400/60 bg-leaf-400/10' : 'border-danger/50 bg-danger/10'}`}>
                  <div className="flex items-center gap-2 font-display text-xl font-bold">
                    {ok ? <CheckCircle2 className="h-7 w-7 text-leaf-400" /> : <AlertTriangle className="h-7 w-7 text-sun-300" />}
                    {ok ? `Projeto aprovado! +${res.pontos} pontos` : `${res.erros.length} problema(s) no projeto`}
                  </div>
                  <ul className="mt-3 space-y-2">
                    {res.erros.map((e) => (
                      <li key={e.comp} className="flex items-start gap-2">
                        <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-danger" />
                        <span>
                          <b>{e.tipo === 'falta' ? `Faltou: ${e.comp}.` : e.tipo === 'sobra' ? `Não precisa: ${e.comp}.` : e.tipo === 'errado' ? `Item errado: ${e.comp}.` : `${e.comp}.`}</b> {e.msg}
                        </span>
                      </li>
                    ))}
                    {ok &&
                      res.acertos.map((a) => (
                        <li key={a} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf-400" /> {a}
                        </li>
                      ))}
                  </ul>
                  {ok ? (
                    <div className="mt-4 flex justify-end">
                      <Button onClick={proximo}>
                        {idx + 1 >= CENARIOS.length ? 'Ver resultado' : 'Próximo cliente'} <ArrowRight className="h-5 w-5" />
                      </Button>
                    </div>
                  ) : (
                    <p className="mt-3 text-sm text-sky-100/70">Corrija e verifique de novo.</p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </AnimatePresence>
    </GameShell>
  )
}
