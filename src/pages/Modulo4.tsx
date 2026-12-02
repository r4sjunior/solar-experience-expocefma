import { AnimatePresence, motion } from 'framer-motion'
import { Battery, BatteryCharging, CloudRain, Cpu, HeartPulse, LifeBuoy, Lightbulb, Moon, Plug, Radio, Smartphone, Snowflake, Sun, Tent, Users } from 'lucide-react'
import { useState } from 'react'
import { ModuleNav } from '../components/ModuleNav'
import { Card, Chip, KeyConcept, Note, Page, PageHeader, SectionTitle, SimBadge } from '../components/ui'
import { VoceSabia } from '../components/VoceSabia'
import { fmtN, fmtW, fmtWh } from '../lib/solar'
import { useVisit } from '../lib/storage'

const USOS = [
  { icon: Lightbulb, t: 'Iluminação de abrigos', d: 'Luz à noite traz segurança e organização.' },
  { icon: Smartphone, t: 'Carregar celulares', d: 'Para falar com a família e receber alertas.' },
  { icon: Radio, t: 'Rádios de comunicação', d: 'Para equipes de resgate e avisos da Defesa Civil.' },
  { icon: HeartPulse, t: 'Pequenos equipamentos médicos', d: 'Somente os compatíveis com o sistema e com orientação de profissionais.' },
  { icon: Snowflake, t: 'Conservar medicamentos', d: 'Em refrigeradores apropriados, com energia confiável.' },
  { icon: Users, t: 'Pontos de atendimento', d: 'Apoio a postos comunitários de cadastro e cuidados.' },
]

const COMPONENTES = [
  { n: 1, icon: Sun, t: 'Painel solar portátil', d: 'Capta a luz e gera eletricidade em corrente contínua. Pode ser dobrável e levado na mão.' },
  { n: 2, icon: Cpu, t: 'Controlador de carga', d: 'O "guarda" da bateria: controla a energia que entra e sai para não estragá-la.' },
  { n: 3, icon: Battery, t: 'Bateria', d: 'Guarda a energia do dia para usar à noite ou em dias nublados.' },
  { n: 4, icon: Plug, t: 'Inversor (quando necessário)', d: 'Transforma CC em CA para aparelhos de tomada comum. Lâmpadas de 12 V e carregadores USB dispensam o inversor.' },
  { n: 5, icon: Lightbulb, t: 'Equipamentos elétricos', d: 'Lâmpadas, rádios, carregadores, ventiladores, refrigeradores…' },
]

function AbrigoScene() {
  const [fase, setFase] = useState(0) // 0 enchente, 1..5 componentes instalados
  const [noite, setNoite] = useState(false)
  const ok = fase >= 5
  const luz = ok
  const gerando = fase >= 1 && !noite
  return (
    <Card glow>
      <SectionTitle kicker="Cenário" title="Uma enchente deixa a comunidade sem energia">
        Instale, passo a passo, a estrutura solar no abrigo temporário.
      </SectionTitle>
      <div className="relative overflow-hidden rounded-2xl">
        <svg viewBox="0 0 800 320" className="w-full" role="img" aria-label="Abrigo temporário recebendo energia solar">
          <motion.rect width="800" height="320" animate={{ fill: noite ? '#0a1028' : fase === 0 ? '#5b6378' : '#7cc8ff' }} />
          {!noite && fase > 0 && <circle cx="90" cy="60" r="34" fill="#ffd84a" />}
          {noite && <circle cx="90" cy="60" r="26" fill="#e8edf5" />}
          {fase === 0 &&
            Array.from({ length: 40 }).map((_, i) => (
              <motion.line key={i} x1={(i * 41) % 800} x2={(i * 41) % 800 - 6} stroke="#cfe3ff" strokeWidth="2" animate={{ y1: [-20, 330], y2: [0, 350] }} transition={{ duration: 0.9, repeat: Infinity, delay: (i % 10) * 0.09, ease: 'linear' }} />
            ))}
          {/* água da enchente */}
          <motion.rect x="0" width="800" animate={{ y: fase === 0 ? 255 : 285, height: fase === 0 ? 65 : 35 }} fill="#2f6fb8" opacity=".75" />
          {/* abrigo */}
          <path d="M300 250 L420 120 L540 250 Z" fill="#e85d00" />
          <path d="M420 120 L460 250 L380 250 Z" fill="#a43f00" />
          <rect x="300" y="250" width="240" height="10" fill="#7a4a1c" />
          {/* luz interna */}
          <motion.path d="M420 140 L470 250 L370 250 Z" animate={{ fill: luz ? '#ffe680' : '#1b1d26', opacity: luz ? 0.95 : 0.9 }} />
          {luz && <motion.circle cx="420" cy="200" r="70" fill="#ffe680" opacity=".2" className="animate-pulse-glow" />}
          {/* 1 painel */}
          <AnimatePresence>
            {fase >= 1 && (
              <motion.g initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}>
                <g transform="translate(590 195) rotate(-25)">
                  <rect width="110" height="55" rx="3" fill="#c9d6ea" />
                  {Array.from({ length: 8 }).map((_, k) => (
                    <rect key={k} x={4 + (k % 4) * 26.5} y={4 + Math.floor(k / 4) * 24} width="24" height="22" fill={gerando ? '#1c56b0' : '#123a7a'} />
                  ))}
                </g>
                <rect x="640" y="220" width="5" height="40" fill="#888" />
                {gerando && <path d="M640 245 C 600 270, 570 270, 545 262" stroke="#7cc8ff" strokeWidth="4" fill="none" className="flow-dash" />}
              </motion.g>
            )}
          </AnimatePresence>
          {/* 2 controlador, 3 bateria, 4 inversor */}
          {fase >= 2 && <motion.rect initial={{ scale: 0 }} animate={{ scale: 1 }} x="476" y="214" width="30" height="22" rx="4" fill="#16b866" style={{ originX: '491px', originY: '225px' }} />}
          {fase >= 3 && (
            <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ originX: '475px', originY: '245px' }}>
              <rect x="460" y="236" width="40" height="20" rx="3" fill="#ff9233" />
              <motion.rect x="463" y="239" height="14" fill="#7df0a8" animate={{ width: noite ? 14 : 34 }} />
            </motion.g>
          )}
          {fase >= 4 && <motion.rect initial={{ scale: 0 }} animate={{ scale: 1 }} x="430" y="232" width="26" height="24" rx="4" fill="#3fb0ff" style={{ originX: '443px', originY: '244px' }} />}
          {/* 5 equipamentos */}
          {fase >= 5 && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <text x="385" y="215" fontSize="22">
                💡
              </text>
              <text x="400" y="245" fontSize="18">
                📻
              </text>
              <text x="372" y="245" fontSize="18">
                📱
              </text>
            </motion.g>
          )}
          {/* pessoas */}
          {[250, 270, 560].map((x, i) => (
            <g key={x} opacity={fase === 0 ? 0.6 : 1}>
              <circle cx={x} cy={228 + (i % 2) * 4} r="7" fill="#f1c27d" />
              <rect x={x - 6} y={236 + (i % 2) * 4} width="12" height="22" rx="4" fill={['#3fb0ff', '#ff5470', '#3ddc84'][i]} />
            </g>
          ))}
        </svg>
        <div className="absolute left-3 top-3 rounded-xl bg-space-950/80 px-3 py-1.5 text-sm font-semibold">
          {fase === 0 ? (
            <span className="flex items-center gap-2">
              <CloudRain className="h-4 w-4 text-sky-300" /> Sem energia elétrica
            </span>
          ) : ok ? (
            <span className="flex items-center gap-2 text-leaf-300">
              <BatteryCharging className="h-4 w-4" /> Abrigo com energia {noite ? '(bateria)' : '(Sol + bateria)'}
            </span>
          ) : (
            <span className="text-sun-200">Instalando… {fase}/5</span>
          )}
        </div>
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-5">
        {COMPONENTES.map((c) => (
          <button
            key={c.n}
            type="button"
            onClick={() => setFase(c.n === fase ? c.n - 1 : c.n)}
            className={`cursor-pointer rounded-2xl border p-3 text-left transition ${fase >= c.n ? 'border-leaf-400/60 bg-leaf-400/10' : c.n === fase + 1 ? 'border-sun-300 bg-sun-400/10 animate-pulse-glow' : 'border-white/10 bg-white/5'}`}
          >
            <div className="flex items-center gap-2 font-display text-sm font-bold">
              <c.icon className="h-5 w-5 text-sun-300" /> {c.n}. {c.t}
            </div>
            <div className="mt-1 text-xs text-sky-100/80">{c.d}</div>
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Chip active={!noite} onClick={() => setNoite(false)}>
          <Sun className="mr-1 inline h-4 w-4" /> Dia
        </Chip>
        <Chip active={noite} onClick={() => setNoite(true)}>
          <Moon className="mr-1 inline h-4 w-4" /> Noite
        </Chip>
        <Chip onClick={() => setFase(0)}>Recomeçar o cenário</Chip>
      </div>
      <div className="mt-4">
        {noite ? (
          <Note tone={fase >= 3 ? 'leaf' : 'danger'}>
            {fase >= 3 ? (
              <>
                <b>À noite o painel não gera.</b> Quem mantém as luzes acesas é a bateria, carregada durante o dia.
              </>
            ) : (
              <>
                <b>À noite o painel não gera e ainda não há bateria!</b> Sem armazenamento, o abrigo fica no escuro. Instale a bateria (passo 3).
              </>
            )}
          </Note>
        ) : (
          <Note tone="sun">Toque nos componentes na ordem (1 → 5) para montar o sistema. Depois troque para "Noite" e veja o papel da bateria.</Note>
        )}
      </div>
    </Card>
  )
}

type Item = { id: string; nome: string; emoji: string; qtd: number; watts: number; horas: number; ca: boolean }
const ITENS: Item[] = [
  { id: 'lampadas', nome: '3 lâmpadas LED', emoji: '💡', qtd: 3, watts: 9, horas: 10, ca: false },
  { id: 'radio', nome: '1 rádio', emoji: '📻', qtd: 1, watts: 5, horas: 10, ca: false },
  { id: 'celulares', nome: '2 celulares', emoji: '📱', qtd: 2, watts: 10, horas: 2, ca: false },
  { id: 'ventilador', nome: '1 ventilador', emoji: '🌀', qtd: 1, watts: 60, horas: 8, ca: true },
  { id: 'geladeira', nome: '1 equipamento de refrigeração', emoji: '🧊', qtd: 1, watts: 30, horas: 24, ca: true },
]

const HSP = 5 // horas de sol pleno (exemplo)
const PERDAS = 0.75
const DOD = 0.8 // profundidade de descarga (bateria de lítio, exemplo)
const V = 12

function MonteAbrigo() {
  const [sel, setSel] = useState<Record<string, boolean>>({ lampadas: true, radio: true, celulares: true })
  const ativos = ITENS.filter((i) => sel[i.id])
  const wh = ativos.reduce((s, i) => s + i.qtd * i.watts * i.horas, 0)
  const pico = ativos.reduce((s, i) => s + i.qtd * i.watts, 0)
  const precisaInversor = ativos.some((i) => i.ca)
  const potCA = ativos.filter((i) => i.ca).reduce((s, i) => s + i.qtd * i.watts, 0)
  const painelW = wh > 0 ? Math.ceil(wh / (HSP * PERDAS) / 50) * 50 : 0
  const bateriaWh = wh / DOD
  const bateriaAh = bateriaWh / V
  const controladorA = Math.ceil((painelW / V) * 1.25)
  const porte = wh === 0 ? null : wh <= 400 ? 'Kit portátil pequeno' : wh <= 1200 ? 'Kit solar médio' : 'Sistema maior, montado no local'

  return (
    <Card glow>
      <SectionTitle kicker="Interação" title="MONTE SEU ABRIGO SOLAR">
        Escolha o que você quer alimentar no abrigo e veja uma estimativa da estrutura.
      </SectionTitle>
      <div className="grid gap-6 md:grid-cols-[1fr_1.2fr]">
        <div className="grid gap-2">
          {ITENS.map((i) => (
            <button
              key={i.id}
              type="button"
              onClick={() => setSel({ ...sel, [i.id]: !sel[i.id] })}
              aria-pressed={!!sel[i.id]}
              className={`flex min-h-16 cursor-pointer items-center gap-3 rounded-2xl border px-4 text-left transition ${sel[i.id] ? 'border-sun-300 bg-sun-400/15' : 'border-white/10 bg-white/5 hover:border-sky-300/40'}`}
            >
              <span className="text-3xl">{i.emoji}</span>
              <span className="flex-1">
                <span className="block font-display font-semibold">{i.nome}</span>
                <span className="block text-xs text-sky-100/70">
                  ~{i.watts} W cada · {i.horas} h/dia · {i.ca ? 'tomada (CA)' : 'CC / USB'}
                </span>
              </span>
              <span className={`flex h-7 w-7 items-center justify-center rounded-lg border-2 ${sel[i.id] ? 'border-sun-300 bg-sun-400 text-space-950' : 'border-white/30'}`}>{sel[i.id] ? '✓' : ''}</span>
            </button>
          ))}
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Consumo por dia" value={fmtWh(wh)} />
            <Stat label="Potência com tudo ligado" value={fmtW(pico)} />
          </div>
          <div className="rounded-2xl bg-space-950 p-4">
            <div className="font-display text-sm font-bold uppercase tracking-widest text-sun-300">Estrutura estimada</div>
            {wh === 0 ? (
              <p className="mt-2 text-sky-100/70">Escolha pelo menos um equipamento.</p>
            ) : (
              <ul className="mt-3 space-y-2 text-sky-50">
                <Linha icon={Sun} t="Painel(is)" v={`≈ ${painelW} W no total`} />
                <Linha icon={Cpu} t="Controlador de carga" v={`≈ ${controladorA} A (sistema de ${V} V)`} />
                <Linha icon={Battery} t="Bateria (1 noite/dia de reserva)" v={`≈ ${fmtWh(bateriaWh)} · ~${fmtN(bateriaAh)} Ah em ${V} V`} />
                <Linha icon={Plug} t="Inversor" v={precisaInversor ? `Sim, ≈ ${Math.ceil((potCA * 1.5) / 50) * 50} W ou mais` : 'Não precisa: tudo funciona em CC/USB'} ok={!precisaInversor} />
              </ul>
            )}
            {porte && (
              <div className="mt-3 inline-flex items-center gap-2 rounded-xl bg-leaf-400/15 px-3 py-1.5 text-sm font-semibold text-leaf-300">
                <Tent className="h-4 w-4" /> {porte}
              </div>
            )}
          </div>
          {sel.geladeira && <Note tone="sun">Refrigeração de medicamentos exige energia contínua, dia e noite. Na vida real, esse tipo de sistema precisa ser projetado com cuidado e com folga de bateria para vários dias nublados.</Note>}
          {sel.ventilador && !sel.geladeira && <Note>O ventilador sozinho gasta mais que as lâmpadas, o rádio e os celulares juntos! Em emergências, é preciso priorizar.</Note>}
          <SimBadge text={`Estimativa EDUCATIVA, não é projeto de instalação. Considera ${HSP} horas de sol pleno, ${Math.round((1 - PERDAS) * 100)}% de perdas, bateria usada até ${DOD * 100}% e potências típicas aproximadas. Um sistema real deve ser dimensionado por profissional habilitado.`} />
        </div>
      </div>
    </Card>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/5 p-4 text-center">
      <div className="text-xs text-sky-100/70">{label}</div>
      <div className="font-display text-2xl font-bold text-sun-300">{value}</div>
    </div>
  )
}

function Linha({ icon: Icon, t, v, ok }: { icon: typeof Sun; t: string; v: string; ok?: boolean }) {
  return (
    <li className="flex items-start gap-3">
      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${ok ? 'text-leaf-400' : 'text-sun-300'}`} />
      <span>
        <span className="block text-sm text-sky-100/70">{t}</span>
        <span className="block font-semibold">{v}</span>
      </span>
    </li>
  )
}

export default function Modulo4() {
  useVisit('modulo-4')
  return (
    <Page>
      <PageHeader kicker="Módulo 4" title="Energia solar para locais de desabrigados" subtitle="Como o Sol ajuda comunidades em emergências e lugares sem rede elétrica confiável." presenter="Luiz Henrique" icon={<LifeBuoy className="h-8 w-8" />} />
      <div className="grid gap-6">
        <AbrigoScene />
        <Card>
          <SectionTitle kicker="Na prática" title="Como a energia solar ajuda em emergências" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {USOS.map((u) => (
              <div key={u.t} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-flare-400 to-danger text-white">
                  <u.icon className="h-6 w-6" />
                </span>
                <span>
                  <span className="block font-display font-bold">{u.t}</span>
                  <span className="block text-sm text-sky-100/80">{u.d}</span>
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <KeyConcept term="Atenção">Painéis solares não são uma fonte garantida à noite nem em longos períodos sem sol. Por isso, baterias e sistemas bem dimensionados são essenciais.</KeyConcept>
          </div>
        </Card>
        <MonteAbrigo />
        <Note>
          No Brasil, o programa federal <b>Luz para Todos</b> (Ministério de Minas e Energia) também usa sistemas solares com baterias para levar energia a comunidades isoladas, como em regiões remotas da Amazônia, onde a rede elétrica não chega.
        </Note>
        <VoceSabia start={5} />
      </div>
      <ModuleNav n={4} />
    </Page>
  )
}
