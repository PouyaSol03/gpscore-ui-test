import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  tabs: { t: [3,0] },
  rows: { t: [1,1,1,2] },
  toggles: { s: 0 },
  fields: { f0: "۱۵ روز تمدید رایگان", f1: "" },
}

export default function Complaints() {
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
                <div><h1>شکایت‌ها</h1><p className="m">هر شکایت مسئول، مهلت و جبران مشخص دارد</p></div>
                <div className="f wr"><Link className="b" to="/survey">رضایت مشتری</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/tickets">تیکت‌ها</Link>
                <Link to="/complaints" aria-current="page">شکایت‌ها</Link>
                <Link to="/survey">رضایت</Link>
                <Link to="/outage">وضعیت سرویس</Link>
                <Link to="/help">راهنما</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">باز</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۴
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">گذشته از مهلت</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۱
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">میانگین رسیدگی</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۲٫۱
                  </span>
                  <span className="m s">روز</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">جبران در دی</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱٫۹
                  </span>
                  <span className="m s">میلیون تومان</span>
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden' }}>
                    <div className="sb wr" style={{ padding: '14px 20px' }}>
                      <div className="sgm" role="group">
                        <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                        <button onClick={v.t_1} aria-pressed={v.t_a1}>باز</button>
                        <button onClick={v.t_2} aria-pressed={v.t_a2}>بسته</button>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '780px' }}>
                        <thead>
                          <tr>
                            <th scope="col">شماره</th>
                            <th scope="col">مشتری</th>
                            <th scope="col">موضوع</th>
                            <th scope="col">مهلت</th>
                            <th scope="col">مسئول</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ display: v.t_r0 }}>
                            <th scope="row">SH-41</th>
                            <td>مریم توکلی</td>
                            <td>سه تماس بی‌پاسخ</td>
                            <td><span className="g x">دیروز</span></td>
                            <td>سمیرا کاظمی</td>
                            <td><span className="g o">در بررسی</span></td>
                          </tr>
                          <tr style={{ display: v.t_r1 }}>
                            <th scope="row">SH-40</th>
                            <td>پخش نوین</td>
                            <td>تأخیر نصاب</td>
                            <td>۹ دی</td>
                            <td>مهسا نوری</td>
                            <td><span className="g o">در بررسی</span></td>
                          </tr>
                          <tr style={{ display: v.t_r2 }}>
                            <th scope="row">SH-39</th>
                            <td>نگار شریفی</td>
                            <td>دستگاه تازه خراب</td>
                            <td>۱۰ دی</td>
                            <td>فرزاد مالکی</td>
                            <td><span className="g u">تازه</span></td>
                          </tr>
                          <tr style={{ display: v.t_r3 }}>
                            <th scope="row">SH-37</th>
                            <td>تاکسی‌سرویس ونک</td>
                            <td>خراش داشبورد هنگام نصب</td>
                            <td>—</td>
                            <td>سمیرا کاظمی</td>
                            <td><span className="g v">جبران شد</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>SH-41، مریم توکلی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <p>از ۲۸ آذر سه بار تماس گرفتم و کسی جواب نداد. اشتراکم هم همان روز قطع شد.</p>
                        <div>
                          <div className="li">
                            <span className="x1">
                              <span>تماس ۱</span>
                              <span className="m s" style={{ display: 'block' }}>۲۸ آذر ۰۹:۱۲</span>
                            </span>
                            <span className="g x">بی‌پاسخ</span>
                          </div>
                          <div className="li">
                            <span className="x1">
                              <span>تماس ۲</span>
                              <span className="m s" style={{ display: 'block' }}>۲۸ آذر ۱۱:۴۰</span>
                            </span>
                            <span className="g x">بی‌پاسخ</span>
                          </div>
                          <div className="li">
                            <span className="x1">
                              <span>تماس ۳</span>
                              <span className="m s" style={{ display: 'block' }}>۲۹ آذر ۱۰:۰۵</span>
                            </span>
                            <span className="g o">قطع شد</span>
                          </div>
                        </div>
                        <label className="fd">
                          <span>جبران</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="۱۵ روز تمدید رایگان">۱۵ روز تمدید رایگان</option>
                            <option value="تخفیف تمدید بعدی">تخفیف تمدید بعدی</option>
                            <option value="عذرخواهی کتبی">عذرخواهی کتبی</option>
                            <option value="بدون جبران">بدون جبران</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>پاسخ به مشتری</span>
                          <textarea placeholder="این متن پیامک می‌شود" value={v.f1} onChange={v.f1_s} />
                        </label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>فرستادن پاسخ و بستن</button>
                        )}
                        {v.s_on && (
                          <div className="stk"><p className="nt v">پاسخ فرستاده شد. یک هفته دیگر رضایت پرسیده می‌شود.</p></div>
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
