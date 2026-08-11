import { Link, useParams } from 'react-router-dom'
import playlistsData from '../data/playlists.json'
import songsData from '../data/songs.json'
import type { Playlist, Song } from '../types'
import { usePlayer } from '../player/PlayerProvider'
import { Footer } from '../components/Footer'
import { BackLink } from '../components/BackLink'
import { SongList } from '../components/SongList'

const playlists = playlistsData as Playlist[]
const byId = new Map((songsData as Song[]).map((s) => [s.id, s]))

export function PlaylistPage() {
  const { slug } = useParams()
  const { playStation, playSong, station } = usePlayer()
  const playlist = playlists.find((p) => p.slug === slug)

  if (!playlist) {
    return (
      <>
        <div className="bg-soot/40 backdrop-blur-md border-t border-cream/10 shadow-[0_-10px_40px_rgba(0,0,0,0.3)] mt-[15vh]">
          <div className="mx-auto max-w-3xl px-5 pt-12 pb-28 sm:px-8 sm:pt-16 sm:pb-32">
            <BackLink />
        <h1 className="mt-6 text-2xl font-semibold text-cream">No such rotation</h1>
        <p className="mt-3 text-cream/70">
          That playlist isn't here.{' '}
          <Link to="/" className="text-gold underline underline-offset-2">
            Back to the station
          </Link>
          .
        </p>
            <Footer />
          </div>
        </div>
      </>
    )
  }

  const songs = playlist.songIds.map((id) => byId.get(id)).filter((s): s is Song => Boolean(s))
  const isLive = station.slug === playlist.slug

  return (
    <>
      <div className="bg-soot/40 backdrop-blur-md border-t border-cream/10 shadow-[0_-10px_40px_rgba(0,0,0,0.3)] mt-[15vh]">
        <div className="mx-auto max-w-3xl px-5 pt-12 pb-28 sm:px-8 sm:pt-16 sm:pb-32">
          <BackLink />

      <h1
        lang="mr"
        className="deva mt-6 text-[clamp(2rem,8vw,3.5rem)] leading-[0.95] font-bold text-cream"
      >
        {playlist.hindiName}
      </h1>
      <p className="mt-2 font-mono text-[10px] tracking-[0.45em] text-cream/65 uppercase">
        {playlist.name}
      </p>

      <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-cream/80">{playlist.blurb}</p>

      <button
        type="button"
        onClick={() =>
          playStation(
            { slug: playlist.slug, name: playlist.name, hindiName: playlist.hindiName },
            playlist.songIds,
          )
        }
        disabled={isLive}
        className="mt-7 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-soot transition-transform active:scale-95 disabled:bg-cream/15 disabled:text-cream/60"
      >
        {isLive ? 'Playing now' : `Shuffle these ${songs.length}`}
      </button>

      <SongList 
        songs={songs} 
        className="mt-10" 
        onPlay={(song) => playSong(song, { slug: playlist.slug, name: playlist.name, hindiName: playlist.hindiName }, playlist.songIds)}
      />

          <Footer />
        </div>
      </div>
    </>
  )
}
