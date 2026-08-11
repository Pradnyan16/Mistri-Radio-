import { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { Backdrop } from './components/Backdrop'
import { PlayerBar } from './components/PlayerBar'
import { Home } from './routes/Home'
import { PlaylistPage } from './routes/PlaylistPage'
import { SongsPage } from './routes/SongsPage'
import { usePlayer } from './player/PlayerProvider'

/**
 * Mobile browsers only let us raise the volume inside a user gesture, so the
 * very first tap anywhere on the page counts as tuning in — not just the
 * button in the player bar.
 */
function useFirstTapToUnmute() {
  const { needsTap, tuneIn } = usePlayer()

  useEffect(() => {
    if (!needsTap) return
    const onGesture = () => tuneIn()
    window.addEventListener('pointerdown', onGesture, { once: true })
    window.addEventListener('keydown', onGesture, { once: true })
    return () => {
      window.removeEventListener('pointerdown', onGesture)
      window.removeEventListener('keydown', onGesture)
    }
  }, [needsTap, tuneIn])
}

export function App() {
  useFirstTapToUnmute()

  return (
    <>
      <Backdrop />
      <main className="relative z-0 min-h-dvh w-full">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/playlists/:slug" element={<PlaylistPage />} />
          <Route path="/songs" element={<SongsPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <PlayerBar />
      <Analytics />
    </>
  )
}
