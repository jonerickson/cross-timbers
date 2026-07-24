export type PatternKind =
  'roundpen' | 'reining' | 'cutting' | 'fence' | 'cloverleaf' | 'ranch'

export type Discipline = {
  id: string
  name: string
  /** The one thing this event asks a horse for. Sits under the name. */
  ask: string
  age: string
  body: string[]
  /** What a judge is actually marking, or for colt starting, what he leaves with. */
  marksLabel: string
  marks: string[]
  events: string[]
  pattern: PatternKind
  patternCaption: string
  photo: string
  photoAlt: string
}

export const disciplines: Discipline[] = [
  {
    id: 'colt-starting',
    name: 'Colt starting',
    ask: 'Give him a reason to say yes',
    age: 'Two-year-olds · 60 or 90 days',
    body: [
      'A colt gets sixty days before anyone asks him a hard question. The first two weeks happen on the ground and in the round pen: hands over every inch of him, feet handled, a saddle that goes on quietly because it has gone on twenty times already.',
      'First rides are short and boring on purpose. He walks, trots and lopes both directions, stops off your seat, moves his hip and his shoulder where you put them, and stands still while you get off. Then he goes outside — pastures, hills, water, a set of cows to follow at a walk.',
      'We would rather send home a plain colt with no holes than a flashy one with three. Everything after this is built on top of it.',
    ],
    marksLabel: 'What he leaves with',
    marks: [
      'Saddles, bridles and stands tied',
      'Walk, trot, lope both directions',
      'Stops and backs off the seat',
      'Moves off the leg, hip and shoulder',
      'Clips, loads, hobbles, ponies',
      'Shod, wormed, teeth floated',
      'Ridden outside, alone and in company',
      'First cattle exposure, at a walk',
    ],
    events: ['No show pen. This is the floor everything else is built on.'],
    pattern: 'roundpen',
    patternCaption: 'Round pen, sixty feet — the first two weeks',
    photo: '11-stall-head',
    photoAlt:
      'A young horse looking out of a stall door on a cold morning, breath visible in the air',
  },
  {
    id: 'reining',
    name: 'Reining',
    ask: 'Willingly guided, and no apparent resistance',
    age: 'Three and up · NRHA pattern work',
    body: [
      "Reining is judged on the horse's willingness, not the rider's effort. Every maneuver in the pattern is marked from minus one and a half to plus one and a half in half-point steps, and those marks are added to or taken from a 70.",
      "So the work is in the halves. A circle that is round and correct is a zero. A circle that changes speed exactly where you asked and finishes with the horse's shoulders up is a plus half. Getting from zero to plus half, eight times in one pattern, is the whole sport.",
      'We school stops on straight lines, spins off a soft feel rather than a spur, and lead changes at the center where they belong — long before we ever run a pattern from end to end.',
    ],
    marksLabel: 'Marked maneuvers',
    marks: [
      'Large fast circles',
      'Small slow circles',
      'Flying lead changes',
      'Spins, four right',
      'Spins, four left',
      'Rundown and sliding stop',
      'Rollbacks',
      'Back-up and hesitate',
    ],
    events: [
      'NRHA Futurity · Oklahoma City · November',
      'NRHA Derby · Oklahoma City · June',
      'Southwest Reining Horse Association circuit',
    ],
    pattern: 'reining',
    patternCaption: 'NRHA pattern — circles, changes, spins, rundown, stop',
    photo: '03-gallop',
    photoAlt:
      'A reining horse in a sliding stop, hind feet buried and dirt spraying up behind',
  },
  {
    id: 'cutting',
    name: 'Cutting',
    ask: 'Put your hand down and let him work',
    age: 'Three and up · NCHA',
    body: [
      'Two and a half minutes, a herd of cattle, and a rule that once the cut is made your hand goes down on his neck. From that moment the horse is on his own. You are being judged on a decision you made ten seconds ago.',
      'Runs are scored from sixty to eighty, with seventy as the honest average. Credit comes for cutting deep in the herd, for a cow that tests him, and for a horse that stays in the middle of the cow with his eyes on her and his ears up.',
      'Our cutting horses spend their first year on the flag and on slow cattle, learning to stop when the cow stops instead of running past her. Speed is the last thing we add, because it is the easiest thing to add.',
    ],
    marksLabel: 'Credits and penalties',
    marks: [
      'Deep cut from the herd · credit',
      'Difficulty of cattle · credit',
      'Eye appeal and expression · credit',
      'Loss of working advantage · −1',
      'Reining or visible cue · −1 or −3',
      'Back fence · −3',
      'Hot quit · −3',
      'Losing a cow · −5',
    ],
    events: [
      'NCHA Futurity · Fort Worth · November',
      'NCHA Super Stakes · Fort Worth · April',
      'NCHA weekend cuttings, Texas circuit',
    ],
    pattern: 'cutting',
    patternCaption: 'The cut — deep into the herd, then hold her in the middle',
    photo: '06-cattle-work',
    photoAlt:
      'Riders on horseback holding a herd of cattle together in open pasture under a grey sky',
  },
  {
    id: 'cow-horse',
    name: 'Reined cow horse',
    ask: 'Do all three, and do them on the same horse',
    age: 'Three through six · NRCHA',
    body: [
      'Three events, one horse, one score. Herd work, then the rein work down the middle of the pen, then a single cow on the fence — box her, turn her both directions along the wall, then circle her at each end. Each piece is scored sixty to eighty and the three are added into a composite.',
      'It is the hardest thing to ask a horse to do, and the tradition around it is older than the association: snaffle at three, hackamore at four and five, two-rein, then straight up in the bridle. A horse who makes it all the way is called a bridle horse, and it takes six years.',
      'We do not skip the hackamore.',
    ],
    marksLabel: 'Composite score',
    marks: [
      'Herd work · 60–80',
      'Rein work · 60–80',
      'Fence work · 60–80',
      'Boxing the cow',
      'First turn on the fence',
      'Second turn on the fence',
      'Circle right, circle left',
      'Composite · sum of three',
    ],
    events: [
      'NRCHA Snaffle Bit Futurity · Fort Worth · September',
      'NRCHA Derby · Paso Robles · May',
      "World's Greatest Horseman · Fort Worth · February",
    ],
    pattern: 'fence',
    patternCaption:
      'Fence work — box, two turns on the wall, a circle each way',
    photo: '17-corral',
    photoAlt:
      'A rider sitting a spotted horse at the edge of a corral, holding a pen of black cattle together',
  },
  {
    id: 'barrel-racing',
    name: 'Barrel racing',
    ask: 'The turn is the race, not the run',
    age: 'Four and up · Futurity and open',
    body: [
      'Three barrels, a cloverleaf, an electric eye, and a fifth of a second between a paycheck and a long drive home. Five seconds gets added for every barrel on the ground, which means the fastest horse in the pen is rarely the one that wins.',
      'Almost all of the time is made in the pocket and the shape of the turn. We work on rate — the horse gathering himself before you ask, not because you pulled — and on leaving the turn straight so the run to the next barrel is a line instead of an arc.',
      'Conditioning matters here more than anywhere else in the barn. These horses long-trot outside, swim, and get their legs looked at every week.',
    ],
    marksLabel: 'Where the time goes',
    marks: [
      'Approach and pocket, first barrel',
      'Rate before the turn',
      'Body position through the turn',
      'Correct lead out',
      'Straight line to second',
      'Second barrel, the tightest of the three',
      'Third barrel and the shape home',
      'Barrel down · +5 seconds',
    ],
    events: [
      'Old Fort Days Futurity · Fort Smith · May',
      'BBR World Finals · Perry, Georgia · October',
      'WPRA rodeos and 1D jackpots, year round',
    ],
    pattern: 'cloverleaf',
    patternCaption: 'Standard cloverleaf — sixty by one hundred and ten feet',
    photo: '01-hero-barrels',
    photoAlt:
      'A barrel racer in a hard turn around the first barrel, her horse low to the ground and dirt flying',
  },
  {
    id: 'ranch',
    name: 'Ranch versatility',
    ask: 'Be useful before you are fancy',
    age: 'Four and up · AQHA VRH',
    body: [
      "Five classes, one horse: ranch riding, ranch trail, ranch cutting, working ranch horse, and conformation. It is the closest thing the show pen has to an honest day's work, and it has quietly become the best value in the industry.",
      'A versatility horse has to open a gate, drag a log, lope a correct circle, cut a cow and then stand in line looking like something you would want to own. Nothing is scored at the extremes. Everything is scored on whether it would actually work on a ranch.',
      'This is where we place a lot of good horses who were not quite fast enough or quite scopey enough for an aged event, and where a lot of amateurs have the most fun.',
    ],
    marksLabel: 'Five classes',
    marks: [
      'Ranch riding',
      'Ranch trail',
      'Ranch cutting',
      'Working ranch horse',
      'Ranch conformation',
      'Gate, log, and obstacle work',
      'Extended gaits outside the arena',
      'Overall versatility score',
    ],
    events: [
      'AQHA Versatility Ranch Horse World · Guthrie · October',
      'AQHA Level 1 Championships · Amarillo · March',
      'Regional VRH shows, Texas and Oklahoma',
    ],
    pattern: 'ranch',
    patternCaption: 'Working ranch horse — dry work, then the cow',
    photo: '07-roundup',
    photoAlt:
      'Riders moving a large herd of cattle across open green pasture in a cloud of dust',
  },
]
