import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { t: 0, s: 0 },
  fields: { f0: "۱۲ ع ۳۴۵ - ۷۷", f1: "", f2: "" },
  checks: { c0: true, c1: true, c2: true, c3: false },
}

export default function PlateRules() {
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
                <div><h1>الگوهای پلاک</h1><p className="m">اعتبارسنجی و جست‌وجوی پلاک</p></div>
                <div className="f wr"><Link className="b" to="/settings">سرویس‌ها</Link></div>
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
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>قالب‌ها</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '720px' }}>
                        <thead>
                          <tr>
                            <th scope="col">نوع</th>
                            <th scope="col">نمونه</th>
                            <th scope="col">الگو</th>
                            <th scope="col">خودرو</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">سواری</th>
                            <td><Plate serial="IR11-719b24" width={130} style={{ flex: 'none' }} /></td>
                            <td>دو رقم، حرف، سه رقم، شهر</td>
                            <td>۲٬۱۰۴</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr>
                            <th scope="row">عمومی</th>
                            <td><Plate serial="IR77-345A12" width={130} style={{ flex: 'none' }} /></td>
                            <td>حرف ع، زمینه زرد</td>
                            <td>۱٬۲۶۰</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr>
                            <th scope="row">دولتی</th>
                            <td><Plate serial="IR10-283f14" width={130} style={{ flex: 'none' }} /></td>
                            <td>حرف الف، زمینه قرمز</td>
                            <td>۱۱۸</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr>
                            <th scope="row">موتورسیکلت</th>
                            <td>۱۲۳ ۴۵۶۷۸</td>
                            <td>سه رقم، پنج رقم</td>
                            <td>۳۱۲</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr>
                            <th scope="row">منطقه آزاد</th>
                            <td>۵۴۳۲۱ کیش</td>
                            <td>پنج رقم و نام منطقه</td>
                            <td>۴۱</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr>
                            <th scope="row">موقت</th>
                            <td>موقت ۱۴۰۵-۲۲</td>
                            <td>متن آزاد با تاریخ پایان</td>
                            <td>۹</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>قاعده‌ها</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g2">
                        <label className="ckl">
                          <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                          <span>
                            یک پلاک فعال فقط روی یک خودرو
                            <span className="m s" style={{ display: 'block' }}>استثنا با دلیل و تأیید مدیر</span>
                          </span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c1} onChange={v.c1_t} />
                          <span>ثبت «فاقد پلاک» مجاز باشد</span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c2} onChange={v.c2_t} />
                          <span>تعویض پلاک، تاریخچه مسیر را نگه دارد</span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c3} onChange={v.c3_t} />
                          <span>عکس پلاک اجباری باشد</span>
                        </label>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>آزمایش جست‌وجو</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd"><span>ورودی</span><input type="text" placeholder="" value={v.f0} onChange={v.f0_s} /></label>
                        {v.t_off && (
                          <button className="b" onClick={v.t_do} style={{ width: '100%' }}>آزمایش</button>
                        )}
                        {v.t_on && (
                          <div className="stk">
                              <div className="sb">
                                <span className="m">پیدا شد</span>
                                <Plate serial="IR77-345A12" width={150} style={{ flex: 'none' }} />
                              </div>
                              <p className="m s">با رقم لاتین یا فارسی، با فاصله یا بی‌فاصله، نتیجه یکی است.</p>
                            </div>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>قالب تازه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd"><span>نام</span><input type="text" placeholder="" value={v.f1} onChange={v.f1_s} /></label>
                        <label className="fd">
                          <span>اجزا</span>
                          <input type="text" placeholder="دو رقم، حرف، سه رقم" value={v.f2} onChange={v.f2_s} />
                        </label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>افزودن</button>
                        )}
                        {v.s_on && (
                          <div className="stk"><p className="nt v">اضافه شد</p></div>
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
