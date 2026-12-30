// Small maps and charts several pages share.
import { useEffect, useMemo, useRef, useState } from 'react'
import { digits, time } from '../mock/format.js'
import { getTrack, midnight, useDetail, useTrail, useVehicle } from './live.js'
import MapView from './MapView.jsx'

export const line = (track) => track.points.map((p) => [p[1], p[2]])
export const trailShape = (track, look) => (track?.points.length > 1 ? [{ key: 'trail', type: 'line', points: line(track), ...look }] : [])

/** One vehicle, live, with its track of today if asked for. */
export function VehicleMap({ id, trail, shapes = [], zoom = 15, onSelect, ...rest }) {
  const { vehicle } = useVehicle(id)
  const track = useTrail(trail ? id : undefined)
  const here = vehicle?.lat ? [[vehicle.lat, vehicle.lng]] : []
  return <MapView vehicles={vehicle ? [vehicle] : []} selected={id} onSelect={onSelect} fit={here} fitKey={id} maxFit={zoom} wheel={false} shapes={[...trailShape(track, { opacity: 0.8 }), ...shapes]} label={`آخرین موقعیت ${vehicle?.name ?? ''}`} {...rest} />
}

/** A place where something happened; nothing moves. */
export const PointMap = ({ at, state = 'online', heading = 0, speed = 0, name = '', ...rest }) => (
  <MapView vehicles={[{ id: 'x', name, lat: at[0], lng: at[1], heading, speed, state }]} selected="x" fit={[at]} fitKey={at.join()} maxFit={15} wheel={false} names={!!name} {...rest} />
)

/** «{ children(vehicle, detail) }» for text that must stay live inside pages that are otherwise fixed. */
export function Live({ id, children }) {
  const { vehicle, now } = useVehicle(id)
  const detail = useDetail(id)
  return vehicle?.lat ? children(vehicle, detail, now) : null
}

const W = 700
export function SpeedChart({ id }) {
  const track = useTrail(id, midnight(), 60000)
  const { d, max, from, to } = useMemo(() => {
    const p = track?.points ?? []
    if (p.length < 2) return {}
    const [from, to] = [p[0][0], p.at(-1)[0]]
    const n = Math.min(120, p.length)
    const most = Array(n).fill(0)
    let max = p[0]
    for (const x of p) {
      const i = Math.min(n - 1, Math.floor(((x[0] - from) / (to - from)) * n))
      most[i] = Math.max(most[i], x[3])
      if (x[3] > max[3]) max = x
    }
    return { from, to, max, d: most.map((v, i) => `${i ? 'L' : 'M'}${(W - (i / (n - 1)) * W).toFixed(1)} ${130 - v}`).join('') }
  }, [track])
  if (!track) return <p className="m">در حال خواندن…</p>
  if (!d) return <p className="m">امروز حرکتی ثبت نشده است.</p>
  const x = W - ((max[0] - from) / (to - from)) * W
  return (
    <svg viewBox="0 -22 700 178" style={{ display: 'block', width: '100%', height: 'auto' }} role="img" aria-label={`سرعت امروز، بیشترین ${digits(max[3])} کیلومتر بر ساعت`} fontFamily="Vazirmatn,Tahoma,sans-serif" fontSize="12" fill="var(--muted)">
      {[40, 80].map((v) => <g key={v}><path d={`M0 ${130 - v}H700`} stroke="var(--line-soft)" /><text x="698" y={125 - v} textAnchor="start">{digits(v)}</text></g>)}
      <path d="M0 40H700" stroke="var(--amber)" strokeWidth="1.5" strokeDasharray="5 5" />
      <text x="0" y="34" textAnchor="end" fill="var(--warning)">سقف ۹۰ km/h</text>
      <path d={`${d}L0 130H700Z`} fill="var(--primary)" fillOpacity=".12" />
      <path d="M0 130H700" stroke="var(--border)" />
      <path d={d} fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinejoin="round" />
      <circle cx={x} cy={130 - max[3]} r="5" fill="var(--primary)" stroke="var(--surface)" strokeWidth="2" />
      <text x={Math.max(16, Math.min(W - 16, x))} y={118 - max[3]} textAnchor="middle" fill="var(--ink)" fontWeight="600">{digits(max[3])}</text>
      {[0, 0.25, 0.5, 0.75, 1].map((k) => <text key={k} x={W - k * W} y="150" textAnchor={k === 0 ? 'start' : k === 1 ? 'end' : 'middle'}>{time(from + (to - from) * k)}</text>)}
    </svg>
  )
}

/** Trips of a track: every drive between two stops, with the names of both. */
export function tripsOf(track) {
  const parts = track?.parts ?? []
  return parts.flatMap((p, i) => (p.type !== 'move' ? [] : [{
    ...p, start: parts[i - 1]?.place ?? p.place, end: parts[i + 1]?.place ?? '', running: i === parts.length - 1,
    points: track.points.filter((x) => x[0] >= p.from && x[0] <= p.to),
  }]))
}

/** Loads the track of a period. Returns undefined while loading. */
export function useTrack(id, from, to) {
  const [state, set] = useState({})
  const key = `${id} ${from} ${to}`
  useEffect(() => {
    let gone = false
    getTrack(id, from, to).then((track) => { if (!gone) set({ key, track }) }, (error) => { if (!gone) set({ key, error: error.message }) })
    return () => { gone = true }
  }, [id, from, to, key])
  return state.key === key ? state : {}
}

const PACE = 60 // at 1x one second shows one minute
/** Plays a track: where the vehicle was at the playhead. */
export function usePlayback(track, startAt = 0) {
  const points = track?.points ?? []
  const [t, setT] = useState(0)
  const [on, setOn] = useState(false)
  const [rate, setRate] = useState(4)
  const first = points[0]?.[0] ?? 0
  const last = points.at(-1)?.[0] ?? 0
  const head = useRef(0)
  const move = (to) => { head.current = Math.max(first, Math.min(last, to)); setT(head.current) }
  useEffect(() => { setOn(false); move(first + (last - first) * startAt) }, [track]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!on) return
    let before = performance.now()
    let frame
    const step = (now) => {
      if (now - before > 30) {
        move(head.current + Math.min(250, now - before) * PACE * rate)
        before = now
        if (head.current >= last) return setOn(false)
      }
      frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [on, rate, first, last]) // eslint-disable-line react-hooks/exhaustive-deps

  let lo = 0
  let hi = points.length - 1
  while (lo < hi - 1) { const mid = (lo + hi) >> 1; if (points[mid][0] <= t) lo = mid; else hi = mid }
  const [a, b] = [points[lo], points[hi]]
  let car
  if (a) {
    const k = b[0] > a[0] ? Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))) : 0
    let [p, q] = [a, b]
    for (let i = lo; i > 0 && p[1] === q[1] && p[2] === q[2]; i--) [p, q] = [points[i - 1], points[i]]
    car = {
      lat: a[1] + (b[1] - a[1]) * k, lng: a[2] + (b[2] - a[2]) * k, place: a[4], speed: Math.round(a[3] + (b[3] - a[3]) * k), state: 'online',
      heading: (Math.atan2((q[2] - p[2]) * Math.cos((p[1] * Math.PI) / 180), q[1] - p[1]) * 180) / Math.PI,
    }
  }
  const done = car ? [...points.slice(0, lo + 1).map((p) => [p[1], p[2]]), [car.lat, car.lng]] : []
  return { t, first, last, on, rate, car, done, share: last > first ? (t - first) / (last - first) : 0, seek: move, setRate, toggle: () => { if (!on && t >= last) move(first); setOn(!on) } }
}
