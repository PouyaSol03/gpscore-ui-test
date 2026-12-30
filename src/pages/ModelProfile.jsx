import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  tabs: { m: [3,0] },
  toggles: { s: 0 },
  fields: { f0: "۶۰ ثانیه", f1: "۵ دقیقه", f2: "5027", f3: "03.28.07", f4: "CAN، سپس GPS", f5: "ورودی ۱", f6: "۱۰ دستگاه آزمایشی" },
}

export default function ModelProfile() {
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
                <div><h1>پیکربندی مدل</h1><p className="m">تنظیم مشترک برای همه دستگاه‌های یک مدل</p></div>
                <div className="f wr"><Link className="b" to="/model-spec">مشخصات مدل</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/sims">سیم‌کارت‌ها</Link>
                <Link to="/device-import">ورود گروهی دستگاه</Link>
                <Link to="/device-swap">تعویض دستگاه</Link>
                <Link to="/sensors">انواع سنسور</Link>
                <Link to="/sensor-calib">کالیبراسیون</Link>
                <Link to="/model-profile" aria-current="page">پیکربندی مدل</Link>
              </nav>
              <div>
                <div className="sgm" role="group">
                  <button onClick={v.m_0} aria-pressed={v.m_a0}>FMC130، ۱٬۷۱۸ دستگاه</button>
                  <button onClick={v.m_1} aria-pressed={v.m_a1}>GT06N، ۱٬۴۲۰</button>
                  <button onClick={v.m_2} aria-pressed={v.m_a2}>A210، ۶۱۰</button>
                </div>
              </div>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تنظیم</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>فاصله در حرکت</span>
                          <input type="text" placeholder="" value={v.f0} onChange={v.f0_s} />
                        </label>
                        <label className="fd">
                          <span>فاصله در توقف</span>
                          <input type="text" placeholder="" value={v.f1} onChange={v.f1_s} />
                        </label>
                        <label className="fd">
                          <span>درگاه</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f2} onChange={v.f2_s} />
                        </label>
                        <label className="fd">
                          <span>Firmware توصیه‌شده</span>
                          <select value={v.f3} onChange={v.f3_s}>
                            <option value="03.28.07">03.28.07</option>
                            <option value="03.27.13">03.27.13</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>منبع کیلومتر</span>
                          <select value={v.f4} onChange={v.f4_s}>
                            <option value="CAN، سپس GPS">CAN، سپس GPS</option>
                            <option value="فقط GPS">فقط GPS</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>تشخیص سوییچ</span>
                          <select value={v.f5} onChange={v.f5_s}>
                            <option value="ورودی ۱">ورودی ۱</option>
                            <option value="ولتاژ">ولتاژ</option>
                            <option value="لرزش">لرزش</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>ورودی و خروجی</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '560px' }}>
                        <thead><tr><th scope="col">پایه</th><th scope="col">کاربرد</th><th scope="col">داده</th></tr></thead>
                        <tbody>
                          <tr><th scope="row">ورودی ۱</th><td>سوییچ</td><td>روشن یا خاموش</td></tr>
                          <tr><th scope="row">ورودی ۲</th><td>دکمه اضطراری</td><td>فشرده</td></tr>
                          <tr><th scope="row">ورودی ۳</th><td>درب بار</td><td>باز یا بسته</td></tr>
                          <tr><th scope="row">خروجی ۱</th><td>رله قطع موتور</td><td>وصل یا قطع</td></tr>
                          <tr><th scope="row">آنالوگ ۱</th><td>سطح سوخت</td><td>۰ تا ۵ ولت</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>نسخه‌ها</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>نسخه ۴</span>
                            <span className="m s" style={{ display: 'block' }}>۷ دی، سمیرا کاظمی</span>
                          </span>
                          <span className="g v">جاری</span>
                        </div>
                        <div className="li">
                          <span className="x1"><span>نسخه ۳</span><span className="m s" style={{ display: 'block' }}>۱۲ آذر</span></span>
                          ۱٬۲۰۴ دستگاه
                        </div>
                        <div className="li">
                          <span className="x1"><span>نسخه ۲</span><span className="m s" style={{ display: 'block' }}>۳ مهر</span></span>
                          ۸۶ دستگاه
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>اجرای نسخه ۴</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>روی</span>
                          <select value={v.f6} onChange={v.f6_s}>
                            <option value="۱۰ دستگاه آزمایشی">۱۰ دستگاه آزمایشی</option>
                            <option value="گروه ماشین‌آلات">گروه ماشین‌آلات</option>
                            <option value="همه دستگاه‌ها">همه دستگاه‌ها</option>
                          </select>
                        </label>
                        <p className="m s">اول ۱۰ دستگاه. اگر همه پاسخ دادند، بقیه در دسته‌های ۲۰۰ تایی.</p>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>شروع اجرا</button>
                        )}
                        {v.s_on && (
                          <div className="stk"><p className="nt v">روی ۱۰ دستگاه فرستاده شد: ۹ پاسخ، ۱ در صف</p></div>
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
