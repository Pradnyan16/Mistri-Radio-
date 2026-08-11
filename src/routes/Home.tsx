import { Link, useNavigate } from 'react-router-dom'
import playlistsData from '../data/playlists.json'
import type { Playlist } from '../types'
import { Wordmark } from '../components/Wordmark'
import { ListenerCount } from '../components/ListenerCount'
import { Footer } from '../components/Footer'
import { ALL_SONGS } from '../player/PlayerProvider'
import { allSingers } from './SongsPage'

const playlists = playlistsData as Playlist[]

export function Home() {
  const navigate = useNavigate()

  return (
    <>
      <div className="mx-auto flex min-h-[100dvh] max-w-5xl flex-col items-center justify-center px-5 sm:px-8 text-center pointer-events-none select-none">
        <h1
          lang="mr"
          className="deva text-[clamp(3.5rem,15vw,8rem)] leading-[0.85] font-bold text-cream drop-shadow-[0_4px_32px_rgba(35,21,15,0.8)] flex flex-col"
        >
          <span>मिस्त्री</span>
          <span>रेडिओ</span>
        </h1>
        <p className="mt-6 sm:mt-8 font-mono text-[10px] sm:text-[13px] tracking-[0.5em] sm:tracking-[0.8em] text-cream/90 uppercase drop-shadow-[0_2px_12px_rgba(35,21,15,0.9)]">
          Mistri Radio · Din Bhar, Raat Bhar
        </p>
      </div>

      <div className="bg-soot/40 backdrop-blur-md border-t border-cream/10 shadow-[0_-10px_40px_rgba(0,0,0,0.3)]">
        <div className="mx-auto max-w-3xl px-5 pt-12 pb-28 sm:px-8 sm:pt-16 sm:pb-32">
          <div className="mb-12 scale-90 origin-left opacity-90">
            <Wordmark as="p" />
          </div>

          <p className="max-w-xl text-[15px] leading-relaxed text-cream/85 sm:text-base">
        Purani Hindi filmi gaane, round the clock — the kind of tape that keeps running at a
        building site all day. Free to listen. No app, no login, nothing to download.
      </p>

      <div className="mt-6">
        <ListenerCount />
      </div>

      <section className="mt-11">
        <h2 className="font-mono text-[10px] tracking-[0.28em] text-cream/55 uppercase">
          Rotations
        </h2>
        <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {playlists.map((p) => (
            <li key={p.slug}>
              <Link
                to={`/playlists/${p.slug}`}
                className="group flex items-baseline gap-2.5 text-cream/90 transition-colors hover:text-gold"
              >
                <span className="text-[15px] font-semibold sm:text-base">{p.name}</span>
                <span lang="mr" className="deva text-[13px] text-cream/45 group-hover:text-gold/70">
                  {p.hindiName}
                </span>
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/songs"
              className="flex items-baseline gap-2.5 text-cream/90 transition-colors hover:text-gold"
            >
              <span className="text-[15px] font-semibold sm:text-base">All songs</span>
              <span className="font-mono text-[11px] text-cream/40">{ALL_SONGS.length}</span>
            </Link>
          </li>
        </ul>
      </section>

      <section className="mt-11">
        <h2 className="font-mono text-[10px] tracking-[0.28em] text-cream/55 uppercase">
          Artists
        </h2>
        <div className="mt-4 max-w-sm relative">
          <select
            onChange={(e) => {
              if (e.target.value) {
                navigate(`/songs?singer=${encodeURIComponent(e.target.value)}`)
              }
            }}
            className="w-full appearance-none rounded-xl border border-cream/20 bg-soot/60 px-4 py-3 text-sm text-cream/90 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold cursor-pointer"
          >
            <option value="">Select an artist...</option>
            {allSingers.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-cream/50">
            <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
              <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
            </svg>
          </div>
        </div>
      </section>

      <Footer />
        </div>
      </div>
    </>
  )
}
