/** Most barns in this industry publish nothing. Publishing the number, and the
 *  things the number does not cover, is the most useful thing this page can do. */
export const rates: {
  id: string
  name: string
  rate: string
  unit: string
  term: string
  for: string
  includes: string[]
  open: string
  featured?: boolean
}[] = [
  {
    id: 'colt',
    name: 'Colt starting',
    rate: '$70',
    unit: 'per day',
    term: '60 or 90 day term',
    for: 'Two-year-olds who have never been saddled, and older horses who need starting over.',
    includes: [
      'Five rides a week',
      'Ground work, first rides, outside miles',
      'Trailer loading, clipping, hobbling',
      'Shod and wormed at intake',
      'Written report and video every two weeks',
    ],
    open: 'Sets start in August and January',
  },
  {
    id: 'training',
    name: 'Full training',
    rate: '$85',
    unit: 'per day',
    term: 'Month to month, 30 day notice',
    for: 'Horses being brought along or tuned up in any of the six disciplines.',
    includes: [
      'Five rides a week, six in show season',
      'Stall, hay, grain twice daily, turnout',
      'Eurociser and conditioning program',
      "Cattle work as the horse's program calls for",
      'Monthly video and a phone call that gets answered',
    ],
    open: '4 stalls open for fall',
  },
  {
    id: 'futurity',
    name: 'Futurity prospect',
    rate: '$95',
    unit: 'per day',
    term: "Committed through the horse's aged-event year",
    for: 'Three-year-olds pointed at Fort Worth or Oklahoma City. Capped at twelve head so that every one of them gets ridden by a trainer, not an assistant.',
    includes: [
      'Everything in full training',
      'Show schedule planned in January',
      'Entries, stalls and hauling coordinated',
      'Vet, farrier and dentistry scheduled around the calendar',
      'Weekly video through show season',
    ],
    open: '3 of 12 spots open for the 2027 crop',
    featured: true,
  },
  {
    id: 'haul-in',
    name: 'Haul-in & lessons',
    rate: '$150',
    unit: 'per session',
    term: 'Tuesdays and Thursdays',
    for: 'Riders bringing their own horse for the day. Cattle and flag time included.',
    includes: [
      '90 minutes, one horse',
      'Arena, flag and cattle access',
      'Four-session card, $540',
      'Clinics twice a year, spring and fall',
    ],
    open: 'Booking three weeks out',
  },
]

/** Stated plainly, because these are the numbers that surprise people. */
export const notIncluded: [string, string][] = [
  ['Farrier', '$185 shod all around, six week cycle'],
  ['Veterinary & dentistry', 'Billed at cost, itemised'],
  ['Hauling', '$1.25 per mile, split between horses on the trailer'],
  ['Show care', '$45 per day, plus stalls and shavings'],
  ['Entry fees', 'Billed at cost, approved by you in advance'],
  ['Earnings', '25% of money won on horses we show for you'],
]
