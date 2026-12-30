import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  tabs: { t: [4,0], d: [2,0] },
  rows: { t: [1,2,2,3] },
  toggles: { s: 0 },
  fields: { f0: "ترابری سپهر", f1: "۵٬۰۰۰٬۰۰۰", f2: "", f3: "۳۰٬۰۰۰٬۰۰۰", f4: "تمدید بسته شود" },
}

export default function Credit() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="fin" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>اعتبار مشتریان</h1><p className="m">موجودی پیش‌پرداخت و سقف خرید نسیه</p></div>
                <div className="f wr"><Link className="b" to="/payments">پرداخت‌ها</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/invoices">فاکتورها</Link>
                <Link to="/payments">پرداخت‌ها</Link>
                <Link to="/credit" aria-current="page">اعتبار</Link>
                <Link to="/tax-settings">مالیات</Link>
                <Link to="/settle">کمیسیون و تسویه</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">جمع پیش‌پرداخت</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۸۴٫۲
                  </span>
                  <span className="m s">میلیون تومان</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">نسیه باز</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۲۱۲
                  </span>
                  <span className="m s">میلیون تومان</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">گذشته از سررسید</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۳
                  </span>
                  <span className="m s">مشتری</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">نزدیک سقف</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۲
                  </span>
                  <span className="m s" />
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden' }}>
                    <div className="sb wr" style={{ padding: '14px 20px' }}>
                      <div className="sgm" role="group">
                        <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                        <button onClick={v.t_1} aria-pressed={v.t_a1}>پیش‌پرداخت</button>
                        <button onClick={v.t_2} aria-pressed={v.t_a2}>نسیه</button>
                        <button onClick={v.t_3} aria-pressed={v.t_a3}>گذشته از سررسید</button>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '700px' }}>
                        <thead>
                          <tr>
                            <th scope="col">مشتری</th>
                            <th scope="col">مانده، تومان</th>
                            <th scope="col">سقف نسیه</th>
                            <th scope="col">سررسید بعدی</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ display: v.t_r0 }}>
                            <th scope="row"><Link className="k" style={{ color: 'var(--ink)' }} to="/customer">ترابری سپهر</Link></th>
                            <td>۱۸٬۴۰۰٬۰۰۰</td>
                            <td>—</td>
                            <td>—</td>
                            <td><span className="g v">پیش‌پرداخت</span></td>
                          </tr>
                          <tr style={{ display: v.t_r1 }}>
                            <th scope="row">پخش مهرآوران</th>
                            <td><bdi dir="ltr">−۲٬۰۹۸٬۸۰۰</bdi></td>
                            <td>۵۰٬۰۰۰٬۰۰۰</td>
                            <td>۱۲ دی</td>
                            <td><span className="g u">نسیه</span></td>
                          </tr>
                          <tr style={{ display: v.t_r2 }}>
                            <th scope="row">نمایندگی کرج</th>
                            <td><bdi dir="ltr">−۱۱۰٬۰۰۰٬۰۰۰</bdi></td>
                            <td>۱۲۰٬۰۰۰٬۰۰۰</td>
                            <td>۱۵ دی</td>
                            <td><span className="g o">نزدیک سقف</span></td>
                          </tr>
                          <tr style={{ display: v.t_r3 }}>
                            <th scope="row">ترابری البرز</th>
                            <td><bdi dir="ltr">−۶٬۳۰۰٬۰۰۰</bdi></td>
                            <td>۲۰٬۰۰۰٬۰۰۰</td>
                            <td>۲۸ آذر</td>
                            <td><span className="g x">۹ روز گذشته</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>گردش ترابری سپهر</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '560px' }}>
                        <thead>
                          <tr><th scope="col">تاریخ</th><th scope="col">بابت</th><th scope="col">تغییر</th><th scope="col">مانده</th></tr>
                        </thead>
                        <tbody>
                          <tr><th scope="row">۷ دی</th><td>فاکتور ۲۲۶۰</td><td><bdi dir="ltr">−۵۴٬۷۸۰٬۰۰۰</bdi></td><td>۱۸٬۴۰۰٬۰۰۰</td></tr>
                          <tr><th scope="row">۶ دی</th><td>واریز بانکی</td><td><bdi dir="ltr">+۷۰٬۰۰۰٬۰۰۰</bdi></td><td>۷۳٬۱۸۰٬۰۰۰</td></tr>
                          <tr><th scope="row">۱ دی</th><td>مانده از قبل</td><td>—</td><td>۳٬۱۸۰٬۰۰۰</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>افزایش یا برداشت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>مشتری</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="ترابری سپهر">ترابری سپهر</option>
                            <option value="پخش مهرآوران">پخش مهرآوران</option>
                          </select>
                        </label>
                        <div className="sgm" role="group">
                          <button onClick={v.d_0} aria-pressed={v.d_a0}>افزایش</button>
                          <button onClick={v.d_1} aria-pressed={v.d_a1}>برداشت</button>
                        </div>
                        <label className="fd">
                          <span>مبلغ، تومان</span>
                          <input type="text" placeholder="" value={v.f1} onChange={v.f1_s} />
                        </label>
                        <label className="fd"><span>دلیل</span><input type="text" placeholder="" value={v.f2} onChange={v.f2_s} /></label>
                        <p className="m s">تغییر دستی تأیید نفر دوم می‌خواهد.</p>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ثبت</button>
                        )}
                        {v.s_on && (
                          <div className="stk"><p className="nt v">برای تأیید سارا نجفی رفت</p></div>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>سقف نسیه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>سقف ترابری سپهر</span>
                          <input type="text" placeholder="" value={v.f3} onChange={v.f3_s} />
                        </label>
                        <label className="fd">
                          <span>اگر سررسید گذشت</span>
                          <select value={v.f4} onChange={v.f4_s}>
                            <option value="تمدید بسته شود">تمدید بسته شود</option>
                            <option value="فقط یادآوری">فقط یادآوری</option>
                          </select>
                        </label>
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
