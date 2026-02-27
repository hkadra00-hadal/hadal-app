'use client'

// Registers the Hadal service worker silently on first load.
// No UI — this is a pure side-effect component.
import { useEffect } from 'react'

export default function RegisterSW() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js', { scope: '/' })
        .catch(() => {
          // Fail silently — the app works fine without the SW
        })
    }
  }, [])

  return null
}
