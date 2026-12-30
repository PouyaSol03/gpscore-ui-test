import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { useState } from 'react'
import { midnight } from '../map/live.js'
import MapView from '../map/MapView.jsx'
import { line, trailShape, tripsOf, useTrack } from '../map/parts.jsx'
import { digits, number, time } from '../mock/format.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  fields: { f0: "۵ دقیقه", f1: "۱۰ دقیقه" },
}

const hm = (ms) => { const m = Math.round(ms / 60000); return digits(`${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`) }

export default function Trips() {
  const v = useFrameState(initial)
  const [now] = useState(Date.now)
  const [back, setBack] = useState(0)
  const [chosen, choose] = useState()
  const from = midnight(now) - back * 864e5
  const { track } = useTrack('5100214', from, back ? from + 864e5 : now)
  const trips = tripsOf(track)
  const trip = trips.find((t) => t.from === chosen)
  const minutes = Number(String(v.f0).replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).match(/\d+/)?.[0] ?? 5)
  const stops = (track?.parts ?? []).filter((p) => p.type === 'stop' && p.to - p.from > minutes * 60e3)
  const total = (type) => (track?.parts ?? []).filter((p) => p.type === type).reduce((sum, p) => sum + p.to - p.from, 0)
  const stats = [['زمان حرکت', hm(total('move')), ''], ['زمان توقف', hm(total('stop')), ''], ['بیشترین سرعت', digits(Math.max(0, ...(track?.points ?? []).map((p) => p[3]))), 'کیلومتر بر ساعت'], ['مسافت', number(track?.km ?? 0), 'کیلومتر، از GPS']]
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="replay" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>سفرها و توقف‌ها</h1><p className="m">{`ایسوزو NPR، ${back ? 'دیروز' : 'امروز'}، ${number(track?.km ?? 0)} کیلومتر در ${digits(trips.length)} سفر`}</p></div>
                <div className="f wr">
                  <div className="sgm" role="group">{['امروز', 'دیروز'].map((x, i) => <button key={x} onClick={() => setBack(i)} aria-pressed={back === i}>{x}</button>)}</div>
                  <Link className="b" to="/report">گزارش بازه</Link>
                  <Link className="b bp" to={`/replay?id=5100214&from=${from}&to=${back ? from + 864e5 : now}`}>بازپخش روز</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/reports">گزارش‌ها</Link>
                <Link to="/trips" aria-current="page">سفرها و توقف‌ها</Link>
                <Link to="/replay">بازپخش مسیر</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                {stats.map(([k, value, note]) => (
                  <div key={k} style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                    <span className="m">{k}</span>
                    <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>{value}</span>
                    <span className="m s">{note}</span>
                  </div>
                ))}
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>سفرها</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '640px' }}>
                        <thead>
                          <tr>
                            <th scope="col">شروع</th>
                            <th scope="col">از</th>
                            <th scope="col">تا</th>
                            <th scope="col">مسافت</th>
                            <th scope="col">مدت</th>
                            <th scope="col" />
                          </tr>
                        </thead>
                        <tbody>
                          {trips.map((t) => (
                            <tr key={t.from} onClick={() => choose(t.from)} style={{ cursor: 'pointer', background: t === trip ? 'var(--primary-soft)' : undefined }}>
                              <th scope="row"><button className="k" style={{ border: 0, background: 'none', padding: 0 }} aria-pressed={t === trip} aria-label={`نمایش سفر ${time(t.from)} روی نقشه`}>{time(t.from)}</button></th>
                              <td>{t.start}</td>
                              <td>{t.running ? 'در راه' : t.end}</td>
                              <td>{number(t.km)} کیلومتر</td>
                              <td>{hm(t.to - t.from)}</td>
                              <td><Link className="b" to={`/replay?id=5100214&from=${t.from}&to=${t.to}`} style={{ height: '32px', padding: '0 12px' }}>بازپخش</Link></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>{`توقف‌های بیش از ${digits(minutes)} دقیقه`}</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t">
                        <thead>
                          <tr><th scope="col">محل</th><th scope="col">از</th><th scope="col">مدت</th><th scope="col">موتور</th></tr>
                        </thead>
                        <tbody>
                          {stops.map((p) => <tr key={p.from}><th scope="row">{p.place}</th><td>{time(p.from)}</td><td>{digits(Math.round((p.to - p.from) / 60000))} دقیقه</td><td><span className="g v">خاموش</span></td></tr>)}
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ overflow: 'hidden' }}>
                    <MapView label="نقشه مسیر" style={{ height: '280px' }} wheel={false} shapes={[...trailShape(track, { color: 'c-9cc0f5' }), ...(trip ? [{ key: 'trip', type: 'line', points: trip.points.map((p) => [p[1], p[2]]), width: 5 }, { key: 'a', type: 'dot', at: trip.points[0].slice(1, 3), color: 'success' }, { key: 'b', type: 'dot', at: trip.points.at(-1).slice(1, 3), color: 'danger' }] : [])]} fit={trip ? trip.points.map((p) => [p[1], p[2]]) : track ? line(track) : []} fitKey={trip?.from ?? from} />
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تعریف سفر و توقف</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g2">
                        <label className="fd"><span>توقف از</span><input type="text" placeholder="" value={v.f0} onChange={v.f0_s} /></label>
                        <label className="fd">
                          <span>سفر تازه پس از</span>
                          <input type="text" placeholder="" value={v.f1} onChange={v.f1_s} />
                        </label>
                      </div>
                      <p className="m s" style={{ marginTop: '12px' }}>نقطه‌های پرشی و نامعتبر در مسافت حساب نمی‌شوند.</p>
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
