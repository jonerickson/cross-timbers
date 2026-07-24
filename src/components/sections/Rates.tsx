import { notIncluded, rates } from '@/content/rates'
import { Entry } from '../Entry'
import { Reveal } from '../Reveal'

export function Rates() {
  return (
    <Entry
      id="rates"
      draw="07"
      tone="paper"
      eyebrow="Rates & openings"
      title={
        <>
          Here is the number,
          <br />
          and what it covers
        </>
      }
      lede={
        <p>
          Almost nobody in this industry publishes a day rate. We would rather
          you knew before you called, and we would much rather you knew about
          the costs that are not in it — those are the ones that surprise people
          in March.
        </p>
      }
    >
      <div className="grid gap-5 lg:grid-cols-2">
        {rates.map((r, i) => (
          <Reveal key={r.id} delay={i * 70}>
            <article
              className={`flex h-full flex-col border-t-2 p-6 sm:p-7 ${
                r.featured
                  ? 'border-flag bg-flag/[0.06]'
                  : 'border-arena/70 bg-arena/[0.03]'
              }`}
            >
              <div className="flex items-baseline justify-between gap-x-5">
                <h3 className="display text-[1.75rem]">{r.name}</h3>
                <p className="flex shrink-0 items-baseline gap-1.5">
                  <span className="display display-wide text-[2.3rem] leading-none tnum">
                    {r.rate}
                  </span>
                  <span className="mono text-[0.72rem] text-arena/55">
                    {r.unit}
                  </span>
                </p>
              </div>

              <p className="mono mt-1.5 text-[0.7rem] text-hide">{r.term}</p>

              <p className="mt-4 text-[1rem] leading-relaxed text-arena/75">
                {r.for}
              </p>

              <ul className="mt-5 flex-1 space-y-1.5">
                {r.includes.map((inc) => (
                  <li
                    key={inc}
                    className="mono flex items-baseline gap-2.5 text-[0.74rem] leading-relaxed text-arena/80"
                  >
                    <span aria-hidden className="text-flag">
                      +
                    </span>
                    {inc}
                  </li>
                ))}
              </ul>

              <p
                className={`label-sm mt-6 border-t pt-3.5 ${
                  r.featured
                    ? 'border-flag/40 text-flag'
                    : 'border-arena/20 text-arena/55'
                }`}
              >
                {r.open}
              </p>
            </article>
          </Reveal>
        ))}
      </div>

      {/* The half of a training bill that nobody puts on a website. */}
      <Reveal className="mt-14">
        <div className="border-t-2 border-carbon pt-6">
          <h3 className="display text-[1.6rem]">Not in the day rate</h3>
          <dl className="mt-5 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {notIncluded.map(([k, v]) => (
              <div
                key={k}
                className="flex items-baseline justify-between gap-4 border-b border-arena/20 py-2.5"
              >
                <dt className="mono text-[0.76rem] text-arena">{k}</dt>
                <dd className="mono text-right text-[0.72rem] text-arena/60">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </Entry>
  )
}
