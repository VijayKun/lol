import { useEffect, useState } from 'react'
import { getMedia } from './idb'

const IDB_PREFIX = 'idb:'

export function isManagedUrl(url: string): boolean {
  return url.startsWith(IDB_PREFIX)
}

export function mediaKey(url: string): string {
  return url.slice(IDB_PREFIX.length)
}

export function managedUrl(id: string): string {
  return `${IDB_PREFIX}${id}`
}

interface MediaState {
  src: string
  loading: boolean
}

export function useMediaUrl(url: string): MediaState {
  const [state, setState] = useState<MediaState>(() => ({
    src: url && !isManagedUrl(url) ? url : '',
    loading: Boolean(url) && isManagedUrl(url),
  }))

  useEffect(() => {
    if (!url) {
      setState({ src: '', loading: false })
      return
    }
    if (!isManagedUrl(url)) {
      setState({ src: url, loading: false })
      return
    }

    let cancelled = false
    let objectUrl = ''
    setState({ src: '', loading: true })

    getMedia(mediaKey(url))
      .then((blob) => {
        if (cancelled) return
        if (!blob) {
          setState({ src: '', loading: false })
          return
        }
        objectUrl = URL.createObjectURL(blob)
        setState({ src: objectUrl, loading: false })
      })
      .catch(() => {
        if (!cancelled) setState({ src: '', loading: false })
      })

    return () => {
      cancelled = true
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [url])

  return state
}
