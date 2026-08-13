/** Minimal surface of the YouTube IFrame API — enough to avoid @types/youtube. */
export type YTPlayer = {
  loadVideoById(id: string): void
  playVideo(): void
  pauseVideo(): void
  mute(): void
  unMute(): void
  setVolume(v: number): void
  seekTo(seconds: number, allowSeekAhead: boolean): void
  getCurrentTime(): number
  getDuration(): number
  destroy(): void
}

export const YT_STATE = {
  UNSTARTED: -1,
  ENDED: 0,
  PLAYING: 1,
  PAUSED: 2,
  BUFFERING: 3,
  CUED: 5,
} as const

type YTNamespace = {
  Player: new (el: HTMLElement, opts: Record<string, unknown>) => YTPlayer
}

declare global {
  interface Window {
    YT?: YTNamespace
    onYouTubeIframeAPIReady?: () => void
  }
}

let pending: Promise<YTNamespace> | null = null

/**
 * Loads the IFrame API once, off the critical path. The script is ~50KB from
 * YouTube's CDN and is only fetched when the player actually mounts.
 */
export function loadYouTubeAPI(): Promise<YTNamespace> {
  if (pending) return pending

  pending = new Promise<YTNamespace>((resolve) => {
    if (window.YT?.Player) {
      resolve(window.YT)
      return
    }
    // Chain rather than clobber — another copy of the API may be waiting too.
    const previous = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      previous?.()
      resolve(window.YT as YTNamespace)
    }
    const script = document.createElement('script')
    script.src = 'https://www.youtube.com/iframe_api'
    script.async = true
    document.head.appendChild(script)
  })

  return pending
}

export const thumbnailFor = (youtubeId: string) =>
  `https://i.ytimg.com/vi/${youtubeId}/mqdefault.jpg`
