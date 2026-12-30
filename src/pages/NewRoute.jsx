import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { act, useData } from '../mock/store.js'
import { useNavigate } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import { midnight, snapToRoads, useMapData } from '../map/live.js'
import MapView from '../map/MapView.jsx'
import { tripsOf, useTrack } from '../map/parts.jsx'
import { routeShapes } from '../map/shapes.js'
import { digits, number, time } from '../mock/format.js'
import { toast } from '../mock/feedback.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { s: [3,0] },
  toggles: { t: 0 },
  fields: { f0: "", f2: "۲۰۰ متر", f3: "۳ دقیقه", f4: "رفت و برگشت", f5: "شنبه تا چهارشنبه", f6: "۰۶:۰۰ تا ۲۰:۰۰", f7: "مدیر ناوگان", f8: "", f9: "گروه پخش تهران، ۱۴ خودرو" },
}

export default function NewRoute() {
  const v = useFrameState(initial)
  const navigate = useNavigate()
  const db = useData()
  const { places } = useMapData()
  const all = [...places, ...db.places.filter((p) => p.at)]
  const mode = [0, 1, 2].find((i) => v[`s_w${i}`])

  // From a trip: the last drives of the sample truck.
  const [now] = useState(Date.now)
  const { track } = useTrack('5100214', midnight(now) - 864e5, now)
  const trips = useMemo(() => tripsOf(track).filter((t) => !t.running && t.km > 1).reverse().slice(0, 12), [track])
  const trip = trips.find((t) => String(t.from) === v.f0) ?? trips[0]

  // From places, or points put on the map: the server lays the path along streets.
  const [chosen, setChosen] = useState(['p1', 'p3'])
  const [drawn, setDrawn] = useState([])
  const stops = mode === 1 ? chosen.map((id) => all.find((p) => p.id === id)).filter(Boolean) : mode === 2 ? drawn : []
  const add = (at) => (drawn.length < 12 ? setDrawn([...drawn, { at }]) : toast('بیشتر از ۱۲ نقطه نمی‌شود'))
  const ask = JSON.stringify(stops.map((p) => p.at))
  const [snapped, setSnapped] = useState({})
  useEffect(() => {
    const points = JSON.parse(ask)
    if (points.length < 2) return
    let gone = false
    const timer = setTimeout(() => {
      snapToRoads(points).then((r) => { if (!gone) setSnapped({ ask, ...r }) }, (error) => { if (!gone) setSnapped({ ask, error: error.message, points: [] }) })
    }, 500)
    return () => { gone = true; clearTimeout(timer) }
  }, [ask])
  const busy = mode > 0 && stops.length > 1 && snapped.ask !== ask
  const path = mode === 0 ? { points: trip?.points.map((p) => [p[1], p[2]]) ?? [], km: trip?.km } : stops.length > 1 && snapped.points ? snapped : { points: [] }
  const corridor = Number(String(v.f2).replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).match(/\d+/)?.[0] ?? 200)
  const note = busy ? 'در حال پیدا کردن مسیر…' : (mode && snapped.ask === ask && snapped.error) || (path.points.length > 1 ? `${number(path.km)} کیلومتر` : 'هنوز مسیری ساخته نشده است')

  const save = async () => {
    const record = { name: v.f8.trim(), corridor: v.f2, delay: v.f3, direction: v.f4, days: v.f5, hours: v.f6, to: v.f7, vehicles: v.f9, path: path.points, km: path.km }
    if (await act('add', { kind: 'routes', record })) navigate('/routes')
  }
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="fence" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>مسیر مجاز تازه</h1><p className="m">پیش از ذخیره، روی سفرهای گذشته آزمایش می‌شود</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/geofences">محدوده‌ها</Link>
                <Link to="/routes" aria-current="page">مسیرهای مجاز</Link>
                <Link to="/places">نقاط مهم</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden', flex: 'none' }}>
                    <MapView
                      label="نقشه مسیر تازه" style={{ height: '444px' }} wheel={false} fit={path.points} fitKey={`${mode} ${v.f0}`} onClick={mode === 2 ? add : undefined}
                      shapes={[
                        ...(path.points.length > 1 ? routeShapes(path.points, corridor) : []),
                        ...stops.map((p, i) => ({ key: `n${i}`, type: 'dot', at: p.at, text: digits(i + 1), label: p.name, onDrag: mode === 2 ? (at) => setDrawn(drawn.map((q, k) => (k === i ? { at } : q))) : undefined })),
                      ]}
                    />
                    {mode === 2 && drawn.length > 0 && (
                      <div className="f" style={{ padding: '10px 16px' }}>
                        <button className="b" style={{ height: '36px' }} onClick={() => setDrawn(drawn.slice(0, -1))}>حذف نقطه آخر</button>
                        <button className="b" style={{ height: '36px' }} onClick={() => setDrawn([])}>پاک کردن</button>
                      </div>
                    )}
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>چه وقت انحراف حساب شود</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>فاصله از مسیر</span>
                          <input type="text" placeholder="" value={v.f2} onChange={v.f2_s} />
                          <span className="m s">کمتر از ۱۰۰ متر، خطای GPS را انحراف می‌گیرد</span>
                        </label>
                        <label className="fd">
                          <span>مدت بیرون ماندن</span>
                          <input type="text" placeholder="" value={v.f3} onChange={v.f3_s} />
                        </label>
                        <label className="fd">
                          <span>جهت</span>
                          <select value={v.f4} onChange={v.f4_s}>
                            <option value="رفت و برگشت">رفت و برگشت</option>
                            <option value="فقط رفت">فقط رفت</option>
                          </select>
                        </label>
                        <label className="fd"><span>روزها</span><input type="text" placeholder="" value={v.f5} onChange={v.f5_s} /></label>
                        <label className="fd"><span>ساعت</span><input type="text" placeholder="" value={v.f6} onChange={v.f6_s} /></label>
                        <label className="fd">
                          <span>خبر به</span>
                          <select value={v.f7} onChange={v.f7_s}>
                            <option value="مدیر ناوگان">مدیر ناوگان</option>
                            <option value="مرکز کنترل">مرکز کنترل</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مسیر</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd"><span>نام</span><input type="text" placeholder="" value={v.f8} onChange={v.f8_s} /></label>
                        <div className="sgm" role="group">
                          <button onClick={v.s_0} aria-pressed={v.s_a0}>از یک سفر</button>
                          <button onClick={v.s_1} aria-pressed={v.s_a1}>از ایستگاه‌ها</button>
                          <button onClick={v.s_2} aria-pressed={v.s_a2}>رسم روی نقشه</button>
                        </div>
                        {v.s_w0 && (
                          <label className="fd">
                              <span>سفر نمونه</span>
                              <select value={v.f0} onChange={v.f0_s}>
                                {trips.map((t) => <option key={t.from} value={t.from}>{`ایسوزو NPR، ${t.from < midnight(now) ? 'دیروز' : 'امروز'} ${time(t.from)}، ${t.start} تا ${t.end}`}</option>)}
                              </select>
                              <span className="m s">خط مسیر از موقعیت‌های همین سفر ساخته می‌شود</span>
                            </label>
                        )}
                        {v.s_w1 && (
                          <div className="fd">
                              <span>ایستگاه‌ها به ترتیب</span>
                              {stops.map((p, i) => (
                                <span className="sb" key={p.id}>
                                  <span>{`${digits(i + 1)}. ${p.name}`}</span>
                                  <button type="button" className="b" style={{ height: '32px', padding: '0 10px' }} aria-label={`برداشتن ${p.name}`} onClick={() => setChosen(chosen.filter((x) => x !== p.id))}>برداشتن</button>
                                </span>
                              ))}
                              <select aria-label="افزودن ایستگاه" value="" onChange={(e) => setChosen([...chosen, e.target.value])}>
                                <option value="">افزودن ایستگاه…</option>
                                {all.filter((p) => !chosen.includes(p.id)).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                              </select>
                              <span className="m s">از فهرست نقاط مهم</span>
                            </div>
                        )}
                        {v.s_w2 && (
                          <p className="nt">روی نقشه نقطه بزنید. مسیر به خیابان می‌چسبد.</p>
                        )}
                        <p className="m s" role="status">{note}</p>
                        <label className="fd">
                          <span>خودروها</span>
                          <select value={v.f9} onChange={v.f9_s}>
                            <option value="گروه پخش تهران، ۱۴ خودرو">گروه پخش تهران، ۱۴ خودرو</option>
                            <option value="انبار کرج، ۹ خودرو">انبار کرج، ۹ خودرو</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>آزمایش روی ۳۰ روز گذشته</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      {v.t_off && (
                        <><p className="m" style={{ marginBottom: '12px' }}>ببینید با این راهرو چند بار خبر می‌داد.</p><button className="b" onClick={v.t_do} style={{ width: '100%', height: '44px' }}>آزمایش</button></>
                      )}
                      {v.t_on && (
                        <dl className="kv"><dt>سفر</dt><dd>۲۱۲</dd><dt>انحراف</dt><dd>۳</dd><dt>زیر ۳ دقیقه، نادیده</dt><dd>۱۱</dd></dl>
                      )}
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px 18px' }}>
                      <button className="b bp" disabled={busy || path.points.length < 2} onClick={save} style={{ width: '100%', height: '44px' }}>ذخیره مسیر</button>
                      <Link className="b" to="/routes" style={{ width: '100%', marginTop: '8px' }}>انصراف</Link>
                    </div>
                  </section>
                </aside>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
