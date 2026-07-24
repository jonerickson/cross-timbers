import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type Tone = 'dark' | 'paper' | 'flag'

const tones: Record<Tone, { section: string; rail: string; rule: string }> = {
  /* Dark entries sit against dark entries, so they carry the hairline that
     separates one entry from the next. Paper and green sections separate
     themselves. */
  dark: {
    section: 'bg-arena text-manila border-t border-hide/25',
    rail: 'text-hide',
    rule: 'bg-hide/30',
  },
  paper: {
    section: 'card-stock text-arena',
    rail: 'text-hide',
    rule: 'bg-hide/40',
  },
  flag: {
    section: 'bg-flag-deep text-manila',
    rail: 'text-flag-lit',
    rule: 'bg-flag-lit/50',
  },
}

/**
 * One entry on the draw sheet. The page is laid out the way a class is run:
 * a numbered running order down the left, each entry taking its turn. The
 * number is not decoration — it is the position, and position is the order
 * a horse's career actually happens in.
 */
export function Entry({
  id,
  draw,
  eyebrow,
  title,
  lede,
  tone = 'dark',
  children,
}: {
  id: string
  draw: string
  eyebrow: string
  title: ReactNode
  lede?: ReactNode
  tone?: Tone
  children: ReactNode
}) {
  const t = tones[tone]

  return (
    <section id={id} className={`relative overflow-hidden grain ${t.section}`}>
      <div className="mx-auto w-full max-w-[86rem] px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-[6.5rem_1fr] lg:gap-x-12">
          {/* Draw position */}
          <div aria-hidden className="hidden lg:block">
            <div className="sticky top-28">
              <div className={`label-sm ${t.rail} opacity-70`}>Draw</div>
              <div className="display display-wide mt-1.5 text-[2.75rem] leading-none tnum opacity-90">
                {draw}
              </div>
              <div className={`mt-5 h-28 w-px ${t.rule}`} />
            </div>
          </div>

          <div>
            <Reveal>
              <p className="label flex items-center gap-3 opacity-70">
                <span className="lg:hidden tnum">{draw}</span>
                <span className={`lg:hidden h-px w-6 ${t.rule}`} />
                {eyebrow}
              </p>
              <h2 className="display mt-5 max-w-[26ch] text-[clamp(2.1rem,5.4vw,3.9rem)]">
                {title}
              </h2>
              {lede ? (
                <div className="prose-ct mt-6 max-w-[48ch] text-[1.12rem] opacity-85 sm:text-[1.2rem]">
                  {lede}
                </div>
              ) : null}
            </Reveal>

            <div className="mt-11 sm:mt-14">{children}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
