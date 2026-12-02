import { motion } from 'framer-motion'
import { Gamepad2, HardHat, HelpCircle, Medal, Scale, Zap } from 'lucide-react'
import { Page, PageHeader } from '../components/ui'
import { VoceSabia } from '../components/VoceSabia'
import { navigate } from '../lib/router'
import { useProgress } from '../lib/storage'

export const JOGOS = [
  { id: 'eletrons', rota: '/jogos/eletrons', t: 'Caça aos Elétrons', d: 'Guie o elétron pelo circuito da placa solar até acender a lâmpada. Desvie dos curtos-circuitos!', icon: Zap, cor: 'from-sky-300 to-sky-500' },
  { id: 'mito', rota: '/jogos/mito-ou-verdade', t: 'Mito ou Verdade?', d: 'Será que a placa solar funciona à noite? Descubra o que é fato e o que é mito.', icon: Scale, cor: 'from-sun-300 to-flare-500' },
  { id: 'engenheiro', rota: '/jogos/engenheiro', t: 'Desafio do Engenheiro Solar', d: 'Monte o sistema solar certo para cada tipo de casa e abrigo.', icon: HardHat, cor: 'from-leaf-300 to-leaf-500' },
  { id: 'quiz', rota: '/jogos/quiz', t: 'Quiz EXPOCEFMA', d: '15 perguntas sorteadas sobre os quatro módulos. Chegue a Mestre da Energia!', icon: HelpCircle, cor: 'from-flare-400 to-danger' },
]

export default function Jogos() {
  const { progress } = useProgress()
  return (
    <Page>
      <PageHeader kicker="Games educativos" title="Aprender jogando" subtitle="Quatro jogos para testar tudo o que você descobriu sobre energia solar." icon={<Gamepad2 className="h-8 w-8" />} />
      <div className="grid gap-4 md:grid-cols-2">
        {JOGOS.map((j, i) => (
          <motion.button
            key={j.id}
            type="button"
            onClick={() => navigate(j.rota)}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            className="glass group relative flex cursor-pointer flex-col gap-4 overflow-hidden rounded-3xl p-6 text-left"
          >
            <div className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${j.cor} opacity-20 blur-2xl transition group-hover:opacity-40`} />
            <div className="flex items-center gap-4">
              <span className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${j.cor} text-space-950`}>
                <j.icon className="h-8 w-8" />
              </span>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-sky-300">Game {i + 1}</div>
                <div className="font-display text-2xl font-bold">{j.t}</div>
              </div>
            </div>
            <p className="text-sky-100/80">{j.d}</p>
            <div className="flex items-center justify-between">
              <span className="font-display font-semibold text-sun-300">Jogar →</span>
              {progress.best[j.id] !== undefined && (
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-sm">
                  <Medal className="h-4 w-4 text-sun-300" /> Recorde: {progress.best[j.id]}
                </span>
              )}
            </div>
          </motion.button>
        ))}
      </div>
      <div className="mt-6">
        <VoceSabia start={3} />
      </div>
    </Page>
  )
}
