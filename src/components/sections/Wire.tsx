import { wire } from '@/content/records'

/**
 * The results wire. Placings scroll the way they do on a results board at a
 * show — this is the one place on the page where the barn is allowed to brag,
 * and it does it in the flattest possible notation.
 */
export function Wire() {
  const run = [...wire, ...wire]

  return (
    <section
      id="results"
      aria-label="Recent results"
      className="marquee relative overflow-hidden border-y border-hide/30 bg-flag-deep py-3.5"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-[linear-gradient(to_right,var(--color-flag-deep),transparent)]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-[linear-gradient(to_left,var(--color-flag-deep),transparent)]" />

      <div className="flex w-max marquee-track">
        {run.map((r, i) => (
          <div
            key={i}
            aria-hidden={i >= wire.length}
            className="flex shrink-0 items-baseline gap-3 border-r border-flag-lit/40 px-7"
          >
            <span className="label text-canary">{r.place}</span>
            <span className="mono text-[0.82rem] text-manila/90">
              {r.event}
            </span>
            <span className="mono text-[0.82rem] italic text-manila/55">
              {r.horse}
            </span>
            <span className="mono text-[0.82rem] tnum text-manila/90">
              {r.score}
            </span>
            <span className="mono text-[0.82rem] tnum text-carbon">
              {r.purse}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
