import { Entry } from '@/components/Entry'
import { Nav } from '@/components/Nav'
import { Apply, NextSteps } from '@/components/sections/Apply'
import { DisciplinePicker } from '@/components/sections/Disciplines'
import { Facility } from '@/components/sections/Facility'
import { Footer } from '@/components/sections/Footer'
import { Hero } from '@/components/sections/Hero'
import { Journal } from '@/components/sections/Journal'
import { Ladder } from '@/components/sections/Ladder'
import { People } from '@/components/sections/People'
import { Program } from '@/components/sections/Program'
import { Rates } from '@/components/sections/Rates'
import { Scoring } from '@/components/sections/Scoring'
import { Wire } from '@/components/sections/Wire'

/**
 * The page runs like a class: a numbered draw, one entry at a time, in the
 * order a horse's life in this barn actually happens.
 */
export default function Page() {
  return (
    <>
      <a
        href="#program"
        className="label sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-canary focus:px-4 focus:py-3 focus:text-arena"
      >
        Skip to content
      </a>

      <Nav />

      <main>
        <Hero />
        <Wire />
        <Program />

        <Entry
          id="disciplines"
          draw="02"
          eyebrow="Six disciplines"
          title={
            <>
              Every one of them
              <br />
              is a shape
            </>
          }
          lede={
            <p>
              A cloverleaf. Concentric circles down the middle of the pen. A cow
              turned twice against a wall. Pick one and it will draw itself.
            </p>
          }
        >
          <DisciplinePicker />
        </Entry>

        <Ladder />
        <Scoring />
        <Facility />
        <People />
        <Rates />

        <Entry
          id="apply"
          draw="08"
          tone="flag"
          eyebrow="Send us a horse"
          title={
            <>
              Tell us about him,
              <br />
              honestly
            </>
          }
          lede={
            <p>
              Including the parts that are not going well. We would rather turn
              a horse down in July than let you haul him eleven hours in
              September for nothing.
            </p>
          }
        >
          <div className="grid gap-14 lg:grid-cols-[1fr_17rem] lg:gap-20">
            <Apply />
            <NextSteps />
          </div>
        </Entry>

        <Journal />
      </main>

      <Footer />
    </>
  )
}
