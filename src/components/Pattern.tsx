'use client'

import type { PatternKind } from '@/content/disciplines'
import { useEffect, useRef } from 'react'

/**
 * Arena diagrams. Every discipline in this barn is, on paper, a shape: a
 * cloverleaf, a set of concentric circles down the middle of the pen, a cow
 * turned twice against a wall. Drawing those shapes says more about what the
 * work actually is than any amount of prose, so each one draws itself once.
 *
 * Path lengths are measured on mount rather than guessed, so the trace starts
 * moving the instant the animation does.
 */

const VB = '0 0 400 264'

function Barrel({ cx, cy }: { cx: number; cy: number }) {
  return (
    <>
      <circle cx={cx} cy={cy} r="9" fill="currentColor" opacity="0.22" />
      <circle
        cx={cx}
        cy={cy}
        r="9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.85"
      />
    </>
  )
}

function Cow({
  cx,
  cy,
  cut = false,
}: {
  cx: number
  cy: number
  cut?: boolean
}) {
  return (
    <circle
      cx={cx}
      cy={cy}
      r={cut ? 4.6 : 3.6}
      fill={cut ? 'var(--color-canary)' : 'currentColor'}
      opacity={cut ? 1 : 0.34}
    />
  )
}

const herd: [number, number][] = [
  [128, 52],
  [151, 44],
  [174, 55],
  [197, 43],
  [220, 54],
  [243, 45],
  [266, 56],
  [140, 72],
  [163, 66],
  [186, 74],
  [209, 65],
  [232, 73],
  [255, 67],
  [278, 76],
]

function Shape({ kind }: { kind: PatternKind }) {
  const trace = 'trace stroke-canary'

  switch (kind) {
    case 'roundpen':
      return (
        <>
          <circle
            cx="200"
            cy="132"
            r="112"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.5"
          />
          {/* the handler, standing still, which is the whole idea */}
          <circle cx="200" cy="132" r="4" fill="currentColor" opacity="0.7" />
          <path
            className={trace}
            d="M200,52 a80,80 0 1,1 0,160 a80,80 0 1,1 0,-160"
            fill="none"
            strokeWidth="2.6"
            strokeLinecap="round"
            style={{ '--trace-delay': '0.15s' } as object}
          />
          <path
            d="M262,96 l10,-4 -3,10"
            fill="none"
            stroke="var(--color-canary)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )

    case 'reining':
      return (
        <>
          <rect
            x="10"
            y="10"
            width="380"
            height="244"
            rx="3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.45"
          />
          {/* centre marker — where the lead changes belong */}
          <path
            d="M200,118 v28 M186,132 h28"
            stroke="currentColor"
            strokeWidth="1.4"
            opacity="0.45"
          />
          {/* large circles, then small, both directions */}
          {/* Circles are drawn the way a pattern book draws them: right-hand
              above the centre marker, left-hand below, meeting at the point
              where the lead change belongs. */}
          <path
            className={trace}
            d="M200,132
               a86,56 0 1,1 0,-112 a86,56 0 1,1 0,112
               a44,30 0 1,1 0,-60  a44,30 0 1,1 0,60
               a86,56 0 1,0 0,112  a86,56 0 1,0 0,-112
               a44,30 0 1,0 0,60   a44,30 0 1,0 0,-60"
            fill="none"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* rundown and the stop */}
          <path
            className={trace}
            d="M200,132 L200,232"
            fill="none"
            strokeWidth="2.4"
            strokeLinecap="round"
            style={{ '--trace-delay': '1.5s' } as object}
          />
          <path
            d="M191,232 l0,16 M200,232 l0,20 M209,232 l0,16"
            stroke="var(--color-canary)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.85"
          />
          <text
            x="226"
            y="250"
            className="label-sm"
            fill="currentColor"
            opacity="0.6"
            fontSize="9"
          >
            STOP
          </text>
        </>
      )

    case 'cutting':
      return (
        <>
          <rect
            x="10"
            y="10"
            width="380"
            height="244"
            rx="3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.45"
          />
          {herd.map(([x, y], i) => (
            <Cow key={i} cx={x} cy={y} />
          ))}
          <Cow cx={200} cy={168} cut />
          {/* into the herd, bring one out, then hold her in the middle */}
          <path
            className={trace}
            d="M200,246 L200,196 C200,150 186,104 200,86"
            fill="none"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            className={trace}
            d="M200,86 C216,110 202,150 200,186
               C160,196 128,206 130,220
               C132,234 172,236 200,222
               C230,236 268,234 270,220
               C272,206 240,196 200,186"
            fill="none"
            strokeWidth="2.4"
            strokeLinecap="round"
            style={{ '--trace-delay': '1.1s' } as object}
          />
          <text
            x="18"
            y="30"
            className="label-sm"
            fill="currentColor"
            opacity="0.55"
            fontSize="9"
          >
            HERD
          </text>
        </>
      )

    case 'fence':
      return (
        <>
          <rect
            x="10"
            y="10"
            width="380"
            height="244"
            rx="3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.45"
          />
          {/* the boxing end */}
          <rect
            x="300"
            y="24"
            width="76"
            height="216"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="5 6"
            opacity="0.4"
          />
          {/* 1 — box her at the end of the pen */}
          <path
            className={trace}
            d="M340,200 C314,184 368,158 340,140 C314,122 368,96 340,78"
            fill="none"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* 2 — down the fence, turn her against the wall, back, turn again */}
          <path
            className={trace}
            d="M340,78 L110,36 C80,30 70,64 98,70
               L300,96 C328,102 326,130 298,134 L150,180"
            fill="none"
            strokeWidth="2.4"
            strokeLinecap="round"
            style={{ '--trace-delay': '1s' } as object}
          />
          {/* 3 — then a circle each way in the middle of the pen */}
          <path
            className={trace}
            d="M150,180 a42,30 0 1,1 0,-60 a42,30 0 1,1 0,60
                        a42,30 0 1,0 0,60  a42,30 0 1,0 0,-60"
            fill="none"
            strokeWidth="2.4"
            strokeLinecap="round"
            style={{ '--trace-delay': '2.1s' } as object}
          />
          <text
            x="310"
            y="248"
            className="label-sm"
            fill="currentColor"
            opacity="0.55"
            fontSize="9"
          >
            BOX
          </text>
        </>
      )

    case 'cloverleaf':
      return (
        <>
          <rect
            x="10"
            y="10"
            width="380"
            height="244"
            rx="3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.45"
          />
          {/* the electric eye */}
          <path
            d="M150,250 H250"
            stroke="var(--color-carbon)"
            strokeWidth="2"
            strokeDasharray="3 5"
          />
          <Barrel cx={272} cy={180} />
          <Barrel cx={128} cy={180} />
          <Barrel cx={200} cy={62} />
          {/* First barrel turned one way, second and third the other — run
              home down the middle. */}
          <path
            className={trace}
            d="M200,248 L272,210
               a30,30 0 1,1 0,-60 a30,30 0 1,1 0,60
               L128,210
               a30,30 0 1,0 0,-60 a30,30 0 1,0 0,60
               L200,92
               a30,30 0 1,0 0,-60 a30,30 0 1,0 0,60
               L200,248"
            fill="none"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="256"
            y="250"
            className="label-sm"
            fill="var(--color-carbon)"
            fontSize="9"
          >
            TIMER
          </text>
        </>
      )

    case 'ranch':
      return (
        <>
          <rect
            x="10"
            y="10"
            width="380"
            height="244"
            rx="3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.45"
          />
          {/* the gate */}
          <path
            d="M40,60 h54"
            stroke="currentColor"
            strokeWidth="3"
            opacity="0.55"
            strokeLinecap="round"
          />
          {/* the log */}
          <path
            d="M300,208 h56"
            stroke="currentColor"
            strokeWidth="5"
            opacity="0.35"
            strokeLinecap="round"
          />
          <path
            className={trace}
            d="M60,72 C58,104 88,112 116,112 L266,112"
            fill="none"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            className={trace}
            d="M266,112 a48,40 0 1,1 0,80 a48,40 0 1,1 0,-80"
            fill="none"
            strokeWidth="2.4"
            strokeLinecap="round"
            style={{ '--trace-delay': '0.9s' } as object}
          />
          <path
            className={trace}
            d="M266,112 C286,150 300,182 328,204"
            fill="none"
            strokeWidth="2.4"
            strokeLinecap="round"
            style={{ '--trace-delay': '2s' } as object}
          />
          <text
            x="40"
            y="46"
            className="label-sm"
            fill="currentColor"
            opacity="0.55"
            fontSize="9"
          >
            GATE
          </text>
          <text
            x="300"
            y="234"
            className="label-sm"
            fill="currentColor"
            opacity="0.55"
            fontSize="9"
          >
            LOG
          </text>
        </>
      )
  }
}

export function Pattern({
  kind,
  caption,
  className = '',
}: {
  kind: PatternKind
  caption: string
  className?: string
}) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg) return

    /* Measure, so the dash animation maps one-to-one onto the path. */
    const paths = svg.querySelectorAll<SVGPathElement>('path.trace')
    paths.forEach((p) => {
      p.style.setProperty('--len', String(Math.ceil(p.getTotalLength())))
    })

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        paths.forEach((p) => p.classList.add('is-in'))
        io.disconnect()
      },
      { threshold: 0.35 },
    )

    io.observe(svg)
    return () => io.disconnect()
  }, [kind])

  return (
    <figure className={className}>
      <svg
        key={kind}
        ref={ref}
        viewBox={VB}
        className="w-full text-manila-3"
        role="img"
        aria-label={caption}
      >
        <Shape kind={kind} />
      </svg>
      <figcaption className="label-sm mt-4 text-manila-3/70">
        {caption}
      </figcaption>
    </figure>
  )
}
