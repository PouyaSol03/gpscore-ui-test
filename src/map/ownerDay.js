import { useState } from 'react'
import { midnight } from './live.js'
import { useTrack } from './parts.jsx'

/** The private car's trips: today's, or yesterday's while it has not driven yet today. */
export function useOwnerDay() {
  const [now] = useState(Date.now)
  const start = midnight(now)
  const first = useTrack('5100236', start, now).track
  const before = useTrack('5100236', start - 864e5, start).track
  const today = !first || first.parts.some((p) => p.type === 'move')
  const track = today ? first : before
  return { from: today ? start : start - 864e5, today, track, last: track?.parts.at(-1) }
}
