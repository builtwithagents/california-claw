'use client'

import { useEffect } from 'react'
import { captureAttribution } from '@/lib/attribution'

/** Notes where the visit came from, once per session. Renders nothing. */
export default function AttributionCapture() {
  useEffect(() => {
    captureAttribution()
  }, [])
  return null
}
