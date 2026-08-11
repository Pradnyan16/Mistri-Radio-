import { Link } from 'react-router-dom'

/**
 * The station's name block: a monogram seal, the Marathi display name, and a
 * spaced-out mono kicker underneath — the shape the reference site uses.
 */
export function Wordmark({ as = 'h1' }: { as?: 'h1' | 'p' }) {
  const Title = as

  return (
    <div className="flex items-center gap-4 sm:gap-5">
      <Link
        to="/"
        aria-label="Mistri Radio — home"
        className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold/45 bg-brick/35 font-mono text-[13px] tracking-[0.12em] text-gold shadow-lg shadow-soot/40 backdrop-blur-sm sm:h-14 sm:w-14 sm:text-[15px]"
      >
        MR
      </Link>

      <div className="min-w-0">
        <Title
          lang="mr"
          className="deva text-[clamp(2.6rem,11vw,6rem)] leading-[0.9] font-bold text-cream drop-shadow-[0_2px_18px_rgba(35,21,15,0.65)]"
        >
          मिस्त्री रेडिओ
        </Title>
        <p className="mt-2 font-mono text-[10px] tracking-[0.45em] text-cream/70 uppercase sm:text-[12px]">
          Mistri Radio · din bhar, raat bhar
        </p>
      </div>
    </div>
  )
}
