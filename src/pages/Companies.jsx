import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  tabs: { t: [4,0] },
  rows: { t: [1,2,3,3] },
  toggles: { s: 0 },
  fields: { f0: "", f1: "مشتری سازمانی", f2: "اکسیر ارتباط", f3: "" },
}

export default function Companies() {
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
                <div><h1>سازمان‌ها</h1><p className="m">دید مدیر کل، ۳ شرکت و ۹ نمایندگی</p></div>
                <div className="f wr"><Link className="b" to="/roles">نقش و دسترسی</Link></div>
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
                  <span className="m">شرکت</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۳
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">نمایندگی</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۹
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">مشتری سازمانی</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۸۶
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">دستگاه</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۳٬۹۴۲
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
                        <button onClick={v.t_1} aria-pressed={v.t_a1}>شرکت</button>
                        <button onClick={v.t_2} aria-pressed={v.t_a2}>نماینده</button>
                        <button onClick={v.t_3} aria-pressed={v.t_a3}>مشتری</button>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '780px' }}>
                        <thead>
                          <tr>
                            <th scope="col">سازمان</th>
                            <th scope="col">نوع</th>
                            <th scope="col">دستگاه</th>
                            <th scope="col">کاربر</th>
                            <th scope="col">نقشه و درگاه</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ display: v.t_r0 }}>
                            <th scope="row">
                              <Link className="k" style={{ color: 'var(--ink)' }} to="/branches">اکسیر ارتباط</Link>
                              <span className="m s" style={{ display: 'block' }}>مدیر نازنین راد</span>
                            </th>
                            <td>شرکت</td>
                            <td>۳٬۹۴۲</td>
                            <td>۲۳</td>
                            <td>اختصاصی</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr style={{ display: v.t_r1 }}>
                            <th scope="row">نمایندگی اصفهان<span className="m s" style={{ display: 'block' }}>حامد رستگار</span></th>
                            <td>نماینده</td>
                            <td>۳۸۰</td>
                            <td>۴</td>
                            <td>از شرکت</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr style={{ display: v.t_r2 }}>
                            <th scope="row">پخش مهرآوران</th>
                            <td>مشتری</td>
                            <td>۶۴</td>
                            <td>۱۱</td>
                            <td>از شرکت</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr style={{ display: v.t_r3 }}>
                            <th scope="row">ترابری سپهر</th>
                            <td>مشتری</td>
                            <td>۱۲</td>
                            <td>۵</td>
                            <td>از شرکت</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>سازمان تازه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd"><span>نام</span><input type="text" placeholder="" value={v.f0} onChange={v.f0_s} /></label>
                        <label className="fd">
                          <span>نوع</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="مشتری سازمانی">مشتری سازمانی</option>
                            <option value="نماینده">نماینده</option>
                            <option value="شرکت">شرکت</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>زیرمجموعه</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="اکسیر ارتباط">اکسیر ارتباط</option>
                            <option value="نمایندگی اصفهان">نمایندگی اصفهان</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>موبایل مدیر</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f3} onChange={v.f3_s} />
                        </label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ساخت</button>
                        )}
                        {v.s_on && (
                          <div className="stk"><p className="nt v">ساخته شد و دعوت برای مدیر رفت</p></div>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>جدا بودن داده</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="m">هر سازمان فقط داده خود و زیرمجموعه‌اش را می‌بیند. ورود پشتیبان به داده سازمان ثبت می‌شود.</p>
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
