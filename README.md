# Cross Timbers Performance Horses

**A landing-page prototype for a fictional western performance horse program in Weatherford,
Texas**, and an exercise in building an identity out of a subject's own artifacts: judge's
cards, draw sheets, back numbers and arena patterns.

![The Cross Timbers landing page: "Every ride gets a score" beside a filled-in judge's card](docs/screenshots/hero.jpg)

It covers reining, cutting, reined cow horse, barrel racing, colt starting and ranch
versatility on a single page; the navigation simulates the rest of the site.

- **A run scored in front of you.** The opening judge's card adds up, mark by mark, to 224½.
- **Six patterns that draw themselves.** Each discipline has its own arena diagram.
- **No UI libraries.** Next.js, React and Tailwind; everything else is hand-rolled.
- **Accessible motion.** With reduced motion on, every animation arrives already finished.

| Pick a discipline                                                                                | Read the card                                                                                                              |
| ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| ![The discipline picker showing reining and its arena pattern](docs/screenshots/disciplines.jpg) | ![The scoring section, with the mark scale from minus one and a half to plus one and a half](docs/screenshots/scoring.jpg) |
| **Know the rate**                                                                                | **On a phone**                                                                                                             |
| ![The rates section, with published day rates](docs/screenshots/rates.jpg)                       | <img src="docs/screenshots/mobile.jpg" alt="The landing page on a phone" width="240">                                      |

## Getting started

You will need Node.js 20.9 or newer.

```bash
git clone https://github.com/jonerickson/cross-timbers.git
cd cross-timbers
npm install
npm run dev      # http://localhost:3000
```

| Command          | What it does                                       |
| ---------------- | -------------------------------------------------- |
| `npm run dev`    | Development server                                 |
| `npm run build`  | Production build (downloads the fonts from Google) |
| `npm start`      | Serve the production build                         |
| `npm run lint`   | ESLint                                             |
| `npm run types`  | TypeScript, without emitting                       |
| `npm run format` | Prettier, writing changes                          |

## What the design is built out of

The brief left the visual direction open, so the direction comes from the sport's own
material world rather than from a moodboard. Everything below is a real object at a real
show.

**The judge's card.** A reined cow horse run is scored in three parts — herd work, rein
work, fence work — and every maneuver inside them is marked from −1½ to +1½ against a 70.
So the page opens with a run being scored rather than with a stat block: marks land in
order, the composite settles at 224½, and the card's language (marks, back numbers,
perforated stock) becomes the design system for everything after it. The marks on the card
add up — 70 plus the marks in each block is that block's score, and the three blocks are
the composite.

**The draw sheet.** A class is run in a numbered running order, so the page is laid out as
one. Each section is an entry with a draw position down the left. The numbering earns its
place because a horse's career genuinely is a sequence: colts at two, futurity at three,
derby at four and five, bridle horse at six.

**The palette** comes from a judge's booth, not a swatch library:

| token    | hex       | source                                                                                                   |
| -------- | --------- | -------------------------------------------------------------------------------------------------------- |
| `arena`  | `#181410` | watered arena dirt — a warm brown-black, not a neutral one                                               |
| `flag`   | `#1f3d2b` | Priefert green, the colour of every panel, chute and mechanical flag in the sport                        |
| `manila` | `#e8dcc0` | score-card stock, deliberately goldenrod rather than cream                                               |
| `canary` | `#f2c230` | the yellow ply of a multi-part judge's card                                                              |
| `carbon` | `#d2818a` | the pink carbon copy — the one real risk on the page, spent on a single pull quote and on negative marks |
| `hide`   | `#7a5a3c` | oiled skirting leather, for rules and hairlines                                                          |

**Type**, each chosen against the obvious pick for the genre:

- **Archivo**, set wide on its width axis, for display. Everyone reaches for a tall
  condensed gothic on a western site; wide heavy Americana signage is the fresher read, and
  it is what actually gets painted on the side of an arena.
- **Newsreader** for running copy — a serif under a heavy sans display, inverting the usual
  serif-display/sans-body pairing.
- **Martian Mono** for anything that is a number on a card: scores, marks, back numbers,
  spec sheets.

**The mark** is a registered livestock brand, read left to right the way a brand is called:
bar over C, then cross. Bar C Cross.

**The people are back numbers, not portraits.** Nobody photographs their own crew the way
stock photography photographs cowboys, so each trainer gets the paper number they show
under. It is on-brand, and it avoids four uncanny stock headshots.

## Content

Cross Timbers is invented — the people, horses, records, results and rates are made up.
Everything structural around them is real, because that is what makes the copy credible to
someone who actually shows: the associations (NRHA, NCHA, NRCHA, AQHA), the aged-event
calendar (NCHA Futurity and NRHA Futurity in November, NRCHA Snaffle Bit Futurity in the
fall), the scoring conventions, the maneuvers, the penalties, and Parker County's standing
as the centre of the industry.

Two things the real sites in this vertical do not do, which this one does: it publishes the
day rate, and it publishes the costs that are _not_ in the day rate.

Copy lives in `src/content/` so it can be edited without touching layout.

## Images

Every photograph is a real, free-license image from Unsplash, downloaded and self-hosted in
`public/photo/` — no placeholders, no hotlinking. Each one was opened and looked at before
it was assigned to a slot. Photographer and source URL for all fifteen are in
[`public/photo/CREDITS.md`](public/photo/CREDITS.md).

## Technical

Next.js 16 (App Router), TypeScript, Tailwind v4 with CSS-first tokens, `next/font`.

**No dependencies beyond the framework.** The pattern diagrams, icons, marquee, tab list,
scroll reveals and form are all hand-rolled, which is what keeps the identity from looking
like a component library. Server Components by default; the client islands are the
discipline picker, the pattern traces, the scroll reveals, the nav and the form.

The six arena diagrams are SVG paths that measure their own length on mount and draw
themselves once in view. They are geometrically real: the reining pattern puts its
right-hand circles above the centre marker and its left-hand circles below, meeting where
the lead change belongs; the cloverleaf turns the first barrel one way and the other two
the opposite way.

Verified: builds clean, no console errors or warnings, every image has alt text, one `h1`,
no duplicate ids, arrow keys drive the discipline tablist, the form validates and focuses
the first invalid field, and `prefers-reduced-motion` renders the finished artefacts — the
card already scored at 224½, the patterns already drawn.

### Where things live

```
src/app/                  The page, layout, design tokens and social image
src/components/           Judge's card, arena patterns, nav, brand mark
src/components/sections/  One file per section of the page
src/content/              All the copy, records and rates
src/lib/photos.ts         The photographs
public/photo/             The image files and their credits
docs/screenshots/         The pictures in this README
```

## Not built

Other route pages, a CMS, a form backend, auth. The navigation simulates them, as the brief
asked. The form is client-side only and says so.
