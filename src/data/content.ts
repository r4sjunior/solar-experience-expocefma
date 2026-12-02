export const ESCOLA = 'Escola Flores de Maria'
export const TURMA = '8º Ano — Vespertino'
export const FEIRA = 'EXPOCEFMA — Feira de Ciências'
export const SLOGAN = 'O SOL É A FONTE. O CONHECIMENTO É A ENERGIA DO FUTURO!'

export type Modulo = {
  n: 1 | 2 | 3 | 4
  titulo: string
  curto: string
  aluno: string
  rota: string
  cor: string
  resumo: string
}

export const MODULOS: Modulo[] = [
  {
    n: 1,
    titulo: 'A viagem da luz solar',
    curto: 'Do Sol até a placa',
    aluno: 'Luiz Gustavo',
    rota: '/modulo/1',
    cor: 'from-sun-300 to-flare-500',
    resumo: 'Como a energia nasce no Sol e viaja 150 milhões de km até chegar ao painel.',
  },
  {
    n: 2,
    titulo: 'Como funciona a placa solar',
    curto: 'Luz vira eletricidade',
    aluno: 'Miguel Seabra',
    rota: '/modulo/2',
    cor: 'from-sky-300 to-sky-500',
    resumo: 'Silício, fótons, elétrons, inversor: o caminho da luz até a tomada.',
  },
  {
    n: 3,
    titulo: 'Energia solar e o futuro do planeta',
    curto: 'Benefícios ambientais',
    aluno: 'Arthur Gabriel',
    rota: '/modulo/3',
    cor: 'from-leaf-300 to-leaf-500',
    resumo: 'Fonte renovável, menos emissões e os cuidados com fabricação e reciclagem.',
  },
  {
    n: 4,
    titulo: 'Energia solar em locais de desabrigados',
    curto: 'Energia na emergência',
    aluno: 'Luiz Henrique',
    rota: '/modulo/4',
    cor: 'from-flare-400 to-danger',
    resumo: 'Como sistemas solares com bateria ajudam abrigos durante enchentes e desastres.',
  },
]

/** Curiosidades — todas com base nas referências da seção de fontes. */
export const CURIOSIDADES: { texto: string; fonte: string }[] = [
  { texto: 'A luz do Sol leva cerca de 8 minutos e 20 segundos para chegar até a Terra.', fonte: 'NASA' },
  { texto: 'No núcleo do Sol, a temperatura passa de 15 milhões de graus Celsius. É lá que acontece a fusão nuclear.', fonte: 'NASA' },
  { texto: 'O efeito fotovoltaico foi observado pela primeira vez em 1839 pelo físico francês Edmond Becquerel, com apenas 19 anos.', fonte: 'U.S. DOE' },
  { texto: 'A primeira célula solar de silício prática foi apresentada em 1954 pelos Laboratórios Bell, nos Estados Unidos.', fonte: 'U.S. DOE' },
  { texto: 'O silício das células solares vem da sílica — o mesmo material da areia e do quartzo — depois de ser muito purificado.', fonte: 'U.S. DOE' },
  { texto: 'Os satélites usam painéis solares desde a década de 1950. O Vanguard 1, lançado em 1958, foi um dos primeiros.', fonte: 'NASA' },
  { texto: 'A Estação Espacial Internacional funciona com enormes painéis solares que giram para acompanhar o Sol.', fonte: 'NASA' },
  { texto: 'Energia solar fotovoltaica gera eletricidade. Energia solar térmica aquece água. São tecnologias diferentes!', fonte: 'EPE' },
  { texto: 'Mesmo em dias nublados a placa solar gera um pouco de energia, porque parte da luz atravessa as nuvens de forma espalhada.', fonte: 'U.S. DOE' },
  { texto: 'Todo o território brasileiro recebe muita radiação solar. O Nordeste está entre as regiões com os maiores índices do país.', fonte: 'INPE — Atlas Brasileiro de Energia Solar' },
  { texto: 'Desde 2012, no Brasil, quem gera energia solar em casa pode trocar o excesso com a rede e ganhar créditos na conta de luz.', fonte: 'ANEEL' },
  { texto: 'Cerca de 30% da luz do Sol que chega à Terra é refletida de volta para o espaço por nuvens, gelo e pela própria atmosfera.', fonte: 'NASA' },
  { texto: 'Os painéis solares costumam ter garantia de produção de 25 anos ou mais. E boa parte do material (vidro e alumínio) pode ser reciclada.', fonte: 'IRENA' },
  { texto: 'Mais de 80% da eletricidade produzida no Brasil vem de fontes renováveis, como água, vento, biomassa e Sol.', fonte: 'EPE — Balanço Energético Nacional' },
]

export type Referencia = { titulo: string; org: string; url: string; uso: string }

export const REFERENCIAS: Referencia[] = [
  { org: 'Ministério de Minas e Energia (MME)', titulo: 'Portal do Ministério de Minas e Energia', url: 'https://www.gov.br/mme/pt-br', uso: 'Políticas públicas de energia e programas de acesso à eletricidade.' },
  { org: 'ANEEL', titulo: 'Micro e minigeração distribuída', url: 'https://www.gov.br/aneel/pt-br/assuntos/geracao-distribuida', uso: 'Sistema de compensação de energia (créditos na conta de luz).' },
  { org: 'Presidência da República', titulo: 'Lei nº 14.300/2022 — Marco legal da geração distribuída', url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14300.htm', uso: 'Regras da geração própria de energia no Brasil.' },
  { org: 'EPE — Empresa de Pesquisa Energética', titulo: 'Balanço Energético Nacional (BEN)', url: 'https://www.epe.gov.br/pt/publicacoes-dados-abertos/publicacoes/balanco-energetico-nacional-ben', uso: 'Participação das fontes renováveis na matriz elétrica brasileira.' },
  { org: 'INPE — LABREN', titulo: 'Atlas Brasileiro de Energia Solar (2ª edição, 2017)', url: 'http://labren.ccst.inpe.br/atlas_2017.html', uso: 'Radiação solar no território brasileiro.' },
  { org: 'NREL', titulo: 'Best Research-Cell Efficiency Chart', url: 'https://www.nrel.gov/pv/cell-efficiency.html', uso: 'Eficiência de células fotovoltaicas.' },
  { org: 'NREL', titulo: 'Solar Energy Basics', url: 'https://www.nrel.gov/research/re-solar.html', uso: 'Fotovoltaica x solar térmica, conceitos básicos.' },
  { org: 'IEA — International Energy Agency', titulo: 'Solar PV', url: 'https://www.iea.org/energy-system/renewables/solar-pv', uso: 'Papel da energia solar na transição energética mundial.' },
  { org: 'U.S. Department of Energy', titulo: 'How Does Solar Work?', url: 'https://www.energy.gov/eere/solar/how-does-solar-work', uso: 'Funcionamento das células, inversores e história da tecnologia.' },
  { org: 'NASA', titulo: 'Sun: Facts', url: 'https://science.nasa.gov/sun/facts/', uso: 'Fusão nuclear, temperatura e distância Sol–Terra.' },
  { org: 'NASA Earth Observatory', titulo: 'Climate and Earth’s Energy Budget', url: 'https://earthobservatory.nasa.gov/features/EnergyBalance', uso: 'Quanto da radiação solar é refletida, absorvida e chega à superfície.' },
  { org: 'IRENA', titulo: 'End-of-Life Management: Solar Photovoltaic Panels', url: 'https://www.irena.org/publications/2016/Jun/End-of-life-management-Solar-Photovoltaic-Panels', uso: 'Reciclagem e descarte dos painéis.' },
]
