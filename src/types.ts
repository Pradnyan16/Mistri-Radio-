export type Song = {
  id: string
  title: string
  film: string
  year: number
  singer: string
  youtubeId: string
}

export type Playlist = {
  slug: string
  name: string
  hindiName: string
  blurb: string
  songIds: string[]
}

/** What the player bar renders. `null` when nothing is queued yet. */
export type NowPlaying = {
  song: Song
  /** Position within the current shuffled queue, 0-based. */
  index: number
  queueLength: number
}
