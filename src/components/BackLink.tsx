import { Link } from 'react-router-dom'

export function BackLink() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.28em] text-cream/55 uppercase transition-colors hover:text-gold"
    >
      <span aria-hidden="true">←</span> Mistri Radio
    </Link>
  )
}
