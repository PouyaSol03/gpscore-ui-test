// Live positions and the fixed things on the map. Polls only while a component on screen uses it.
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { plateOf } from '../lib/records.js'
import { useData } from '../mock/store.js'

export const LIVE_MS = 3000

async function get(url) {
  const response = await fetch(url)
  const body = await response.json()
  if (!response.ok) throw new Error(body.error)
  return body
}
const query = (params) => new URLSearchParams(params).toString()
export const getTrack = (id, from, to) => get(`/api/track?${query({ id, from: Math.round(from), to: Math.round(to) })}`)
export const getDays = (ids, from) => get(`/api/days?${query({ ids: ids.join(','), from: Math.round(from) })}`)
export const getActivity = () => get('/api/activity')
export const snapToRoads = (points) => get(`/api/route?${query({ p: points.map((p) => p.join(',')).join(';') })}`)

/** Midnight in Tehran, where the day starts for every user. */
export const midnight = (t = Date.now()) => Math.floor((t + 12600e3) / 864e5) * 864e5 - 12600e3

function poller(load, every) {
  let value
  let timer
  const listeners = new Set()
  const tick = async () => {
    clearTimeout(timer)
    if (!document.hidden) {
      try {
        value = await load(value)
        listeners.forEach((f) => f())
      } catch { /* the server is away: keep the last positions and try again */ }
    }
    clearTimeout(timer)
    if (listeners.size) timer = setTimeout(tick, every)
  }
  const wake = () => { if (!document.hidden) tick() }
  return {
    refresh: tick,
    read: () => value,
    subscribe(f) {
      if (!listeners.size) {
        document.addEventListener('visibilitychange', wake)
        tick()
      }
      listeners.add(f)
      return () => {
        listeners.delete(f)
        if (listeners.size) return
        clearTimeout(timer)
        document.removeEventListener('visibilitychange', wake)
      }
    },
  }
}

let watched
const live = poller(async () => {
  const id = watched
  const reply = await get(id ? `/api/live?${query({ id })}` : '/api/live')
  return { now: reply.now, id, detail: reply.detail, at: new Map(reply.list.map((x) => [x[0], x])) }
}, LIVE_MS)
const fences = poller(() => get('/api/fences'), 10000)
export const refreshLive = () => live.refresh()

let fixed
const NOTHING = { places: [], fences: [], routes: [], paths: {}, fleet: [], traits: {} }
/** Sample places, areas, routes and road paths. */
export function useMapData() {
  const [value, set] = useState(fixed)
  useEffect(() => {
    if (fixed) return
    let gone = false
    const load = () => get('/api/map').then((v) => { fixed = v; if (!gone) set(v) }, () => { if (!gone) setTimeout(load, 3000) })
    load()
    return () => { gone = true }
  }, [])
  return value ?? NOTHING
}

export const useFenceCounts = () => useSyncExternalStore(fences.subscribe, fences.read)

/** Extra facts about one vehicle: distance today, satellites, next stop. */
export function useDetail(id) {
  useEffect(() => {
    watched = id
    live.refresh()
    return () => { if (watched === id) watched = undefined }
  }, [id])
  const value = useSyncExternalStore(live.subscribe, live.read)
  return id && value?.id === id ? value.detail : undefined
}

/** Every tracker with its latest position. One that never reported a position has no lat. */
export function useVehicles() {
  const db = useData()
  const { fleet, traits } = useMapData()
  const value = useSyncExternalStore(live.subscribe, live.read)
  const known = useMemo(() => [
    ...db.devices.filter((d) => d.listed !== false).map((d) => ({ ...traits[d.id], ...d, plate: plateOf(db, d), stored: true })),
    ...fleet,
  ], [db, fleet, traits])
  return useMemo(() => {
    const list = known.map((v) => {
      const p = value?.at.get(v.id)
      return p ? { ...v, lat: p[1], lng: p[2], heading: p[3], speed: p[4], place: p[5], seenAt: p[6] } : { ...v, speed: 0, seenAt: undefined }
    })
    return { list, now: value?.now, ready: !!value && fleet.length > 0 }
  }, [known, value, fleet])
}

export function useVehicle(id) {
  const { list, now } = useVehicles()
  return { vehicle: list.find((v) => v.id === id), now }
}

/** Today's track of one vehicle, extended as it moves. */
export function useTrail(id, from = midnight(), every = 15000) {
  const [trail, set] = useState()
  useEffect(() => {
    if (!id) return
    let gone = false
    const load = () => !document.hidden && getTrack(id, from, Date.now()).then((t) => { if (!gone) set({ id, ...t }) }, () => {})
    load()
    const timer = setInterval(load, every)
    return () => { gone = true; clearInterval(timer) }
  }, [id, from, every])
  return trail?.id === id ? trail : undefined
}

/** moving | stopped | unknown | offline */
export const stateOf = (v) => (v.state !== 'online' ? v.state : v.speed > 0 ? 'moving' : 'stopped')
