const TAKEDOWN = import.meta.env.VITE_TAKEDOWN_EMAIL || 'takedown@example.com'

export function Footer() {
  return (
    <footer className="mt-14 space-y-3 border-t border-cream/10 pt-6 text-[12px] leading-relaxed text-cream/45">
      <p>
        Audio plays through YouTube's embedded player. Nothing is hosted on this site, and all
        rights stay with the labels, composers and performers. Song credits are put together from
        film soundtrack listings.
      </p>
      <p>
        If you hold rights to anything here and want it taken off, email{' '}
        <a
          href={`mailto:${TAKEDOWN}`}
          className="text-cream/70 underline underline-offset-2 hover:text-gold"
        >
          {TAKEDOWN}
        </a>{' '}
        and it comes down.
      </p>
      <p className="pt-2 font-mono text-[10px] tracking-[0.28em] text-cream/30 uppercase">
        © {new Date().getFullYear()} Mistri Radio
      </p>
    </footer>
  )
}
