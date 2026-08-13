import { usePlayer } from '../player/PlayerProvider'
import { formatTime } from '../lib/shuffle'
import { thumbnailFor } from '../lib/youtube'

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M8 5.5v13l11-6.5z" />
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M7 5h3.2v14H7zM13.8 5H17v14h-3.2z" />
    </svg>
  )
}

function NextIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M6 5.5v13L15 12zM16.5 5H19v14h-2.5z" />
    </svg>
  )
}

function PrevIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M18 5.5v13L9 12zM7.5 5H5v14h2.5z" />
    </svg>
  )
}

export function PlayerBar() {
  const { song, station, needsTap, isPlaying, isBuffering, position, duration, stalled, toggle, next, prev, seekTo } =
    usePlayer()

  const pct = duration > 0 ? Math.min(100, (position / duration) * 100) : 0

  const statusLine = stalled
    ? 'Nothing playable right now'
    : needsTap
      ? 'Tuning in…'
      : isBuffering
        ? 'Buffering…'
        : song
          ? `${song.singer} · ${song.film} ${song.year}`
          : 'Tuning in…'

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:bottom-8 sm:left-1/2 sm:right-auto sm:w-[32rem] sm:-translate-x-1/2 z-50">
      <div className="flex items-center gap-3 rounded-full border border-white/15 bg-gradient-to-br from-white/5 to-soot/30 backdrop-blur-[40px] shadow-[0_16px_40px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.25)] px-2 py-2 sm:px-3 sm:py-2">
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-brick-deep sm:h-14 sm:w-14 shadow-[0_4px_12px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.3)]">
          {song && (
            <img
              src={thumbnailFor(song.youtubeId)}
              alt=""
              loading="lazy"
              decoding="async"
              className={`h-full w-full object-cover transition-opacity duration-500 ${
                needsTap ? 'opacity-50' : 'opacity-100'
              }`}
            />
          )}
        </div>

        <div className="min-w-0 flex-1 py-1">
          <p className="truncate text-[13px] leading-tight font-semibold text-cream sm:text-sm drop-shadow-sm">
            {song ? song.title : 'Mistri Radio'}
          </p>
          <p className="mt-0.5 truncate text-[11px] leading-tight text-cream/70">{statusLine}</p>
          
          <div className="mt-2 relative h-3 w-full group flex items-center">
            <div className="absolute w-full h-1 rounded-full bg-cream/10 pointer-events-none" />
            <div
              className="absolute h-1 rounded-full bg-gold transition-[width] duration-200 ease-linear pointer-events-none"
              style={{ width: `${pct}%` }}
            />
            <input
              type="range"
              min="0"
              max={duration || 100}
              value={position || 0}
              onChange={(e) => seekTo(Number(e.target.value))}
              className="absolute w-full h-full opacity-0 cursor-pointer m-0 z-10"
              aria-label="Seek time"
            />
          </div>
        </div>

        <div className="shrink-0 text-right font-mono text-[9px] tabular-nums text-cream/50 tracking-widest max-[380px]:hidden mr-1">
          <div>{formatTime(position)}</div>
          <div className="uppercase mt-1">{station.name || 'ALL SONGS'}</div>
        </div>

        <button
          type="button"
          onClick={prev}
          aria-label="Previous song"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-cream/80 transition-all hover:bg-cream/10 hover:text-cream active:scale-95 ml-1 sm:ml-0"
        >
          <PrevIcon />
        </button>

        <button
          type="button"
          onClick={toggle}
          aria-label={needsTap ? 'Tune in' : isPlaying ? 'Pause' : 'Play'}
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold text-soot shadow-md transition-transform hover:scale-105 active:scale-95"
        >
          {needsTap ? (
            <span className="relative flex h-5 w-5 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-soot/30" />
              <PlayIcon />
            </span>
          ) : isPlaying ? (
            <PauseIcon />
          ) : (
            <PlayIcon />
          )}
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next song"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-cream/80 transition-all hover:bg-cream/10 hover:text-cream active:scale-95 mr-1"
        >
          <NextIcon />
        </button>
      </div>
    </div>
  )
}
