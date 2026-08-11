import { usePresence } from '../hooks/usePresence'

export function ListenerCount() {
  const count = usePresence()
  if (count === null) return null

  return (
    <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.28em] text-cream/50 uppercase">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold/70" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
      </span>
      {count} listening now
    </p>
  )
}
