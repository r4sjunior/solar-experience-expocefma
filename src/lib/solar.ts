/**
 * Modelos SIMPLIFICADOS usados nos simuladores. São educativos: mostram
 * tendências corretas (mais luz → mais energia, ângulo, sombra, nuvens),
 * mas não substituem um projeto feito por profissional habilitado.
 */

/** Potência de um painel de exemplo nas condições padrão de teste (1000 W/m²). */
export const PAINEL_W = 400

/** Fração de perdas típicas do sistema (calor, fiação, inversor) usada nos exemplos. */
export const FATOR_PERDAS = 0.8

/** Horas de sol pleno usadas nos exemplos (valor ilustrativo, varia por região e estação). */
export const HSP_EXEMPLO = 5

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))

/** Potência (W) de N painéis sob uma irradiância G (W/m²). */
export function potencia(paineis: number, irradiancia: number) {
  return paineis * PAINEL_W * (irradiancia / 1000) * FATOR_PERDAS
}

/**
 * Irradiância direta aproximada na superfície em função da altura do Sol,
 * usando a massa de ar (fórmula empírica de Meinel): I = 1353 · 0,7^(AM^0,678).
 */
export function irradianciaPorAltura(alturaGraus: number) {
  if (alturaGraus <= 0) return 0
  const zenite = ((90 - alturaGraus) * Math.PI) / 180
  const am = 1 / Math.max(Math.cos(zenite), 0.035)
  return 1353 * Math.pow(0.7, Math.pow(am, 0.678))
}

/**
 * Fator de incidência: cosseno do ângulo entre o raio de sol e a "frente" do painel.
 * Ângulos medidos no céu de 0° (horizonte leste) a 180° (horizonte oeste).
 * @param posSol posição do Sol no céu (0–180)
 * @param direcaoPainel para onde a frente do painel aponta (0–180; 90 = deitado, virado para cima)
 */
export function fatorIncidencia(posSol: number, direcaoPainel: number) {
  return clamp(Math.cos(((posSol - direcaoPainel) * Math.PI) / 180))
}

/** Altura do Sol acima do horizonte (0–90) a partir da posição no céu (0–180). */
export const alturaDoSol = (posSol: number) => (posSol <= 90 ? posSol : 180 - posSol)

export type Clima = {
  id: string
  nome: string
  emoji: string
  /** irradiância típica ilustrativa em W/m² */
  irradiancia: number
  descricao: string
}

export const CLIMAS: Clima[] = [
  { id: 'sol', nome: 'Sol forte', emoji: '☀️', irradiancia: 1000, descricao: 'Céu limpo perto do meio-dia: a luz chega quase toda direta.' },
  { id: 'parcial', nome: 'Parcialmente nublado', emoji: '🌤️', irradiancia: 550, descricao: 'Nuvens passam na frente do Sol e a geração sobe e desce.' },
  { id: 'nublado', nome: 'Nublado', emoji: '☁️', irradiancia: 200, descricao: 'Só chega luz difusa (espalhada pelas nuvens). A placa gera bem menos, mas não zera.' },
  { id: 'sombra', nome: 'Painel na sombra', emoji: '🌳', irradiancia: 100, descricao: 'Uma árvore ou prédio bloqueia o Sol direto. Sobra pouca luz difusa.' },
  { id: 'noite', nome: 'Noite', emoji: '🌙', irradiancia: 0, descricao: 'Sem luz do Sol, a placa não gera. Por isso existem baterias e a rede elétrica.' },
]

export type Aparelho = {
  id: string
  nome: string
  emoji: string
  /** potência típica aproximada (W) */
  watts: number
  /** horas de uso por dia no exemplo */
  horas: number
  /** precisa de corrente alternada (tomada comum)? */
  ca: boolean
  nota?: string
}

/** Valores típicos e aproximados. O valor real está na etiqueta de cada aparelho. */
export const APARELHOS_CASA: Aparelho[] = [
  { id: 'geladeira', nome: 'Geladeira', emoji: '🧊', watts: 50, horas: 24, ca: true, nota: 'O motor liga e desliga; 50 W é uma média ao longo do dia.' },
  { id: 'tv', nome: 'Televisão', emoji: '📺', watts: 90, horas: 5, ca: true },
  { id: 'lampadas', nome: 'Lâmpadas LED (5)', emoji: '💡', watts: 45, horas: 6, ca: true, nota: '5 lâmpadas de 9 W.' },
  { id: 'ventilador', nome: 'Ventilador', emoji: '🌀', watts: 100, horas: 8, ca: true },
  { id: 'computador', nome: 'Computador', emoji: '💻', watts: 150, horas: 4, ca: true },
  { id: 'chuveiro', nome: 'Chuveiro elétrico', emoji: '🚿', watts: 5500, horas: 0.5, ca: true, nota: 'Um dos aparelhos que mais gastam! Um aquecedor solar térmico ajuda muito aqui.' },
]

/** Energia diária de um aparelho em Wh. */
export const whDia = (a: Pick<Aparelho, 'watts' | 'horas'>, qtd = 1) => a.watts * a.horas * qtd

export const fmtW = (w: number) => (w >= 1000 ? `${(w / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 2 })} kW` : `${Math.round(w)} W`)
export const fmtWh = (wh: number) => (wh >= 1000 ? `${(wh / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 2 })} kWh` : `${Math.round(wh)} Wh`)
export const fmtN = (n: number, d = 0) => n.toLocaleString('pt-BR', { maximumFractionDigits: d, minimumFractionDigits: d })

/** Quantos painéis de exemplo atendem um consumo diário (Wh). */
export function paineisNecessarios(whPorDia: number) {
  const porPainel = PAINEL_W * HSP_EXEMPLO * FATOR_PERDAS // Wh/dia de um painel no exemplo
  return Math.max(1, Math.ceil(whPorDia / porPainel))
}

export function shuffle<T>(arr: readonly T[]): T[] {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
