import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { useMapData } from '../map/live.js'
import MapView from '../map/MapView.jsx'
import { routeShapes } from '../map/shapes.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { d: [3,0] },
  toggles: { ok: 0 },
  fields: { f0: "" },
}

/** The permitted route in blue, the way actually driven in red. */
function BreachMap() {
  const { paths, places } = useMapData()
  if (!paths.breach) return <MapView style={{ height: '444px' }} />
  const allowed = paths.hemmat.points
  const near = (p) => allowed.some((q) => Math.hypot((p[0] - q[0]) * 111200, (p[1] - q[1]) * 90400) < 150)
  const driven = paths.breach.points
  const out = driven.findIndex((p) => !near(p)) - 1
  const back = driven.findLastIndex((p) => !near(p)) + 1
  const away = driven.slice(Math.max(0, out), back + 1)
  const ends = places.filter((p) => p.id === 'p1' || p.id === 'p3')
  return (
    <MapView
      label="مسیر مجاز به رنگ آبی و مسیر رفته‌شده به رنگ قرمز" style={{ height: '444px' }} wheel={false} fit={[...allowed, ...away]}
      shapes={[
        ...routeShapes(allowed, 200, ends),
        { key: 'away', type: 'line', points: away, color: 'danger', width: 5 },
        { key: 'left', type: 'dot', at: away[0], color: 'danger', label: 'خروج، ۰۸:۵۲' },
        { key: 'stop', type: 'dot', at: away[Math.floor(away.length / 2)], color: 'warning', label: 'توقف، ۴ دقیقه' },
        { key: 'back', type: 'dot', at: away.at(-1), color: 'danger', label: 'برگشت، ۰۹:۱۰' },
      ]}
    />
  )
}

export default function RouteBreach() {
  const v = useFrameState(initial)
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
                <div><h1>انحراف از مسیر</h1><p className="m">ایسوزو NPR، امروز ۰۸:۵۲، مسیر ستاری تا پخش همت</p></div>
                <div className="f wr"><Link className="b" to="/replay">بازپخش سفر</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/geofences">محدوده‌ها</Link>
                <Link to="/routes" aria-current="page">مسیرهای مجاز</Link>
                <Link to="/places">نقاط مهم</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">بیشترین فاصله</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۲٫۴
                  </span>
                  <span className="m s">کیلومتر از خط مسیر</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">مدت</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۸
                  </span>
                  <span className="m s">دقیقه</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">مسافت اضافه</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۶
                  </span>
                  <span className="m s">کیلومتر</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">توقف بیرون از مسیر</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۱
                  </span>
                  <span className="m s">۴ دقیقه</span>
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden', flex: 'none' }}>
                    <BreachMap />
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>ترتیب رویدادها</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>خروج از راهرو</span>
                            <span className="m s" style={{ display: 'block' }}>تقاطع آزادی؛ GPS سالم، ۱۲ ماهواره</span>
                          </span>
                          ۰۸:۵۲
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>هشدار پس از ۳ دقیقه</span>
                            <span className="m s" style={{ display: 'block' }}>پیامک به مدیر ناوگان</span>
                          </span>
                          ۰۸:۵۵
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>توقف، موتور روشن</span>
                            <span className="m s" style={{ display: 'block' }}>یادگار امام</span>
                          </span>
                          ۰۸:۵۹
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>برگشت به راهرو</span>
                            <span className="m s" style={{ display: 'block' }}>پردیسان</span>
                          </span>
                          ۰۹:۱۰
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>خودرو</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div style={{ marginBottom: '14px' }}><Plate serial="IR77-345A12" width={200} style={{ flex: 'none' }} /></div>
                      <dl className="kv">
                        <dt>راننده</dt>
                        <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/drivers">رضا مرادی</Link></dd>
                        <dt>مأموریت</dt>
                        <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/missions">پخش همت</Link></dd>
                        <dt>انحراف در ۳۰ روز</dt>
                        <dd>۱</dd>
                      </dl>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>دلیل</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="sgm" role="group">
                        <button onClick={v.d_0} aria-pressed={v.d_a0}>مسیر بسته بود</button>
                        <button onClick={v.d_1} aria-pressed={v.d_a1}>سوخت یا تعمیر</button>
                        <button onClick={v.d_2} aria-pressed={v.d_a2}>بدون دلیل</button>
                      </div>
                      <div style={{ marginTop: '14px' }}>
                        {v.d_w0 && (
                          <><p className="m">انحراف موجه ثبت می‌شود و در امتیاز راننده نمی‌آید.</p><div style={{ marginTop: '12px' }}>
                              <Link className="b" to="/new-route" style={{ width: '100%' }}>تعریف مسیر جایگزین</Link>
                            </div></>
                        )}
                        {v.d_w1 && (
                          <><p className="m">هزینه را در بخش هزینه و سوخت ثبت کنید.</p><div style={{ marginTop: '12px' }}><Link className="b" to="/costs" style={{ width: '100%' }}>ثبت هزینه</Link></div></>
                        )}
                        {v.d_w2 && (
                          <label className="fd">
                              <span>توضیح راننده</span>
                              <textarea placeholder="پس از تماس بنویسید" value={v.f0} onChange={v.f0_s} />
                            </label>
                        )}
                      </div>
                      <div style={{ marginTop: '14px' }}>
                        {v.ok_off && (
                          <button className="b bp" onClick={v.ok_do} style={{ width: '100%', height: '44px' }}>ثبت نتیجه</button>
                        )}
                        {v.ok_on && (
                          <div className="stk">
                              <p className="nt v">با نام شما ثبت شد</p>
                              <Link className="b" to="/drivers">پرونده راننده</Link>
                            </div>
                        )}
                      </div>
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
