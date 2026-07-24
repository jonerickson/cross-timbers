import { ImageResponse } from 'next/og'

export const alt = 'Cross Timbers Performance Horses — Weatherford, Texas'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/* A share card built out of the same judge's card the page opens with. */
export default async function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: '#181410',
        color: '#e8dcc0',
        padding: '64px 72px',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div
          style={{
            fontSize: 22,
            letterSpacing: 6,
            color: '#f2c230',
            textTransform: 'uppercase',
          }}
        >
          Weatherford, Texas · Est. 2009
        </div>
        <div style={{ fontSize: 22, letterSpacing: 4, color: '#7a5a3c' }}>
          NRHA · NCHA · NRCHA
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            fontSize: 128,
            fontWeight: 900,
            lineHeight: 0.86,
            letterSpacing: -2,
            textTransform: 'uppercase',
          }}
        >
          Every ride
        </div>
        <div
          style={{
            fontSize: 128,
            fontWeight: 900,
            lineHeight: 0.86,
            letterSpacing: -2,
            textTransform: 'uppercase',
          }}
        >
          gets a score
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          borderTop: '2px solid #7a5a3c',
          paddingTop: 26,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: 1 }}>
            CROSS TIMBERS PERFORMANCE HORSES
          </div>
          <div style={{ fontSize: 24, color: '#e8dcc0', opacity: 0.65 }}>
            Reining · Cutting · Reined cow horse · Barrels · Colt starting
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontSize: 18,
              letterSpacing: 5,
              color: '#7a5a3c',
              textAlign: 'right',
            }}
          >
            COMPOSITE
          </div>
          <div style={{ fontSize: 86, fontWeight: 900, lineHeight: 1 }}>
            224½
          </div>
        </div>
      </div>
    </div>,
    size,
  )
}
