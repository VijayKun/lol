import { useCallback, useEffect, useState } from 'react'
import { fetchVisitorCount, registerVisit } from './visitor'

export function useVisitorCount() {
  const [count, setCount] = useState<number | null>(null)
  const [refreshing, setRefreshing] = useState(false)

  const load = useCallback(async (register: boolean) => {
    setRefreshing(true)
    try {
      setCount(register ? await registerVisit() : await fetchVisitorCount())
    } catch {
      void 0
    } finally {
      setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    void load(true)
  }, [load])

  return { count, refreshing, refresh: () => void load(false) }
}
