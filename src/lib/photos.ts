import type { StaticImageData } from 'next/image'

import heroBarrels from '../../public/photo/01-hero-barrels.jpg'
import gallop from '../../public/photo/03-gallop.jpg'
import dirtArena from '../../public/photo/04-dirt-arena.jpg'
import cattleWork from '../../public/photo/06-cattle-work.jpg'
import roundup from '../../public/photo/07-roundup.jpg'
import riderField from '../../public/photo/08-rider-field.jpg'
import barnAisle from '../../public/photo/09-barn-aisle.jpg'
import barnStalls from '../../public/photo/10-barn-stalls.jpg'
import stallHead from '../../public/photo/11-stall-head.jpg'
import saddle from '../../public/photo/12-saddle.jpg'
import saddlesBench from '../../public/photo/13-saddles-bench.jpg'
import horseDark from '../../public/photo/14-horse-dark.jpg'
import horseHead from '../../public/photo/15-horse-head.jpg'
import cowWork from '../../public/photo/16-cow-work.jpg'
import corral from '../../public/photo/17-corral.jpg'

/** Real, free-license photographs, self-hosted. See public/photo/CREDITS.md. */
export const photos: Record<string, StaticImageData> = {
  '01-hero-barrels': heroBarrels,
  '03-gallop': gallop,
  '04-dirt-arena': dirtArena,
  '06-cattle-work': cattleWork,
  '07-roundup': roundup,
  '08-rider-field': riderField,
  '09-barn-aisle': barnAisle,
  '10-barn-stalls': barnStalls,
  '11-stall-head': stallHead,
  '12-saddle': saddle,
  '13-saddles-bench': saddlesBench,
  '14-horse-dark': horseDark,
  '15-horse-head': horseHead,
  '16-cow-work': cowWork,
  '17-corral': corral,
}

export const photo = (key: string): StaticImageData => photos[key]
