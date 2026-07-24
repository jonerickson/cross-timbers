/**
 * The signature element.
 *
 * A reined cow horse run is scored in three parts and added into one composite,
 * and every maneuver inside those parts is marked from −1½ to +1½ against a 70.
 * So instead of opening the page with a stat block, the page opens with a run
 * being scored: marks land in order and the composite settles at 224½ — a real
 * third-place score at a real event.
 *
 * The marks below add up. 70 plus the marks in each block is that block's
 * score, and the three blocks are the composite.
 *
 * The sequence is pure CSS, which keeps this a server component: the finished
 * card is what is in the HTML, so it is also what you get with JavaScript off
 * and what reduced motion renders immediately.
 */

type Mark = { maneuver: string; mark: number }
type Block = { event: string; marks: Mark[] }

const RUN: Block[] = [
  {
    event: 'Herd work',
    marks: [
      { maneuver: 'First cut', mark: 1.5 },
      { maneuver: 'Second cut', mark: 1 },
      { maneuver: 'Herd control', mark: 1 },
      { maneuver: 'Degree of difficulty', mark: 1 },
    ],
  },
  {
    event: 'Rein work',
    marks: [
      { maneuver: 'Circles', mark: 0.5 },
      { maneuver: 'Lead changes', mark: 0 },
      { maneuver: 'Spins right', mark: 1 },
      { maneuver: 'Spins left', mark: 1 },
      { maneuver: 'Stop and rollback', mark: 1 },
      { maneuver: 'Back-up', mark: -0.5 },
    ],
  },
  {
    event: 'Fence work',
    marks: [
      { maneuver: 'Boxing', mark: 1 },
      { maneuver: 'First turn on the fence', mark: 1.5 },
      { maneuver: 'Second turn', mark: 1.5 },
      { maneuver: 'Circle right', mark: 1.5 },
      { maneuver: 'Circle left', mark: 1.5 },
    ],
  },
]

/** 224½ — halves are written, never decimalised, on a real card. */
function fmt(n: number, signed = false) {
  const whole = Math.trunc(Math.abs(n))
  const half = Math.abs(n) % 1 >= 0.5
  const sign = n < 0 ? '−' : signed ? '+' : ''
  if (!whole && half) return `${sign}½`
  return `${sign}${whole}${half ? '½' : ''}`
}

const blockScore = (b: Block) =>
  70 + b.marks.reduce((sum, m) => sum + m.mark, 0)
const COMPOSITE = RUN.reduce((sum, b) => sum + blockScore(b), 0)
const TOTAL_MARKS = RUN.reduce((n, b) => n + b.marks.length, 0)

export function JudgesCard() {
  /* Flat index per mark, so each row knows when its turn is. */
  let index = 0

  return (
    <figure className="card-stock perf-top w-full max-w-[27rem] pt-[11px] text-arena shadow-2xl">
      <div className="px-5 pb-5 pt-3.5 sm:px-6 sm:pb-6">
        <header className="flex items-start justify-between gap-4 border-b border-arena/25 pb-3">
          <div>
            <p className="label-sm text-hide">Official judge&rsquo;s card</p>
            <p className="mono mt-1.5 text-[0.7rem] leading-tight">
              NRCHA Snaffle Bit Futurity
              <br />
              <span className="text-arena/60">Open · Fort Worth</span>
            </p>
          </div>
          <div className="shrink-0 border border-arena/35 px-2.5 py-1 text-center">
            <p className="label-sm text-hide">Back</p>
            <p className="display text-[1.6rem] leading-none tnum">142</p>
          </div>
        </header>

        <div className="mt-3.5 space-y-3.5">
          {RUN.map((block) => {
            const first = index
            return (
              <section key={block.event}>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="label text-[0.625rem] text-hide">
                    {block.event}
                  </h3>
                  <span
                    className="mark-in mono text-[0.8rem] tnum"
                    style={{ '--i': first + block.marks.length } as object}
                  >
                    {fmt(blockScore(block))}
                  </span>
                </div>

                <ul className="mt-1">
                  {block.marks.map((m) => {
                    const i = index++
                    return (
                      <li
                        key={m.maneuver}
                        className="flex items-baseline gap-2 border-b border-dotted border-arena/20 py-[3px] last:border-0"
                      >
                        <span className="mono shrink-0 text-[0.66rem] text-arena/50 tnum">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="mono min-w-0 flex-1 truncate text-[0.72rem] text-arena/80">
                          {m.maneuver}
                        </span>
                        <span
                          style={{ '--i': i } as object}
                          className={[
                            'mark-in mono w-9 shrink-0 text-right text-[0.78rem] font-bold tnum',
                            m.mark < 0
                              ? 'text-carbon'
                              : m.mark > 0
                                ? 'text-arena'
                                : 'text-arena/45',
                          ].join(' ')}
                        >
                          {fmt(m.mark, m.mark > 0)}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </section>
            )
          })}
        </div>

        <div className="mt-4 flex items-end justify-between gap-4 border-t-2 border-arena pt-3">
          <div>
            <p className="label-sm text-hide">Composite</p>
            <p className="mono mt-1 text-[0.66rem] text-arena/60">
              Judge · R. Vandiver
            </p>
          </div>
          <p
            style={{ '--i': TOTAL_MARKS + 2 } as object}
            className="mark-in display display-wide text-[3.1rem] leading-[0.8] tnum"
          >
            {fmt(COMPOSITE)}
          </p>
        </div>
      </div>

      <figcaption className="border-t border-arena/20 bg-arena/[0.06] px-5 py-2 sm:px-6">
        <p className="label-sm text-hide">
          Third place · Cats Cross Timber · 2025
        </p>
      </figcaption>
    </figure>
  )
}
