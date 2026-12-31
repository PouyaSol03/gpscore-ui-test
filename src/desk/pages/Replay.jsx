import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CalendarBlank, DownloadSimple, Gauge, MapPin, Pause, Play, SkipBack, SkipForward } from '@phosphor-icons/react'
import { span } from '../../lib/ago.js'
import { midnight, useVehicles } from '../../map/live.js'
import MapView from '../../map/MapView.jsx'
import { line, usePlayback, useTrack } from '../../map/parts.jsx'
import { download, openMenu, toast } from '../../mock/feedback.js'
import { day, digits, time } from '../../mock/format.js'
import { useData } from '../../mock/store.js'
import { DAY, SPEED_LIMIT, subject, useOpen } from '../data.js'
import Plate, { plateHtml } from '../Plate.jsx'
import Shell from '../Shell.jsx'
import { Btn, path } from '../ui.jsx'

const clock = (ms) => { const m = Math.round(ms / 60e3); return digits(`${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`) }
const dayName = (from, i) => (i === 0 ? 'امروز' : i === 1 ? 'دیروز' : day(from + DAY / 2))

export default function Replay() {
  const db = useData()
  const { list, ready } = useVehicles()
  const [id] = useOpen('vehicle', '5100214')
  const [params, setParams] = useSearchParams()
  const back = Math.min(6, Math.max(0, Math.floor(Number(params.get('day')) || 0)))
  const [opened] = useState(Date.now)
  const start = midnight(opened) - back * DAY
  const { tracker, plate, driverName } = subject(db, list, id)
  const trackerId = tracker?.id ?? id
  const { track, error } = useTrack(trackerId, start, back ? start + DAY : opened)
  const play = usePlayback(track)
  const parts = track?.parts ?? []
  const [first, last] = [play.first, play.last]
  const all = useMemo(() => (track ? line(track) : []), [track])
  const share = (t) => (last > first ? Math.max(0, Math.min(1, (t - first) / (last - first))) : 0)
  const right = (t) => `${(share(t) * 100).toFixed(2)}%`
  const graph = useMemo(() => {
    const p = track?.points ?? []
    if (p.length < 2) return
    const top = Math.max(SPEED_LIMIT + 10, ...p.map((x) => x[3]))
    return { top, points: p.map((x) => [2400 - ((x[0] - p[0][0]) / (p.at(-1)[0] - p[0][0])) * 2400, 110 - (x[3] / top) * 106]), max: p.reduce((a, b) => (b[3] > a[3] ? b : a)) }
  }, [track])
  const sum = (type) => parts.filter((p) => p.type === type).reduce((n, p) => n + p.to - p.from, 0)
  const now = parts.findIndex((p) => play.t >= p.from && play.t < p.to)
  const jump = (step) => {
    const starts = parts.filter((p) => p.type === 'stop').map((p) => p.from)
    play.seek((step > 0 ? starts.find((t) => t > play.t + 1000) : starts.findLast((t) => t < play.t - 1000)) ?? (step > 0 ? last : first))
  }
  const seek = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    play.seek(first + Math.max(0, Math.min(1, (box.right - e.clientX) / box.width)) * (last - first))
  }
  const gpx = () => {
    if (!all.length) return toast('مسیری برای خروجی نیست')
    const points = track.points.map((p) => `<trkpt lat="${p[1]}" lon="${p[2]}"><time>${new Date(p[0]).toISOString()}</time></trkpt>`).join('')
    download(`${trackerId}-${new Date(start + DAY / 2).toISOString().slice(0, 10)}.gpx`, `<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="GPS-CORE" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>${trackerId}</name><trkseg>${points}</trkseg></trk></gpx>`, 'application/gpx+xml')
    toast('فایل مسیر دانلود شد')
  }
  const choices = Array.from({ length: 7 }, (_, i) => dayName(midnight(opened) - i * DAY, i))
  const car = play.car && { ...play.car, id: 'car', name: '', plate }
  const stops = parts.filter((p) => p.type === 'stop')
  const spots = useMemo(() => {
    const seen = new Map()
    for (const p of stops) if (!seen.has(p.place)) seen.set(p.place, track.points.find((x) => x[0] >= p.from))
    return [...seen].filter(([, x]) => x).slice(0, 12).map(([name, x]) => ({ key: `s${name}`, type: 'dot', at: [x[1], x[2]], label: name }))
  }, [track]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Shell
      desk="/new/map" title="بازپخش مسیر" sub={first ? `${choices[back]}، ${time(first)} تا ${time(last)}` : choices[back]}
      commands={<>
        <Btn icon={CalendarBlank} onClick={(e) => openMenu(e.currentTarget, choices, choices[back], (x) => setParams({ id, day: choices.indexOf(x) }, { replace: true }))}>روز دیگر</Btn>
        <Btn icon={Gauge} disabled={!graph} onClick={() => play.seek(graph.max[0])}>{`بیشترین سرعت${graph ? `، ${digits(graph.max[3])}` : ''}`}</Btn>
        <Btn icon={MapPin} to={`/new/map?id=${id}`}>جای کنونی</Btn>
      </>}
      side={<Btn icon={DownloadSimple} kind="o" onClick={gpx}>خروجی GPX</Btn>}
      tape={(
        <footer className="tape replay" style={{ height: 184 }}>
          <div className="cap" style={{ width: 308, padding: 'var(--gap) 20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div className="nw" style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{play.car?.place ?? 'بدون حرکت'}</div>
              <div className="row" style={{ alignItems: 'baseline' }}><span className="ltr" style={{ color: '#fff', fontSize: 32, lineHeight: '44px', fontWeight: 600 }}>{play.t ? time(play.t) : '—'}</span>{play.car && <span className="ltr" style={{ color: play.car.speed > SPEED_LIMIT ? '#FF9C94' : '#fff', fontWeight: 600, fontSize: 16 }}>{digits(play.car.speed)} km/h</span>}</div>
            </div>
            <div className="row" style={{ gap: 4 }}>
              <button type="button" className="tb" aria-label="توقف قبلی" onClick={() => jump(-1)}><SkipForward size={18} aria-hidden="true" /></button>
              <button type="button" className="tb go" aria-label={play.on ? 'مکث' : 'پخش'} disabled={!all.length} onClick={play.toggle}>{play.on ? <Pause size={18} weight="fill" aria-hidden="true" /> : <Play size={18} weight="fill" aria-hidden="true" />}</button>
              <button type="button" className="tb" aria-label="توقف بعدی" onClick={() => jump(1)}><SkipBack size={18} aria-hidden="true" /></button>
              <span style={{ flex: 1 }} />
              {[1, 4, 8].map((r) => <button type="button" className="tb" key={r} aria-pressed={play.rate === r} style={{ width: 40 }} onClick={() => play.setRate(r)}>{digits(r)}×</button>)}
            </div>
          </div>
          <div className="strip" style={{ cursor: 'pointer', touchAction: 'none' }} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); seek(e) }} onPointerMove={(e) => e.buttons && seek(e)}
            role="slider" tabIndex={0} aria-label="زمان" aria-valuemin={first} aria-valuemax={last} aria-valuenow={Math.round(play.t)} aria-valuetext={play.t ? time(play.t) : ''} onKeyDown={(e) => { const d = { ArrowLeft: 60e3, ArrowRight: -60e3 }[e.key]; if (d) play.seek(play.t + d) }}>
            {graph && <>
              <svg viewBox="0 0 2400 110" preserveAspectRatio="none" role="img" aria-label="سرعت در طول روز" style={{ right: 0, top: 28, width: '100%', height: 'calc(100% - 60px)' }}>
                <defs><clipPath id="played"><rect x={2400 - share(play.t) * 2400} width={share(play.t) * 2400} height="110" /></clipPath></defs>
                <path d={`${path(graph.points)}L0 110L2400 110Z`} fill="#3D4449" />
                <path d={`${path(graph.points)}L0 110L2400 110Z`} fill="#3A6FD0" clipPath="url(#played)" />
                <path d={path(graph.points)} fill="none" stroke="#AEB6BA" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              </svg>
              <span style={{ right: 0, left: 0, top: `calc(28px + (100% - 60px) * ${1 - (SPEED_LIMIT / graph.top) * 106 / 110})`, borderTop: '1px dashed #FF9C94' }} />
              <span style={{ left: 0, top: 10, fontSize: 11, lineHeight: '16px', color: '#FF9C94' }}>سقف {digits(SPEED_LIMIT)}</span>
              {Array.from({ length: 24 }, (_, h) => start + h * 36e5).filter((t) => t >= first && t < last && (last - first < 9 * 36e5 || Math.round((t - start) / 36e5) % 2 === 0)).map((t) => <span key={t} className="ltr" style={{ right: right(t), bottom: 8, transform: t > first ? 'translateX(50%)' : undefined, fontSize: 11, lineHeight: '16px', color: '#9AA1A5' }}>{time(t)}</span>)}
              <span style={{ right: right(play.t), top: 8, bottom: 32, width: 2, background: '#fff' }} />
            </>}
          </div>
        </footer>
      )}
    >
      <aside className="pane side" style={{ width: 308 }}>
        <div style={{ padding: 'var(--gap) 20px', borderBottom: '1px solid #CDD1D0' }}>
          <div className="sb"><Plate serial={plate} width={152} /><span className="m">{driverName}</span></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', marginTop: 14 }}>
            {[[track ? digits(track.km) : '—', 'کیلومتر'], [clock(sum('move')), 'در حرکت'], [clock(sum('stop')), 'ایستاده']].map(([a, b]) => <div key={b}><div className="b" style={{ fontSize: 20, lineHeight: '28px' }}>{a}</div><div className="m">{b}</div></div>)}
          </div>
        </div>
        <ol className="over" style={{ paddingTop: 4 }}>
          {parts.map((p, i) => {
            const on = i === now
            const stop = p.type === 'stop'
            return (
              <li key={p.from}>
                <button type="button" className={on ? 'sel' : undefined} onClick={() => play.seek(p.from)} style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', height: stop ? 44 : 34, padding: '0 20px', border: 0, background: 'none', textAlign: 'start', cursor: 'pointer', position: 'relative' }}>
                  {stop ? <span style={{ width: 24, height: 24, borderRadius: 12, border: '2px solid #1B1D1F', background: '#fff', display: 'grid', placeItems: 'center', fontWeight: 600, fontSize: 12, flex: 'none', zIndex: 1 }}>{digits(stops.indexOf(p) + 1)}</span>
                    : <><span style={{ position: 'absolute', right: 31, top: -8, bottom: -8, width: 3, background: on ? '#1F5FD0' : '#9DBBEF' }} /><span style={{ width: 24, flex: 'none' }} /></>}
                  <span className={`grow nw ${stop ? 'b' : 'm'}`} style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{stop ? p.place : `${digits(p.km)} کیلومتر`}</span>
                  <span className="m nw">{span(p.to - p.from)}</span>
                  <span className="ltr" style={{ width: 40 }}>{stop && time(p.from)}</span>
                </button>
              </li>
            )
          })}
          {error && <li className="none">{error}</li>}
          {!error && ready && track && !parts.length && <li className="none">برای این روز حرکتی ثبت نشده است.</li>}
        </ol>
      </aside>
      <div className="map grow">
        <MapView
          vehicles={car ? [car] : []} selected="car" glide={false} fit={all} fitKey={`${trackerId}${start}`} corner="left" tag={() => plateHtml(plate, 112) ?? ''} label="مسیر خودرو"
          shapes={all.length > 1 ? [{ key: 'all', type: 'line', points: all, width: 5, opacity: 0.4 }, { key: 'done', type: 'line', points: play.done.length > 1 ? play.done : all.slice(0, 1), width: 5 }, ...spots] : []}
        />
        <div dir="rtl" className="row" style={{ position: 'absolute', zIndex: 2, right: 12, top: 12, background: '#fff', border: '1px solid #CDD1D0', borderRadius: 4, padding: '6px 12px', gap: 16 }}>
          {[['#1F5FD0', 'پیموده'], ['#A5BFEC', 'مانده']].map(([c, t]) => <span key={t} className="row nw" style={{ gap: 8 }}><span style={{ width: 18, height: 4, background: c }} />{t}</span>)}
        </div>
      </div>
    </Shell>
  )
}
