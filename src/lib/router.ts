import { useEffect, useState } from 'react'

/**
 * Roteador simples por hash (#/modulo/1). Funciona em qualquer hospedagem
 * estática, inclusive offline, e o botão "voltar" do navegador funciona.
 */
export function getPath(): string {
  const h = window.location.hash.replace(/^#/, '')
  return h === '' ? '/' : h
}

export function useRoute(): string {
  const [path, setPath] = useState(getPath)
  useEffect(() => {
    const onChange = () => {
      setPath(getPath())
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return path
}

export function navigate(path: string) {
  window.location.hash = path
}
