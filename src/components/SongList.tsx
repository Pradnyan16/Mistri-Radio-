import type { Song } from '../types'
import { usePlayer } from '../player/PlayerProvider'

export function SongList({ songs, onPlay, className = '' }: { songs: Song[]; onPlay?: (song: Song) => void; className?: string }) {
  const { song: current } = usePlayer()

  return (
    <ul className={`divide-y divide-cream/8 ${className}`}>
      {songs.map((s) => {
        const isCurrent = current?.id === s.id
        return (
          <li key={s.id}>
            <button
              onClick={() => onPlay?.(s)}
              className="w-full flex items-baseline gap-3 py-3 text-left transition-colors hover:bg-cream/5 px-2 -mx-2 rounded-lg"
            >
              <span
                aria-hidden="true"
                className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                  isCurrent ? 'bg-gold' : 'bg-cream/20'
                }`}
              />
              <div className="min-w-0 flex-1">
                <p
                  className={`truncate text-[15px] font-medium ${
                    isCurrent ? 'text-gold' : 'text-cream/90'
                  }`}
                >
                  {s.title}
                  {isCurrent && <span className="sr-only"> — playing now</span>}
                </p>
                <p className="truncate text-[12px] text-cream/45">
                  {s.singer} · {s.film} {s.year}
                </p>
              </div>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
