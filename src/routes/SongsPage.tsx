import songsData from '../data/songs.json'
import type { Song } from '../types'
import { Footer } from '../components/Footer'
import { BackLink } from '../components/BackLink'
import { SongList } from '../components/SongList'
import { usePlayer, ALL_STATION } from '../player/PlayerProvider'

const songs = songsData as Song[]

export function SongsPage() {
  const { playStation, playSong, station } = usePlayer()
  const isLive = station.slug === null

  return (
    <>
      <div className="bg-soot/40 backdrop-blur-md border-t border-cream/10 shadow-[0_-10px_40px_rgba(0,0,0,0.3)] mt-[15vh]">
        <div className="mx-auto max-w-3xl px-5 pt-12 pb-28 sm:px-8 sm:pt-16 sm:pb-32">
          <BackLink />

      <h1 lang="mr" className="deva mt-6 text-[clamp(2rem,8vw,3.5rem)] leading-[0.95] font-bold text-cream">
        सगळी गाणी
      </h1>
      <p className="mt-2 font-mono text-[10px] tracking-[0.45em] text-cream/65 uppercase">
        All songs · {songs.length}
      </p>

      <button
        type="button"
        onClick={() => playStation(ALL_STATION)}
        disabled={isLive}
        className="mt-7 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-soot transition-transform active:scale-95 disabled:bg-cream/15 disabled:text-cream/60"
      >
        {isLive ? 'Playing now' : 'Shuffle everything'}
      </button>

      <SongList 
        songs={songs} 
        className="mt-10" 
        onPlay={(song) => playSong(song, ALL_STATION)}
      />

          <Footer />
        </div>
      </div>
    </>
  )
}
