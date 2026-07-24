import type { Metadata, Viewport } from 'next'
import { Archivo, Martian_Mono, Newsreader } from 'next/font/google'
import './globals.css'

/* Three faces, three jobs. Archivo carries a width axis so display type can be
   set wide like the signage on the side of an arena; Newsreader gives running
   copy a printed feel; Martian Mono handles anything that is a number on a card. */
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
})

const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
})

const martian = Martian_Mono({
  subsets: ['latin'],
  variable: '--font-martian',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://crosstimbershorses.example'),
  title: {
    default: 'Cross Timbers Performance Horses — Weatherford, Texas',
    template: '%s · Cross Timbers Performance Horses',
  },
  description:
    'A working program for reining, cutting, reined cow horse and barrel horses. Colts started at two, futurity horses shown at three, derby horses finished at four. Parker County, Texas.',
  keywords: [
    'reining',
    'cutting horse',
    'reined cow horse',
    'barrel racing',
    'colt starting',
    'quarter horse training',
    'Weatherford Texas',
  ],
  openGraph: {
    title: 'Cross Timbers Performance Horses',
    description:
      'Colts started at two. Futurity horses shown at three. Derby horses finished at four. Weatherford, Texas.',
    type: 'website',
    locale: 'en_US',
  },
  robots: { index: false, follow: false },
}

export const viewport: Viewport = {
  themeColor: '#181410',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${newsreader.variable} ${martian.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
