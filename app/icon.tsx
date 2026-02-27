// Generates /icon.png — used as favicon and in the PWA manifest.
// Next.js App Router automatically serves this as /icon.png at all sizes.
import { ImageResponse } from 'next/og'

export const size = { width: 512, height: 512 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 512,
          height: 512,
          borderRadius: 112,
          background: '#6B4C2A',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Speech bubble body */}
        <svg
          width="300"
          height="300"
          viewBox="0 0 300 300"
          fill="none"
        >
          {/* Main bubble */}
          <rect
            x="20"
            y="20"
            width="240"
            height="180"
            rx="36"
            fill="#F5ECD7"
          />
          {/* Tail */}
          <path
            d="M60 200 L40 260 L110 210"
            fill="#F5ECD7"
          />
          {/* Speech dots */}
          <circle cx="90" cy="110" r="18" fill="#C4A882" />
          <circle cx="140" cy="110" r="18" fill="#C4A882" />
          <circle cx="190" cy="110" r="18" fill="#C4A882" />
        </svg>
      </div>
    ),
    { ...size }
  )
}
