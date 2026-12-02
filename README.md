# ☀️ SOLAR EXPERIENCE — EXPOCEFMA

**Uma jornada interativa pelo universo da energia solar.**
Trabalho do **8º Ano Vespertino — Escola Flores de Maria** para a feira de ciências **EXPOCEFMA**.

> O SOL É A FONTE. O CONHECIMENTO É A ENERGIA DO FUTURO!

## O que tem no app

| Área | Rota | Conteúdo |
|---|---|---|
| Início | `#/` | Animação Sol → Terra, 4 caminhos do conhecimento, atalhos |
| Módulo 1 — Luiz Gustavo | `#/modulo/1` | 5 etapas clicáveis da viagem da luz, “corrida da luz” (8 min 20 s), experimento de intensidade |
| Módulo 2 — Miguel Seabra | `#/modulo/2` | Perguntas e respostas, painel em corte (camadas clicáveis), sequência animada em 5 passos, casa digital, simulador (luz, nº de painéis, sol/nublado/sombra) |
| Módulo 3 — Arthur Gabriel | `#/modulo/3` | Benefícios, comparação Solar × Fósseis, cidade “ENERGIA LIMPA” com indicadores ilustrativos, ciclo de vida e reciclagem |
| Módulo 4 — Luiz Henrique | `#/modulo/4` | Abrigo após enchente montado passo a passo (dia/noite), usos em emergências, simulador “MONTE SEU ABRIGO SOLAR” |
| Laboratório Solar | `#/lab` | Ângulo do Sol, sombra no painel (arrastar objetos, diodos de bypass), ensolarado × nublado, energia para uma casa |
| Games | `#/jogos` | Caça aos Elétrons (3 fases), Mito ou Verdade, Desafio do Engenheiro Solar (3 clientes), Quiz EXPOCEFMA (15 de 23 perguntas, cronômetro opcional, 4 níveis) |
| Desafio Final | `#/desafio` | 4 desafios (um por aluno) + tela “PARABÉNS! VOCÊ DESCOBRIU O PODER DA ENERGIA SOLAR!” |
| Modo Apresentação | `#/apresentacao` | 23 slides no roteiro de 8 partes, fala sugerida para cada aluno, tela cheia |
| Fontes | `#/referencias` | Referências (MME, ANEEL, EPE, INPE, NREL, IEA, NASA, DOE, IRENA) e notas sobre os simuladores |

“Você sabia?” aparece em várias telas. Recordes e módulos visitados ficam salvos no navegador (localStorage).

## Modo Apresentação — atalhos

- **→ / Espaço / Enter**: avançar · **←**: voltar
- **F**: tela cheia · **N**: mostrar/ocultar a fala sugerida
- No celular/tablet: deslize o dedo para os lados
- Botão **Roteiro**: pula direto para a parte de cada aluno

## Rodar no computador

Precisa do [Node.js](https://nodejs.org) 20 ou mais novo.

```bash
npm install
npm run dev        # abre em http://localhost:5173
```

Outros comandos:

```bash
npm run build      # gera a versão final em dist/
npm run preview    # testa a versão final em http://localhost:4173
npm test           # confere labirintos e dados do quiz
```

## Publicar na Vercel

**Pelo site (mais fácil):**
1. Suba esta pasta para um repositório no GitHub.
2. Em [vercel.com/new](https://vercel.com/new), importe o repositório.
3. A Vercel detecta **Vite** sozinha (build `npm run build`, saída `dist`). Clique em **Deploy**.

**Pela linha de comando:**
```bash
npm i -g vercel
vercel           # primeira vez: cria o projeto (prévia)
vercel --prod    # publica a versão oficial
```

Sem banco de dados, sem login e sem variáveis de ambiente.

## Funciona sem internet na feira

O app é um PWA: depois de abrir o site **uma vez com internet**, ele fica guardado no navegador e jogos, simuladores e apresentação funcionam offline. Dica: abra todas as telas uma vez antes da feira, no aparelho que será usado. Em tablet/celular, “Adicionar à tela inicial” deixa o app em tela cheia.

## Precisão científica

- Os simuladores são **educativos** e estão sempre marcados como tal. Usam: painel de exemplo de 400 W, 20% de perdas, 5 horas de sol pleno, potências típicas de aparelhos e uma fórmula simplificada de massa de ar (Meinel) para o ângulo do Sol.
- Os números da cidade (Módulo 3) e do abrigo (Módulo 4) são exemplos de cálculo, não dados reais nem projeto de instalação.
- Dados citados: distância Sol–Terra (~150 milhões de km), tempo da luz (~8 min 20 s), balanço de radiação (~29% refletida, ~23% absorvida pela atmosfera, ~48% pela superfície — NASA), matriz elétrica brasileira mais de 80% renovável (EPE/BEN), efeito fotovoltaico (Becquerel, 1839), primeira célula de silício prática (Bell Labs, 1954).

## Tecnologia

React 19 · Vite · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide Icons · vite-plugin-pwa.

```
src/
  pages/        telas (Home, Módulos 1–4, Lab, Jogos, Desafio, Apresentação, Referências)
  games/        os 4 jogos
  components/   UI reutilizável (botões, cards, sliders, medidores, Você sabia?, layout)
  data/         textos, quiz, mitos, labirintos, slides, referências
  lib/          roteador por hash, progresso salvo e modelos de simulação
```
