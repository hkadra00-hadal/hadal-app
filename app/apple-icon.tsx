// Generates /apple-icon.png — served as apple-touch-icon (180×180).
// iOS uses this when the user adds the app to their home screen.
import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          borderRadius: 40,
          background: '#6B4C2A',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg
          width="110"
          height="110"
          viewBox="0 0 300 300"
          fill="none"
        >
          <rect x="20" y="20" width="240" height="180" rx="36" fill="#F5ECD7" />
          <path d="M60 200 L40 260 L110 210" fill="#F5ECD7" />
          <circle cx="90" cy="110" r="18" fill="#C4A882" />
          <circle cx="140" cy="110" r="18" fill="#C4A882" />
          <circle cx="190" cy="110" r="18" fill="#C4A882" />
        </svg>
      </div>
    ),
    { ...size }
  )
}
