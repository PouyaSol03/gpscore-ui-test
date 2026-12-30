import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { a: [3,0], b: [2,0], c: [2,0], d: [3,0], e: [2,0], f: [2,0] },
  checks: { c0: true, c1: true, c2: true, c3: true },
}

export default function ExpiryPolicy() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="renew" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>سیاست انقضا و تمدید</h1><p className="m">این قواعد به مشتری هم در پیش‌فاکتور نشان داده می‌شود</p></div>
                <div className="f wr"><Link className="b bp" to="/expiry-policy">ذخیره</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/renewals">اشتراک‌ها</Link>
                <Link to="/plans">طرح و قیمت</Link>
                <Link to="/expiry-policy" aria-current="page">سیاست انقضا</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>قواعد</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="sb wr" style={{ padding: '14px 0', borderTop: '1px solid var(--line-soft)' }}>
                        <div><span>شروع اشتراک</span><span className="m s" style={{ display: 'block' }}>مبنای تاریخ پایان</span></div>
                        <div className="sgm" role="group">
                          <button onClick={v.a_0} aria-pressed={v.a_a0}>فعال‌سازی</button>
                          <button onClick={v.a_1} aria-pressed={v.a_a1}>فروش</button>
                          <button onClick={v.a_2} aria-pressed={v.a_a2}>اولین اتصال</button>
                        </div>
                      </div>
                      <div className="sb wr" style={{ padding: '14px 0', borderTop: '1px solid var(--line-soft)' }}>
                        <div><span>تمدید زودهنگام</span><span className="m s" style={{ display: 'block' }} /></div>
                        <div className="sgm" role="group">
                          <button onClick={v.b_0} aria-pressed={v.b_a0}>افزودن به پایان دوره</button>
                          <button onClick={v.b_1} aria-pressed={v.b_a1}>از روز پرداخت</button>
                        </div>
                      </div>
                      <div className="sb wr" style={{ padding: '14px 0', borderTop: '1px solid var(--line-soft)' }}>
                        <div><span>تمدید پس از انقضا</span><span className="m s" style={{ display: 'block' }} /></div>
                        <div className="sgm" role="group">
                          <button onClick={v.c_0} aria-pressed={v.c_a0}>از روز پرداخت</button>
                          <button onClick={v.c_1} aria-pressed={v.c_a1}>ادامه دوره قبل</button>
                        </div>
                      </div>
                      <div className="sb wr" style={{ padding: '14px 0', borderTop: '1px solid var(--line-soft)' }}>
                        <div><span>دوره ارفاق</span><span className="m s" style={{ display: 'block' }}>موقعیت زنده باز می‌ماند</span></div>
                        <div className="sgm" role="group">
                          <button onClick={v.d_0} aria-pressed={v.d_a0}>۷ روز</button>
                          <button onClick={v.d_1} aria-pressed={v.d_a1}>۳ روز</button>
                          <button onClick={v.d_2} aria-pressed={v.d_a2}>ندارد</button>
                        </div>
                      </div>
                      <div className="sb wr" style={{ padding: '14px 0', borderTop: '1px solid var(--line-soft)' }}>
                        <div>
                          <span>پس از انقضا، دستگاه</span>
                          <span className="m s" style={{ display: 'block' }}>با تمدید، روزهای گذشته هم دیده می‌شود</span>
                        </div>
                        <div className="sgm" role="group">
                          <button onClick={v.e_0} aria-pressed={v.e_a0}>داده را ذخیره کند</button>
                          <button onClick={v.e_1} aria-pressed={v.e_a1}>داده نپذیرد</button>
                        </div>
                      </div>
                      <div className="sb wr" style={{ padding: '14px 0', borderTop: '1px solid var(--line-soft)' }}>
                        <div><span>تعویض دستگاه یا خودرو</span><span className="m s" style={{ display: 'block' }} /></div>
                        <div className="sgm" role="group">
                          <button onClick={v.f_0} aria-pressed={v.f_a0}>اشتراک منتقل شود</button>
                          <button onClick={v.f_1} aria-pressed={v.f_a1}>اشتراک تازه</button>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>نوبت‌های یادآوری</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk">
                        <label className="ckl">
                          <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                          <span>۳۰ روز مانده<span className="m s" style={{ display: 'block' }}>پوش</span></span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c1} onChange={v.c1_t} />
                          <span>۷ روز مانده<span className="m s" style={{ display: 'block' }}>پیامک با لینک پرداخت</span></span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c2} onChange={v.c2_t} />
                          <span>۱ روز مانده<span className="m s" style={{ display: 'block' }}>پیامک</span></span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c3} onChange={v.c3_t} />
                          <span>۳ روز پس از پایان<span className="m s" style={{ display: 'block' }}>تماس فروش</span></span>
                        </label>
                      </div>
                      <p className="m s" style={{ marginTop: '12px' }}>پیام تکراری در ۲۴ ساعت فرستاده نمی‌شود.</p>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پیش‌نمایش پیامک</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="nt">اشتراک خودروی ۲۴ ب ۷۱۹ ایران ۱۱ تا ۷ روز دیگر تمام می‌شود. تمدید: gps.ir/r/8k2</p>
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
