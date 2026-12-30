import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  tabs: { r: [3,0] },
  toggles: { s: 0 },
  fields: { f0: "۱۲ ماه", f1: "پایان دوره قبل", f2: "پایه", f3: "", f4: "۴۸۰٬۰۰۰", f5: "SH-41، مریم توکلی", f6: "۱۴۰۴-۰۹۲، پخش مهرآوران", f7: "سارا نجفی، مالی" },
}

export default function ManualRenew() {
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
                <div><h1>تمدید دستی</h1><p className="m">وقتی پول بیرون از درگاه رسیده یا تمدید رایگان است</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/renewals" aria-current="page">اشتراک‌ها</Link>
                <Link to="/plans">طرح و قیمت</Link>
                <Link to="/expiry-policy">سیاست انقضا</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>خودرو و مدت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="sb wr" style={{ marginBottom: '16px' }}>
                        <div className="f" style={{ gap: '14px' }}>
                          <Plate serial="IR11-403d61" width={150} style={{ flex: 'none' }} />
                          <span>پژو ۲۰۷<span className="m s" style={{ display: 'block' }}>نگار شریفی</span></span>
                        </div>
                        <span className="g x">منقضی از ۲۸ آذر</span>
                      </div>
                      <div className="g3">
                        <label className="fd">
                          <span>مدت</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="۱۲ ماه">۱۲ ماه</option>
                            <option value="۶ ماه">۶ ماه</option>
                            <option value="۱ ماه">۱ ماه</option>
                            <option value="۱۵ روز">۱۵ روز</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>از</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="پایان دوره قبل">پایان دوره قبل</option>
                            <option value="امروز">امروز</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>طرح</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="پایه">پایه</option>
                            <option value="ناوگان">ناوگان</option>
                            <option value="مالی">مالی</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>دلیل</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div style={{ marginBottom: '14px' }}>
                        <div className="sgm" role="group">
                          <button onClick={v.r_0} aria-pressed={v.r_a0}>واریز بانکی</button>
                          <button onClick={v.r_1} aria-pressed={v.r_a1}>جبران شکایت</button>
                          <button onClick={v.r_2} aria-pressed={v.r_a2}>قرارداد سازمانی</button>
                        </div>
                      </div>
                      {v.r_w0 && (
                        <div className="g2">
                            <label className="fd">
                              <span>شماره پیگیری</span>
                              <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f3} onChange={v.f3_s} />
                            </label>
                            <label className="fd">
                              <span>مبلغ، تومان</span>
                              <input type="text" placeholder="" value={v.f4} onChange={v.f4_s} />
                            </label>
                          </div>
                      )}
                      {v.r_w1 && (
                        <><label className="fd">
                            <span>شکایت</span>
                            <select value={v.f5} onChange={v.f5_s}>
                              <option value="SH-41، مریم توکلی">SH-41، مریم توکلی</option>
                              <option value="SH-39، نگار شریفی">SH-39، نگار شریفی</option>
                            </select>
                          </label><p className="nt o" style={{ marginTop: '12px' }}>تمدید رایگان در گزارش درآمد جدا دیده می‌شود.</p></>
                      )}
                      {v.r_w2 && (
                        <label className="fd">
                            <span>قرارداد</span>
                            <select value={v.f6} onChange={v.f6_s}>
                              <option value="۱۴۰۴-۰۹۲، پخش مهرآوران">۱۴۰۴-۰۹۲، پخش مهرآوران</option>
                              <option value="۱۴۰۵-۱۱۸، ترابری سپهر">۱۴۰۵-۱۱۸، ترابری سپهر</option>
                            </select>
                          </label>
                      )}
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پیش از ثبت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>پایان تازه</dt>
                        <dd>۲۸ آذر ۱۴۰۶</dd>
                        <dt>داده در روزهای قطع</dt>
                        <dd>۹ روز، برمی‌گردد</dd>
                        <dt>تأیید</dt>
                        <dd>نفر دوم لازم است</dd>
                      </dl>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>تأییدکننده</span>
                          <select value={v.f7} onChange={v.f7_s}>
                            <option value="سارا نجفی، مالی">سارا نجفی، مالی</option>
                            <option value="نازنین راد، مدیر">نازنین راد، مدیر</option>
                          </select>
                        </label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>فرستادن برای تأیید</button>
                        )}
                        {v.s_on && (
                          <div className="stk">
                              <p className="nt v">منتظر تأیید سارا نجفی. تا آن زمان اشتراک تغییر نمی‌کند.</p>
                              <Link className="b" to="/renewals">برگشت به اشتراک‌ها</Link>
                            </div>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تمدید دستی در دی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>مریم توکلی</span>
                            <span className="m s" style={{ display: 'block' }}>جبران، ۱۵ روز</span>
                          </span>
                          <span className="g v">تأیید شد</span>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>پخش نوین</span>
                            <span className="m s" style={{ display: 'block' }}>واریز بانکی</span>
                          </span>
                          <span className="g v">تأیید شد</span>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>جواد ملکی</span>
                            <span className="m s" style={{ display: 'block' }}>بدون پیگیری</span>
                          </span>
                          <span className="g x">رد شد</span>
                        </div>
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
