import { useEffect, useState } from 'react'
import { Admin } from './pages/Admin'
import { Home } from './pages/Home'

type Route = 'home' | 'admin'

function readRoute(): Route {
  const path = window.location.pathname.replace(/\/+$/, '')
  const hash = window.location.hash
  if (path.endsWith('/admin') || hash === '#/admin' || hash === '#admin') return 'admin'
  return 'home'
}

export default function App() {
  const [route, setRoute] = useState<Route>(readRoute)

  useEffect(() => {
    const sync = () => setRoute(readRoute())
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  return route === 'admin' ? <Admin /> : <Home />
}
