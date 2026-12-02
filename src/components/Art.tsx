import { motion } from 'framer-motion'

/** Sol animado com coroa e raios. */
export function SunArt({ size = 200, intensity = 1 }: { size?: number | string; intensity?: number }) {
  const rays = Array.from({ length: 16 })
  return (
    <svg width={size} height={size} viewBox="-100 -100 200 200" aria-hidden>
      <defs>
        <radialGradient id="sun-core" cx="40%" cy="40%" r="60%">
          <stop offset="0" stopColor="#fffbe0" />
          <stop offset=".45" stopColor="#ffd84a" />
          <stop offset=".85" stopColor="#ff9233" />
          <stop offset="1" stopColor="#ff7a00" />
        </radialGradient>
        <radialGradient id="sun-halo">
          <stop offset=".4" stopColor="#ffc21a" stopOpacity=".55" />
          <stop offset="1" stopColor="#ff7a00" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle r="98" fill="url(#sun-halo)" opacity={0.4 + 0.6 * intensity} className="animate-pulse-glow" />
      <g className="animate-spin-slow" style={{ transformOrigin: 'center' }} opacity={0.3 + 0.7 * intensity}>
        {rays.map((_, i) => (
          <rect key={i} x="-3" y="-92" width="6" height={i % 2 ? 22 : 32} rx="3" fill="#ffc21a" transform={`rotate(${(i * 360) / rays.length})`} />
        ))}
      </g>
      <circle r="52" fill="url(#sun-core)" />
      <circle r="52" fill="none" stroke="#fff6c2" strokeOpacity=".5" strokeWidth="2" />
    </svg>
  )
}

/** Terra estilizada. */
export function EarthArt({ size = 120 }: { size?: number | string }) {
  return (
    <svg width={size} height={size} viewBox="-60 -60 120 120" aria-hidden>
      <defs>
        <radialGradient id="earth" cx="35%" cy="35%" r="70%">
          <stop offset="0" stopColor="#7cc8ff" />
          <stop offset=".7" stopColor="#1a8cff" />
          <stop offset="1" stopColor="#0a3a8a" />
        </radialGradient>
      </defs>
      <circle r="58" fill="#7cc8ff" opacity=".18" />
      <circle r="50" fill="url(#earth)" />
      <path d="M-30-20c10-12 25-8 28 2s-10 12-6 22-12 14-20 6-12-18-2-30zM10 10c8-6 22-2 24 8s-8 18-18 14-12-16-6-22zM8-38c8-2 18 2 16 8s-14 4-16-8z" fill="#3ddc84" opacity=".9" />
      <path d="M-50 0a50 50 0 0 0 100 0" fill="#030716" opacity=".25" />
    </svg>
  )
}

/** Painel solar visto de frente (grade de células). */
export function PanelArt({ width = 160, lit = 1, cols = 6, rows = 4 }: { width?: number; lit?: number; cols?: number; rows?: number }) {
  const w = 160
  const h = (w * rows) / cols
  const cw = (w - 8) / cols
  const ch = (h - 8) / rows
  return (
    <svg width={width} viewBox={`0 0 ${w} ${h}`} aria-hidden>
      <rect width={w} height={h} rx="4" fill="#c9d6ea" />
      {Array.from({ length: rows * cols }).map((_, k) => {
        const c = k % cols
        const r = Math.floor(k / cols)
        return (
          <g key={k}>
            <rect x={4 + c * cw + 0.8} y={4 + r * ch + 0.8} width={cw - 1.6} height={ch - 1.6} rx="1.5" fill="#123a7a" />
            <rect x={4 + c * cw + 0.8} y={4 + r * ch + 0.8} width={cw - 1.6} height={ch - 1.6} rx="1.5" fill="#7cc8ff" opacity={0.08 + 0.35 * lit} />
            <line x1={4 + c * cw + cw / 2} y1={4 + r * ch + 1} x2={4 + c * cw + cw / 2} y2={4 + r * ch + ch - 1} stroke="#c9d6ea" strokeWidth=".5" opacity=".7" />
          </g>
        )
      })}
    </svg>
  )
}

/** Fluxo de partículas (fótons) entre dois pontos. */
export function PhotonStream({ count = 6, from = { x: 0, y: 0 }, to = { x: 100, y: 0 }, duration = 2, color = '#ffd84a' }: { count?: number; from?: { x: number; y: number }; to?: { x: number; y: number }; duration?: number; color?: string }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <motion.circle
          key={i}
          r="3"
          fill={color}
          initial={{ cx: from.x, cy: from.y, opacity: 0 }}
          animate={{ cx: [from.x, to.x], cy: [from.y, to.y], opacity: [0, 1, 1, 0] }}
          transition={{ duration, repeat: Infinity, delay: (i * duration) / count, ease: 'linear' }}
          style={{ filter: `drop-shadow(0 0 4px ${color})` }}
        />
      ))}
    </>
  )
}
