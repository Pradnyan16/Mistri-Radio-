// Fills in missing `youtubeId` fields in src/data/songs.json by searching
// YouTube for each song and taking the best-scoring result. Run this after
// adding songs with an empty youtubeId — never hand-guess a video ID, since
// a wrong one either 404s or silently plays the wrong song.
//
// Usage: npm run fetch-youtube-ids

import fs from 'node:fs/promises'
import path from 'node:path'
import yts from 'yt-search'

const DATA_PATH = path.resolve('src/data/songs.json')
const DELAY_MS = 700 // be polite to YouTube's search endpoint

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const normalize = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim()

/** Rough token-overlap score between the song title and a candidate result title. */
function scoreResult(song, video) {
  const titleTokens = new Set(normalize(song.title).split(' '))
  const videoTitle = normalize(video.title)
  const videoTokens = videoTitle.split(' ')

  let overlap = 0
  for (const t of titleTokens) if (t.length > 2 && videoTokens.includes(t)) overlap++
  let score = overlap / Math.max(titleTokens.size, 1)

  const singers = song.singer.toLowerCase().split(',').map((s) => s.trim())
  if (singers.some((s) => video.title.toLowerCase().includes(s) || (video.author?.name ?? '').toLowerCase().includes(s))) {
    score += 0.15
  }
  if (/\bfull song\b|\bofficial\b|\bhd\b/i.test(video.title)) score += 0.05

  return score
}

async function findBestMatch(song) {
  const query = `${song.title} ${song.film} ${song.singer}`
  const { videos } = await yts(query)
  if (!videos?.length) return null

  let best = null
  let bestScore = -Infinity
  for (const v of videos.slice(0, 10)) {
    const s = scoreResult(song, v)
    if (s > bestScore) {
      bestScore = s
      best = v
    }
  }
  // Below this, the match is too weak to trust — leave it for manual review.
  if (bestScore < 0.3) return null
  return best
}

async function main() {
  const raw = await fs.readFile(DATA_PATH, 'utf8')
  const songs = JSON.parse(raw)

  const todo = songs.filter((s) => !s.youtubeId)
  console.log(`${todo.length} song(s) need a youtubeId (${songs.length - todo.length} already set).\n`)

  const unresolved = []
  let filled = 0

  for (const song of todo) {
    try {
      const match = await findBestMatch(song)
      if (match) {
        song.youtubeId = match.videoId
        filled++
        console.log(`OK  ${song.title} (${song.film}) -> ${match.videoId} | "${match.title}"`)
      } else {
        unresolved.push(song)
        console.log(`??  ${song.title} (${song.film}) -- no confident match, left blank`)
      }
    } catch (err) {
      unresolved.push(song)
      console.log(`ERR ${song.title} (${song.film}) -- ${err.message}`)
    }
    await sleep(DELAY_MS)
  }

  await fs.writeFile(DATA_PATH, JSON.stringify(songs, null, 2) + '\n')

  console.log(`\nDone. Filled ${filled}/${todo.length}.`)
  if (unresolved.length) {
    console.log(`\n${unresolved.length} song(s) still need a manual youtubeId:`)
    for (const s of unresolved) console.log(`  - ${s.id}: ${s.title} (${s.film}, ${s.year})`)
    console.log('\nFor these, search YouTube yourself and paste the video ID in src/data/songs.json.')
  }
}

main()
