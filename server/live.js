// Where every vehicle is, now and in the past.
// There are no trackers connected yet, so vehicles drive real road paths (roads.json) on a timetable. A position depends
// only on the vehicle and the time: everyone sees the same thing, and yesterday's replay matches what was live yesterday.
// To use real trackers, keep the shape of what createLive() returns and read stored positions instead.
import fs from 'node:fs'
import { UserError } from './db.js'
import { FENCES, PLACES, ROUTES } from './places.js'

const roads = JSON.parse(fs.readFileSync(new URL('./roads.json', import.meta.url), 'utf8'))
const MIN = 60e3
const DAY = 24 * 60 * MIN
const TEHRAN = 3.5 * 60 * MIN // fixed offset, no daylight saving since 1401
const TRAFFIC = 1.25 // the road service gives empty-road times
const STOPS = [9, 22, 14] // minutes at each stop of a loop
export const midnight = (t) => Math.floor((t + TEHRAN) / DAY) * DAY - TEHRAN

const metres = (a, b) => Math.hypot((a[0] - b[0]) * 111200, (a[1] - b[1]) * 90400)
const clean = (name) => name.replace(/\s+/g, ' ').trim()
const clock = (text) => text.split(':').reduce((h, m) => h * 60 + +m, 0) * 60

// ---- timetables: nodes { t: seconds from the start of the loop, p: [lat, lng], m: metres so far, name }
function timetable(legs, plan) {
  const nodes = []
  const legsOut = []
  let t = 0
  let m = 0
  legs.forEach((leg, i) => {
    const { stop, drive } = plan(leg, i, t)
    const start = t + stop
    nodes.push({ t, p: leg.pts[0], m, name: leg.from, stop: true })
    const scale = drive / leg.pts.at(-1)[2]
    let name = leg.from
    leg.pts.forEach((p, k) => {
      if (k) m += metres(leg.pts[k - 1], p)
      name = clean(roads.names[p[3]]) || name
      nodes.push({ t: start + p[2] * scale, p, m, name })
    })
    t = start + drive
    legsOut.push({ start, end: t, to: leg.to, m })
  })
  nodes.push({ t, p: nodes[0].p, m, name: legs[0].from })
  return { nodes, legs: legsOut, period: t, total: m }
}
const loops = Object.fromEntries(Object.entries(roads.loops).map(([key, legs]) =>
  [key, timetable(legs, (leg, i) => ({ stop: STOPS[i] * 60, drive: leg.pts.at(-1)[2] * TRAFFIC }))]))
// The private car keeps office hours, so its loop is one day long and starts at midnight.
loops.day = timetable(roads.day.legs, (leg, i, t) => {
  const [, from, to] = roads.day.times[i]
  return { stop: clock(from) - t, drive: clock(to) - clock(from) }
})
{
  const { nodes, total } = loops.day
  nodes.push({ t: DAY / 1000, p: nodes[0].p, m: total, name: 'خانه' })
  nodes.at(-2).stop = true
  loops.day.period = DAY / 1000
}

function index(nodes, t) {
  let lo = 0
  let hi = nodes.length - 1
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1
    if (nodes[mid].t <= t) lo = mid
    else hi = mid
  }
  return lo
}
function pointAt({ nodes }, t) {
  const i = index(nodes, t)
  const a = nodes[i]
  const b = nodes[i + 1]
  const k = b.t > a.t ? (t - a.t) / (b.t - a.t) : 0
  return { i, m: a.m + (b.m - a.m) * k, lat: a.p[0] + (b.p[0] - a.p[0]) * k, lng: a.p[1] + (b.p[1] - a.p[1]) * k, name: a.name, stop: !!a.stop }
}
function heading({ nodes }, i) {
  let k = i
  while (k > 0 && nodes[k].m === nodes[k + 1].m) k--
  const [a, b] = [nodes[k].p, nodes[k + 1].p]
  return Math.round((Math.atan2((b[1] - a[1]) * 90400, (b[0] - a[0]) * 111200) * 180) / Math.PI + 360) % 360
}
const metresAt = (loop, t) => pointAt(loop, Math.max(0, Math.min(loop.period, t))).m
/** km/h averaged over a few seconds, so it rises and falls instead of jumping at every corner. */
const speedAt = (loop, t) => Math.round(((metresAt(loop, t + 6) - metresAt(loop, t - 6)) / 12) * 3.6)

// ---- the fleet
// The artboard counts 1,240 trackers and lists 11. Those 11 are in the database; the others are made here, the same every time.
const SAMPLES = {
  5100214: ['sattari', 900], 5100221: ['azadegan', 800], 5100236: ['day', 0], 5100248: ['resalat', 700], 5100270: ['emamali', 1100],
  5100284: ['besat', 100], 5100291: ['niayesh', 900], 5100312: ['niayesh2', 800],
}
const PARKED = { 5100253: [35.7281, 51.3570, 47], 5100267: [35.6790, 51.3795, 2 * 1440], 5100305: [35.7291, 51.2131, 14 * 1440] }
const PROJECTS = ['راه‌داری شمال', 'پخش مرکزی', 'تاکسی شهری', 'خودروهای اداری']
const COMPANIES = ['پخش مهرآوران', 'ترابری سپهر']
const AGENCIES = ['نمایندگی اصفهان', 'نمایندگی مشهد']
const GROUPS = ['ماشین‌آلات', 'کامیون‌های پخش']
const LETTERS = ['A', 'b', 's', 'T', 'j', 'f']
const FLEET_LOOPS = Object.keys(loops).filter((k) => k !== 'day')

const random = (seed) => {
  let x = Math.imul(seed + 1, 2654435761) >>> 0
  return (n) => {
    x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0
    return x % n
  }
}
/** What the filters look at. Also used for database devices, whose records do not have these. */
function traits(seed, project) {
  const r = random(seed)
  const type = project === PROJECTS[2] || project === PROJECTS[3] ? (r(6) ? 'سواری' : 'موتورسیکلت') : (r(8) ? 'کامیون' : 'سواری')
  return {
    type,
    company: r(3) ? COMPANIES[r(2)] : '',
    agency: r(4) ? '' : AGENCIES[r(2)],
    subscription: ['فعال', 'فعال', 'فعال', 'فعال', 'فعال', 'رو به پایان', 'منقضی'][r(7)],
    group: type === 'کامیون' ? GROUPS[r(3) ? 1 : 0] : '',
  }
}
function makeFleet({ devices, devicesOnline }, boot) {
  return Array.from({ length: devices }, (_, i) => {
    const r = random(i * 7 + 13)
    const loop = FLEET_LOOPS[r(FLEET_LOOPS.length)]
    const state = i < devicesOnline ? 'online' : i < devices - 45 ? 'unknown' : 'offline'
    const project = PROJECTS[[0, 0, 1, 1, 1, 2, 2, 2, 2, 3][r(10)]]
    const id = String(5100320 + i * 7)
    return {
      id, name: id, imei: String(359000001300000 + i * 137), project, state,
      plate: `IR${11 + r(80)}-${111 + r(880)}${LETTERS[r(6)]}${11 + r(80)}`,
      battery: state === 'offline' ? r(20) : 60 + r(41), signal: state === 'offline' ? 0 : 2 + r(3),
      ...traits(i, project), loop, phase: r(Math.floor(loops[loop].period)),
      last: state === 'online' ? undefined : boot - (state === 'unknown' ? 20 + r(400) : 1440 + r(14 * 1440)) * MIN,
    }
  })
}

// ---- areas
const nearLine = (points, p, limit) => points.some((b, i) => {
  if (!i) return false
  const a = points[i - 1]
  const [x, y, dx, dy] = [(p[1] - a[1]) * 90400, (p[0] - a[0]) * 111200, (b[1] - a[1]) * 90400, (b[0] - a[0]) * 111200]
  const k = Math.max(0, Math.min(1, (x * dx + y * dy) / (dx * dx + dy * dy || 1)))
  return Math.hypot(x - k * dx, y - k * dy) <= limit
})
function contains(fence, p) {
  if (fence.shape === 'دایره') return metres(fence.points[0], p) <= fence.radius
  if (fence.shape === 'مسیر') return nearLine(fence.points, p, fence.width / 2)
  let inside = false
  fence.points.forEach((a, i) => {
    const b = fence.points[(i || fence.points.length) - 1]
    if ((a[0] > p[0]) !== (b[0] > p[0]) && p[1] < ((b[1] - a[1]) * (p[0] - a[0])) / (b[0] - a[0]) + a[1]) inside = !inside
  })
  return inside
}
const onMap = (points) => Array.isArray(points) && points.length > 0 && points.every((p) => Math.abs(p?.[0]) <= 90 && Math.abs(p?.[1]) <= 180)

export function createLive(readDb) {
  const boot = Date.now()
  let fleet
  const fleetOf = (db) => (fleet ??= makeFleet(db.totals, boot))

  /** Every tracker, with how it moves. Trackers added in the app have no position until something reports one. */
  const everyone = (db) => [
    ...db.devices.map((d) => {
      const [loop, phase] = SAMPLES[d.id] ?? []
      const parked = PARKED[d.id]
      return { ...d, loop, phase, parked, last: parked && boot - parked[2] * MIN }
    }),
    ...fleetOf(db),
  ]
  const find = (id) => everyone(readDb()).find((v) => v.id === id) ?? (() => { throw new UserError('این ردیاب پیدا نشد') })()

  const phaseOf = (v, t) => {
    const { period } = loops[v.loop]
    const seconds = v.loop === 'day' ? (t - midnight(t)) / 1000 : t / 1000 + v.phase
    return ((seconds % period) + period) % period
  }
  function where(v, now) {
    // A parked tracker reports every three minutes, a moving one all the time.
    const seen = v.last ?? now
    if (v.parked) return { lat: v.parked[0], lng: v.parked[1], heading: 0, speed: 0, place: v.place, seen }
    if (!v.loop) return
    const loop = loops[v.loop]
    const t = phaseOf(v, seen)
    const at = pointAt(loop, t)
    const speed = at.stop || v.last ? 0 : speedAt(loop, t)
    return {
      lat: at.lat, lng: at.lng, heading: heading(loop, at.i), speed, place: at.name,
      seen: v.last ?? (at.stop ? now - ((now + Number(v.id) * 997) % (3 * MIN)) : now),
    }
  }
  /** Metres driven between two times. */
  function driven(v, from, to) {
    if (!v.loop || to <= from) return 0
    const { period, total } = loops[v.loop]
    const at = (t) => {
      const p = phaseOf(v, t)
      return Math.round((t / 1000 - p) / period) * total + metresAt(loops[v.loop], p)
    }
    return at(to) - at(from)
  }

  function detail(v, now) {
    const t = v.last ?? now
    const out = { todayKm: Math.round(driven(v, midnight(now), Math.max(t, midnight(now))) / 100) / 10, satellites: v.last && v.state === 'offline' ? 0 : 9 + (Math.floor(now / 20000 + Number(v.id)) % 6) }
    if (v.loop && !v.last) {
      const loop = loops[v.loop]
      const p = phaseOf(v, t)
      const leg = loop.legs.find((l) => p < l.end)
      if (leg) Object.assign(out, { next: leg.to, km: Math.round((leg.m - metresAt(loop, p)) / 100) / 10, minutes: Math.max(1, Math.round((leg.end - p) / 60)) })
    }
    return out
  }

  // ---- entering and leaving areas. Vehicles on one loop cross at the same points of it, so each loop is walked once.
  const walked = new Map()
  function crossingsOf(fence) {
    const key = JSON.stringify([fence.shape, fence.points, fence.radius, fence.width])
    if (!walked.has(key)) {
      if (walked.size > 200) walked.clear()
      walked.set(key, Object.fromEntries(Object.entries(loops).map(([name, loop]) => {
        const found = []
        let was = contains(fence, loop.nodes[0].p)
        for (let t = 5; t < loop.period; t += 5) {
          const { lat, lng } = pointAt(loop, t)
          const is = contains(fence, [lat, lng])
          if (is !== was) found.push({ t, enter: is })
          was = is
        }
        return [name, found]
      })))
    }
    return walked.get(key)
  }
  const fencesOf = (db) => [...FENCES, ...db.geofences.filter((f) => onMap(f.points)).map((f) => ({ ...f, radius: +f.radius || 0, width: +f.width || 0 }))]
  function fences() {
    const db = readDb()
    const now = Date.now()
    const start = midnight(now)
    const all = everyone(db)
    const recent = []
    const counts = {}
    for (const fence of fencesOf(db)) {
      const crossings = crossingsOf(fence)
      const members = fence.project ? all.filter((v) => v.project === fence.project) : all
      let inside = 0
      let today = 0
      for (const v of members) {
        const at = where(v, now)
        if (!at) continue
        if (contains(fence, [at.lat, at.lng])) inside++
        if (!v.loop || !crossings[v.loop].length) continue
        const { period } = loops[v.loop]
        const end = v.last ?? now
        const p = phaseOf(v, end)
        for (const c of crossings[v.loop]) {
          const latest = end - ((p - c.t + period) % period) * 1000
          if (latest >= start) today += 1 + Math.floor((latest - start) / (period * 1000))
          recent.push({ t: latest, id: v.id, fence: fence.name, enter: c.enter })
        }
      }
      counts[fence.id] = { inside, total: members.length, today }
    }
    return { counts, recent: recent.sort((a, b) => b.t - a.t).slice(0, 12) }
  }

  /** When a vehicle was driving between two times: [[from, to], ...] and the distance. */
  function drives(v, from, to) {
    const end = Math.min(to, v.last ?? Date.now())
    const out = []
    if (v.loop && end > from) {
      const loop = loops[v.loop]
      const period = loop.period * 1000
      for (let base = from - phaseOf(v, from) * 1000; base < end; base += period) {
        for (const leg of loop.legs) {
          const [a, b] = [Math.max(from, base + leg.start * 1000), Math.min(end, base + leg.end * 1000)]
          if (b > a) out.push([Math.round(a), Math.round(b)])
        }
      }
    }
    return { moves: out, until: Math.max(from, end), km: Math.round(driven(v, from, end) / 100) / 10 }
  }
  /** One day of several vehicles. */
  function days(ids, from) {
    const wanted = new Set(String(ids ?? '').split(',').slice(0, 60))
    const start = midnight(from || Date.now())
    return Object.fromEntries(everyone(readDb()).filter((v) => wanted.has(v.id)).map((v) => [v.id, drives(v, start, start + DAY)]))
  }
  /** How many vehicles were driving, every half hour of yesterday and of today so far. */
  let activityAt = { key: '' }
  function activity() {
    const now = Date.now()
    const start = midnight(now)
    const step = 30 * MIN
    const slots = Math.floor((now - start) / step) + 1
    const key = `${start}:${slots}`
    if (activityAt.key !== key) {
      const all = everyone(readDb()).filter((v) => v.loop && !v.last)
      const moving = (t) => all.reduce((n, v) => n + (pointAt(loops[v.loop], phaseOf(v, t)).stop ? 0 : 1), 0)
      const row = (from, count) => Array.from({ length: count }, (_, i) => moving(from + i * step))
      activityAt = { key, today: row(start, slots), yesterday: row(start - DAY, 49) }
    }
    return { start, step, today: activityAt.today, yesterday: activityAt.yesterday }
  }

  function track(id, from, to) {
    const v = find(id)
    const now = Date.now()
    if (!(from < to)) throw new UserError('آغاز بازه باید پیش از پایان آن باشد')
    if (to - from > 2 * DAY) throw new UserError('بازه بیشتر از ۴۸ ساعت نمی‌شود')
    const end = Math.min(to, v.last ?? now)
    if (!v.loop || end <= from) return { points: [], parts: [], km: 0 }
    const loop = loops[v.loop]
    const period = loop.period * 1000
    const times = new Set([from, end])
    for (let t = Math.ceil(from / 30000) * 30000; t < end; t += 30000) times.add(t)
    for (let base = from - phaseOf(v, from) * 1000; base < end; base += period) {
      for (const n of loop.nodes) if (base + n.t * 1000 > from && base + n.t * 1000 < end) times.add(Math.round(base + n.t * 1000))
    }
    const points = []
    const parts = []
    for (const t of [...times].sort((a, b) => a - b)) {
      const p = phaseOf(v, t)
      const at = pointAt(loop, p)
      points.push([t, +at.lat.toFixed(5), +at.lng.toFixed(5), at.stop ? 0 : speedAt(loop, p), at.name])
      const type = at.stop ? 'stop' : 'move'
      if (parts.at(-1)?.type !== type) {
        if (parts.length) parts.at(-1).to = t
        parts.push({ type, from: t, to: t, place: at.name })
      } else parts.at(-1).to = t
    }
    const long = parts.filter((p) => p.to > p.from)
    for (const p of long) p.km = Math.round(driven(v, p.from, p.to) / 100) / 10
    return { points, parts: long, km: Math.round(driven(v, from, end) / 100) / 10 }
  }

  return {
    /** Things that do not move: asked for once per page load. */
    map() {
      const db = readDb()
      return {
        places: PLACES, fences: FENCES, paths: roads.paths,
        routes: ROUTES.map((r) => ({ ...r, km: roads.paths[r.path].km })),
        fleet: fleetOf(db).map(({ loop, phase, last, ...v }) => v),
        traits: Object.fromEntries(Object.keys({ ...SAMPLES, ...PARKED }).map((id) => [id, traits(+id, db.devices.find((d) => d.id === id)?.project)])),
      }
    },
    positions(id) {
      const now = Date.now()
      const all = everyone(readDb())
      const list = []
      for (const v of all) {
        const at = where(v, now)
        if (at) list.push([v.id, +at.lat.toFixed(5), +at.lng.toFixed(5), at.heading, at.speed, at.place, at.seen])
      }
      const v = id && all.find((x) => x.id === id)
      return { now, list, detail: v ? detail(v, now) : undefined }
    },
    fences,
    track,
    days,
    activity,
  }
}

/** A path along streets through the given points. Asks a routing service; only the coordinates leave this server. */
export async function snapToRoads(text) {
  const points = String(text).split(';').map((p) => p.split(',').map(Number))
  if (points.length < 2 || points.length > 12 || !onMap(points) || points.some((p) => p.length !== 2)) throw new UserError('بین ۲ تا ۱۲ نقطه روی نقشه بزنید')
  const router = process.env.ROUTER_URL ?? 'https://router.project-osrm.org'
  let body
  try {
    const response = await fetch(`${router}/route/v1/driving/${points.map(([lat, lng]) => `${lng},${lat}`).join(';')}?overview=simplified&geometries=geojson`, { signal: AbortSignal.timeout(8000) })
    body = await response.json()
  } catch {
    throw new UserError('سرویس مسیریابی پاسخ نداد')
  }
  if (body.code !== 'Ok') throw new UserError('بین این نقطه‌ها مسیری پیدا نشد')
  const [route] = body.routes
  return { km: Math.round(route.distance / 100) / 10, minutes: Math.round(route.duration / 60), points: route.geometry.coordinates.map(([lng, lat]) => [lat, lng]) }
}
