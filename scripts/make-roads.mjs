// Builds server/roads.json: real road paths the simulated vehicles drive, and the fixed paths some pages draw.
// Run by hand when you want other routes: node scripts/make-roads.mjs
// Road data (c) OpenStreetMap contributors (ODbL), routed by OSRM.
import fs from 'node:fs'

const ROUTER = process.env.ROUTER_URL ?? 'https://router.project-osrm.org'
const P = {
  'انبار ستاری': [35.7201, 51.3213], 'پخش همت': [35.7559, 51.2699], 'فروشگاه رسالت': [35.7350, 51.4752], 'انبار کرج': [35.8198, 50.9700],
  'پارکینگ آزادگان': [35.6499, 51.3148], 'تعمیرگاه بعثت': [35.6520, 51.4254], 'کارگاه پردیسان': [35.7370, 51.3500], 'میدان آزادی': [35.6997, 51.3380],
  خانه: [35.7352, 51.3040], دفتر: [35.7575, 51.4101], 'میدان ونک': [35.7575, 51.4101], تهرانپارس: [35.7330, 51.5330], 'میدان انقلاب': [35.7010, 51.3911],
  'میدان امام حسین': [35.7022, 51.4452], 'میدان نور': [35.7560, 51.3190], تجریش: [35.8045, 51.4290], 'میدان خراسان': [35.6680, 51.4480], افسریه: [35.6490, 51.4900],
  نازی‌آباد: [35.6430, 51.4000], 'شهر ری': [35.5930, 51.4360], اسلامشهر: [35.5600, 51.2350], 'بازار آهن': [35.6620, 51.2560], 'شهرک غرب': [35.7580, 51.3750],
  سعادت‌آباد: [35.7830, 51.3760], پونک: [35.7620, 51.3330], 'فلکه دوم صادقیه': [35.7220, 51.3340], 'پایانه جنوب': [35.6480, 51.4150], لویزان: [35.7710, 51.4930],
  پاسداران: [35.7700, 51.4650], پیروزی: [35.6920, 51.4800], 'یافت‌آباد': [35.6600, 51.3150], 'فرودگاه مهرآباد': [35.6890, 51.3330], چیتگر: [35.7291, 51.2131],
  'شهر قدس': [35.7130, 51.1130], 'کرج، عظیمیه': [35.8420, 50.9900], 'میدان هفت تیر': [35.7156, 51.4262], 'خیابان ولیعصر': [35.7300, 51.4105], شوش: [35.6590, 51.4300], 'نمایشگاه': [35.7900, 51.4110],
}
const LOOPS = {
  sattari: ['انبار ستاری', 'پخش همت'], azadegan: ['پارکینگ آزادگان', 'تعمیرگاه بعثت', 'بازار آهن'], resalat: ['فروشگاه رسالت', 'تهرانپارس'],
  emamali: ['پیروزی', 'لویزان'], besat: ['تعمیرگاه بعثت', 'افسریه'], niayesh: ['سعادت‌آباد', 'نمایشگاه', 'میدان نور'], niayesh2: ['پونک', 'نمایشگاه'],
  center: ['میدان انقلاب', 'میدان امام حسین', 'میدان هفت تیر'], valiasr: ['خیابان ولیعصر', 'تجریش'], south: ['نازی‌آباد', 'شهر ری', 'شوش'], bazar: ['شوش', 'میدان خراسان', 'میدان امام حسین'],
  west: ['میدان آزادی', 'فلکه دوم صادقیه', 'پونک'], gharb: ['شهرک غرب', 'میدان ونک', 'میدان نور'], east: ['پیروزی', 'افسریه', 'میدان خراسان'], north: ['پاسداران', 'تجریش', 'سعادت‌آباد'],
  yaftabad: ['یافت‌آباد', 'اسلامشهر', 'بازار آهن'], airport: ['فرودگاه مهرآباد', 'میدان انقلاب', 'پایانه جنوب'], karaj: ['انبار کرج', 'چیتگر', 'شهر قدس'], karaj2: ['کرج، عظیمیه', 'انبار کرج'],
  cross: ['انبار کرج', 'فروشگاه رسالت'], tehranpars: ['تهرانپارس', 'لویزان', 'پاسداران'], vanak: ['میدان ونک', 'میدان هفت تیر', 'خیابان ولیعصر'], pardisan: ['کارگاه پردیسان', 'شهرک غرب', 'فلکه دوم صادقیه'],
}
// Drawn as they are; middle entries only steer the path.
const PATHS = {
  hemmat: ['انبار ستاری', 'پخش همت'], resalat: ['انبار کرج', 'فروشگاه رسالت'], besat: ['پارکینگ آزادگان', 'تعمیرگاه بعثت'], breach: ['انبار ستاری', [35.7291, 51.2900], 'پخش همت'],
}
const DAY = [['خانه', '07:40', '08:25'], ['دفتر', '13:30', '14:20'], ['میدان آزادی', '21:00', '21:35']]

const at = (x) => (Array.isArray(x) ? x : P[x])
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
async function route(points) {
  const q = points.map(at).map(([a, b]) => `${b},${a}`).join(';')
  const r = await fetch(`${ROUTER}/route/v1/driving/${q}?overview=false&geometries=geojson&steps=true&annotations=duration`, { signal: AbortSignal.timeout(20000) })
  const body = await r.json()
  if (body.code !== 'Ok') throw new Error(`${points}: ${body.code}`)
  await sleep(1000)
  return body.routes[0].legs.map((leg) => {
    const pts = []
    let t = 0
    for (const s of leg.steps) {
      const c = s.geometry.coordinates
      const len = c.map((p, i) => (i ? dist(c[i - 1], p) : 0))
      const total = len.reduce((a, b) => a + b, 0) || 1
      c.forEach((p, i) => {
        if (i) t += (len[i] / total) * s.duration
        if (!i && pts.length) { pts.at(-1)[3] = s.name; return }
        pts.push([p[1], p[0], t, s.name])
      })
    }
    return { km: leg.distance / 1000, pts: thin(pts) }
  })
}
function dist(a, b) { return Math.hypot((a[0] - b[0]) * 90400, (a[1] - b[1]) * 111200) }
// Douglas-Peucker with 6 m tolerance; keeps points where the street name changes.
function thin(pts) {
  const keep = new Set([0, pts.length - 1])
  pts.forEach((p, i) => { if (i && p[3] !== pts[i - 1][3]) keep.add(i) })
  const xy = pts.map((p) => [p[1] * 90400, p[0] * 111200])
  const walk = (a, b) => {
    let far = 0, at = -1
    const [x, y] = xy[a], dx = xy[b][0] - x, dy = xy[b][1] - y, l = dx * dx + dy * dy
    for (let i = a + 1; i < b; i++) {
      const k = l ? Math.max(0, Math.min(1, ((xy[i][0] - x) * dx + (xy[i][1] - y) * dy) / l)) : 0
      const d = Math.hypot(xy[i][0] - x - k * dx, xy[i][1] - y - k * dy)
      if (d > far) { far = d; at = i }
    }
    if (far > 6) { keep.add(at); walk(a, at); walk(at, b) }
  }
  const s = [...keep].sort((a, b) => a - b)
  s.forEach((a, i) => i && walk(s[i - 1], a))
  return [...keep].sort((a, b) => a - b).map((i) => pts[i])
}
const names = []
const pack = (leg) => leg.pts.map(([a, b, t, name]) => {
  const n = name.replace(/ي/g, 'ی').replace(/ك/g, 'ک').split(/[;/]/)[0].trim()
  let i = names.indexOf(n)
  if (i < 0) i = names.push(n) - 1
  return [+a.toFixed(5), +b.toFixed(5), Math.round(t * 10) / 10, i]
})
const legsOf = async (stops) => (await route([...stops, stops[0]])).map((leg, i) => ({ from: stops[i], to: stops[(i + 1) % stops.length], km: +leg.km.toFixed(1), pts: pack(leg) }))

const out = { places: Object.fromEntries(Object.entries(P)), loops: {}, paths: {}, day: {}, names }
for (const [k, stops] of Object.entries(LOOPS)) { out.loops[k] = await legsOf(stops); console.log(k, out.loops[k].map((l) => `${l.km}km ${Math.round(l.pts.at(-1)[2] / 60)}min ${l.pts.length}`).join(' | ')) }
out.day = { times: DAY, legs: await legsOf(DAY.map((d) => d[0])) }
for (const [k, stops] of Object.entries(PATHS)) {
  const legs = await route(stops)
  out.paths[k] = { km: +legs.reduce((a, l) => a + l.km, 0).toFixed(1), points: legs.flatMap((l) => l.pts.map((p) => [+p[0].toFixed(5), +p[1].toFixed(5)])) }
  console.log(k, out.paths[k].km, out.paths[k].points.length)
}
fs.writeFileSync(new URL('../server/roads.json', import.meta.url), JSON.stringify(out))
