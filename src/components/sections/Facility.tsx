import { facility } from '@/content/barn'
import { photo } from '@/lib/photos'
import Image from 'next/image'
import { Entry } from '../Entry'
import { Reveal } from '../Reveal'

export function Facility() {
  return (
    <Entry
      id="facility"
      draw="05"
      eyebrow="The barn"
      title={
        <>
          One hundred forty-eight
          <br />
          acres on Bethel Road
        </>
      }
      lede={
        <p>
          Between Weatherford and Peaster, forty-two miles from Will Rogers. The
          specification below is the honest one — the same list we would give a
          buyer.
        </p>
      }
    >
      <div className="grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-14">
        {/* Photo grid, deliberately uneven so it reads as a barn and not a gallery */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <Reveal className="col-span-2">
            <figure>
              <Image
                src={photo('09-barn-aisle')}
                alt="The dim central aisle of a wooden horse barn, stall doors running down both sides"
                placeholder="blur"
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="h-64 w-full object-cover sm:h-80"
              />
              <figcaption className="label-sm mt-2.5 text-manila/40">
                The old barn · 18 stalls, built 1974
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={80}>
            <Image
              src={photo('11-stall-head')}
              alt="A horse looking out over a green stall door on a cold morning, its breath showing in the air"
              placeholder="blur"
              sizes="(min-width: 1024px) 28vw, 50vw"
              className="h-48 w-full object-cover sm:h-60"
            />
          </Reveal>
          <Reveal delay={140}>
            <Image
              src={photo('12-saddle')}
              alt="A worked saddle and stirrup hanging on a wooden rack in a tack room"
              placeholder="blur"
              sizes="(min-width: 1024px) 28vw, 50vw"
              className="h-48 w-full object-cover sm:h-60"
            />
          </Reveal>
        </div>

        {/* Spec sheet */}
        <Reveal delay={100}>
          <div className="border-t border-hide/35 pt-5">
            {facility.map((group) => (
              <div key={group.group} className="mb-7 last:mb-0">
                <h3 className="label text-canary">{group.group}</h3>
                <dl className="mt-3">
                  {group.rows.map(([k, v]) => (
                    <div
                      key={k}
                      className="grid grid-cols-[8.5rem_1fr] gap-x-3 border-b border-hide/20 py-2 last:border-0"
                    >
                      <dt className="mono text-[0.72rem] leading-snug text-manila/50">
                        {k}
                      </dt>
                      <dd className="mono text-[0.72rem] leading-snug text-manila/90">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Entry>
  )
}
