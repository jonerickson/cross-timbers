import { Entry } from '../Entry'
import { Reveal } from '../Reveal'

const scale = [
  { mark: '−1½', meaning: 'Extremely poor' },
  { mark: '−1', meaning: 'Very poor' },
  { mark: '−½', meaning: 'Poor' },
  { mark: '0', meaning: 'Correct' },
  { mark: '+½', meaning: 'Good' },
  { mark: '+1', meaning: 'Very good' },
  { mark: '+1½', meaning: 'Excellent' },
]

const formats = [
  {
    event: 'Reining',
    range: '70 ± marks',
    body: 'Every maneuver is marked against a 70. Add the pluses, subtract the minuses, then take off penalties. A 72 wins a lot of classes.',
    penalties: [
      'Over-spin, ¼ turn · ½',
      'Out of lead · 1',
      'Off pattern · 0 score',
    ],
  },
  {
    event: 'Cutting',
    range: '60 to 80',
    body: 'One number for two and a half minutes of work, with 70 as the honest average. Credit is earned; penalties are deducted from whatever you earned.',
    penalties: [
      'Loss of working advantage · 1',
      'Back fence · 3',
      'Losing a cow · 5',
    ],
  },
  {
    event: 'Reined cow horse',
    range: 'Three scores, one composite',
    body: 'Herd work, rein work and fence work are each scored 60 to 80 and added together. A composite in the mid-220s puts you in a final.',
    penalties: [
      'Missed turn on the fence · 5',
      'Loss of working advantage · 2',
      'Deviating from pattern · 5',
    ],
  },
]

export function Scoring() {
  return (
    <Entry
      id="scoring"
      draw="04"
      tone="paper"
      eyebrow="Reading the card"
      title={
        <>
          Minus one and a half,
          <br />
          to plus one and a half
        </>
      }
      lede={
        <p>
          This page is built out of a judge&rsquo;s card because the barn is. If
          you are new to aged events, this is the whole vocabulary — and it is
          worth twenty minutes, because it is the difference between watching a
          run and understanding one.
        </p>
      }
    >
      {/* The scale itself. Everything else on the page refers back to it. */}
      <Reveal>
        <div className="border-y-2 border-arena py-7">
          <p className="label text-hide">The mark scale, per maneuver</p>
          <ol className="mt-6 flex items-end justify-between gap-1">
            {scale.map((s) => {
              const zero = s.mark === '0'
              const minus = s.mark.startsWith('−')
              return (
                <li key={s.mark} className="flex-1 text-center">
                  <span
                    className={`display block text-[clamp(1rem,3.4vw,2.05rem)] tnum ${
                      zero ? 'text-arena/45' : minus ? 'text-hide' : 'text-flag'
                    }`}
                  >
                    {s.mark}
                  </span>
                  <span
                    aria-hidden
                    className={`mx-auto mt-2.5 block w-px ${
                      zero ? 'h-7 bg-arena' : 'h-4 bg-arena/40'
                    }`}
                  />
                  {/* Abbreviating these on a phone produced three identical
                      "poor"s, so the small screen gets the ends of the scale
                      instead and every reader still gets the full wording. */}
                  <span className="label-sm mt-2.5 hidden text-arena/55 sm:block">
                    {s.meaning}
                  </span>
                  <span className="sr-only sm:hidden">{s.meaning}</span>
                </li>
              )
            })}
          </ol>
          <p
            aria-hidden
            className="label-sm mt-3 flex justify-between text-arena/55 sm:hidden"
          >
            <span>Extremely poor</span>
            <span>Excellent</span>
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-9 sm:grid-cols-3 sm:gap-8">
        {formats.map((f, i) => (
          <Reveal key={f.event} delay={i * 90}>
            <div className="h-full border-t border-arena/25 pt-5">
              <h3 className="display text-[1.5rem]">{f.event}</h3>
              <p className="mono mt-1.5 text-[0.74rem] text-flag">{f.range}</p>
              <p className="mt-4 text-[1rem] leading-relaxed text-arena/75">
                {f.body}
              </p>
              <p className="label-sm mt-6 text-hide">Common penalties</p>
              <ul className="mt-2.5 space-y-1.5">
                {f.penalties.map((p) => (
                  <li
                    key={p}
                    className="mono flex items-baseline gap-2 text-[0.72rem] text-arena/70"
                  >
                    <span
                      aria-hidden
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-carbon"
                    />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-12">
        <p className="max-w-[58ch] border-l-2 border-carbon pl-5 text-[1.05rem] italic leading-relaxed text-arena/70">
          A minus half on your first circle is information, not an insult. It
          means the circle was not round, or it was not where the last one was.
          Both are fixable by Thursday.
        </p>
      </Reveal>
    </Entry>
  )
}
