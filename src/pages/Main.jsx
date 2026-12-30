import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { DeviceState } from '../components/cells.jsx'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarLive from '../components/TopbarLive.jsx'
import { ago } from '../lib/ago.js'
import PageStyle from '../lib/PageStyle.jsx'
import { fenceShapes, onMap, placeShapes } from '../map/shapes.js'
import { refreshLive, stateOf, useDetail, useMapData, useTrail, useVehicles } from '../map/live.js'
import MapView from '../map/MapView.jsx'
import { Mark, STATE_TEXT } from '../map/marks.jsx'
import { digits, number, plateText, time } from '../mock/format.js'
import { useData } from '../mock/store.js'
import { normalize } from '../mock/text.js'
import css from '../styles/group-commands.css?inline'

const ALL_PROJECTS = 'همه پروژه‌ها'
const TABS = [['all', 'همه'], ['online', 'آنلاین'], ['offline', 'آفلاین'], ['unknown', 'نامشخص']]
const FILTERS = [
  ['company', 'شرکت', 'همه شرکت‌ها', ['پخش مهرآوران', 'ترابری سپهر']],
  ['agency', 'نماینده', 'همه', ['نمایندگی اصفهان', 'نمایندگی مشهد']],
  ['type', 'نوع خودرو', 'همه', ['کامیون', 'سواری', 'موتورسیکلت']],
  ['subscription', 'اشتراک', 'همه', ['فعال', 'رو به پایان', 'منقضی']],
  ['group', 'گروه', 'همه گروه‌ها', ['ماشین‌آلات', 'کامیون‌های پخش']],
  ['seen', 'آخرین پیام', 'هر زمان', ['تا ۵ دقیقه', 'بیش از ۱ ساعت']],
]
const PAGE = 60
const FLOAT = { boxShadow: '0 1px 3px rgba(27,34,64,.1)', height: '40px' }
const OPEN = { ...FLOAT, background: 'var(--primary-soft)', borderColor: 'var(--primary)' }


export default function Main() {
  const [params, setParams] = useSearchParams()
  const db = useData()
  const { places, fences } = useMapData()
  const { list, now, ready } = useVehicles()
  const [id, setId] = useState(params.get('id') ?? '5100214')
  const [query, setQuery] = useState(params.get('q') ?? '')
  const [project, setProject] = useState(ALL_PROJECTS)
  const [tab, setTab] = useState('all')
  const [filters, setFilters] = useState({})
  const [open, setOpen] = useState('')
  const [layers, setLayers] = useState({ fences: true, trail: true, places: false })
  const [rows, setRows] = useState(PAGE)

  const matching = useMemo(() => {
    const words = normalize(query)
    return list.filter((v) => (project === ALL_PROJECTS || v.project === project)
      && (!words || normalize(`${v.name} ${v.imei} ${v.plate ?? ''} ${v.plate ? plateText(v.plate) : ''}`).includes(words))
      && FILTERS.every(([key]) => {
        const want = filters[key]
        if (!want) return true
        if (key !== 'seen') return v[key] === want
        return v.seenAt && (want === 'تا ۵ دقیقه' ? now - v.seenAt <= 300e3 : now - v.seenAt > 3600e3)
      }))
  }, [list, now, query, project, filters])
  const counts = useMemo(() => {
    const c = { all: matching.length, online: 0, offline: 0, unknown: 0 }
    for (const v of matching) c[v.state]++
    return c
  }, [matching])
  const shown = useMemo(() => (tab === 'all' ? matching : matching.filter((v) => v.state === tab)), [matching, tab])

  const choose = (next) => {
    setId(next)
    setParams({ id: next }, { replace: true })
  }
  const narrow = (set) => (value) => { set(value); setRows(PAGE) }
  const selected = list.find((v) => v.id === id)
  const detail = useDetail(id)
  const trail = useTrail(layers.trail ? id : undefined)

  const allFences = [...fences, ...db.geofences.filter((f) => onMap(f.points))]
  const allPlaces = [...places, ...db.places]
  const shapes = [
    ...(layers.fences ? fenceShapes(allFences) : []),
    ...(layers.trail && trail?.points.length > 1 ? [{ key: 'trail', type: 'line', points: trail.points.map((p) => [p[1], p[2]]), opacity: 0.7 }] : []),
    ...(layers.places ? placeShapes(allPlaces) : []),
  ]
  const active = Object.values(filters).filter(Boolean).length

  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="map" panel="live" /></div>
          <div className="col">
            <TopbarLive query={query} onQuery={narrow(setQuery)} project={project} onProject={narrow(setProject)} />
            <main className="body">
              <div className="wr full main-map" style={{ display: 'flex', gap: '8px' }}>
                <section aria-label="ردیاب‌ها" className="pane main-list" style={{ width: '344px', flex: 'none', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ padding: '16px 16px 12px' }} className="stk">
                    <div className="sb">
                      <h1>ردیاب‌ها</h1>
                      <button className="ib" style={{ borderColor: 'var(--border-strong)' }} aria-label="بروزرسانی" title="بروزرسانی" onClick={refreshLive}>
                        <Icon name="refresh" />
                      </button>
                    </div>
                    <div style={{ display: 'flex', gap: '4px', background: 'var(--fill)', borderRadius: '10px', padding: '4px' }}>
                      {TABS.map(([key, text]) => (
                        <button key={key} onClick={() => narrow(setTab)(key)} aria-pressed={tab === key} className="cnt">
                          <span className="k" style={{ display: 'block' }}>{ready ? number(counts[key]) : '—'}</span>
                          <span className="s m">{text}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div
                    style={{ flex: 1, minHeight: 0, overflowY: 'auto', borderTop: '1px solid var(--line-soft)' }}
                    onScroll={(e) => { const x = e.currentTarget; if (rows < shown.length && x.scrollTop + x.clientHeight > x.scrollHeight - 400) setRows(rows + PAGE) }}
                  >
                    {shown.slice(0, rows).map((v) => (
                      <button key={v.id} className="lr" style={{ display: 'flex' }} onClick={() => choose(v.id)} aria-pressed={v.id === id}>
                        <Mark state={stateOf(v)} heading={v.heading} />
                        <span style={{ flex: 1, minWidth: '0' }}>
                          <span className="k" style={{ display: 'block', fontSize: '15px', overflow: 'hidden', textOverflow: 'ellipsis' }}>{v.name}</span>
                          <span className="m s" style={{ display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {v.speed > 0 ? `${digits(v.speed)} km/h، ${v.place}` : v.lat ? v.place : 'هنوز موقعیتی نفرستاده'}
                          </span>
                        </span>
                        <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                          {v.plate ? <Plate serial={v.plate} width={112} style={{ flex: 'none' }} /> : <span className="m s">بدون پلاک</span>}
                          <span className="s m">{ago(v.seenAt, now)}</span>
                        </span>
                      </button>
                    ))}
                    {ready && !shown.length && <p className="m" style={{ padding: '24px 16px', textAlign: 'center' }}>ردیابی با این مشخصات نیست.</p>}
                  </div>
                </section>
                <div className="main-side" style={{ flex: 1, minWidth: '0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <section aria-label="نقشه" className="map" style={{ flex: 1 }}>
                    <MapView vehicles={shown} selected={id} onSelect={choose} shapes={shapes} goFirst={params.has('id')} label="نقشه زنده ردیاب‌ها" />
                    <div className="map-top">
                      <div className="s map-key">
                        {Object.entries(STATE_TEXT).map(([state, text]) => (
                          <span className="f" key={state}><Mark state={state} heading={95} size={18} />{text}</span>
                        ))}
                      </div>
                      <div className="f" style={{ position: 'relative' }}>
                        <button className="b" style={open === 'filter' || active ? OPEN : FLOAT} onClick={() => setOpen(open === 'filter' ? '' : 'filter')} aria-expanded={open === 'filter'}>
                          <Icon name="filter" />
                          {active ? `فیلتر، ${digits(active)}` : 'فیلتر'}
                        </button>
                        <button className="b" style={open === 'layers' ? OPEN : FLOAT} onClick={() => setOpen(open === 'layers' ? '' : 'layers')} aria-expanded={open === 'layers'}>
                          <Icon name="layers" />
                          لایه‌ها
                        </button>
                        {open === 'filter' && (
                          <div className="pop" style={{ top: '48px', left: '0', width: '400px', maxWidth: 'calc(100vw - 64px)' }}>
                            <div className="g2">
                              {FILTERS.map(([key, text, all, options]) => (
                                <label className="fd" key={key}>
                                  <span>{text}</span>
                                  <select value={filters[key] ?? ''} onChange={(e) => narrow(setFilters)({ ...filters, [key]: e.target.value })}>
                                    <option value="">{all}</option>
                                    {options.map((x) => <option key={x}>{x}</option>)}
                                  </select>
                                </label>
                              ))}
                            </div>
                            <div className="f">
                              <button className="b bp" style={{ flex: 1 }} onClick={() => setOpen('')}>{`نمایش ${number(shown.length)} ردیاب`}</button>
                              {active > 0 && <button className="b" onClick={() => narrow(setFilters)({})}>پاک کردن</button>}
                            </div>
                          </div>
                        )}
                        {open === 'layers' && (
                          <div className="pop" style={{ top: '48px', left: '0', width: '240px' }}>
                            {[['fences', 'محدوده‌ها', `${digits(allFences.length)} محدوده`], ['trail', 'مسیر امروز', 'خودروی انتخاب‌شده'], ['places', 'نقاط مهم', 'انبار، شعبه و مشتری']].map(([key, text, note]) => (
                              <label className="ckl" key={key}>
                                <input type="checkbox" checked={layers[key]} onChange={() => setLayers({ ...layers, [key]: !layers[key] })} />
                                <span>{text}<span className="m s" style={{ display: 'block' }}>{note}</span></span>
                              </label>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </section>
                  {selected && <Selected v={selected} detail={detail} />}
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}

function Selected({ v, detail }) {
  const facts = [
    ['سرعت', `${digits(v.speed)} km/h`],
    ['سوییچ', v.speed > 0 ? 'روشن' : 'خاموش'],
    ['ماهواره', detail ? digits(detail.satellites) : '—'],
    ['باتری', `${digits(v.battery ?? 0)}٪`],
    ['امروز', detail ? `${number(detail.todayKm)} km` : '—'],
    ['GSM', `${digits(v.signal ?? 0)} از ۴`],
    ['مقصد بعدی', detail?.next ? `${detail.next}، ${digits(detail.minutes)} دقیقه` : '—'],
    ['زمان GPS', v.seenAt ? time(v.seenAt, true) : '—'],
  ]
  return (
    <section aria-label="ردیاب انتخاب‌شده" className="pane" style={{ flex: 'none' }}>
      <div className="main-card">
        <div className="main-id" style={{ flex: '0 0 200px' }}>
          <div className="f" style={{ gap: '10px' }}>
            <h2 style={{ fontSize: '19px' }}>{v.name}</h2>
            <DeviceState state={v.state} />
          </div>
          <p className="m s">{v.project && `${v.project}، `}<span className="id">{v.imei}</span></p>
          {v.plate && <div style={{ marginTop: '8px', display: 'flex', justifyContent: 'flex-start' }}><Plate serial={v.plate} width={150} style={{ flex: 'none' }} /></div>}
        </div>
        <dl className="fx main-facts">
          {facts.map(([k, x]) => <div key={k}><dt>{k}</dt><dd title={x}>{x}</dd></div>)}
        </dl>
        <div className="stk main-links">
          <Link className="b bp" to={`/replay?id=${v.id}`}><Icon name="play" />بازپخش مسیر</Link>
          <Link className="b" to={`/device?id=${v.id}`}>جزئیات دستگاه</Link>
          <Link className="b" to="/commands">فرستادن فرمان</Link>
        </div>
      </div>
    </section>
  )
}
