import { lazy, Suspense } from 'react'
import { Layout } from './components/Layout'
import { useRoute } from './lib/router'
import Home from './pages/Home'

const Modulo1 = lazy(() => import('./pages/Modulo1'))
const Modulo2 = lazy(() => import('./pages/Modulo2'))
const Modulo3 = lazy(() => import('./pages/Modulo3'))
const Modulo4 = lazy(() => import('./pages/Modulo4'))
const Lab = lazy(() => import('./pages/Lab'))
const Jogos = lazy(() => import('./pages/Jogos'))
const Desafio = lazy(() => import('./pages/Desafio'))
const Apresentacao = lazy(() => import('./pages/Apresentacao'))
const Referencias = lazy(() => import('./pages/Referencias'))
const Eletrons = lazy(() => import('./games/Eletrons'))
const MitoVerdade = lazy(() => import('./games/MitoVerdade'))
const Engenheiro = lazy(() => import('./games/Engenheiro'))
const Quiz = lazy(() => import('./games/Quiz'))

function route(path: string) {
  switch (path) {
    case '/':
      return <Home />
    case '/modulo/1':
      return <Modulo1 />
    case '/modulo/2':
      return <Modulo2 />
    case '/modulo/3':
      return <Modulo3 />
    case '/modulo/4':
      return <Modulo4 />
    case '/lab':
      return <Lab />
    case '/jogos':
      return <Jogos />
    case '/jogos/eletrons':
      return <Eletrons />
    case '/jogos/mito-ou-verdade':
      return <MitoVerdade />
    case '/jogos/engenheiro':
      return <Engenheiro />
    case '/jogos/quiz':
      return <Quiz />
    case '/desafio':
      return <Desafio />
    case '/referencias':
      return <Referencias />
    default:
      return <Home />
  }
}

export default function App() {
  const path = useRoute()
  // O modo apresentação ocupa a tela toda, sem o menu do app.
  if (path.startsWith('/apresentacao')) {
    return (
      <Suspense fallback={<Loading />}>
        <Apresentacao />
      </Suspense>
    )
  }
  return (
    <Layout path={path}>
      <Suspense fallback={<Loading />}>
        <div key={path}>{route(path)}</div>
      </Suspense>
    </Layout>
  )
}

function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="h-14 w-14 animate-spin rounded-full border-4 border-sun-400 border-t-transparent" aria-label="Carregando" />
    </div>
  )
}
