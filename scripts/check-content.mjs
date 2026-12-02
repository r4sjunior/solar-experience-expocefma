// Verificações automáticas de conteúdo: rode com `npm test`.
import { readFileSync } from 'node:fs'

let falhas = 0
const ok = (cond, msg) => {
  if (!cond) {
    falhas++
    console.error('✗', msg)
  } else console.log('✓', msg)
}

// 1) Labirintos do "Caça aos Elétrons": precisam ter solução sem pisar em curto-circuito.
const mazes = JSON.parse(readFileSync(new URL('../src/data/mazes.json', import.meta.url), 'utf8'))
mazes.forEach((m, i) => {
  const g = m.mapa
  const W = g[0].length
  ok(g.every((r) => r.length === W), `Fase ${i + 1}: todas as linhas com ${W} colunas`)
  let s, l
  g.forEach((row, r) => [...row].forEach((ch, c) => { if (ch === 'S') s = [r, c]; if (ch === 'L') l = [r, c] }))
  ok(s && l, `Fase ${i + 1}: tem início (S) e lâmpada (L)`)
  const seen = new Set([s.join()])
  const q = [s]
  while (q.length) {
    const [r, c] = q.shift()
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr, nc = c + dc, ch = g[nr]?.[nc]
      if (!ch || ch === '#' || ch === 'X' || seen.has(`${nr},${nc}`)) continue
      seen.add(`${nr},${nc}`)
      q.push([nr, nc])
    }
  }
  ok(seen.has(l.join()), `Fase ${i + 1}: lâmpada alcançável sem curto-circuito`)
  m.patrulhas.forEach((rota, k) => {
    ok(rota.every(([r, c]) => g[r]?.[c] && g[r][c] !== '#'), `Fase ${i + 1}: patrulha ${k + 1} anda só por fios`)
    ok(rota.every((p, j) => j === 0 || Math.abs(p[0] - rota[j - 1][0]) + Math.abs(p[1] - rota[j - 1][1]) === 1), `Fase ${i + 1}: patrulha ${k + 1} é contínua`)
  })
})

// 2) Quiz: pelo menos 15 perguntas, 4 alternativas, resposta válida, todos os módulos.
const src = readFileSync(new URL('../src/data/games.ts', import.meta.url), 'utf8')
const perguntas = [...src.matchAll(/\{ modulo: (\d), q: '([^']+)', opcoes: \[([^\]]+)\], certa: (\d)/g)]
ok(perguntas.length >= 15, `Quiz tem ${perguntas.length} perguntas (mínimo 15)`)
ok(perguntas.every((p) => p[3].split("', '").length === 4), 'Todas as perguntas têm 4 alternativas')
ok(perguntas.every((p) => Number(p[4]) <= 3), 'Índices de resposta certa válidos')
ok(new Set(perguntas.map((p) => p[1])).size === 4, 'Quiz cobre os 4 módulos')
ok(new Set(perguntas.map((p) => p[2])).size === perguntas.length, 'Perguntas sem repetição')
const mitos = [...src.matchAll(/\{ frase: '([^']+)', verdade: (true|false)/g)]
ok(mitos.length >= 10, `Mito ou Verdade tem ${mitos.length} afirmações (mínimo 10)`)
ok(mitos.some((m) => m[2] === 'true') && mitos.some((m) => m[2] === 'false'), 'Há mitos e verdades')

if (falhas) {
  console.error(`\n${falhas} verificação(ões) falharam.`)
  process.exit(1)
}
console.log('\nTudo certo!')
