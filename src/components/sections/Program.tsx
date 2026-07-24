import { photo } from '@/lib/photos'
import Image from 'next/image'
import { Entry } from '../Entry'
import { Reveal } from '../Reveal'

export function Program() {
  return (
    <Entry
      id="program"
      draw="01"
      eyebrow="The program"
      title={
        <>
          A horse will tell you
          <br />
          what he doesn&rsquo;t know
        </>
      }
      lede={
        <p>
          There is no method here with a name on it. There is a schedule, a set
          of cattle, and a rule that a horse never gets asked for something he
          has not already been taught.
        </p>
      }
    >
      <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <Reveal className="prose-ct max-w-[52ch] text-manila/80">
          <p>
            Most horses that arrive with a problem do not have a training
            problem. They have a hole — something skipped in the first ninety
            days because it was boring, then papered over ever since with a
            bigger bit and a harder hand. The first thing we do with almost
            every horse that comes through the gate is go back and find it.
          </p>
          <p>
            Which means the early work looks like nothing at all. Long-trotting
            outside. Riding fence lines. Standing tied while somebody else gets
            shod. A two-year-old in this barn spends more time going in a
            straight line than doing anything a judge would ever put a mark on.
          </p>
          <p>
            Maneuvers come later, and they come apart from one another. Stops on
            their own. Spins on their own. Herd work in a pen with three head of
            cattle and nowhere in particular to be. Full patterns are the last
            thing a horse learns, and even then he runs one about once a week —
            because a horse who has run four hundred patterns will run the
            pattern for you whether you asked him to or not.
          </p>
          <p>
            We hold the barn at thirty-eight head for the same reason. Past
            that, horses start getting ridden by whoever is free instead of by
            whoever ought to be riding them, and nobody notices for a month.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <figure className="relative">
            <Image
              src={photo('08-rider-field')}
              alt="A rider in a straw hat sitting quietly on a horse in open country, cattle grazing beyond"
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="h-[26rem] w-full object-cover lg:h-[34rem]"
            />
            <figcaption className="label-sm mt-3 text-manila/45">
              Bethel Road pasture · the first ninety days happen out here
            </figcaption>
          </figure>
        </Reveal>
      </div>

      {/* One pull quote, in the pink of a carbon copy. Spend the boldness once. */}
      <Reveal className="mt-16 border-t border-hide/30 pt-12 lg:mt-20">
        <blockquote>
          <p className="display max-w-[17ch] text-[clamp(1.9rem,4.6vw,3.2rem)] text-carbon">
            Anybody can make a horse do it. The trick is making him want to do
            it twice.
          </p>
          <footer className="label mt-6 text-manila/50">
            Wade Corrigan · head trainer
          </footer>
        </blockquote>
      </Reveal>
    </Entry>
  )
}
