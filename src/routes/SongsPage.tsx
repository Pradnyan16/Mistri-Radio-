import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import songsData from '../data/songs.json'
import type { Song } from '../types'
import { Footer } from '../components/Footer'
import { BackLink } from '../components/BackLink'
import { SongList } from '../components/SongList'
import { usePlayer, ALL_STATION, type Station } from '../player/PlayerProvider'

const songs = songsData as Song[]

// Extract unique singers from the comma-separated singer field of each song
export const allSingers = Array.from(
  new Set(
    songs.flatMap((s) => s.singer.split(',').map((name) => name.trim()))
  )
)
  .filter(Boolean)
  .sort()

export function SongsPage() {
  const { playStation, playSong, station } = usePlayer()
  const [searchParams, setSearchParams] = useSearchParams()
  const selectedSinger = searchParams.get('singer')

  const filteredSongs = useMemo(() => {
    if (!selectedSinger) return songs
    return songs.filter((s) => s.singer.includes(selectedSinger))
  }, [selectedSinger])

  const dynamicStation: Station = useMemo(() => {
    if (!selectedSinger) return ALL_STATION
    return {
      slug: `singer-${selectedSinger}`,
      name: `Singer: ${selectedSinger}`,
      hindiName: selectedSinger,
    }
  }, [selectedSinger])

  const isLive = station.slug === dynamicStation.slug

  return (
    <>
      <div className="bg-soot/40 backdrop-blur-md border-t border-cream/10 shadow-[0_-10px_40px_rgba(0,0,0,0.3)] mt-[15vh]">
        <div className="mx-auto max-w-3xl px-5 pt-12 pb-28 sm:px-8 sm:pt-16 sm:pb-32">
          <BackLink />

          <h1
            lang="mr"
            className="deva mt-6 text-[clamp(2rem,8vw,3.5rem)] leading-[0.95] font-bold text-cream"
          >
            {selectedSinger ? selectedSinger : 'सगळी गाणी'}
          </h1>
          <p className="mt-2 font-mono text-[10px] tracking-[0.45em] text-cream/65 uppercase">
            {selectedSinger ? 'Artist Filter' : 'All songs'} · {filteredSongs.length}
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() =>
                playStation(
                  dynamicStation,
                  selectedSinger ? filteredSongs.map((s) => s.id) : undefined
                )
              }
              disabled={isLive || filteredSongs.length === 0}
              className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-soot transition-transform active:scale-95 disabled:bg-cream/15 disabled:text-cream/60 whitespace-nowrap"
            >
              {isLive ? 'Playing now' : `Shuffle ${selectedSinger ? 'artist' : 'everything'}`}
            </button>

            <div className="relative flex-1 max-w-sm">
              <select
                value={selectedSinger || ''}
                onChange={(e) => {
                  const val = e.target.value
                  if (val) setSearchParams({ singer: val })
                  else setSearchParams({})
                }}
                className="w-full appearance-none rounded-xl border border-cream/20 bg-soot/60 px-4 py-3 text-sm text-cream/90 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
              >
                <option value="">All Singers</option>
                {allSingers.map((singer) => (
                  <option key={singer} value={singer}>
                    {singer}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-cream/50">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                </svg>
              </div>
            </div>
          </div>

          <SongList
            songs={filteredSongs}
            className="mt-10"
            onPlay={(song) =>
              playSong(
                song,
                dynamicStation,
                selectedSinger ? filteredSongs.map((s) => s.id) : undefined
              )
            }
          />

          <Footer />
        </div>
      </div>
    </>
  )
}
