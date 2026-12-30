import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { w: 0 },
  fields: { f0: "خرابی", f1: "گارانتی، رایگان", f2: "مهسا نوری، امروز ۱۴:۰۰" },
}

export default function DeviceSwap() {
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
                <div><h1>تعویض دستگاه</h1><p className="m">اشتراک و تاریخچه به خودرو وصل می‌ماند و قطع نمی‌شود</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/sims">سیم‌کارت‌ها</Link>
                <Link to="/device-import">ورود گروهی دستگاه</Link>
                <Link to="/device-swap" aria-current="page">تعویض دستگاه</Link>
                <Link to="/sensors">انواع سنسور</Link>
                <Link to="/sensor-calib">کالیبراسیون</Link>
                <Link to="/model-profile">پیکربندی مدل</Link>
              </nav>
              <nav className="stp" aria-label="مرحله‌ها">
                <Link className="dn" to="/ticket"><i>✓</i>گزارش خرابی</Link>
                <Link className="dn" to="/repairs"><i>✓</i>تشخیص</Link>
                <Link className="cu" aria-current="step" to="/device-swap"><i>۳</i>تعویض دستگاه</Link>
                <Link className="" to="/activate"><i>۴</i>تست و فعال‌سازی</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px 18px' }}>
                      <div className="f wr" style={{ gap: '16px', marginBottom: '18px' }}>
                        <Plate serial="IR11-719b24" width={200} style={{ flex: 'none' }} />
                        <div>
                          <span className="k">پژو پارس، نگار شریفی</span>
                          <span className="m s" style={{ display: 'block' }}>اشتراک تا ۱۲ دی، تیکت ۲۲۱۴</span>
                        </div>
                      </div>
                      <div className="g2">
                        <div className="kc" style={{ background: 'var(--canvas)' }}>
                          <span className="m">خارج می‌شود</span>
                          <span className="k">GT06N</span>
                          <span className="id">359000001204274</span>
                          <span className="g x">خرابی آنتن</span>
                        </div>
                        <div className="kc" style={{ borderColor: 'var(--primary)' }}>
                          <span className="m">نصب می‌شود</span>
                          <span className="k">FMC130</span>
                          <span className="id">352093081431544</span>
                          <span className="g v">آزاد در انبار مرکزی</span>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>چه چیزی کجا می‌رود</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t">
                        <thead><tr><th scope="col">مورد</th><th scope="col">مقصد</th></tr></thead>
                        <tbody>
                          <tr><th scope="row">تاریخچه مسیر خودرو</th><td>ادامه پیدا می‌کند، بی شکاف</td></tr>
                          <tr><th scope="row">تاریخچه فنی دستگاه قبلی</th><td>نزد همان دستگاه می‌ماند</td></tr>
                          <tr><th scope="row">{"سیم‌کارت "}<bdi dir="ltr">۰۹۳۵···۲۲۷۴</bdi></th><td>به دستگاه تازه منتقل می‌شود</td></tr>
                          <tr><th scope="row">دستگاه خراب</th><td>انبار قرنطینه، پرونده تعمیر</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>ثبت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>دلیل</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="خرابی">خرابی</option>
                            <option value="ارتقا">ارتقا</option>
                            <option value="درخواست مشتری">درخواست مشتری</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>هزینه</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="گارانتی، رایگان">گارانتی، رایگان</option>
                            <option value="با دریافت هزینه">با دریافت هزینه</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>نصاب</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="مهسا نوری، امروز ۱۴:۰۰">مهسا نوری، امروز ۱۴:۰۰</option>
                            <option value="رضا مرادی">رضا مرادی</option>
                          </select>
                        </label>
                        {v.w_off && (
                          <button className="b bp" onClick={v.w_do} style={{ width: '100%', height: '44px' }}>ثبت تعویض</button>
                        )}
                        {v.w_on && (
                          <><p className="nt v">ثبت شد. منتظر اولین پیام دستگاه تازه.</p><Link className="b bp" to="/activate">تست و فعال‌سازی</Link></>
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
