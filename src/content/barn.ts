/** Spec sheet, not adjectives. Numbers are how this industry describes a barn. */
export const facility: { group: string; rows: [string, string][] }[] = [
  {
    group: 'Ground',
    rows: [
      ['Covered arena', '150 × 300, watered and dragged 4× daily'],
      ['Outdoor arena', '200 × 400, with fence-work alley'],
      ['Cutting pen', '120 × 120, turnback alley, sorting gate'],
      ['Round pen', '60 foot, sand and rubber'],
      ['Footing', 'Washed silica and textile blend, 4" depth'],
    ],
  },
  {
    group: 'Cattle',
    rows: [
      ['Fresh cattle on site', '90 head, rotated monthly'],
      ['Mechanical flag', 'Priefert, 200 foot cable, covered arena'],
      ['Sorting and holding', 'Six pens, hydraulic alley'],
    ],
  },
  {
    group: 'Horses',
    rows: [
      ['Stalls', '42, 12 × 12, matted, automatic waterers'],
      ['Turnout', '14 traps, two to four acres each'],
      ['Eurociser', 'Six horse, covered'],
      ['Conditioning', 'Aquatread and cold saltwater spa'],
      ['Veterinary room', 'Stocks, digital radiography, on-call DVM'],
      ['Farrier shop', 'On site, forge, resident farrier Tuesdays'],
    ],
  },
  {
    group: 'Place',
    rows: [
      ['Acreage', '148 acres, Parker County'],
      ['Hay barn', 'Four bay, 300 rolls under roof'],
      ['Client room', 'Viewing window, coffee, wifi'],
      ['Fort Worth', '42 miles, Will Rogers Coliseum'],
    ],
  },
]

/** Represented by their back number rather than a stock portrait — nobody
 *  photographs their team the way stock photography photographs cowboys. */
export const team = [
  {
    back: '07',
    name: 'Wade Corrigan',
    role: 'Head trainer · reined cow horse, reining',
    since: 'Founded the barn in 2009',
    record: 'NRCHA $1.42M · NRHA $610K',
    line: 'Grew up on a Nebraska yearling operation and has been in Parker County since 2003. Rides the hackamore horses himself and will not sell you a horse he would not ride.',
  },
  {
    back: '24',
    name: 'Renata Salas-Boone',
    role: 'Cutting',
    since: 'Joined 2014',
    record: 'NCHA $890K · two Futurity finals',
    line: 'Came up through the herd-holding end of the pen, which is where she says she learned to read cattle. Runs the cutting side and the turnback crew.',
  },
  {
    back: '11',
    name: 'Ty Ledbetter',
    role: 'Colt starting, two-year-olds',
    since: 'Joined 2018',
    record: 'Roughly 400 colts started',
    line: 'Starts every colt that comes through the gate. Believes most training problems are a colt who was asked a question before he was taught the words.',
  },
  {
    back: '38',
    name: 'Marlee Quintanilla',
    role: 'Barrel horses, conditioning',
    since: 'Joined 2021',
    record: 'Two futurity averages, $240K',
    line: 'Handles the barrel string and the conditioning program for the whole barn — legs, feet, and what every horse did yesterday, written down.',
  },
]

export const testimonials = [
  {
    quote:
      'I sent a three-year-old that I had already given up on. Wade did not tell me she was going to be great. He told me exactly what was wrong with her, in order, and then fixed them in that order. She was a Snaffle Bit finalist eighteen months later.',
    name: 'Dana Kreutzer',
    where: 'Ardmore, Oklahoma',
    horse: 'Cats Cross Timber',
  },
  {
    quote:
      'What I did not expect was the video every month. I live nine hours away and I have never once had to wonder what my horse is doing. Most barns will not even return the call.',
    name: 'Phil Ostrander',
    where: 'Sheridan, Wyoming',
    horse: 'Whiz On A Wire',
  },
  {
    quote:
      'Renata put my hand down for me the first time and I hated it. She was right. I have won more in two years as a non-pro than in the nine before it.',
    name: 'Coleen Bright-Mays',
    where: 'Marietta, Texas',
    horse: 'Metallic Sundowner',
  },
]

export const journal = [
  {
    date: '12 July 2026',
    kicker: 'Two-year-olds',
    title: 'Why we spend sixty days doing almost nothing',
    excerpt:
      'The colts that go home in September will have done less than most people expect and more than most people can see. A defence of the boring part.',
    photo: '13-saddles-bench',
    alt: 'Two western saddles resting on a wooden saddle rack in a barn',
  },
  {
    date: '28 June 2026',
    kicker: 'Scoring',
    title: "Reading a judge's card without getting your feelings hurt",
    excerpt:
      'A minus half on your first circle is information, not an insult. Walking through an actual card from the Derby, maneuver by maneuver.',
    photo: '15-horse-head',
    alt: 'Close portrait of a dark bay horse looking through stall bars',
  },
  {
    date: '9 June 2026',
    kicker: 'Cattle',
    title: 'Fresh cattle every month, and what it costs',
    excerpt:
      'Ninety head, rotated monthly, is the single largest line item in this barn that clients never see. Here is the arithmetic and why we do it anyway.',
    photo: '16-cow-work',
    alt: 'A horse and rider running down a single cow across an arena',
  },
]
