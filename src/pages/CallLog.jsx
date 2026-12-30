import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  tabs: { t: [4,0] },
  rows: { t: [2,3,24,2] },
  toggles: { s: 0 },
  fields: { f0: "", f1: "پشتیبانی", f2: "" },
  checks: { c0: true },
}

export default function CallLog() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="tickets" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>سابقه تماس</h1><p className="m">تماس‌های ورودی و خروجی، ۷ دی</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/tickets">تیکت‌ها</Link>
                <Link to="/complaints">شکایت‌ها</Link>
                <Link to="/survey">رضایت</Link>
                <Link to="/outage">وضعیت سرویس</Link>
                <Link to="/help">راهنما</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">تماس امروز</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۶۴
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">بی‌پاسخ</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۳
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">میانگین انتظار</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۳۸
                  </span>
                  <span className="m s">ثانیه</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">میانگین تماس</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۴:۱۰
                  </span>
                  <span className="m s">دقیقه</span>
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden' }}>
                    <div className="sb wr" style={{ padding: '14px 20px' }}>
                      <div className="sgm" role="group">
                        <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                        <button onClick={v.t_1} aria-pressed={v.t_a1}>ورودی</button>
                        <button onClick={v.t_2} aria-pressed={v.t_a2}>خروجی</button>
                        <button onClick={v.t_3} aria-pressed={v.t_a3}>بی‌پاسخ</button>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '760px' }}>
                        <thead>
                          <tr>
                            <th scope="col">زمان</th>
                            <th scope="col">مشتری</th>
                            <th scope="col">موضوع</th>
                            <th scope="col">پاسخ‌گو</th>
                            <th scope="col">مدت</th>
                            <th scope="col">تیکت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ display: v.t_r0 }}>
                            <th scope="row">۱۵:۳۱</th>
                            <td>پخش مهرآوران</td>
                            <td>پرداخت نامشخص</td>
                            <td>سارا نجفی</td>
                            <td>۶:۱۲</td>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/ticket">۲۲۱۳</Link></td>
                          </tr>
                          <tr style={{ display: v.t_r1 }}>
                            <th scope="row">۱۴:۴۸</th>
                            <td>مریم توکلی</td>
                            <td>پیگیری شکایت</td>
                            <td>سمیرا کاظمی</td>
                            <td>۳:۴۰</td>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/complaints">SH-41</Link></td>
                          </tr>
                          <tr style={{ display: v.t_r2 }}>
                            <th scope="row">۱۳:۰۵</th>
                            <td>شماره ناشناس</td>
                            <td>—</td>
                            <td><span className="g x">بی‌پاسخ</span></td>
                            <td>—</td>
                            <td><Link className="b" to="/new-ticket" style={{ height: '32px', padding: '0 12px' }}>تماس دوباره</Link></td>
                          </tr>
                          <tr style={{ display: v.t_r3 }}>
                            <th scope="row">۰۹:۳۸</th>
                            <td>نگار شریفی</td>
                            <td>موقعیت ثابت</td>
                            <td>سمیرا کاظمی</td>
                            <td>۴:۵۵</td>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/ticket">۲۲۱۴</Link></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>ثبت تماس</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>شماره یا مشتری</span>
                          <input type="text" placeholder="" value={v.f0} onChange={v.f0_s} />
                        </label>
                        <label className="fd">
                          <span>موضوع</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="پشتیبانی">پشتیبانی</option>
                            <option value="مالی">مالی</option>
                            <option value="فروش">فروش</option>
                            <option value="شکایت">شکایت</option>
                          </select>
                        </label>
                        <label className="fd"><span>نتیجه</span><textarea placeholder="" value={v.f2} onChange={v.f2_s} /></label>
                        <label className="ckl"><input type="checkbox" checked={v.c0} onChange={v.c0_t} /><span>تیکت ساخته شود</span></label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ثبت</button>
                        )}
                        {v.s_on && (
                          <div className="stk"><p className="nt v">ثبت شد و به پرونده مشتری رفت</p></div>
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
