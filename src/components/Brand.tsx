/**
 * The mark is a registered livestock brand, read the way brands are read:
 * left to right, top to bottom. A bar over a C over a cross — "Bar C Cross".
 * It is the one piece of identity in this industry that is genuinely
 * functional, so it does the work here that a logo usually does.
 */
export function BrandMark({
  className = '',
  title = 'The Bar C Cross brand',
}: {
  className?: string
  title?: string
}) {
  return (
    <svg
      viewBox="0 0 58 40"
      fill="none"
      role="img"
      aria-label={title}
      className={className}
    >
      {/* Read left to right, the way a brand is called: bar over C, then cross. */}
      <path
        d="M9 8h20"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M27 18.4a9.6 9.6 0 1 0 0 11.2"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M45 18v12M39 24h12"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <BrandMark className="h-6 w-auto shrink-0 text-canary" />
      <span className="display display-narrow text-[0.95rem] leading-[0.9]">
        Cross
        <br />
        Timbers
      </span>
    </span>
  )
}
