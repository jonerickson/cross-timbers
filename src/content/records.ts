/** Recent placings, in the notation the results would actually be posted in. */
export const wire: {
  place: string
  event: string
  horse: string
  score: string
  purse: string
}[] = [
  {
    place: '3rd',
    event: 'NRCHA Snaffle Bit Futurity · Open',
    horse: 'Cats Cross Timber',
    score: '224½',
    purse: '$41,000',
  },
  {
    place: 'Finalist',
    event: 'NCHA Futurity · Open',
    horse: 'Reylene Shortcake',
    score: '220',
    purse: '$18,500',
  },
  {
    place: '1st',
    event: 'Southwest Reining Derby · Level 4',
    horse: 'Whiz On A Wire',
    score: '150½',
    purse: '$12,200',
  },
  {
    place: '2nd',
    event: 'NRHA Derby · Level 3 Open',
    horse: 'Spooky Little Dial',
    score: '148',
    purse: '$9,750',
  },
  {
    place: '4th',
    event: 'Old Fort Days Futurity · 1D',
    horse: 'Fame On Bethel Road',
    score: '17.412',
    purse: '$7,900',
  },
  {
    place: 'Res. Champion',
    event: 'AQHA VRH World · Ltd Open',
    horse: 'Peaster Pete',
    score: '—',
    purse: '$4,400',
  },
  {
    place: '1st',
    event: 'NCHA Super Stakes · Non-Pro Classic',
    horse: 'Metallic Sundowner',
    score: '222',
    purse: '$21,600',
  },
  {
    place: '5th',
    event: 'NRCHA Stakes · Intermediate Open',
    horse: 'Hackamore Hattie',
    score: '219½',
    purse: '$6,300',
  },
]

export const standings = [
  { value: '38', label: 'Head in training' },
  { value: '6', label: 'Aged-event finalists, 2026' },
  { value: '$4.1M', label: 'Program earnings since 2009' },
  { value: '4', label: 'Stalls open for fall' },
]

/** The season, as the barn actually plans it. Order is the point. */
export const ladder: {
  window: string
  age: string
  title: string
  body: string
  events?: string
}[] = [
  {
    window: 'August – October',
    age: 'Long yearlings',
    title: 'Colts start',
    body: 'Two-year-olds come in off grass in small sets. Sixty days of ground work and first rides, then thirty days outside before anyone thinks about a maneuver.',
  },
  {
    window: 'November – March',
    age: 'Two-year-olds',
    title: 'The slow year',
    body: 'Bodies get built. Long-trotting outside, hills, the flag, slow cattle. The two-year-old year is where futurity horses are quietly won and lost, and none of it shows up on a score sheet.',
  },
  {
    window: 'April – August',
    age: 'Coming three',
    title: 'Pattern and pen',
    body: 'Maneuvers get named and drilled apart from each other — stops on their own, spins on their own, herd work on its own. Full patterns come last, and never more than once a week.',
  },
  {
    window: 'September',
    age: 'Three',
    title: 'First futurity',
    body: 'The snaffle bit horses go to Fort Worth. It is the first time most of these horses have seen a coliseum, and it is the reason we haul to four small shows in August that do not pay anything.',
    events: 'NRCHA Snaffle Bit Futurity · Fort Worth',
  },
  {
    window: 'November – December',
    age: 'Three',
    title: 'Futurity season',
    body: 'Cutters to Fort Worth, reiners to Oklahoma City, three weeks apart. Six months of work goes through a gate and gets a number attached to it.',
    events: 'NCHA Futurity · NRHA Futurity',
  },
  {
    window: 'The next three years',
    age: 'Four, five, six',
    title: 'Derby and bridle',
    body: 'Derby horses come back at four and five with more finish and less rush. Cow horses move into the hackamore, then the two-rein, then straight up in the bridle at six. That is the long game, and it is the one worth playing.',
    events: "NRHA Derby · NRCHA Derby · World's Greatest Horseman",
  },
]
