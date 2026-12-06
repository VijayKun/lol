import { useState, useEffect, useRef } from 'react'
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
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sync = () => setRoute(readRoute())
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    
    const handleTouchStart = (e: TouchEvent) => {
      if (overlayRef.current && !overlayRef.current.contains(e.target as Node)) {
        return
      }
      e.preventDefault()
      handleInteraction()
    }
    
    const handleClick = (e: MouseEvent) => {
      if (overlayRef.current && !overlayRef.current.contains(e.target as Node)) {
        return
      }
      e.preventDefault()
      handleInteraction()
    }
    
    if (showOverlay) {
      document.addEventListener('touchend', handleTouchStart, { capture: true })
      document.addEventListener('click', handleClick, { capture: true })
    }
    
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
      document.removeEventListener('touchend', handleTouchStart, { capture: true })
      document.removeEventListener('click', handleClick, { capture: true })
    }
  }, [showOverlay])

  const handleInteraction = () => {
    setHasInteracted(true)
    setShowOverlay(false)
    setTimeout(() => setReady(true), 300)
  }

  useEffect(() => {
    const timer = setTimeout(() => {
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
          ref={overlayRef}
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