import { standings } from '@/content/records'
import { site } from '@/content/site'
import { photo } from '@/lib/photos'
import Image from 'next/image'
import { JudgesCard } from '../JudgesCard'

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate grain min-h-[100svh] overflow-hidden"
    >
      <Image
        src={photo('03-gallop')}
        alt="A reining horse in a sliding stop, hind legs buried under him and dirt spraying up behind"
        placeholder="blur"
        priority
        quality={85}
        sizes="100vw"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[62%_center]"
      />
      {/* Warm, low, and heavy on the left so the type has ground to sit on. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(24,20,16,0.95)_0%,rgba(24,20,16,0.74)_38%,rgba(24,20,16,0.28)_64%,rgba(24,20,16,0.58)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-[linear-gradient(to_top,var(--color-arena),transparent)]"
      />

      <div className="mx-auto flex min-h-[100svh] w-full max-w-[86rem] flex-col justify-end px-5 pb-10 pt-28 sm:px-8 sm:pb-12 lg:pb-14">
        <div className="grid flex-1 items-end gap-12 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div className="max-w-[38rem]">
            <p className="label flex flex-wrap items-center gap-x-3 gap-y-1 text-canary">
              <span>{site.town}</span>
              <span className="h-px w-6 bg-canary/50" />
              <span>Est. {site.established}</span>
            </p>

            <p className="display mt-7 text-[0.86rem] tracking-[0.22em] text-manila/60 sm:text-[0.95rem]">
              {site.fullName}
            </p>

            <h1 className="display display-wide mt-3 text-[clamp(3.1rem,10.5vw,7.4rem)]">
              Every ride
              <br />
              gets a score
            </h1>

            <p className="mt-7 max-w-[34rem] text-[1.15rem] leading-relaxed text-manila/85 sm:text-[1.28rem]">
              {site.premise} Reining, cutting, reined cow horse, barrels and
              ranch versatility, on one hundred forty-eight acres in{' '}
              {site.county}.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#disciplines"
                className="label bg-canary px-6 py-3.5 text-arena transition-colors hover:bg-manila-2"
              >
                See the program
              </a>
              <a
                href="#rates"
                className="label border border-manila/35 px-6 py-3.5 text-manila transition-colors hover:border-canary hover:text-canary"
              >
                Rates &amp; openings
              </a>
            </div>
          </div>

          <div className="lg:pb-2">
            <JudgesCard />
          </div>
        </div>

        {/* The standings, in the register a results board would use. */}
        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-hide/35 pt-7 sm:grid-cols-4 lg:mt-14">
          {standings.map((s) => (
            <div key={s.label}>
              <dt className="label-sm text-manila/45">{s.label}</dt>
              <dd className="display display-wide mt-1.5 text-[2rem] leading-none tnum text-manila sm:text-[2.4rem]">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
