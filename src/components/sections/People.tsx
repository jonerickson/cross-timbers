import { team, testimonials } from '@/content/barn'
import { Entry } from '../Entry'
import { Reveal } from '../Reveal'

export function People() {
  return (
    <Entry
      id="team"
      draw="06"
      eyebrow="The people"
      title={
        <>
          Four of us,
          <br />
          thirty-eight head
        </>
      }
      lede={
        <p>
          Everyone here rides. There is no arrangement where you pay a trainer
          and an assistant does the riding — if your horse is in the futurity
          program, the name on the card is the person on his back.
        </p>
      }
    >
      {/* Each person gets the back number they show under. Nobody photographs
          their own crew the way stock photography photographs cowboys, so the
          card does the work a portrait would. */}
      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {team.map((p, i) => (
          <Reveal as="li" key={p.name} delay={i * 80}>
            <article className="card-stock perf-top flex h-full flex-col pt-[11px] text-arena">
              <div className="flex items-start justify-between gap-4 border-b border-arena/20 px-5 pb-4 pt-3">
                <div>
                  <p className="label-sm text-hide">Back</p>
                  <p className="display display-wide text-[2.6rem] leading-none tnum">
                    {p.back}
                  </p>
                </div>
                <p className="label-sm max-w-[8rem] pt-1 text-right text-arena/50">
                  {p.since}
                </p>
              </div>
              <div className="flex flex-1 flex-col px-5 py-4">
                <h3 className="display text-[1.4rem] leading-tight">
                  {p.name}
                </h3>
                <p className="mono mt-1.5 text-[0.7rem] leading-snug text-flag">
                  {p.role}
                </p>
                <p className="mt-4 flex-1 text-[0.98rem] leading-relaxed text-arena/75">
                  {p.line}
                </p>
                <p className="mono mt-5 border-t border-arena/20 pt-3 text-[0.7rem] tnum text-arena/60">
                  {p.record}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>

      <div className="mt-20 border-t border-hide/30 pt-12">
        <p className="label text-canary">What clients say</p>
        <ul className="mt-9 grid gap-10 lg:grid-cols-3 lg:gap-12">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={t.name} delay={i * 90}>
              <figure className="h-full">
                <blockquote className="text-[1.06rem] leading-relaxed text-manila/85">
                  <p>{t.quote}</p>
                </blockquote>
                <figcaption className="mt-5 border-t border-hide/25 pt-3.5">
                  <span className="display block text-[1.1rem]">{t.name}</span>
                  <span className="mono mt-1 block text-[0.7rem] text-manila/45">
                    {t.where} · {t.horse}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </Entry>
  )
}
