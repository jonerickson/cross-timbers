/**
 * Cross Timbers Performance Horses is a fictional business built for this
 * prototype. The people, horses and records here are invented. Everything
 * structural around them — associations, aged events, scoring conventions,
 * geography — is real, because that is what makes the copy read as credible
 * to someone who actually shows.
 */

export const site = {
  name: 'Cross Timbers',
  fullName: 'Cross Timbers Performance Horses',
  established: 2009,
  town: 'Weatherford, Texas',
  county: 'Parker County',
  address: ['4471 Bethel Road', 'Weatherford, TX 76088'],
  phone: '(817) 555-0142',
  phoneHref: 'tel:+18175550142',
  email: 'barn@crosstimbershorses.com',
  tagline: 'Every ride gets a score.',
  /* The whole business in one sentence, in the order a horse lives it. */
  premise:
    'Colts started at two. Futurity horses shown at three. Derby horses finished at four.',
  associations: ['NRHA', 'NCHA', 'NRCHA', 'AQHA', 'NBHA'],
} as const

/** The nav simulates a full site. Links are inert in this prototype. */
export const nav: {
  label: string
  href: string
  blurb?: string
  items?: { label: string; href: string; note: string }[]
}[] = [
  {
    label: 'Program',
    href: '#program',
    blurb:
      'How a horse moves through the barn, from first saddle to the bridle.',
    items: [
      {
        label: 'Colt starting',
        href: '#disciplines',
        note: 'Sixty and ninety day, two-year-olds',
      },
      {
        label: 'Futurity & derby',
        href: '#ladder',
        note: 'Aged events, three through five',
      },
      {
        label: 'Haul-in & clinics',
        href: '#rates',
        note: 'Day sessions, Tuesdays and Thursdays',
      },
      {
        label: 'How a run is scored',
        href: '#scoring',
        note: 'Marks, penalties, composites',
      },
    ],
  },
  {
    label: 'Horses',
    href: '#disciplines',
    blurb: 'Six disciplines under one roof, and the horses currently in them.',
    items: [
      { label: 'In training', href: '#disciplines', note: '38 head' },
      {
        label: 'For sale',
        href: '#disciplines',
        note: '9 head, updated weekly',
      },
      {
        label: 'Sale prospects',
        href: '#ladder',
        note: 'Two-year-olds, private treaty',
      },
      { label: 'Stallion roster', href: '#facility', note: 'Standing three' },
    ],
  },
  {
    label: 'Results',
    href: '#results',
    blurb: 'Every check the barn has cashed, by year and by event.',
    items: [
      { label: '2026 season', href: '#results', note: 'Through July' },
      { label: 'Earnings by horse', href: '#results', note: 'Lifetime' },
      { label: 'Finals & finalists', href: '#results', note: 'Aged events' },
    ],
  },
  {
    label: 'Barn',
    href: '#facility',
    blurb: 'One hundred forty-eight acres between Weatherford and Peaster.',
    items: [
      { label: 'Facility', href: '#facility', note: 'Arenas, cattle, footing' },
      { label: 'The people', href: '#team', note: 'Four on staff' },
      { label: 'Rates', href: '#rates', note: 'Day rates, plainly stated' },
      {
        label: 'Notes from the barn',
        href: '#journal',
        note: 'Written most weeks',
      },
    ],
  },
]
