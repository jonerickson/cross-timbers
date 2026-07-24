import { ladder } from '@/content/records'
import { photo } from '@/lib/photos'
import Image from 'next/image'
import { Entry } from '../Entry'
import { Reveal } from '../Reveal'

export function Ladder() {
  return (
    <Entry
      id="ladder"
      draw="03"
      tone="flag"
      eyebrow="The calendar"
      title={
        <>
          A horse&rsquo;s career
          <br />
          has a running order
        </>
      }
      lede={
        <p>
          Aged events do not move. Fort Worth is in November whether your colt
          is ready or not, which means everything in this barn is planned
          backward from a date somebody else picked.
        </p>
      }
    >
      <Reveal>
        <figure>
          <Image
            src={photo('04-dirt-arena')}
            alt="A rodeo arena at sunset, a rider working in the dirt as the sky goes orange behind the stands"
            placeholder="blur"
            sizes="(min-width: 1024px) 76vw, 100vw"
            className="h-52 w-full object-cover object-[center_28%] sm:h-64"
          />
        </figure>
      </Reveal>

      <ol className="relative mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 [mask-image:linear-gradient(to_right,#000_0,#000_calc(100%-4rem),transparent_100%)]">
        {ladder.map((step, i) => (
          <li
            key={step.title}
            className="flex w-[19rem] shrink-0 snap-start flex-col border-t-2 border-canary/70 pt-5 sm:w-[21rem]"
          >
            <p className="label text-canary">{step.window}</p>
            <p className="label-sm mt-2 text-manila/45">{step.age}</p>
            <h3 className="display mt-4 text-[1.65rem]">{step.title}</h3>
            <p className="mt-3 flex-1 text-[1rem] leading-relaxed text-manila/75">
              {step.body}
            </p>
            {step.events ? (
              <p className="mono mt-5 border-t border-flag-lit/50 pt-3 text-[0.72rem] leading-relaxed text-carbon">
                {step.events}
              </p>
            ) : null}
            <p className="mono mt-5 text-[0.66rem] tnum text-manila/25">
              {String(i + 1).padStart(2, '0')} /{' '}
              {String(ladder.length).padStart(2, '0')}
            </p>
          </li>
        ))}
      </ol>

      <p className="label-sm text-manila/35">
        Scroll for the rest of the year →
      </p>
    </Entry>
  )
}
