import { useMemo, useState } from 'react'
import { FunnelSimple, Phone, Play, Polygon, StackSimple, TerminalWindow } from '@phosphor-icons/react'
import { ago } from '../../lib/ago.js'
import { stateOf, useDetail, useMapData, useTrail, useVehicles } from '../../map/live.js'
import MapView from '../../map/MapView.jsx'
import { STATE_TEXT } from '../../map/marks.jsx'
import { fenceShapes, onMap, placeShapes } from '../../map/shapes.js'
import { openMenu } from '../../mock/feedback.js'
import { digits, number, plateText } from '../../mock/format.js'
import { useData } from '../../mock/store.js'
import { normalize } from '../../mock/text.js'
import { openAlerts, SPEED_LIMIT, subject, today, useActivity, useNow, useOpen } from '../data.js'
import Mark from '../Mark.jsx'
import Plate, { plateHtml } from '../Plate.jsx'
import Shell from '../Shell.jsx'
import { Btn, CallBtn, Kv, Signal, Tape } from '../ui.jsx'

const STATES = [['all', 'همه'], ['online', 'آنلاین'], ['offline', 'آفلاین'], ['unknown', 'نامشخص']]
const LAYERS = ['مسیر امروز', 'مسیر و محدوده‌ها', 'مسیر و نقاط مهم', 'فقط خودروها']
const ALL = 'همه پروژه‌ها'
const PAGE = 50
const label = (v) => plateHtml(v.plate, 112) ?? `<span class="credit" style="position:static">${digits(v.id).replace(/[^\w۰-۹]/g, '')}</span>`

export default function LiveMap() {
  const db = useData()
  const now = useNow()
  const { places, fences } = useMapData()
  const { list, ready } = useVehicles()
  const [id, setId] = useOpen('vehicle', '5100214')
  const [state, setState] = useState('all')
  const [project, setProject] = useState(ALL)
  const [query, setQuery] = useState('')
  const [layer, setLayer] = useState(LAYERS[1])
  const [rows, setRows] = useState(PAGE)
  const activity = useActivity()

  const s = subject(db, list, id)
  const chosen = s.tracker?.id
  const detail = useDetail(chosen)
  const trail = useTrail(layer === LAYERS[3] ? undefined : chosen)
  const matching = useMemo(() => {
    const q = normalize(query)
    return list.filter((v) => (project === ALL || v.project === project) && (!q || normalize(`${v.name} ${v.plate ?? ''} ${v.plate ? plateText(v.plate) : ''}`).includes(q)))
  }, [list, project, query])
  const shown = useMemo(() => (state === 'all' ? matching : matching.filter((v) => v.state === state)), [matching, state])
  const moving = list.filter((v) => stateOf(v) === 'moving').length
  const shapes = [
    ...(layer === LAYERS[1] ? fenceShapes([...fences, ...db.geofences.filter((f) => onMap(f.points))]) : []),
    ...(trail?.points.length > 1 ? [{ key: 'trail', type: 'line', points: trail.points.map((p) => [p[1], p[2]]), opacity: 0.75, width: 5 }] : []),
    ...(layer === LAYERS[2] ? placeShapes([...places, ...db.places]) : []),
  ]
  const projects = [ALL, ...new Set(list.map((v) => v.project).filter(Boolean))]
  const t = s.tracker

  return (
    <Shell
      title="نقشه زنده" sub={`${number(list.length)} ردیاب در ${digits(projects.length - 1)} پروژه`}
      commands={<>
        <Btn icon={Play} to={`/new/replay?id=${chosen}`}>بازپخش مسیر</Btn>
        <Btn icon={TerminalWindow} to="/commands">فرستادن فرمان</Btn>
        <CallBtn icon={Phone} mobile={s.driver?.mobile}>تماس با راننده</CallBtn>
        <Btn icon={Polygon} to="/new-geofence">رسم محدوده</Btn>
      </>}
      side={<>
        <Btn icon={StackSimple} onClick={(e) => openMenu(e.currentTarget, LAYERS, layer, setLayer)}>{layer}</Btn>
        <Btn icon={FunnelSimple} kind="o" onClick={(e) => openMenu(e.currentTarget, projects, project, (p) => { setProject(p); setRows(PAGE) })}>{project}</Btn>
      </>}
      tape={<Tape now={now} cap="در حرکت اکنون" value={`${number(moving)} خودرو`} activity={activity} events={openAlerts(db).filter((a) => today(a.at, now)).map((a) => [a.at, '#FF8A80', a.title])} />}
    >
      <aside className="pane side" style={{ width: 308 }}>
        <div className="seg" role="group" aria-label="وضعیت">
          {STATES.map(([key, name]) => <button type="button" key={key} aria-pressed={state === key} onClick={() => { setState(key); setRows(PAGE) }}><b>{number(key === 'all' ? matching.length : matching.filter((v) => v.state === key).length)}</b><span className="m" style={{ fontSize: 12 }}>{name}</span></button>)}
        </div>
        <div style={{ padding: '8px 12px', borderBottom: '1px solid #E1E4E3' }}><input className="inp" aria-label="پلاک یا شماره دستگاه" placeholder="پلاک یا شماره دستگاه" value={query} onChange={(e) => { setQuery(e.target.value); setRows(PAGE) }} /></div>
        <ul className="over">
          {shown.slice(0, rows).map((v) => {
            const kind = stateOf(v)
            return (
              <li key={v.id}>
                <button type="button" aria-current={v.id === chosen || undefined} className={v.id === chosen ? 'sel' : undefined} onClick={() => setId(v.id)} style={{ display: 'grid', gridTemplateColumns: '16px 1fr auto', gap: '2px 12px', alignItems: 'center', width: '100%', padding: '6px 20px', border: 0, borderBottom: '1px solid #E6E9E8', background: 'none', textAlign: 'start', cursor: 'pointer' }}>
                  <Mark state={kind} />
                  <span>{v.plate ? <Plate serial={v.plate} width={96} /> : <span className="ltr">{digits(v.name)}</span>}</span>
                  <span className="nw">{kind === 'moving' ? <><span className="ltr b">{digits(v.speed)}</span> <span className="m">km/h</span></> : <span className="m">{STATE_TEXT[kind]}</span>}</span>
                  <span />
                  <span className="nw" style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{v.place || 'بدون موقعیت'}</span>
                  <span className="m nw" style={{ fontSize: 12 }}>{ago(v.seenAt, now)}</span>
                </button>
              </li>
            )
          })}
          {shown.length > rows && <li><Btn style={{ width: '100%', height: 44 }} onClick={() => setRows(rows + PAGE)}>{`${number(shown.length - rows)} خودروی دیگر`}</Btn></li>}
          {ready && !shown.length && <li className="none">خودرویی با این شرط پیدا نشد.</li>}
        </ul>
      </aside>
      <div className="map grow">
        <MapView vehicles={shown} selected={chosen} onSelect={setId} shapes={shapes} goFirst corner="left" tag={label} label="موقعیت زنده خودروها" />
        <div dir="rtl" className="row" style={{ position: 'absolute', zIndex: 2, right: 12, top: 12, background: '#fff', border: '1px solid #CDD1D0', borderRadius: 4, padding: '6px 12px', gap: 16 }}>
          {Object.entries(STATE_TEXT).map(([key, name]) => <span key={key} className="row nw" style={{ gap: 6 }}><Mark state={key} size={14} />{name}</span>)}
        </div>
      </div>
      <aside className="pane end over" style={{ width: 288, flex: 'none' }}>
        {t ? <>
          <div style={{ padding: 'var(--gap) 20px', borderBottom: '1px solid #E1E4E3' }}>
            <Plate serial={s.plate} width={248} />
            <div className="b" style={{ marginTop: 8, fontSize: 14 }}>{s.name}، {s.driverName}</div>
            <div className="m">{s.owner}، دستگاه <span className="ltr">{t.name}</span></div>
          </div>
          <div style={{ padding: '8px 20px var(--gap)', borderBottom: '1px solid #E1E4E3' }}>
            <div className="row" style={{ alignItems: 'baseline', gap: 8 }}><span style={{ fontSize: 'var(--big)', lineHeight: 1.15, fontWeight: 600 }}>{digits(t.speed)}</span><span className="ltr m">km/h</span><span className="m" style={{ marginInlineStart: 'auto' }}>سقف {digits(SPEED_LIMIT)}</span></div>
            <div style={{ position: 'relative', height: 8, background: '#ECEEED', marginTop: 8 }}>
              <div style={{ width: `${Math.min(100, t.speed / 1.2)}%`, height: 8, background: t.speed > SPEED_LIMIT ? '#B3261E' : '#1F5FD0' }} />
              <span style={{ position: 'absolute', right: `${SPEED_LIMIT / 1.2}%`, top: -4, width: 2, height: 16, background: '#1B1D1F' }} />
            </div>
          </div>
          <Kv rows={[
            ['اکنون', t.place || 'بدون موقعیت'], ['توقف بعدی', detail?.next], ['مانده', detail?.next && `${digits(detail.minutes)} دقیقه، ${digits(detail.km)} کیلومتر`],
            ['آخرین پیام', ago(t.seenAt, now)], ['پیمایش امروز', detail && `${digits(detail.todayKm)} کیلومتر`], ['باتری دستگاه', <span className={t.battery < 20 ? 'r b' : undefined}>{digits(t.battery)}٪</span>],
            ['شبکه', <Signal value={t.signal} />], ['ماهواره', detail?.satellites != null && digits(detail.satellites)], ['پروژه', t.project],
          ]} />
          <div style={{ padding: '6px 20px' }}><Btn kind="o" to={`/new/vehicle?id=${t.id}`} style={{ width: '100%' }}>باز کردن پرونده</Btn></div>
        </> : <p className="none">{!ready ? 'در حال خواندن موقعیت‌ها' : s.vehicle ? 'این خودرو ردیاب فعال ندارد. از فهرست خودروی دیگری را انتخاب کنید.' : 'خودرویی انتخاب نشده است.'}</p>}
      </aside>
    </Shell>
  )
}
