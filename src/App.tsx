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

let isOverlayActive = false

export default function App() {
  const [route, setRoute] = useState<Route>(readRoute())
  const [showOverlay, setShowOverlay] = useState(true)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const sync = () => setRoute(readRoute())
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)

    const stopPropagation = (e: Event) => {
      if (isOverlayActive) {
        e.stopPropagation()
      }
    }

    if (showOverlay) {
      isOverlayActive = true
      document.addEventListener('mousedown', stopPropagation, true)
      document.addEventListener('touchstart', stopPropagation, true)
    }

    return () => {
      isOverlayActive = false
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
      document.removeEventListener('mousedown', stopPropagation, true)
      document.removeEventListener('touchstart', stopPropagation, true)
    }
  }, [showOverlay])

  const handleInteraction = () => {
    isOverlayActive = false
    setHasInteracted(true)
    setShowOverlay(false)
    setTimeout(() => setReady(true), 300)
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      isOverlayActive = false
      setShowOverlay(false)
      setTimeout(() => setReady(true), 300)
    }, 10000)
    return () => clearTimeout(timer)
  }, [])

  const children = route === 'admin' ? <Admin /> : <Home />

  return (
    <>
      {showOverlay && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center cursor-pointer"
          onClick={handleInteraction}
          onTouchStart={handleInteraction}
          role="button"
          tabIndex={0}
          aria-label="Click to continue"
          style={{ backdropFilter: 'blur(12px)' }}
        >
          <div className="text-center">
            <div className="mb-4 text-3xl font-bold text-white">rogor.fun</div>
            <div className="text-gray-400">click to continue</div>
          </div>
        </div>
      )}
      <div style={{ opacity: ready ? 1 : 0, transition: 'opacity 0.5s ease' }}>
        {children}
      </div>
    </>
  )
}