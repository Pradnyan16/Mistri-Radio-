/** Blurred 20px thumbnail, inlined so slow connections get warm colour at once. */
const LQIP =
  'data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAACwAwCdASoUAAsAPt1cp00opSOiMAgBEBuJYwCw7BSePzTJVxJSAAD+wChsiXkWePRqjPkkp2R+ojDQpugtPzwk3tNv+QywNYLEgAAA'

export function Backdrop() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-soot">
      <picture>
        <source
          media="(min-width: 768px)"
          srcSet="/backdrop-desktop-1280.webp 1280w, /backdrop-desktop.webp 1920w"
          sizes="100vw"
        />
        <img
          src="/backdrop-mobile.webp"
          srcSet="/backdrop-mobile-640.webp 640w, /backdrop-mobile.webp 900w"
          sizes="100vw"
          alt="Masons at work on a brick wall — one levelling a course, a boy passing bricks, a plasterer finishing the render."
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover"
          style={{ backgroundImage: `url(${LQIP})`, backgroundSize: 'cover' }}
        />
      </picture>

      {/* Warm ember wash, then the scrim that buys legibility for the text. */}
      <div
        className="ember absolute inset-0 mix-blend-soft-light"
        style={{
          background:
            'radial-gradient(70% 55% at 50% 35%, rgba(201,162,39,0.55), transparent 70%)',
        }}
      />
    </div>
  )
}
