import { useEffect, useState } from 'react'

const URL = import.meta.env.VITE_SUPABASE_URL
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY

/**
 * Live listener count over Supabase Realtime presence.
 *
 * Returns `null` when presence isn't configured or hasn't synced yet, so the
 * UI can simply hide the readout instead of showing a wrong number. The
 * client is imported dynamically — it's the heaviest dependency here and
 * nothing about playback should wait on it.
 */
export function usePresence(): number | null {
  const [count, setCount] = useState<number | null>(null)

  useEffect(() => {
    if (!URL || !KEY) return

    let disposed = false
    let cleanup: (() => void) | undefined

    import('@supabase/supabase-js')
      .then(({ createClient }) => {
        if (disposed) return

        const client = createClient(URL, KEY, {
          realtime: { params: { eventsPerSecond: 1 } },
        })
        const channel = client.channel('mistri-radio', {
          config: { presence: { key: crypto.randomUUID() } },
        })

        channel
          .on('presence', { event: 'sync' }, () => {
            if (!disposed) setCount(Object.keys(channel.presenceState()).length)
          })
          .subscribe((status) => {
            if (status === 'SUBSCRIBED') {
              void channel.track({ at: Date.now() })
            }
          })

        cleanup = () => {
          void channel.unsubscribe()
          void client.removeAllChannels()
        }
      })
      .catch(() => {
        // Patchy connectivity — a missing listener count is not worth surfacing.
      })

    return () => {
      disposed = true
      cleanup?.()
    }
  }, [])

  return count
}
