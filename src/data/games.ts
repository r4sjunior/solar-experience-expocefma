export type Mito = { frase: string; verdade: boolean; porque: string }

export const MITOS: Mito[] = [
  { frase: 'A energia solar depende da luz do Sol.', verdade: true, porque: 'A placa transforma a luz (os fótons) em eletricidade. Sem luz, não há geração.' },
  { frase: 'Uma placa solar produz eletricidade à noite, mesmo sem bateria.', verdade: false, porque: 'À noite não há luz do Sol, então a placa não gera. A energia da noite vem de baterias carregadas de dia ou da rede elétrica.' },
  { frase: 'O silício é utilizado em células fotovoltaicas.', verdade: true, porque: 'O silício é um semicondutor e é o material mais usado nas células solares do mundo.' },
  { frase: 'A energia solar é uma fonte renovável.', verdade: true, porque: 'A luz do Sol se renova todos os dias e não se esgota na escala de tempo humana.' },
  { frase: 'A energia solar pode ajudar comunidades isoladas.', verdade: true, porque: 'Sistemas com painel e bateria levam eletricidade a lugares onde a rede elétrica não chega.' },
  { frase: 'Em dia nublado, a placa solar não gera absolutamente nada.', verdade: false, porque: 'Parte da luz atravessa as nuvens de forma espalhada (luz difusa). A geração cai bastante, mas não zera.' },
  { frase: 'Quanto mais quente a placa fica, mais energia ela produz.', verdade: false, porque: 'É o contrário! O calor excessivo diminui um pouco a eficiência das células. O que a placa precisa é de luz, não de calor.' },
  { frase: 'Energia solar fotovoltaica e aquecedor solar de água são a mesma coisa.', verdade: false, porque: 'A fotovoltaica gera eletricidade. A térmica usa o calor do Sol para aquecer água. São tecnologias diferentes.' },
  { frase: 'A placa solar produz corrente contínua.', verdade: true, porque: 'As células geram corrente contínua (CC). O inversor transforma em corrente alternada (CA), a das tomadas.' },
  { frase: 'Painel solar não tem nenhum impacto ambiental.', verdade: false, porque: 'Fabricar, transportar e descartar painéis gera impactos. Por isso a reciclagem e o descarte correto são importantes.' },
  { frase: 'A luz do Sol leva cerca de 8 minutos para chegar à Terra.', verdade: true, porque: 'São cerca de 150 milhões de km percorridos a quase 300 mil km/s: aproximadamente 8 minutos e 20 segundos.' },
  { frase: 'Uma sombra pequena em parte do painel quase não muda a geração.', verdade: false, porque: 'As células são ligadas em série, como uma corrente. Uma sombra pequena pode derrubar a produção de um grupo inteiro de células.' },
  { frase: 'O Sol produz energia queimando carvão e gás, como uma fogueira.', verdade: false, porque: 'O Sol produz energia por fusão nuclear: núcleos de hidrogênio se unem e formam hélio, liberando muita energia.' },
  { frase: 'No Brasil, quem tem placa solar em casa pode enviar a energia que sobra para a rede e ganhar créditos.', verdade: true, porque: 'É o sistema de compensação de energia, regulado pela ANEEL e pela Lei 14.300/2022.' },
]

export type Pergunta = {
  q: string
  opcoes: [string, string, string, string]
  certa: 0 | 1 | 2 | 3
  explica: string
  modulo: 1 | 2 | 3 | 4
}

/** Banco de perguntas: o quiz sorteia 15 por rodada. */
export const PERGUNTAS: Pergunta[] = [
  { modulo: 1, q: 'Como o Sol produz sua energia?', opcoes: ['Queimando carvão', 'Fusão nuclear no seu núcleo', 'Reações químicas com oxigênio', 'Eletricidade estática'], certa: 1, explica: 'No núcleo do Sol, núcleos de hidrogênio se fundem e formam hélio, liberando energia.' },
  { modulo: 1, q: 'Qual é a distância média entre o Sol e a Terra?', opcoes: ['150 mil km', '1,5 milhão de km', 'Cerca de 150 milhões de km', '15 bilhões de km'], certa: 2, explica: 'A distância média é de aproximadamente 150 milhões de km (1 unidade astronômica).' },
  { modulo: 1, q: 'Quanto tempo a luz do Sol leva para chegar à Terra?', opcoes: ['Cerca de 8 minutos', 'Cerca de 1 segundo', 'Cerca de 1 dia', 'Cerca de 1 ano'], certa: 0, explica: 'Viajando a quase 300 mil km/s, a luz leva cerca de 8 minutos e 20 segundos.' },
  { modulo: 1, q: 'Como a energia do Sol viaja pelo espaço?', opcoes: ['Pelo ar do espaço', 'Como radiação eletromagnética (luz)', 'Por cabos invisíveis', 'Como som'], certa: 1, explica: 'A energia viaja como radiação eletromagnética, que não precisa de ar para se propagar.' },
  { modulo: 1, q: 'O que a atmosfera faz com parte da radiação solar?', opcoes: ['Transforma em água', 'Reflete, absorve e espalha uma parte', 'Multiplica a radiação', 'Nada, deixa tudo passar'], certa: 1, explica: 'Nuvens, gases e partículas refletem, absorvem e espalham parte da radiação. O restante chega à superfície.' },
  { modulo: 2, q: 'Qual material é o mais usado nas células fotovoltaicas?', opcoes: ['Ferro', 'Cobre', 'Silício', 'Plástico'], certa: 2, explica: 'O silício é um semicondutor e domina a fabricação de células solares.' },
  { modulo: 2, q: 'Como se chamam as "partículas" de luz que atingem a placa?', opcoes: ['Prótons', 'Fótons', 'Nêutrons', 'Átomos'], certa: 1, explica: 'A luz é formada por fótons, pequenos pacotes de energia.' },
  { modulo: 2, q: 'O que os fótons fazem dentro da célula solar?', opcoes: ['Esquentam a água', 'Liberam elétrons para se movimentarem', 'Criam ímãs', 'Produzem fumaça'], certa: 1, explica: 'A energia do fóton libera elétrons no semicondutor, e eles se movimentam formando corrente elétrica.' },
  { modulo: 2, q: 'Que tipo de corrente a placa solar produz?', opcoes: ['Corrente alternada', 'Corrente contínua', 'Corrente marítima', 'Nenhuma corrente'], certa: 1, explica: 'A placa produz corrente contínua (CC), em que as cargas se movem em um só sentido.' },
  { modulo: 2, q: 'Para que serve o inversor solar?', opcoes: ['Guardar energia à noite', 'Transformar corrente contínua em alternada', 'Limpar a placa', 'Aumentar a luz do Sol'], certa: 1, explica: 'O inversor converte a CC da placa em CA, o tipo de corrente das tomadas de casa.' },
  { modulo: 2, q: 'Qual é a camada da frente do painel, que protege as células?', opcoes: ['Vidro temperado', 'Madeira', 'Borracha', 'Papel alumínio'], certa: 0, explica: 'O vidro temperado deixa a luz passar e protege as células contra chuva, granizo e poeira.' },
  { modulo: 2, q: 'Qual é a diferença entre energia solar fotovoltaica e térmica?', opcoes: ['Não há diferença', 'Fotovoltaica gera eletricidade; térmica aquece água', 'Térmica gera eletricidade; fotovoltaica aquece água', 'As duas só funcionam à noite'], certa: 1, explica: 'Fotovoltaica transforma luz em eletricidade. A térmica usa o calor do Sol, por exemplo, para aquecer água.' },
  { modulo: 3, q: 'Por que a energia solar é chamada de renovável?', opcoes: ['Porque o painel nunca estraga', 'Porque a luz do Sol se renova todos os dias', 'Porque é barata', 'Porque é nova'], certa: 1, explica: 'Fonte renovável é aquela que se renova naturalmente, como a luz do Sol.' },
  { modulo: 3, q: 'Qual destas é uma fonte de energia fóssil?', opcoes: ['Vento', 'Sol', 'Carvão mineral', 'Água dos rios'], certa: 2, explica: 'Carvão, petróleo e gás natural são combustíveis fósseis, formados há milhões de anos.' },
  { modulo: 3, q: 'Durante a geração de eletricidade, a placa solar...', opcoes: ['Queima combustível', 'Não queima combustível nem solta fumaça', 'Solta muita fumaça', 'Consome água sem parar'], certa: 1, explica: 'A placa gera eletricidade sem combustão, por isso não emite gases enquanto funciona.' },
  { modulo: 3, q: 'Qual é um impacto ambiental real da energia solar?', opcoes: ['Nenhum, ela é perfeita', 'A fabricação e o descarte dos painéis', 'Ela apaga o Sol', 'Ela aumenta a chuva ácida'], certa: 1, explica: 'Fabricação, transporte e descarte geram impactos. Reciclar os painéis é muito importante.' },
  { modulo: 3, q: 'Uma vantagem da geração solar no telhado é...', opcoes: ['A energia é gerada perto de onde é usada', 'Funciona sem luz', 'Não precisa de cabos', 'Não precisa de manutenção nenhuma'], certa: 0, explica: 'A geração distribuída produz energia perto do consumo, reduzindo perdas na transmissão.' },
  { modulo: 4, q: 'Em um abrigo, o que guarda a energia solar para usar à noite?', opcoes: ['O inversor', 'A bateria', 'O vidro do painel', 'O ventilador'], certa: 1, explica: 'A bateria armazena a energia gerada de dia para uso à noite ou em dias sem sol.' },
  { modulo: 4, q: 'Qual é a função do controlador de carga?', opcoes: ['Controlar a TV', 'Proteger a bateria, regulando a carga vinda do painel', 'Gerar luz', 'Esfriar os remédios'], certa: 1, explica: 'O controlador de carga evita que a bateria seja sobrecarregada ou descarregada demais.' },
  { modulo: 4, q: 'Quando o inversor é necessário em um abrigo solar?', opcoes: ['Nunca', 'Sempre, mesmo só com aparelhos USB', 'Quando há aparelhos que precisam de corrente alternada (tomada comum)', 'Só quando chove'], certa: 2, explica: 'Aparelhos de tomada comum usam CA. Luzes de 12 V e carregadores USB podem funcionar direto em CC.' },
  { modulo: 4, q: 'Por que a energia solar ajuda após uma enchente?', opcoes: ['Porque seca a água', 'Porque funciona mesmo sem a rede elétrica', 'Porque impede a chuva', 'Porque não precisa de equipamentos'], certa: 1, explica: 'Um sistema solar com bateria funciona de forma independente quando a rede elétrica está fora do ar.' },
  { modulo: 4, q: 'O que é mais importante para conservar medicamentos em um abrigo?', opcoes: ['Qualquer caixa de isopor', 'Refrigerador adequado com energia confiável', 'Deixar ao sol', 'Guardar na mochila'], certa: 1, explica: 'Alguns medicamentos e vacinas precisam de refrigeração adequada e contínua, por isso o sistema precisa ser bem dimensionado.' },
  { modulo: 4, q: 'Um sistema solar sem bateria em um abrigo...', opcoes: ['Funciona normalmente à noite', 'Só fornece energia enquanto há luz', 'Funciona melhor à noite', 'Não funciona nunca'], certa: 1, explica: 'Sem bateria, a energia só existe enquanto o painel recebe luz.' },
]

export type Nivel = { nome: string; min: number; msg: string; emoji: string }

/** Classificação por porcentagem de acertos. */
export const NIVEIS: Nivel[] = [
  { nome: 'Mestre da Energia', min: 90, emoji: '🏆', msg: 'Você domina a energia solar! Que tal explicar para alguém da sua casa?' },
  { nome: 'Cientista Solar', min: 70, emoji: '🔬', msg: 'Excelente! Você entende muito bem como o Sol vira energia.' },
  { nome: 'Explorador Solar', min: 40, emoji: '🧭', msg: 'Bom caminho! Explore os módulos para brilhar ainda mais.' },
  { nome: 'Aprendiz Solar', min: 0, emoji: '🌱', msg: 'Todo cientista começa aprendendo. Visite os módulos e tente de novo!' },
]

export const nivelPor = (pct: number) => NIVEIS.find((n) => pct >= n.min) ?? NIVEIS[NIVEIS.length - 1]
