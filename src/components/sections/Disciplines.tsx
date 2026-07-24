'use client'

import { disciplines } from '@/content/disciplines'
import { photo } from '@/lib/photos'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { Pattern } from '../Pattern'

export function DisciplinePicker() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const d = disciplines[active]

  /* Roving tabindex: arrows move, Home and End jump, focus follows. */
  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = disciplines.length - 1
    let next = active
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight')
      next = active === last ? 0 : active + 1
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft')
      next = active === 0 ? last : active - 1
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = last
    else return
    e.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[15rem_1fr] lg:gap-14">
      <div
        role="tablist"
        aria-label="Disciplines"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="flex snap-x gap-1 overflow-x-auto pb-2 [mask-image:linear-gradient(to_right,#000_0,#000_calc(100%-3rem),transparent_100%)] lg:[mask-image:none] lg:sticky lg:top-28 lg:h-fit lg:flex-col lg:gap-0 lg:self-start lg:overflow-visible lg:pb-0"
      >
        {disciplines.map((item, i) => {
          const on = i === active
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={on}
              aria-controls={`panel-${item.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={`group flex shrink-0 snap-start items-center gap-3 whitespace-nowrap border-hide/25 px-3.5 py-3 text-left transition-colors lg:w-full lg:whitespace-normal lg:border-b lg:px-0 lg:py-4 ${
                on ? 'text-canary' : 'text-manila/55 hover:text-manila'
              }`}
            >
              <span className="mono text-[0.66rem] tnum opacity-60">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="display text-[1.15rem] lg:text-[1.3rem]">
                {item.name}
              </span>
            </button>
          )
        })}
      </div>

      <div
        key={d.id}
        role="tabpanel"
        id={`panel-${d.id}`}
        aria-labelledby={`tab-${d.id}`}
        tabIndex={0}
        className="min-w-0"
      >
        <figure className="relative mb-9 overflow-hidden">
          <Image
            src={photo(d.photo)}
            alt={d.photoAlt}
            placeholder="blur"
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="h-52 w-full object-cover sm:h-64 lg:h-72"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,rgba(24,20,16,0.94),transparent)] px-5 pb-4 pt-14">
            <p className="display text-[clamp(1.6rem,4vw,2.4rem)] text-manila">
              {d.name}
            </p>
            <p className="mt-1 font-[family-name:var(--font-body)] text-[1.02rem] italic text-canary">
              &ldquo;{d.ask}&rdquo;
            </p>
          </figcaption>
        </figure>

        <div className="grid gap-10 lg:grid-cols-[1fr_19rem] lg:gap-14">
          <div>
            <p className="label text-manila/45">{d.age}</p>
            <div className="prose-ct mt-5 max-w-[54ch] text-manila/80">
              {d.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <div className="mt-9 border-t border-hide/30 pt-6">
              <p className="label text-canary">Where this goes</p>
              <ul className="mt-3.5 space-y-2">
                {d.events.map((e) => (
                  <li
                    key={e}
                    className="mono text-[0.78rem] leading-relaxed text-manila/70"
                  >
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <div className="border border-hide/30 bg-flag-deep p-5">
              <Pattern kind={d.pattern} caption={d.patternCaption} />
            </div>

            <div className="mt-7">
              <p className="label text-canary">{d.marksLabel}</p>
              <ul className="mt-3.5">
                {d.marks.map((m, i) => (
                  <li
                    key={m}
                    className="flex items-baseline gap-3 border-b border-hide/20 py-2 last:border-0"
                  >
                    <span className="mono text-[0.64rem] tnum text-manila/35">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="mono text-[0.76rem] leading-snug text-manila/75">
                      {m}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
