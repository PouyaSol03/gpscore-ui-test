import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { s: 0, m: 0 },
  fields: { f0: "۱۲۰٬۰۰۰", f1: "۰", f2: "۱۰٪", f3: "۳٪", f4: "۲ سال", f5: "از دستگاه ۲۱، ۱٫۵ برابر", f6: "لیلا صابری" },
  checks: { c0: false, c1: false },
}

export default function MarketerFile() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="resellers" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>آرمان ربیعی</h1><p className="m">{"بازاریاب، قرارداد "}<bdi dir="ltr">۱۴۰۵-M04</bdi></p></div>
                <div className="f wr">
                  <Link className="b" to="/marketers">همه بازاریابان</Link>
                  <Link className="b" to="/mk-home">دیدن پنل</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/resellers">نمایندگان</Link>
                <Link to="/marketers">بازاریابان</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">فروش دی</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۲
                  </span>
                  <span className="m s">از ۱۵ دستگاه</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">پورسانت دی</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۵٬۷۴۰٬۰۰۰
                  </span>
                  <span className="m s">تومان</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">سرنخ باز</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۴۱
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">پیگیری دیرشده</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۱
                  </span>
                  <span className="m s" />
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>فرمول پورسانت این قرارداد</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>هر دستگاه، تومان</span>
                          <input type="text" placeholder="" value={v.f0} onChange={v.f0_s} />
                        </label>
                        <label className="fd">
                          <span>نصب، تومان</span>
                          <input type="text" placeholder="" value={v.f1} onChange={v.f1_s} />
                        </label>
                        <label className="fd">
                          <span>اولین اشتراک</span>
                          <input type="text" placeholder="" value={v.f2} onChange={v.f2_s} />
                        </label>
                        <label className="fd"><span>تمدید</span><input type="text" placeholder="" value={v.f3} onChange={v.f3_s} /></label>
                        <label className="fd">
                          <span>مدت سهم تمدید</span>
                          <select value={v.f4} onChange={v.f4_s}>
                            <option value="۲ سال">۲ سال</option>
                            <option value="۱ سال">۱ سال</option>
                            <option value="بدون پایان">بدون پایان</option>
                          </select>
                        </label>
                        <label className="fd"><span>پلکان</span><input type="text" placeholder="" value={v.f5} onChange={v.f5_s} /></label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>فروش‌های منتسب</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '600px' }}>
                        <thead>
                          <tr>
                            <th scope="col">مشتری</th>
                            <th scope="col">دستگاه</th>
                            <th scope="col">تاریخ</th>
                            <th scope="col">پورسانت</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">ترابری البرز</th>
                            <td>۱۲</td>
                            <td>۲ دی</td>
                            <td>۱٬۴۴۰٬۰۰۰</td>
                            <td><span className="g v">تأییدشده</span></td>
                          </tr>
                          <tr>
                            <th scope="row">اجاره پارسیان</th>
                            <td>—</td>
                            <td>۳ دی</td>
                            <td>۲٬۸۰۰٬۰۰۰</td>
                            <td><span className="g o">در انتظار تأیید</span></td>
                          </tr>
                          <tr>
                            <th scope="row">مشتریان قبلی، تمدید</th>
                            <td>—</td>
                            <td>دی</td>
                            <td>۱٬۵۰۰٬۰۰۰</td>
                            <td><span className="g u">محاسبه‌شده</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>قرارداد</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <dl className="kv">
                          <dt>شروع</dt>
                          <dd>۱ فروردین ۱۴۰۵</dd>
                          <dt>پایان</dt>
                          <dd>۲۹ اسفند ۱۴۰۵</dd>
                          <dt>هدف ماه</dt>
                          <dd>۱۵ دستگاه</dd>
                        </dl>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                          <span>دیدن سرنخ همکاران</span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c1} onChange={v.c1_t} />
                          <span>دیدن موقعیت خودرو</span>
                        </label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ذخیره</button>
                        )}
                        {v.s_on && (
                          <div className="stk"><p className="nt v">از ماه بعد اجرا می‌شود. پورسانت‌های قبلی تغییر نمی‌کند.</p></div>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>جابه‌جایی سرنخ‌ها</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>به</span>
                          <select value={v.f6} onChange={v.f6_s}>
                            <option value="لیلا صابری">لیلا صابری</option>
                            <option value="نوید فلاح">نوید فلاح</option>
                          </select>
                        </label>
                        {v.m_off && (
                          <button className="b bp" onClick={v.m_do} style={{ width: '100%', height: '44px' }}>انتقال ۴۱ سرنخ</button>
                        )}
                        {v.m_on && (
                          <div className="stk"><p className="nt v">منتقل شد. پورسانت فروش‌های قبلی با آرمان می‌ماند.</p></div>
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
