import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import { digits, number } from '../mock/format.js'
import { removeWithUndo, useData } from '../mock/store.js'
import { useState } from 'react'
import { useMapData } from '../map/live.js'
import MapView from '../map/MapView.jsx'
import { onMap, routeShapes } from '../map/shapes.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/routes.css?inline'

const metres = (text) => Number(String(text ?? '').replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).match(/\d+/)?.[0] ?? 200)

export default function Routes() {
  const { routes } = useData()
  const { routes: samples, paths, places } = useMapData()
  const [id, setId] = useState('r1')
  const own = routes.find((x) => x.id === id)
  const active = own ?? samples.find((x) => x.id === id) ?? samples[0]
  const path = own ? (onMap(own.path) ? own.path : undefined) : active && paths[active.path].points
  const corridor = metres(active?.corridor)
  const ends = own ? (path ? [{ at: path[0], name: 'شروع' }, { at: path.at(-1), name: 'پایان' }] : []) : (active?.ends ?? []).map((p) => places.find((x) => x.id === p))
  const km = (i) => number(samples[i]?.km ?? '—')
  // The tables below the map belong to the three samples.
  const v = { r_w0: active?.id === 'r1', r_w1: active?.id === 'r2', r_w2: active?.id === 'r3' }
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
                <div><h1>مسیرهای مجاز</h1><p className="m">{`${digits(3 + routes.length)} مسیر، ۷ انحراف در ۳۰ روز گذشته`}</p></div>
                <div className="f wr"><Link className="b bp" to="/new-route">مسیر تازه</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/geofences">محدوده‌ها</Link>
                <Link to="/routes" aria-current="page">مسیرهای مجاز</Link>
                <Link to="/places">نقاط مهم</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'stretch' }}>
                <section className="c pd" style={{ flex: '1 1 300px', maxWidth: '340px' }}>
                  <h2 style={{ marginBottom: '12px' }}>مسیرها</h2>
                  <div className="stk">
                    <button className="pk" onClick={() => setId('r1')} aria-pressed={v.r_w0}>
                      <span className="sb"><span className="k">ستاری تا پخش همت</span><span className="g o">۳ انحراف</span></span>
                      <span className="m s" style={{ display: 'block' }}>{`${km(0)} کیلومتر، راهرو ۲۰۰ متر`}</span>
                      <span className="m s" style={{ display: 'block' }}>۱۴ خودرو</span>
                    </button>
                    <button className="pk" onClick={() => setId('r2')} aria-pressed={v.r_w1}>
                      <span className="sb"><span className="k">کرج تا رسالت</span><span className="g o">۴ انحراف</span></span>
                      <span className="m s" style={{ display: 'block' }}>{`${km(1)} کیلومتر، راهرو ۳۰۰ متر`}</span>
                      <span className="m s" style={{ display: 'block' }}>۹ خودرو</span>
                    </button>
                    <button className="pk" onClick={() => setId('r3')} aria-pressed={v.r_w2}>
                      <span className="sb"><span className="k">آزادگان تا بعثت</span><span className="g v">بدون انحراف</span></span>
                      <span className="m s" style={{ display: 'block' }}>{`${km(2)} کیلومتر، راهرو ۱۵۰ متر`}</span>
                      <span className="m s" style={{ display: 'block' }}>۶ خودرو</span>
                    </button>
                    {routes.map((x) => (
                      <div className="pk" key={x.id} role="button" tabIndex={0} aria-pressed={x.id === id} onClick={() => setId(x.id)} onKeyDown={(e) => e.key === 'Enter' && e.target === e.currentTarget && setId(x.id)}>
                        <span className="sb"><span className="k">{x.name}</span><button className="b" style={{ height: '32px', padding: '0 12px' }} onClick={(e) => { e.stopPropagation(); removeWithUndo('routes', x.id, x.name) }}>حذف</button></span>
                        <span className="m s" style={{ display: 'block' }}>{`${x.km ? `${number(x.km)} کیلومتر، ` : ''}راهرو ${x.corridor}`}</span>
                        <span className="m s" style={{ display: 'block' }}>{x.vehicles}</span>
                      </div>
                    ))}
                  </div>
                  <p className="m s" style={{ marginTop: '14px' }}>راهرو یعنی فاصله‌ای که خودرو می‌تواند از خط مسیر دور شود.</p>
                </section>
                <div style={{ flex: '999 1 600px', minWidth: '0' }}>
                  <section className="c" style={{ overflow: 'hidden', flex: 'none' }}>
                    <MapView label={`مسیر ${active?.name ?? ''}`} style={{ height: '444px' }} wheel={false} shapes={path ? routeShapes(path, corridor, ends) : []} fit={path ?? []} fitKey={active?.id} />
                  </section>
                </div>
              </div>
              <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                <div className="sb ch"><h2>انحراف‌ها، ۳۰ روز گذشته</h2></div>
                {own && <p className="m" style={{ padding: '4px 20px 20px' }}>برای این مسیر هنوز انحرافی ثبت نشده است.</p>}
                {v.r_w0 && (
                  <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '760px' }}>
                        <thead>
                          <tr>
                            <th scope="col">خودرو</th>
                            <th scope="col">راننده</th>
                            <th scope="col">زمان</th>
                            <th scope="col">بیشترین فاصله</th>
                            <th scope="col">مدت</th>
                            <th scope="col">نتیجه</th>
                            <th scope="col" />
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row"><Plate serial="IR77-345A12" width={130} style={{ flex: 'none' }} /></th>
                            <td>رضا مرادی</td>
                            <td>امروز ۰۸:۵۲</td>
                            <td>۲٫۴ کیلومتر</td>
                            <td>۱۸ دقیقه</td>
                            <td><span className="g x">بررسی نشده</span></td>
                            <td><Link className="b" to="/route-breach" style={{ height: '32px', padding: '0 12px' }}>بررسی</Link></td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR68-217A48" width={130} style={{ flex: 'none' }} /></th>
                            <td>سعید قاسمی</td>
                            <td>۴ دی ۱۰:۲۰</td>
                            <td>۰٫۶ کیلومتر</td>
                            <td>۵ دقیقه</td>
                            <td><span className="g v">مسیر بسته</span></td>
                            <td>—</td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR77-326A45" width={130} style={{ flex: 'none' }} /></th>
                            <td>حامد نیکو</td>
                            <td>۲۸ آذر ۱۳:۰۵</td>
                            <td>۳٫۱ کیلومتر</td>
                            <td>۲۴ دقیقه</td>
                            <td><span className="g o">بدون دلیل</span></td>
                            <td>—</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                )}
                {v.r_w1 && (
                  <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '700px' }}>
                        <thead>
                          <tr>
                            <th scope="col">خودرو</th>
                            <th scope="col">راننده</th>
                            <th scope="col">زمان</th>
                            <th scope="col">بیشترین فاصله</th>
                            <th scope="col">مدت</th>
                            <th scope="col">نتیجه</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row"><Plate serial="IR55-862j35" width={130} style={{ flex: 'none' }} /></th>
                            <td>پیمان اکبری</td>
                            <td>۵ دی ۰۹:۴۰</td>
                            <td>۱٫۲ کیلومتر</td>
                            <td>۹ دقیقه</td>
                            <td><span className="g v">مسیر بسته</span></td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR55-862j35" width={130} style={{ flex: 'none' }} /></th>
                            <td>پیمان اکبری</td>
                            <td>۲ دی ۰۹:۳۱</td>
                            <td>۱٫۱ کیلومتر</td>
                            <td>۸ دقیقه</td>
                            <td><span className="g v">مسیر بسته</span></td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR77-326A45" width={130} style={{ flex: 'none' }} /></th>
                            <td>حامد نیکو</td>
                            <td>۲۷ آذر ۱۶:۱۰</td>
                            <td>۰٫۷ کیلومتر</td>
                            <td>۴ دقیقه</td>
                            <td><span className="g v">سوخت‌گیری</span></td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR77-807A12" width={130} style={{ flex: 'none' }} /></th>
                            <td>بدون راننده</td>
                            <td>۱۹ آذر ۱۱:۱۵</td>
                            <td>۲٫۰ کیلومتر</td>
                            <td>۱۴ دقیقه</td>
                            <td><span className="g o">بدون دلیل</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                )}
                {v.r_w2 && (
                  <p className="m" style={{ padding: '4px 20px 20px' }}>در ۳۰ روز گذشته خودرویی از این مسیر بیرون نرفته است.</p>
                )}
              </section>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
