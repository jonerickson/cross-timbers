'use client'

import { nav, site } from '@/content/site'
import { useEffect, useRef, useState } from 'react'
import { Wordmark } from './Brand'

export function Nav() {
  const [open, setOpen] = useState<string | null>(null)
  const [mobile, setMobile] = useState(false)
  const [stuck, setStuck] = useState(false)
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(null)
      setMobile(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  /* Close the mega menu when focus or the pointer leaves the whole bar. */
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!barRef.current?.contains(e.target as Node)) setOpen(null)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobile])

  const close = () => {
    setOpen(null)
    setMobile(false)
  }

  return (
    <div
      ref={barRef}
      onMouseLeave={() => setOpen(null)}
      className="fixed inset-x-0 top-0 z-50"
    >
      <header
        className={`transition-colors duration-500 ${
          stuck || open || mobile
            ? 'bg-arena/95 backdrop-blur-md border-b border-hide/25'
            : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[86rem] items-center gap-6 px-5 sm:px-8">
          <a
            href="#top"
            onClick={close}
            className="shrink-0 text-manila transition-opacity hover:opacity-80"
          >
            <Wordmark />
            <span className="sr-only">{site.fullName}, back to top</span>
          </a>

          {/* Desktop */}
          <nav aria-label="Main" className="ml-4 hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    aria-expanded={open === item.label}
                    onMouseEnter={() => setOpen(item.label)}
                    onFocus={() => setOpen(item.label)}
                    onClick={() =>
                      setOpen(open === item.label ? null : item.label)
                    }
                    className={`label px-3.5 py-2 transition-colors ${
                      open === item.label
                        ? 'text-canary'
                        : 'text-manila/75 hover:text-manila'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 sm:gap-4">
            <a
              href={site.phoneHref}
              className="mono hidden text-[0.8rem] text-manila/70 transition-colors hover:text-canary md:block"
            >
              {site.phone}
            </a>
            {/* On a phone the hamburger is the affordance; the CTA lives in
                the menu so it cannot crowd it. */}
            <a
              href="#apply"
              onClick={close}
              className="label hidden whitespace-nowrap bg-canary px-4 py-2.5 text-arena transition-colors hover:bg-manila-2 sm:block"
            >
              Ask about a stall
            </a>
            <button
              type="button"
              onClick={() => setMobile((v) => !v)}
              aria-expanded={mobile}
              aria-label={mobile ? 'Close menu' : 'Open menu'}
              className="-mr-1.5 p-1.5 text-manila lg:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
                {mobile ? (
                  <path
                    d="M5 5l14 14M19 5L5 19"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M3 7h18M3 12h18M3 17h18"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mega menu */}
        {nav.map((item) =>
          open === item.label && item.items ? (
            <div
              key={item.label}
              className="hidden border-t border-hide/25 bg-arena/97 backdrop-blur-md lg:block"
            >
              <div className="mx-auto grid max-w-[86rem] grid-cols-[22rem_1fr] gap-12 px-8 py-9">
                <div>
                  <p className="label text-canary">{item.label}</p>
                  <p className="mt-3 max-w-[30ch] text-[1.05rem] leading-relaxed text-manila/70">
                    {item.blurb}
                  </p>
                </div>
                <ul className="grid grid-cols-2 gap-x-10 gap-y-1 self-start">
                  {item.items.map((sub) => (
                    <li key={sub.label}>
                      <a
                        href={sub.href}
                        onClick={close}
                        className="group flex items-baseline justify-between gap-6 border-b border-hide/20 py-3 transition-colors hover:border-canary"
                      >
                        <span className="display text-[1.35rem] text-manila transition-colors group-hover:text-canary">
                          {sub.label}
                        </span>
                        <span className="label-sm shrink-0 text-manila/45">
                          {sub.note}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null,
        )}
      </header>

      {/* Mobile panel */}
      {mobile ? (
        <div className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-hide/25 bg-arena px-5 pb-16 pt-6 lg:hidden">
          <nav aria-label="Main, mobile">
            {nav.map((item) => (
              <div key={item.label} className="border-b border-hide/20 py-5">
                <p className="label text-canary">{item.label}</p>
                <ul className="mt-3 space-y-2.5">
                  {item.items?.map((sub) => (
                    <li key={sub.label}>
                      <a
                        href={sub.href}
                        onClick={close}
                        className="flex items-baseline justify-between gap-4"
                      >
                        <span className="display text-[1.5rem]">
                          {sub.label}
                        </span>
                        <span className="label-sm shrink-0 text-manila/45">
                          {sub.note}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <a
            href="#apply"
            onClick={close}
            className="label mt-8 block bg-canary px-5 py-4 text-center text-arena sm:hidden"
          >
            Ask about a stall
          </a>
          <a
            href={site.phoneHref}
            className="mono mt-8 block text-[1.05rem] text-canary"
          >
            {site.phone}
          </a>
          <p className="label-sm mt-2 text-manila/40">
            {site.address.join(' · ')}
          </p>
        </div>
      ) : null}
    </div>
  )
}
