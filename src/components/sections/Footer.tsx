import { nav, site } from '@/content/site'
import { BrandMark } from '../Brand'

export function Footer() {
  return (
    <footer className="relative grain border-t border-hide/30 bg-arena">
      <div className="mx-auto w-full max-w-[86rem] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:gap-20">
          <div>
            <BrandMark className="h-10 w-auto text-canary" />
            <p className="display display-wide mt-6 text-[clamp(2.4rem,8.5vw,5.6rem)]">
              Cross Timbers
            </p>
            <p className="display mt-1 text-[0.8rem] tracking-[0.24em] text-manila/50">
              Performance Horses · {site.town}
            </p>

            <address className="mono mt-9 not-italic text-[0.8rem] leading-relaxed text-manila/70">
              {site.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <a
                href={site.phoneHref}
                className="mt-3 block text-canary transition-opacity hover:opacity-75"
              >
                {site.phone}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="block text-canary transition-opacity hover:opacity-75"
              >
                {site.email}
              </a>
            </address>

            <p className="label-sm mt-9 flex flex-wrap gap-x-4 gap-y-2 text-manila/35">
              {site.associations.map((a) => (
                <span key={a}>{a}</span>
              ))}
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-10 gap-y-9 sm:grid-cols-4 lg:gap-x-14"
          >
            {nav.map((group) => (
              <div key={group.label}>
                <p className="label text-canary">{group.label}</p>
                <ul className="mt-4 space-y-2.5">
                  {group.items?.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="mono text-[0.74rem] leading-snug text-manila/60 transition-colors hover:text-manila"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-hide/25 pt-6 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="label-sm text-manila/35">
            © {site.established}–2026 {site.fullName}
          </p>
          <p className="mono max-w-[62ch] text-[0.68rem] leading-relaxed text-manila/35">
            A design prototype. The business, its people, horses and results are
            invented; associations, events and scoring conventions are real.
            Photographs are free-license and credited in{' '}
            <a
              href="/photo/CREDITS.md"
              className="underline decoration-hide underline-offset-2 transition-colors hover:text-canary"
            >
              photo credits
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  )
}
