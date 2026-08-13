import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import songsData from '../data/songs.json'
import type { Song } from '../types'
import { shuffle } from '../lib/shuffle'
import { loadYouTubeAPI, YT_STATE, type YTPlayer } from '../lib/youtube'

const ALL_SONGS = songsData as Song[]
const byId = new Map(ALL_SONGS.map((s) => [s.id, s]))

export type Station = {
  /** Playlist slug, or `null` for the all-songs stream. */
  slug: string | null
  name: string
  hindiName: string
}

const ALL_STATION: Station = { slug: null, name: 'All Songs', hindiName: 'सगळी गाणी' }

type PlayerState = {
  station: Station
  song: Song | null
  /** True until the listener's first tap unmutes us. */
  needsTap: boolean
  isPlaying: boolean
  isBuffering: boolean
  position: number
  duration: number
  /** Set when we've given up finding a playable track. */
  stalled: boolean
}

type PlayerApi = PlayerState & {
  tuneIn: () => void
  toggle: () => void
  next: () => void
  prev: () => void
  seekTo: (seconds: number) => void
  playStation: (station: Station, songIds?: string[]) => void
  playSong: (targetSong: Song, station: Station, songIds?: string[]) => void
}

const PlayerContext = createContext<PlayerApi | null>(null)

export function usePlayer(): PlayerApi {
  const ctx = useContext(PlayerContext)
  if (!ctx) throw new Error('usePlayer must be used inside <PlayerProvider>')
  return ctx
}

export function PlayerProvider({ children }: { children: ReactNode }) {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const playerRef = useRef<YTPlayer | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const [station, setStation] = useState<Station>(ALL_STATION)
  const [queue, setQueue] = useState<Song[]>(() => shuffle(ALL_SONGS))
  const [index, setIndex] = useState(0)
  const [needsTap, setNeedsTap] = useState(true)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isBuffering, setIsBuffering] = useState(false)
  const [position, setPosition] = useState(0)
  const [duration, setDuration] = useState(0)
  const [stalled, setStalled] = useState(false)
  const [ready, setReady] = useState(false)

  /** The videoId currently loaded into the iframe. */
  const loadedId = useRef<string | null>(null)

  const song = queue[index] ?? null

  // Effects below need the live values without re-running on every tick.
  const queueRef = useRef(queue)
  queueRef.current = queue
  /** Mirrors the song the UI is rendering — the player must agree with it. */
  const songRef = useRef(song)
  songRef.current = song
  /** Consecutive unplayable videos — guards against looping a dead queue. */
  const failures = useRef(0)

  const advance = useCallback((step = 1) => {
    const len = queueRef.current.length
    if (len === 0) return
    setIndex((i) => (i + step + len) % len)
  }, [])

  const next = useCallback(() => {
    failures.current = 0
    advance(1)
  }, [advance])

  const prev = useCallback(() => {
    failures.current = 0
    advance(-1)
  }, [advance])

  const seekTo = useCallback((seconds: number) => {
    const player = playerRef.current
    if (!player) return
    player.seekTo(seconds, true)
    setPosition(seconds)
  }, [])

  // --- Create the player once. ------------------------------------------
  useEffect(() => {
    let cancelled = false
    const host = hostRef.current
    if (!host) return

    // YT replaces the element it's handed, so give it a child of our own
    // making rather than a node React is tracking.
    const mount = document.createElement('div')
    host.appendChild(mount)

    loadYouTubeAPI().then((YT) => {
      if (cancelled) return
      // Read the same value the UI is rendering, not queue[0] — otherwise the
      // iframe and the player bar can end up on different songs.
      const first = songRef.current
      if (!first) return

      // Record what we actually handed the constructor, so the ready-gated
      // effect below can correct any residual drift.
      loadedId.current = first.youtubeId

      playerRef.current = new YT.Player(mount, {
        videoId: first.youtubeId,
        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: (e: { target: YTPlayer }) => {
            // Muted autoplay is the only kind mobile browsers allow, so we
            // start silent and wait for a tap to raise the volume.
            e.target.mute()
            e.target.playVideo()
            setReady(true)
          },
          onStateChange: (e: { data: number }) => {
            setIsBuffering(e.data === YT_STATE.BUFFERING)
            setIsPlaying(e.data === YT_STATE.PLAYING)
            if (e.data === YT_STATE.PLAYING) {
              failures.current = 0
              setStalled(false)
            }
            if (e.data === YT_STATE.ENDED) advance(1)
          },
          onError: () => {
            // Embedding disabled, region-locked, or deleted — skip along.
            failures.current += 1
            if (failures.current >= queueRef.current.length) {
              setStalled(true)
              return
            }
            window.setTimeout(() => advance(1), 400)
          },
        },
      })
    })

    return () => {
      cancelled = true
      playerRef.current?.destroy()
      playerRef.current = null
      host.replaceChildren()
    }
  }, [advance])

  // --- Load whichever song the queue now points at. ----------------------
  useEffect(() => {
    const player = playerRef.current
    if (!player || !ready || !song) return
    if (loadedId.current === song.youtubeId) return
    loadedId.current = song.youtubeId
    setPosition(0)
    setDuration(0)
    player.loadVideoById(song.youtubeId)
  }, [song, ready])

  // --- Progress ticker. --------------------------------------------------
  useEffect(() => {
    if (!isPlaying) return
    const id = window.setInterval(() => {
      const player = playerRef.current
      if (!player) return
      setPosition(player.getCurrentTime() || 0)
      setDuration(player.getDuration() || 0)
    }, 500)
    return () => window.clearInterval(id)
  }, [isPlaying])

  const tuneIn = useCallback(() => {
    const player = playerRef.current
    if (!player) return
    player.unMute()
    player.setVolume(100)
    player.playVideo()
    setNeedsTap(false)
  }, [])

  const toggle = useCallback(() => {
    const player = playerRef.current
    if (!player) return
    if (needsTap) {
      tuneIn()
      return
    }
    if (isPlaying) player.pauseVideo()
    else player.playVideo()
  }, [isPlaying, needsTap, tuneIn])

  // Keep an active audio context for background playback on mobile
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.play().catch(() => {})
    } else {
      audio.pause()
    }
  }, [isPlaying])

  const playStation = useCallback((nextStation: Station, songIds?: string[]) => {
    const pool = songIds?.length
      ? songIds.map((id) => byId.get(id)).filter((s): s is Song => Boolean(s))
      : ALL_SONGS
    if (pool.length === 0) return
    failures.current = 0
    setStalled(false)
    setStation(nextStation)
    setQueue(shuffle(pool))
    setIndex(0)
  }, [])

  const playSong = useCallback((targetSong: Song, nextStation: Station, songIds?: string[]) => {
    const pool = songIds?.length
      ? songIds.map((id) => byId.get(id)).filter((s): s is Song => Boolean(s))
      : ALL_SONGS
    if (pool.length === 0) return
    failures.current = 0
    setStalled(false)
    setStation(nextStation)
    
    // Put the requested song first, then shuffle the rest
    const others = pool.filter(s => s.id !== targetSong.id)
    setQueue([targetSong, ...shuffle(others)])
    setIndex(0)
  }, [])

  // --- Lock-screen / headset controls. -----------------------------------
  useEffect(() => {
    if (!('mediaSession' in navigator) || !song) return
    navigator.mediaSession.metadata = new MediaMetadata({
      title: song.title,
      artist: song.singer,
      album: `${song.film} (${song.year})`,
      artwork: [
        {
          src: `https://i.ytimg.com/vi/${song.youtubeId}/mqdefault.jpg`,
          sizes: '320x180',
          type: 'image/jpeg',
        },
      ],
    })
    navigator.mediaSession.setActionHandler('play', () => playerRef.current?.playVideo())
    navigator.mediaSession.setActionHandler('pause', () => playerRef.current?.pauseVideo())
    navigator.mediaSession.setActionHandler('nexttrack', next)
    navigator.mediaSession.setActionHandler('previoustrack', prev)
  }, [song, next, prev])

  const value = useMemo<PlayerApi>(
    () => ({
      station,
      song,
      needsTap,
      isPlaying,
      isBuffering,
      position,
      duration,
      stalled,
      tuneIn,
      toggle,
      next,
      prev,
      seekTo,
      playStation,
      playSong,
    }),
    [
      station,
      song,
      needsTap,
      isPlaying,
      isBuffering,
      position,
      duration,
      stalled,
      tuneIn,
      toggle,
      next,
      prev,
      seekTo,
      playStation,
      playSong,
    ],
  )

  return (
    <PlayerContext.Provider value={value}>
      {children}
      {/* Kept renderable but out of sight — YouTube won't play a display:none
          or zero-sized iframe. */}
      <div
        ref={hostRef}
        aria-hidden="true"
        className="pointer-events-none fixed opacity-0"
        style={{ left: -9999, top: 0, width: 320, height: 180 }}
      />
      <audio 
        ref={audioRef} 
        src="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=" 
        loop 
        playsInline 
      />
    </PlayerContext.Provider>
  )
}

export { ALL_STATION, ALL_SONGS }
