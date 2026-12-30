import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarLive from '../components/TopbarLive.jsx'
import { span } from '../lib/ago.js'
import PageStyle from '../lib/PageStyle.jsx'
import { midnight, useVehicle } from '../map/live.js'
import MapView from '../map/MapView.jsx'
import { line, usePlayback, useTrack } from '../map/parts.jsx'
import { day, digits, number, time } from '../mock/format.js'
import { download, toast } from '../mock/feedback.js'
import css from '../styles/replay.css?inline'

const HOUR = 3600e3
const DAY = 24 * HOUR
const RANGES = ['امروز', 'دیروز', '۶ ساعت اخیر', '۲۴ ساعت اخیر', 'بازه سفارشی']
const hm = (ms) => { const m = Math.round(ms / 60000); return digits(`${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`) }
const clock = (text) => { const [h, m] = text.split(':').map(Number); return (h * 60 + m) * 60000 }

function period(range, custom, now) {
  if (range === 1) return [midnight(now) - DAY, midnight(now)]
  if (range === 2) return [now - 6 * HOUR, now]
  if (range === 3) return [now - DAY, now]
  if (range === 4) return [custom.day + clock(custom.from), custom.day + clock(custom.to)]
  return [midnight(now), now]
}

function saveGpx(name, points) {
  const body = points.map((p) => `<trkpt lat="${p[1]}" lon="${p[2]}"><time>${new Date(p[0]).toISOString()}</time><speed>${(p[3] / 3.6).toFixed(1)}</speed></trkpt>`).join('\n')
  download(`${name}.gpx`, `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="GPS-CORE" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>${name}</name><trkseg>\n${body}\n</trkseg></trk></gpx>`, 'application/gpx+xml')
  toast('فایل GPX دانلود شد')
}


export default function Replay() {
  const [params] = useSearchParams()
  const id = params.get('id') ?? '5100214'
  const { vehicle } = useVehicle(id)
  const asked = [Number(params.get('from')), Number(params.get('to'))]
  const linked = asked[0] > 0 && asked[1] > asked[0]
  const [now] = useState(Date.now)
  const [range, setRange] = useState(linked ? -1 : 0)
  const [custom, setCustom] = useState({ day: midnight(now), from: '06:00', to: '14:00' })
  const [from, to] = range === -1 ? asked : period(range, custom, now)
  const { track, error } = useTrack(id, from, to)
  const play = usePlayback(track)
  const [follow, setFollow] = useState(false)

  const points = useMemo(() => (track ? line(track) : []), [track])
  const parts = track?.parts ?? []
  const at = parts.findLastIndex((p) => p.from <= play.t)
  const stops = parts.filter((p) => p.type === 'stop')
  const total = (type) => parts.filter((p) => p.type === type).reduce((sum, p) => sum + p.to - p.from, 0)
  const car = play.car && { ...play.car, id, name: vehicle?.name ?? id }
  const parked = parts[at]?.type === 'stop'
  // The full track is drawn pale; the part already played is drawn over it.
  const shapes = points.length > 1 ? [
    { key: 'edge', type: 'line', points, color: 'surface', width: 10 },
    { key: 'all', type: 'line', points, color: 'c-9cc0f5', width: 6 },
    { key: 'done', type: 'line', points: play.done, width: 6 },
    // A vehicle that goes back and forth stops at the same place many times: one numbered mark per place.
    ...[...new Map(stops.map((p, i) => [p.place, [p, i]]).reverse()).values()].map(([p, i]) => {
      const spot = track.points.find((x) => x[0] >= p.from)
      return { key: `s${i}`, type: 'dot', at: [spot[1], spot[2]], text: digits(i + 1), color: 'ink', title: `${p.place}، ${span(p.to - p.from)}`, onClick: () => play.seek(p.from) }
    }),
    { key: 'start', type: 'dot', at: points[0], color: 'success', label: `شروع، ${time(play.first)}` },
    { key: 'end', type: 'dot', at: points.at(-1), color: 'danger', label: `پایان، ${time(play.last)}` },
  ] : []

  const jump = (step) => play.seek(step < 0 ? (play.t > parts[at].from + 1000 ? parts[at].from : parts[Math.max(0, at - 1)].from) : parts[at + 1]?.from ?? play.last)
  const empty = track && !points.length

  return (
    <>
      <PageStyle css={css} />
      <div className="r " dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="replay" panel="live" /></div>
          <div className="col replay-col">
            <TopbarLive />
            <main className="body" style={{ flex: 1, minHeight: '0' }}>
              <header className="sb wr" style={{ flex: 'none', flexWrap: 'wrap' }}>
                <div className="f wr" style={{ gap: '16px' }}>
                  <h1>بازپخش مسیر</h1>
                  <span className="k" style={{ fontSize: '16px' }}>{vehicle?.name ?? id}</span>
                  {vehicle?.plate && <Plate serial={vehicle.plate} width={170} style={{ flex: 'none' }} />}
                  <span className="m id">{vehicle?.imei}</span>
                </div>
                <div className="sgs" style={{ flexWrap: 'wrap' }}>
                  {RANGES.map((text, i) => <button key={text} onClick={() => setRange(i)} aria-pressed={range === i} className="sg">{text}</button>)}
                </div>
                <div className="f">
                  <button className="b" disabled={!points.length} onClick={() => saveGpx(`${id}-${new Date(from).toISOString().slice(0, 10)}`, track.points)}>
                    <Icon name="download" />
                    خروجی GPX
                  </button>
                </div>
                {range === 4 && (
                  <div className="f wr" style={{ flex: '1 1 100%' }}>
                    <select className="b" aria-label="روز" value={custom.day} onChange={(e) => setCustom({ ...custom, day: +e.target.value })}>
                      {Array.from({ length: 14 }, (_, i) => midnight(now) - i * DAY).map((x, i) => <option key={x} value={x}>{i === 0 ? 'امروز' : i === 1 ? 'دیروز' : day(x)}</option>)}
                    </select>
                    {[['from', 'از ساعت'], ['to', 'تا ساعت']].map(([key, text]) => (
                      <label className="f" key={key}>{text}<input className="b" type="time" value={custom[key]} onChange={(e) => e.target.value && setCustom({ ...custom, [key]: e.target.value })} /></label>
                    ))}
                  </div>
                )}
              </header>
              <div className="wr replay-main" style={{ display: 'flex', flex: 1, minHeight: '0' }}>
                <section className="pane replay-list" style={{ width: '300px', flex: 'none', padding: '16px 12px 8px', display: 'flex', flexDirection: 'column' }}>
                  <div className="f" style={{ gap: '8px', marginBottom: '12px' }}>
                    {[[number(track?.km ?? 0), 'کیلومتر'], [hm(total('move')), 'ساعت حرکت'], [hm(total('stop')), 'ساعت توقف']].map(([value, text]) => (
                      <div key={text} style={{ flex: 1, background: 'var(--canvas)', borderRadius: '10px', padding: '8px 12px' }}>
                        <div className="k" style={{ fontSize: '18px', lineHeight: '1.5', whiteSpace: 'nowrap' }}>{value}</div>
                        <div className="m s">{text}</div>
                      </div>
                    ))}
                  </div>
                  <ol style={{ listStyle: 'none', flex: 1, minHeight: '0', overflowY: 'auto' }}>
                    {parts.map((p, i) => (
                      <li key={p.from}>
                        <button className="rw" onClick={() => play.seek(p.from)} aria-current={i === at}>
                          <span style={{ position: 'relative', width: '24px', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
                            <span style={{ position: 'absolute', width: '4px', height: '100%', background: 'var(--primary)', borderRadius: `${i ? 0 : 4}px ${i ? 0 : 4}px ${i < parts.length - 1 ? 0 : 4}px ${i < parts.length - 1 ? 0 : 4}px` }} />
                            {p.type === 'stop' && (
                              <span className="k" style={{ position: 'relative', width: '24px', height: '24px', borderRadius: '12px', background: 'var(--surface)', border: '2px solid var(--ink)', color: 'var(--ink)', fontSize: '12px', display: 'grid', placeItems: 'center', lineHeight: 1 }}>
                                {digits(stops.indexOf(p) + 1)}
                              </span>
                            )}
                          </span>
                          <span style={{ flex: 1, textAlign: 'start', minWidth: '0', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            <span style={{ fontWeight: 500 }}>{p.type === 'stop' ? p.place : 'حرکت'}</span>
                            {' '}
                            <span className="m s">{span(p.to - p.from)}{p.km ? `، ${number(p.km)} km` : ''}</span>
                          </span>
                          <span className="m">{time(p.from)}</span>
                        </button>
                      </li>
                    ))}
                  </ol>
                </section>
                <section className="pane" style={{ flex: '1 1 380px', minWidth: '0', minHeight: '420px', position: 'relative' }}>
                  <MapView
                    style={{ position: 'absolute', inset: 0 }} label={`مسیر ${vehicle?.name ?? id}`} vehicles={car ? [car] : []} selected={follow ? id : undefined} names={false} glide={false}
                    shapes={shapes} fit={points} fitKey={`${id} ${from} ${to}`} corner="left"
                  />
                  {(empty || error) && <p className="lm-note" role="status">{error ?? 'در این بازه داده‌ای از این دستگاه نرسیده است.'}</p>}
                  {car && (
                    <div className="fl" style={{ top: '12px', right: '12px', padding: '12px 16px', minWidth: '148px', maxWidth: '240px' }}>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                        <span className="k" style={{ fontSize: '36px', lineHeight: '1.2' }}>{digits(parked ? 0 : car.speed)}</span>
                        <span className="m">km/h</span>
                      </div>
                      <div className="f" style={{ marginTop: '4px', color: parked ? 'var(--muted)' : 'var(--primary-strong)' }}>
                        <span style={{ width: '8px', height: '8px', borderRadius: '4px', background: 'currentColor', flex: 'none' }} />
                        <span>{parked ? 'توقف' : car.place}</span>
                      </div>
                    </div>
                  )}
                  <button className="ib fl" style={{ bottom: '148px', left: '16px', width: '42px', height: '42px', background: follow ? 'var(--primary-soft)' : 'var(--surface)' }} onClick={() => setFollow(!follow)} aria-pressed={follow} aria-label="دنبال‌کردن دستگاه" title="دنبال‌کردن دستگاه">
                    <Icon name="follow" />
                  </button>
                </section>
              </div>
              <section className="pane wr" aria-label="پخش مسیر" style={{ flex: 'none', padding: '12px 20px 12px', display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
                <div className="f" style={{ gap: '4px', flex: 'none' }}>
                  <button className="ib" disabled={!car} onClick={() => jump(-1)} aria-label="بخش قبلی"><Icon name="skipRight" /></button>
                  <button disabled={!car} onClick={play.toggle} aria-label={play.on ? 'توقف پخش' : 'پخش'} className="b bp" style={{ width: '52px', height: '52px', padding: '0', borderRadius: '26px' }}>
                    <Icon name={play.on ? 'pause' : 'play'} size={22} weight="fill" />
                  </button>
                  <button className="ib" disabled={!car} onClick={() => jump(1)} aria-label="بخش بعدی"><Icon name="skipLeft" /></button>
                </div>
                <Timeline track={track} play={play} />
                <div role="group" aria-label="سرعت پخش" className="sgs" style={{ flex: 'none', display: 'grid', gridTemplateColumns: 'repeat(4,36px)' }}>
                  {[1, 2, 4, 8].map((n) => <button key={n} className="sg" style={{ padding: '0' }} onClick={() => play.setRate(n)} aria-pressed={play.rate === n}>{digits(n)}×</button>)}
                </div>
              </section>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}

function Timeline({ track, play }) {
  const { first, last, share } = play
  // Bars of average speed while driving, one block per stop.
  const blocks = useMemo(() => (track?.parts ?? []).map((p) => {
    const part = (p.to - p.from) / (last - first || 1)
    if (p.type === 'stop') return { ...p, part }
    const n = Math.max(1, Math.round(part * 80))
    const bars = Array.from({ length: n }, () => [0, 0])
    for (const x of track.points) {
      if (x[0] < p.from || x[0] > p.to) continue
      const bar = bars[Math.min(n - 1, Math.floor(((x[0] - p.from) / (p.to - p.from)) * n))]
      bar[0] += x[3]
      bar[1]++
    }
    return { ...p, part, bars: bars.map(([sum, count]) => 6 + Math.min(64, count ? sum / count : 0)) }
  }), [track, first, last])
  const row = (bar, block) => blocks.map((p) => (p.bars
    ? <span key={p.from} style={{ flex: `${p.part * 1000} 1 0`, display: 'flex', alignItems: 'flex-end', minWidth: '0' }}>{p.bars.map((h, i) => <span key={i} style={{ flex: '1 1 0', margin: '0 1px', borderRadius: '3px', height: `${h}px`, background: bar }} />)}</span>
    : (
      <span key={p.from} title={`توقف، ${p.place}، ${span(p.to - p.from)}`} style={{ flex: `${p.part * 1000} 1 0`, minWidth: '0', height: '40px', borderRadius: '6px', background: block, color: 'var(--c-3b4366)', display: 'grid', placeItems: 'center', fontSize: '12px', lineHeight: 1.3, overflow: 'hidden' }}>
        {p.part > 0.06 && <span style={{ textAlign: 'center' }}><span className="k" style={{ display: 'block', fontSize: '13px' }}>{digits(Math.round((p.to - p.from) / 60000))}</span>دقیقه</span>}
      </span>
    )))
  const at = `${(share * 100).toFixed(2)}%`
  return (
    <div className="tk" style={{ flex: '1 1 340px', minWidth: '0', position: 'relative', paddingTop: '36px' }}>
      <div aria-hidden="true" style={{ position: 'relative', height: '76px' }}>
        <div style={{ position: 'absolute', inset: '0', display: 'flex', alignItems: 'flex-end' }}>{row('var(--c-bcd3f7)', 'var(--c-eef0f6)')}</div>
        <div style={{ position: 'absolute', inset: '0', display: 'flex', alignItems: 'flex-end', clipPath: `inset(0 0 0 ${(100 - share * 100).toFixed(2)}%)` }}>{row('var(--primary)', 'var(--c-d5dae8)')}</div>
        {blocks.length > 0 && (
          <>
            <div style={{ position: 'absolute', top: '-8px', bottom: '0', right: at, width: '2px', marginRight: '-1px', background: 'var(--ink-fill)', borderRadius: '1px' }} />
            <div className="k" style={{ position: 'absolute', top: '-36px', right: `clamp(32px, ${at}, calc(100% - 32px))`, marginRight: '-32px', width: '64px', height: '28px', borderRadius: '8px', background: 'var(--ink-fill)', color: '#FFF', display: 'grid', placeItems: 'center', lineHeight: 1 }}>{time(play.t)}</div>
          </>
        )}
      </div>
      <input type="range" min="0" max="1000" value={Math.round(share * 1000)} disabled={!blocks.length} onChange={(e) => play.seek(first + (e.target.value / 1000) * (last - first))} aria-label="زمان مسیر" aria-valuetext={time(play.t)} dir="rtl" style={{ position: 'absolute', top: '0', left: '-8px', right: '-8px', width: 'calc(100% + 16px)', height: '112px', margin: '0', opacity: 0, cursor: 'pointer' }} />
      <div className="sb s m" aria-hidden="true" style={{ marginTop: '6px' }}>
        {blocks.length > 0 && [0, 0.25, 0.5, 0.75, 1].map((k) => <span key={k}>{time(first + (last - first) * k)}</span>)}
      </div>
    </div>
  )
}
