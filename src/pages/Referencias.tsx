import { BookOpen, ExternalLink, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { Button, Card, Note, Page, PageHeader, SectionTitle } from '../components/ui'
import { REFERENCIAS } from '../data/content'
import { useProgress } from '../lib/storage'

export default function Referencias() {
  const { reset } = useProgress()
  const [limpo, setLimpo] = useState(false)
  return (
    <Page>
      <PageHeader kicker="Fontes" title="Referências científicas" subtitle="Instituições consultadas para garantir que o conteúdo seja correto." icon={<BookOpen className="h-8 w-8" />} />
      <div className="grid gap-3 md:grid-cols-2">
        {REFERENCIAS.map((r) => (
          <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" className="glass group flex flex-col gap-1 rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-sun-300/50">
            <span className="text-xs font-bold uppercase tracking-widest text-sun-400">{r.org}</span>
            <span className="flex items-start justify-between gap-2 font-display text-lg font-semibold">
              {r.titulo}
              <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-sky-300 transition group-hover:text-sun-300" />
            </span>
            <span className="text-sm text-sky-100/70">{r.uso}</span>
          </a>
        ))}
      </div>

      <div className="mt-8 grid gap-6">
        <Card>
          <SectionTitle kicker="Transparência" title="Sobre os simuladores e números" />
          <ul className="list-disc space-y-2 pl-5 text-sky-50/90">
            <li>Os simuladores são <b>educativos</b>: mostram tendências corretas (mais luz gera mais energia, sombras e nuvens reduzem a geração, à noite não há geração), mas <b>não</b> são medições reais nem projetos de instalação.</li>
            <li>Os exemplos usam um painel de 400 W, perdas de 20% e 5 horas de sol pleno por dia. Esses valores variam conforme o local, a estação do ano, a temperatura e o equipamento.</li>
            <li>As potências dos aparelhos são típicas e aproximadas. O valor real está na etiqueta de cada aparelho.</li>
            <li>Os números da “cidade com energia limpa” são exemplos de cálculo e não representam dados de nenhuma cidade real.</li>
            <li>O ângulo do Sol usa uma fórmula empírica simplificada de massa de ar (Meinel) e o cosseno do ângulo de incidência.</li>
          </ul>
        </Card>
        <Note tone="sun">
          <b>Fotovoltaica × térmica:</b> a energia solar fotovoltaica transforma luz em eletricidade (painéis com células de silício). A energia solar térmica usa o calor do Sol, por exemplo, em aquecedores de água com coletores no telhado.
        </Note>
        <Card>
          <SectionTitle kicker="Equipe" title="Solar Experience — EXPOCEFMA">
            Trabalho apresentado na feira de ciências EXPOCEFMA pelos alunos do 8º Ano Vespertino da Escola Flores de Maria: Luiz Gustavo, Miguel Seabra, Arthur Gabriel e Luiz Henrique.
          </SectionTitle>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                reset()
                setLimpo(true)
              }}
            >
              <RotateCcw className="h-4 w-4" /> Zerar recordes e progresso deste dispositivo
            </Button>
            {limpo && <span className="text-sm text-leaf-300">Pronto! Progresso apagado.</span>}
          </div>
        </Card>
      </div>
    </Page>
  )
}
