import { ImageResponse } from 'next/og'

export const size = { width: 192, height: 192 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#FFFFFF',
          borderRadius: '50%',
        }}
      >
        <span
          style={{
            color: '#171717',
            fontFamily: 'Arial, sans-serif',
            fontSize: 41,
            fontWeight: 700,
            letterSpacing: '-2.7px',
            lineHeight: 1,
          }}
        >
          carmen
        </span>
      </div>
    ),
    size,
  )
}
