import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { n: 0 },
  fields: { f0: "دور موتور", f1: "عددی", f2: "دور در دقیقه", f3: "CAN", f4: "۰", f5: "۶٬۰۰۰", f6: "ثبت خطا، بدون نمایش" },
}

export default function Sensors() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="devices" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>انواع سنسور</h1><p className="m">سنسور تازه بدون تغییر در سامانه تعریف می‌شود</p></div>
                <div className="f wr">
                  <Link className="b" to="/sensor-stock">انبار سنسور</Link>
                  <Link className="b" to="/sensor-attach">نصب روی خودرو</Link>
                  <Link className="b" to="/sensor-calib">کالیبراسیون</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/sims">سیم‌کارت‌ها</Link>
                <Link to="/device-import">ورود گروهی دستگاه</Link>
                <Link to="/device-swap">تعویض دستگاه</Link>
                <Link to="/sensors" aria-current="page">انواع سنسور</Link>
                <Link to="/sensor-calib">کالیبراسیون</Link>
                <Link to="/model-profile">پیکربندی مدل</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>کاتالوگ</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '720px' }}>
                        <thead>
                          <tr>
                            <th scope="col">سنسور</th>
                            <th scope="col">داده</th>
                            <th scope="col">واحد</th>
                            <th scope="col">منبع</th>
                            <th scope="col">نصب‌شده</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">سطح سوخت</th>
                            <td>عددی</td>
                            <td>لیتر</td>
                            <td>آنالوگ ۱</td>
                            <td>۴۱۲</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr>
                            <th scope="row">سوییچ</th>
                            <td>روشن یا خاموش</td>
                            <td>—</td>
                            <td>دیجیتال ۱</td>
                            <td>۳٬۷۴۸</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr>
                            <th scope="row">در بار</th>
                            <td>باز یا بسته</td>
                            <td>—</td>
                            <td>دیجیتال ۲</td>
                            <td>۲۸۶</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr>
                            <th scope="row">دکمه اضطراری</th>
                            <td>رویداد</td>
                            <td>—</td>
                            <td>دیجیتال ۳</td>
                            <td>۱٬۱۰۴</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr>
                            <th scope="row">وزن بار</th>
                            <td>عددی</td>
                            <td>کیلوگرم</td>
                            <td>RS-232</td>
                            <td>۳۸</td>
                            <td><span className="g o">آزمایشی</span></td>
                          </tr>
                          <tr>
                            <th scope="row">شناسه راننده</th>
                            <td>متنی</td>
                            <td>—</td>
                            <td>RFID</td>
                            <td>۶۴۱</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>سنسور تازه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd"><span>نام</span><input type="text" placeholder="" value={v.f0} onChange={v.f0_s} /></label>
                        <div className="g2">
                          <label className="fd">
                            <span>نوع داده</span>
                            <select value={v.f1} onChange={v.f1_s}>
                              <option value="عددی">عددی</option>
                              <option value="روشن یا خاموش">روشن یا خاموش</option>
                              <option value="متنی">متنی</option>
                              <option value="چندحالته">چندحالته</option>
                            </select>
                          </label>
                          <label className="fd"><span>واحد</span><input type="text" placeholder="" value={v.f2} onChange={v.f2_s} /></label>
                        </div>
                        <label className="fd">
                          <span>منبع</span>
                          <select value={v.f3} onChange={v.f3_s}>
                            <option value="CAN">CAN</option>
                            <option value="آنالوگ ۲">آنالوگ ۲</option>
                            <option value="بلوتوث">بلوتوث</option>
                          </select>
                        </label>
                        <div className="g2">
                          <label className="fd">
                            <span>کمینه معتبر</span>
                            <input type="text" placeholder="" value={v.f4} onChange={v.f4_s} />
                          </label>
                          <label className="fd">
                            <span>بیشینه معتبر</span>
                            <input type="text" placeholder="" value={v.f5} onChange={v.f5_s} />
                          </label>
                        </div>
                        <label className="fd">
                          <span>مقدار نامعتبر</span>
                          <select value={v.f6} onChange={v.f6_s}>
                            <option value="ثبت خطا، بدون نمایش">ثبت خطا، بدون نمایش</option>
                            <option value="نمایش با برچسب">نمایش با برچسب</option>
                          </select>
                        </label>
                        {v.n_off && (
                          <button className="b bp" onClick={v.n_do} style={{ width: '100%', height: '44px' }}>تعریف سنسور</button>
                        )}
                        {v.n_on && (
                          <p className="nt v">تعریف شد. اکنون روی خودرو قابل نصب است.</p>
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
