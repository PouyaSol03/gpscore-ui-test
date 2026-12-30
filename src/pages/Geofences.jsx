import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarLive from '../components/TopbarLive.jsx'
import { removeWithUndo, useData } from '../mock/store.js'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { useFenceCounts, useMapData, useVehicles } from '../map/live.js'
import MapView from '../map/MapView.jsx'
import { fenceBounds, fenceShapes, onMap } from '../map/shapes.js'
import { digits, time } from '../mock/format.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-geofences.css?inline'

// What the artboard says about its three samples.
const FACTS = {
  f1: ['شنبه تا چهارشنبه، ۰۷:۰۰ تا ۱۷:۰۰', 'ورود و خروج، خارج از ساعت', '۶۰ km/h'],
  f2: ['همیشه', 'خروج', '۹۰ km/h'],
  f3: ['هر روز، ۰۶:۰۰ تا ۲۲:۰۰', 'بیرون رفتن بیش از ۳ دقیقه', 'بدون سقف'],
}
const describe = (f) => (f.shape === 'دایره' ? `دایره، شعاع ${digits(f.radius)} متر` : f.shape === 'مسیر' ? `مسیر، عرض ${digits(f.width)} متر` : `چندضلعی، ${digits(f.points.length)} نقطه`)

export default function Geofences() {
  const { geofences } = useData()
  const { fences } = useMapData()
  const { list } = useVehicles()
  const live = useFenceCounts()
  const navigate = useNavigate()
  const [id, setId] = useState('f1')
  const all = useMemo(() => [...fences, ...geofences.filter((x) => onMap(x.points))], [fences, geofences])
  const active = all.find((x) => x.id === id) ?? all[0]
  const near = useMemo(() => list.filter((x) => x.lat && (!active?.project || x.project === active.project)), [list, active?.project])
  const count = active && live?.counts[active.id]
  const facts = active && (FACTS[active.id] ?? [active.hours ?? 'همیشه', active.notify ?? 'ورود یا خروج', active.speed ? `${digits(active.speed)} km/h` : 'بدون سقف'])
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="fence" panel="live" /></div>
          <div className="col">
            <TopbarLive />
            <main className="body">
              <div className="wr full main-map" style={{ display: 'flex', gap: '8px' }}>
                <section className="pane main-list" style={{ width: '320px', flex: 'none', display: 'flex', flexDirection: 'column' }}>
                  <div className="stk" style={{ padding: '16px', gap: '12px' }}>
                    <div className="sb">
                      <h1>محدوده‌ها</h1>
                      <Link className="b bp" to="/new-geofence" style={{ height: '36px', padding: '0 14px' }}>
                        <Icon name="plus" />
                        تازه
                      </Link>
                    </div>
                    <nav className="sgm" aria-label="محدوده و مسیر" style={{ display: 'flex' }}>
                      <Link to="/geofences" aria-current="page" className="nv">محدوده‌ها</Link>
                      <Link to="/routes" className="nv">مسیر مجاز</Link>
                      <Link to="/places" className="nv">نقاط مهم</Link>
                    </nav>
                  </div>
                  <div style={{ borderTop: '1px solid var(--line-soft)', flex: 1, minHeight: 0, overflowY: 'auto' }}>
                    {all.map((x) => (
                      <button className="lr" key={x.id} style={{ display: 'flex', padding: '14px 16px' }} onClick={() => setId(x.id)} aria-pressed={x === active}>
                        <span style={{ width: '12px', height: '12px', borderRadius: x.shape === 'دایره' ? '6px' : '3px', background: `var(--${x.color ?? 'primary'})`, flex: 'none' }} />
                        <span style={{ flex: 1, minWidth: 0 }}>
                          <span className="k" style={{ display: 'block' }}>{x.name}</span>
                          <span className="m s">{describe(x)}</span>
                        </span>
                        <span style={{ textAlign: 'end' }}>
                          <span className="k" style={{ display: 'block' }}>{digits(live?.counts[x.id]?.inside ?? '—')}</span>
                          <span className="m s">{`داخل، از ${digits(live?.counts[x.id]?.total ?? '—')}`}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                  <div style={{ marginTop: 'auto', padding: '16px', borderTop: '1px solid var(--line-soft)' }}>
                    <h2 style={{ fontSize: '14px', marginBottom: '4px' }}>تازه‌ترین ورود و خروج</h2>
                    <div>
                      {(live?.recent ?? []).slice(0, 4).map((x) => (
                        <Link className="li" key={`${x.id}${x.fence}${x.t}`} to={`/main?id=${x.id}`}>
                          <span className="x1">
                            <span>{x.id}</span>
                            <span className="m s" style={{ display: 'block' }}>{x.enter ? `وارد ${x.fence} شد` : `از ${x.fence} بیرون رفت`}</span>
                          </span>
                          {time(x.t)}
                        </Link>
                      ))}
                    </div>
                  </div>
                </section>
                <div className="main-side" style={{ flex: 1, minWidth: '0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <section className="map" aria-label="نقشه محدوده‌ها" style={{ flex: 1 }}>
                    <MapView
                      label="نقشه محدوده‌ها" vehicles={near} onSelect={(id) => navigate(`/main?id=${id}`)} names={false}
                      shapes={fenceShapes(all, active?.id, setId)} fit={active ? fenceBounds(active) : []} fitKey={active?.id} maxFit={15}
                    />
                  </section>
                  <section className="pane" style={{ flex: 'none' }}>
                    {active && (
                      <div className="main-card">
                        <div style={{ flex: '0 0 150px' }}>
                          <h2 style={{ fontSize: '18px' }}>{active.name}</h2>
                          <p className="m s">{active.project || 'همه پروژه‌ها'}</p>
                        </div>
                        <dl className="fx main-facts" style={{ gridTemplateColumns: '1.6fr 1.5fr 1fr 1fr' }}>
                          <div><dt>ساعت فعال</dt><dd style={{ whiteSpace: 'normal' }}>{facts[0]}</dd></div>
                          <div><dt>خبر بده وقتی</dt><dd style={{ whiteSpace: 'normal' }}>{facts[1]}</dd></div>
                          <div><dt>سقف سرعت</dt><dd>{facts[2]}</dd></div>
                          <div><dt>تردد امروز</dt><dd>{digits(count?.today ?? '—')}</dd></div>
                        </dl>
                        <div className="stk main-links">
                          <Link className="b bp" to={active.createdAt ? `/new-geofence?id=${active.id}` : '/new-geofence'}>ویرایش</Link>
                          {active.createdAt
                            ? <button className="b" onClick={() => removeWithUndo('geofences', active.id, active.name)}>حذف</button>
                            : <Link className="b" to="/trips">ورود و خروج‌ها</Link>}
                        </div>
                      </div>
                    )}
                  </section>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
