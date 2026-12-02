export type Visual =
  | 'capa'
  | 'porque'
  | 'fusao'
  | 'radiacao'
  | 'viagem'
  | 'atmosfera'
  | 'celula'
  | 'camadas'
  | 'efeito'
  | 'ccca'
  | 'casa'
  | 'renovavel'
  | 'versus'
  | 'ciclo'
  | 'brasil'
  | 'enchente'
  | 'componentes'
  | 'usos'
  | 'noite'
  | 'lab'
  | 'jogos'
  | 'resumo'
  | 'fim'

export type Slide = {
  secao: number
  titulo: string
  topicos: string[]
  destaque?: string
  visual: Visual
  /** fala sugerida para o apresentador */
  fala: string
  /** rota para abrir a parte interativa */
  link?: { rota: string; texto: string }
}

export const SECOES = [
  { n: 1, nome: 'Introdução', quem: 'Toda a equipe' },
  { n: 2, nome: 'O caminho da luz até a placa', quem: 'Luiz Gustavo' },
  { n: 3, nome: 'Como funciona a placa solar', quem: 'Miguel Seabra' },
  { n: 4, nome: 'Benefícios para o planeta', quem: 'Arthur Gabriel' },
  { n: 5, nome: 'Energia solar para desabrigados', quem: 'Luiz Henrique' },
  { n: 6, nome: 'Experimentos interativos', quem: 'Toda a equipe' },
  { n: 7, nome: 'Games educativos', quem: 'Toda a equipe' },
  { n: 8, nome: 'Conclusão', quem: 'Toda a equipe' },
]

export const SLIDES: Slide[] = [
  {
    secao: 1,
    titulo: 'ENERGIA SOLAR',
    topicos: ['Do Sol até nossas casas: como a luz se transforma em energia e transforma o planeta.'],
    visual: 'capa',
    fala: 'Boa tarde! Nós somos do 8º ano vespertino e vamos mostrar como a energia do Sol chega até nós, vira eletricidade e pode ajudar o planeta e as pessoas.',
  },
  {
    secao: 1,
    titulo: 'Por que estudar energia solar?',
    topicos: ['O Sol envia energia para a Terra todos os dias.', 'Essa energia pode virar eletricidade sem queimar combustível.', 'O Brasil recebe muita radiação solar em todo o território.'],
    destaque: 'Nossa pesquisa tem 4 partes: a viagem da luz, a placa solar, o planeta e as emergências.',
    visual: 'porque',
    fala: 'Escolhemos esse tema porque a energia solar está cada vez mais presente nas casas e escolas. Cada um de nós pesquisou uma parte. Vamos começar pelo Sol!',
  },
  {
    secao: 2,
    titulo: 'O Sol: uma usina de fusão nuclear',
    topicos: ['No núcleo do Sol, a temperatura passa de 15 milhões de °C.', 'Núcleos de hidrogênio se unem e formam hélio.', 'Essa união libera uma enorme quantidade de energia.'],
    destaque: 'Fusão nuclear: hidrogênio + hidrogênio → hélio + energia',
    visual: 'fusao',
    fala: 'O Sol não pega fogo como uma fogueira. Ele produz energia por fusão nuclear: os núcleos de hidrogênio se juntam e formam hélio, liberando muita energia.',
  },
  {
    secao: 2,
    titulo: 'A luz solar é radiação eletromagnética',
    topicos: ['A energia sai do Sol como luz visível, infravermelho e ultravioleta.', 'A luz é formada por pacotinhos de energia: os fótons.', 'Ela não precisa de ar para viajar: atravessa o vácuo do espaço.'],
    visual: 'radiacao',
    fala: 'A energia do Sol viaja como radiação eletromagnética. A luz que enxergamos é só uma parte dela. E a luz é feita de fótons, que vão ser importantes para a placa solar.',
  },
  {
    secao: 2,
    titulo: 'Uma viagem de 150 milhões de km',
    topicos: ['Essa é a distância média entre o Sol e a Terra.', 'A luz viaja a quase 300 mil km por segundo.', 'A viagem dura cerca de 8 minutos e 20 segundos.'],
    destaque: 'A luz que você vê agora saiu do Sol há uns 8 minutos!',
    visual: 'viagem',
    fala: 'Mesmo sendo a coisa mais rápida do universo, a luz leva uns 8 minutos para chegar aqui. No aplicativo, vocês podem disparar a luz e acompanhar essa corrida.',
    link: { rota: '/modulo/1', texto: 'Abrir o Módulo 1 interativo' },
  },
  {
    secao: 2,
    titulo: 'A atmosfera e a chegada à placa',
    topicos: ['Cerca de 30% da radiação é refletida de volta ao espaço.', 'Cerca de 23% é absorvida pela atmosfera.', 'Quase metade chega à superfície — e às placas solares!'],
    destaque: 'Quanto mais luz chega ao painel, mais eletricidade ele pode gerar.',
    visual: 'atmosfera',
    fala: 'Quando a luz chega à Terra, as nuvens e o ar refletem, absorvem e espalham uma parte. O resto chega ao chão e às placas. Agora o Miguel vai explicar o que acontece dentro da placa.',
  },
  {
    secao: 3,
    titulo: 'O que é uma placa solar?',
    topicos: ['É um equipamento que transforma luz em eletricidade.', 'É formada por várias células fotovoltaicas.', 'As células são feitas principalmente de silício, que vem da areia (sílica) purificada.'],
    destaque: 'O silício é um semicondutor: o material certo para controlar os elétrons.',
    visual: 'celula',
    fala: 'A placa solar, também chamada de painel fotovoltaico, tem várias células. Elas são feitas de silício, um material semicondutor que vem da sílica, a mesma da areia.',
  },
  {
    secao: 3,
    titulo: 'Por dentro do painel',
    topicos: ['Vidro temperado: protege e deixa a luz passar.', 'EVA: película que cola e protege as células.', 'Células de silício + contatos metálicos.', 'Folha de fundo, moldura de alumínio e caixa de junção.'],
    visual: 'camadas',
    fala: 'O painel é como um sanduíche: vidro na frente, uma película protetora, as células, outra película e uma folha no fundo. A moldura de alumínio segura tudo.',
    link: { rota: '/modulo/2', texto: 'Explorar o painel em corte' },
  },
  {
    secao: 3,
    titulo: 'O efeito fotovoltaico',
    topicos: ['1. Os fótons atingem as células.', '2. A energia dos fótons libera elétrons no silício.', '3. O campo elétrico da célula organiza o movimento: corrente contínua.', '4. O inversor transforma em corrente alternada.', '5. A eletricidade alimenta a casa.'],
    visual: 'efeito',
    fala: 'Esse é o segredo da placa: a luz empurra elétrons, e o movimento organizado dos elétrons é a corrente elétrica. Esse fenômeno se chama efeito fotovoltaico.',
  },
  {
    secao: 3,
    titulo: 'Corrente contínua × alternada',
    topicos: ['Contínua (CC): as cargas andam sempre no mesmo sentido. É a da placa e das pilhas.', 'Alternada (CA): o sentido muda 60 vezes por segundo no Brasil. É a das tomadas.', 'O inversor transforma CC em CA.'],
    destaque: 'Sem o inversor, a energia da placa não poderia ser usada nas tomadas de casa.',
    visual: 'ccca',
    fala: 'A placa gera corrente contínua, mas a nossa casa usa corrente alternada. Por isso existe o inversor, que faz essa transformação.',
  },
  {
    secao: 3,
    titulo: 'Da placa até os aparelhos',
    topicos: ['Painel → cabos → inversor → quadro de luz → tomadas.', 'Se sobrar energia, ela vai para a rede e vira créditos na conta (regras da ANEEL e Lei 14.300/2022).', 'À noite, a casa usa energia da rede ou de baterias.'],
    visual: 'casa',
    fala: 'No aplicativo tem uma casa digital: quando ativamos a placa, a geladeira, a TV, as lâmpadas, o ventilador e o computador ligam. Também dá para simular sol forte, nublado e sombra.',
    link: { rota: '/modulo/2', texto: 'Abrir o simulador da placa' },
  },
  {
    secao: 4,
    titulo: 'Por que a energia solar ajuda o planeta?',
    topicos: ['É renovável: a luz do Sol se renova todos os dias.', 'Não queima combustível ao gerar energia.', 'Pode gerar perto de onde a energia é usada.', 'Pode levar eletricidade a lugares isolados.'],
    destaque: 'Quando substitui fontes fósseis, reduz a emissão de gases de efeito estufa.',
    visual: 'renovavel',
    fala: 'A energia solar é renovável e não solta fumaça enquanto gera eletricidade. Quando ela substitui carvão, petróleo ou gás, ajuda a diminuir os gases que aquecem o planeta.',
  },
  {
    secao: 4,
    titulo: 'Solar × combustíveis fósseis',
    topicos: ['Origem: luz do Sol × restos de seres vivos de milhões de anos.', 'Emissões ao gerar: nenhuma queima × liberam CO₂.', 'Disponibilidade: varia com o tempo × reservas limitadas.', 'Sustentabilidade: alta × baixa.'],
    visual: 'versus',
    fala: 'Comparando as duas: os combustíveis fósseis geram energia a qualquer hora, mas poluem e vão acabar. A solar é limpa, mas depende do Sol, por isso precisa de baterias ou da rede.',
    link: { rota: '/modulo/3', texto: 'Transformar a cidade com ENERGIA LIMPA' },
  },
  {
    secao: 4,
    titulo: 'Nenhuma energia tem impacto zero',
    topicos: ['Fabricar os painéis gasta energia e recursos.', 'Transporte e instalação também geram impactos.', 'Os painéis duram 25 anos ou mais.', 'No fim, vidro, alumínio, cobre e silício podem ser reciclados.'],
    destaque: 'Reciclar e descartar corretamente é essencial para a energia solar ser sustentável.',
    visual: 'ciclo',
    fala: 'Pesquisando, descobrimos que a energia solar também tem impactos: na fabricação, no transporte e no descarte. Por isso a reciclagem dos painéis é muito importante.',
  },
  {
    secao: 4,
    titulo: 'E no Brasil?',
    topicos: ['Mais de 80% da eletricidade do Brasil vem de fontes renováveis (EPE).', 'A maior parte vem das hidrelétricas.', 'O país recebe muita radiação solar, com destaque para o Nordeste (INPE).'],
    visual: 'brasil',
    fala: 'O Brasil já tem uma eletricidade bem renovável, principalmente por causa das hidrelétricas. A energia solar ajuda a diversificar e gerar perto de quem consome. Agora o Luiz Henrique fala sobre emergências.',
  },
  {
    secao: 5,
    titulo: 'Quando a energia elétrica acaba',
    topicos: ['Enchentes e outros desastres podem derrubar a rede elétrica.', 'Famílias desabrigadas vão para abrigos temporários.', 'Sem energia: sem luz, sem celular, sem rádio, sem conservar remédios.'],
    visual: 'enchente',
    fala: 'Imaginem uma enchente: a comunidade fica sem energia e as pessoas vão para um abrigo. Como iluminar o abrigo e carregar os celulares? A energia solar pode ajudar!',
  },
  {
    secao: 5,
    titulo: 'O kit solar do abrigo',
    topicos: ['1. Painel solar portátil', '2. Controlador de carga', '3. Bateria', '4. Inversor (quando necessário)', '5. Equipamentos elétricos'],
    destaque: 'Aparelhos de 12 V e USB funcionam sem inversor, direto em corrente contínua.',
    visual: 'componentes',
    fala: 'Um sistema solar de emergência tem o painel, o controlador que protege a bateria, a bateria que guarda a energia, o inversor quando há aparelhos de tomada, e os equipamentos.',
    link: { rota: '/modulo/4', texto: 'Montar o abrigo solar' },
  },
  {
    secao: 5,
    titulo: 'Como a energia solar ajuda',
    topicos: ['Iluminação dos abrigos.', 'Carregar celulares e alimentar rádios de comunicação.', 'Pequenos equipamentos médicos compatíveis.', 'Conservação de medicamentos em refrigeradores apropriados.', 'Apoio a pontos de atendimento.'],
    visual: 'usos',
    fala: 'Com energia solar, o abrigo tem luz, as pessoas falam com a família, as equipes de resgate se comunicam e até medicamentos podem ser conservados em refrigeradores adequados.',
  },
  {
    secao: 5,
    titulo: 'E à noite?',
    topicos: ['O painel não gera sem luz do Sol.', 'A bateria guarda a energia do dia para a noite.', 'O sistema precisa ser bem dimensionado para os dias nublados.', 'O programa Luz para Todos (MME) também usa sistemas solares em comunidades isoladas.'],
    destaque: 'Painel solar sozinho não é energia garantida à noite. Bateria e bom planejamento são essenciais!',
    visual: 'noite',
    fala: 'Atenção: a placa não funciona à noite. Por isso a bateria é tão importante. No aplicativo, vocês escolhem os aparelhos do abrigo e veem uma estimativa educativa do sistema.',
  },
  {
    secao: 6,
    titulo: 'Laboratório Solar',
    topicos: ['Experimento 1: ângulo do Sol.', 'Experimento 2: sombra no painel.', 'Experimento 3: dia ensolarado × nublado.', 'Experimento 4: energia para uma casa.'],
    destaque: 'Todos os experimentos são simulações educativas, não medições reais.',
    visual: 'lab',
    fala: 'No laboratório, vocês podem mover o Sol, colocar sombra no painel, mudar o tempo e montar o consumo de uma casa. Quem quer testar?',
    link: { rota: '/lab', texto: 'Abrir o Laboratório' },
  },
  {
    secao: 7,
    titulo: 'Games educativos',
    topicos: ['Caça aos Elétrons', 'Mito ou Verdade?', 'Desafio do Engenheiro Solar', 'Quiz EXPOCEFMA — chegue a Mestre da Energia!'],
    visual: 'jogos',
    fala: 'Agora é com vocês! Temos quatro jogos e um desafio final. Quem chega ao nível Mestre da Energia?',
    link: { rota: '/jogos', texto: 'Ir para os jogos' },
  },
  {
    secao: 8,
    titulo: 'O que aprendemos',
    topicos: ['O Sol produz energia por fusão nuclear e ela chega aqui como luz.', 'A placa transforma luz em eletricidade com o efeito fotovoltaico.', 'A energia solar é renovável e ajuda o planeta, mas exige reciclagem.', 'Com baterias, ela ajuda pessoas em emergências.'],
    visual: 'resumo',
    fala: 'Resumindo: a luz viaja do Sol até a placa, vira eletricidade, ajuda o meio ambiente e pode salvar vidas em emergências.',
    link: { rota: '/desafio', texto: 'Fazer o Desafio Final' },
  },
  {
    secao: 8,
    titulo: 'Obrigado!',
    topicos: ['Luiz Gustavo · Miguel Seabra · Arthur Gabriel · Luiz Henrique', '8º Ano Vespertino — Escola Flores de Maria'],
    destaque: 'O SOL É A FONTE. O CONHECIMENTO É A ENERGIA DO FUTURO!',
    visual: 'fim',
    fala: 'Obrigado pela atenção! Fiquem à vontade para jogar e fazer perguntas.',
  },
]
