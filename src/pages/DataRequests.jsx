import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  tabs: { t: [4,0] },
  rows: { t: [1,2,3] },
  toggles: { s: 0 },
}

export default function DataRequests() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="settings" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>درخواست داده و رضایت</h1><p className="m">دریافت نسخه، حذف و رضایت‌نامه‌ها</p></div>
                <div className="f wr"><Link className="b" to="/audit">حسابرسی</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/settings">سرویس‌ها</Link>
                <Link to="/users">کاربران</Link>
                <Link to="/roles">نقش و دسترسی</Link>
                <Link to="/templates">قالب پیام</Link>
                <Link to="/api-keys">کلید API</Link>
                <Link to="/branches">شعبه‌ها</Link>
                <Link to="/warranty">گارانتی</Link>
                <Link to="/audit">حسابرسی</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">باز</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۳
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">مهلت نزدیک</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۱
                  </span>
                  <span className="m s">۲ روز</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">انجام‌شده در دی</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۱
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">نسخه شرایط</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۳
                  </span>
                  <span className="m s">از ۱ آذر</span>
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden' }}>
                    <div className="sb wr" style={{ padding: '14px 20px' }}>
                      <div className="sgm" role="group">
                        <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                        <button onClick={v.t_1} aria-pressed={v.t_a1}>دریافت</button>
                        <button onClick={v.t_2} aria-pressed={v.t_a2}>حذف</button>
                        <button onClick={v.t_3} aria-pressed={v.t_a3}>دسترسی</button>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '760px' }}>
                        <thead>
                          <tr>
                            <th scope="col">درخواست‌کننده</th>
                            <th scope="col">نوع</th>
                            <th scope="col">خودرو</th>
                            <th scope="col">تاریخ</th>
                            <th scope="col">مهلت</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ display: v.t_r0 }}>
                            <th scope="row">نگار شریفی</th>
                            <td>دریافت نسخه</td>
                            <td>پژو پارس</td>
                            <td>۶ دی</td>
                            <td>۱۳ دی</td>
                            <td><span className="g o">در آماده‌سازی</span></td>
                          </tr>
                          <tr style={{ display: v.t_r1 }}>
                            <th scope="row">بهزاد کریمی</th>
                            <td>حذف تاریخچه</td>
                            <td>سمند</td>
                            <td>۱ دی</td>
                            <td><span className="g x">۹ دی</span></td>
                            <td><span className="g o">منتظر تأیید</span></td>
                          </tr>
                          <tr style={{ display: v.t_r2 }}>
                            <th scope="row">پخش نوین</th>
                            <td>لغو دسترسی نماینده</td>
                            <td>۱۸ وانت</td>
                            <td>۵ دی</td>
                            <td>۱۲ دی</td>
                            <td><span className="g u">تازه</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>نسخه‌های شرایط استفاده</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '480px' }}>
                        <thead>
                          <tr>
                            <th scope="col">نسخه</th>
                            <th scope="col">از</th>
                            <th scope="col">پذیرفته‌اند</th>
                            <th scope="col">نپذیرفته</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr><th scope="row">۳</th><td>۱ آذر ۱۴۰۵</td><td>۳٬۴۱۸</td><td><span className="g o">۲۰۴</span></td></tr>
                          <tr><th scope="row">۲</th><td>۱۲ خرداد ۱۴۰۴</td><td>—</td><td>بایگانی</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>بهزاد کریمی، حذف</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <dl className="kv">
                          <dt>داده</dt>
                          <dd>۶ ماه مسیر، ۴۱٬۲۰۰ موقعیت</dd>
                          <dt>می‌ماند</dt>
                          <dd>فاکتور و قرارداد</dd>
                          <dt>هویت</dt>
                          <dd><span className="g v">با کد پیامکی تأیید شد</span></dd>
                        </dl>
                        <p className="nt x">پس از تأیید، تاریخچه مسیر برنمی‌گردد.</p>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>فرستادن برای تأیید دوم</button>
                        )}
                        {v.s_on && (
                          <div className="stk"><p className="nt v">منتظر تأیید نازنین راد</p></div>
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
