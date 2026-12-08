import { useState, useEffect } from 'react'
import { Admin } from './pages/Admin'
import { Home } from './pages/Home'
import { setHasInteracted } from './components/AmbientAudio'

type Route = 'home' | 'admin'

function readRoute(): Route {
  const path = window.location.pathname.replace(/\/+$/, '')
  const hash = window.location.hash
  if (path.endsWith('/admin') || hash === '#/admin' || hash === '#admin') return 'admin'
  return 'home'
}

export default function App() {
  const [route, setRoute] = useState<Route>(readRoute())
  const [showOverlay, setShowOverlay] = useState(true)
  const [ready, setReady] = useState(false)
  const [blockClicks, setBlockClicks] = useState(false)

  useEffect(() => {
    const sync = () => setRoute(readRoute())
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  const handleInteraction = (e: React.SyntheticEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setHasInteracted(true)
    setShowOverlay(false)
    setBlockClicks(true)
    setTimeout(() => {
      setBlockClicks(false)
      setReady(true)
    }, 400)
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowOverlay(false)
      setReady(true)
    }, 10000)
    return () => clearTimeout(timer)
  }, [])

  const children = route === 'admin' ? <Admin /> : <Home />
  const shouldShowOverlay = showOverlay && route === 'home'

  return (
    <>
      {shouldShowOverlay && (
        <div
          className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-black/60 select-none"
          onClick={handleInteraction}
          onPointerDown={handleInteraction}
          role="button"
          tabIndex={0}
          aria-label="Click to continue"
          style={{ backdropFilter: 'blur(12px)' }}
        >
          <div className="pointer-events-none text-center">
            <div className="mb-4 text-3xl font-bold text-white">^_^</div>
            <div className="text-gray-400">click to continue</div>
          </div>
        </div>
      )}

      {blockClicks && (
        <div className="fixed inset-0 z-40 bg-transparent" />
      )}

      <div style={{ opacity: ready ? 1 : 0, transition: 'opacity 0.4s ease' }}>
        {children}
      </div>
    </>
  )
}
