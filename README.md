# मिस्त्री रेडिओ · Mistri Radio

A single-page ambient radio playing old Hindi film songs on shuffle, round the clock — made
for the mistris and mazdoors who build everything around us. The kind of tape that just keeps
running at a building site all day.

No app, no login, nothing to download. Open the page, tap once, and it plays.

## Why

Free-time project. I saw a similar idea floating around on Instagram, liked it, and wanted to
build my own version — this time for construction workers rather than a barber shop. Mostly
timepass, partly an excuse to play with the YouTube IFrame API and get a page to feel like a
place instead of a website.

## What's in it

- Full-bleed illustrated backdrop with a gradient scrim, art-directed for mobile and desktop
- Audio through a hidden YouTube IFrame player — nothing is hosted here
- Shuffled queue with auto-advance, and error-skip for videos that can't be embedded
- Starts muted and unmutes on the first tap anywhere, to satisfy mobile autoplay rules
- Bottom player bar: thumbnail, station name, progress, play/pause, next
- Lock-screen and headset controls via the Media Session API
- Live listener count over Supabase Realtime presence (optional — hides itself if unconfigured)
- Devanagari display names alongside the English ones, warm brick/rust/cream/gold palette
- Built mobile-first and kept deliberately light, since site connectivity is patchy

## Stack

Vite · React · TypeScript · Tailwind CSS · YouTube IFrame API · Supabase Realtime · Vercel

Fonts (Anek Devanagari, Familjen Grotesk, JetBrains Mono) are self-hosted as latin +
devanagari subsets only — about 167 KB total — rather than loaded from a CDN, to save
round trips on a slow connection. Backdrop images are pre-cropped WebP with an inline
blurred placeholder.

## Running it

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env` if you want the listener count and a real takedown address:

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_TAKEDOWN_EMAIL=
```

Both Supabase vars are optional. Without them the listener count simply doesn't render.

## The song data

Two JSON files under `src/data/`:

```jsonc
// songs.json
{ "id": "s1", "title": "…", "film": "…", "year": 1972, "singer": "…", "youtubeId": "…" }

// playlists.json
{ "slug": "…", "name": "…", "hindiName": "…", "blurb": "…", "songIds": ["s1", "s3"] }
```

Song `id`s are referenced by `songIds`, so keep them stable when editing.

## Status

Very much a work in progress.

- The song list is largely unfinished — most entries still have an empty `youtubeId` and
  won't play until they're filled in. Curation is the next job.
- There's a known bug where the iframe and the player bar can end up on different songs;
  a fix is in but not yet verified.

## Rights

Audio plays through YouTube's embedded player. Nothing is hosted in this repo or on the
site, and all rights stay with the labels, composers and performers. Song credits are put
together from film soundtrack listings.

If you hold rights to anything here and want it taken off, email the address in the site
footer and it comes down.
