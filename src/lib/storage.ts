import { useCallback, useEffect, useState } from 'react'

const KEY = 'solar-experience:v1'

export type Progress = {
  /** módulos/áreas visitados */
  visited: string[]
  /** melhores pontuações por jogo */
  best: Record<string, number>
}

const empty: Progress = { visited: [], best: {} }

function read(): Progress {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty
    const p = JSON.parse(raw) as Partial<Progress>
    return { visited: p.visited ?? [], best: p.best ?? {} }
  } catch {
    return empty
  }
}

function write(p: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p))
  } catch {
    /* modo privado ou armazenamento cheio: segue sem salvar */
  }
  window.dispatchEvent(new Event('solar-progress'))
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(read)

  useEffect(() => {
    const sync = () => setProgress(read())
    window.addEventListener('solar-progress', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('solar-progress', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const markVisited = useCallback((id: string) => {
    const p = read()
    if (!p.visited.includes(id)) write({ ...p, visited: [...p.visited, id] })
  }, [])

  /** grava a pontuação; devolve true se for recorde */
  const saveScore = useCallback((game: string, score: number) => {
    const p = read()
    const prev = p.best[game] ?? -1
    if (score > prev) {
      write({ ...p, best: { ...p.best, [game]: score } })
      return true
    }
    return false
  }, [])

  const reset = useCallback(() => write(empty), [])

  return { progress, markVisited, saveScore, reset }
}

export function useVisit(id: string) {
  const { markVisited } = useProgress()
  useEffect(() => markVisited(id), [id, markVisited])
}
