import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { a: 0 },
  fields: { f0: "علیرضا صادقی", f1: "بهزاد کریمی", f2: "۰۹۱۲ ۷۰۰ ۱۱۴۶", f3: "۱۴۰۵/۱۰/۶" },
  checks: { c0: false },
}

export default function Transfer() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="vehicle" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>انتقال مالکیت</h1><p className="m">دسترسی مالک قبلی همان لحظه قطع می‌شود و سوابق مالی می‌ماند</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/fleet-dash">نمای ناوگان</Link>
                <Link to="/vehicles">خودروها</Link>
                <Link to="/service">سرویس و مدارک</Link>
                <Link to="/costs">هزینه و سوخت</Link>
                <Link to="/transfer" aria-current="page">انتقال مالکیت</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>از چه کسی به چه کسی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="f" style={{ gap: '16px', marginBottom: '16px' }}>
                        <Plate serial="IR63-975q28" width={200} style={{ flex: 'none' }} />
                        <div>
                          <span className="k">پژو پارس، ۱۳۹۸</span>
                          <span className="m s" style={{ display: 'block' }}>دستگاه GT06N، اشتراک تا ۷ دی</span>
                        </div>
                      </div>
                      <div className="g2">
                        <label className="fd">
                          <span>مالک فعلی</span>
                          <input type="text" placeholder="" value={v.f0} onChange={v.f0_s} />
                        </label>
                        <label className="fd">
                          <span>مالک تازه</span>
                          <input type="text" placeholder="" value={v.f1} onChange={v.f1_s} />
                        </label>
                        <label className="fd">
                          <span>موبایل مالک تازه</span>
                          <input type="text" placeholder="" value={v.f2} onChange={v.f2_s} />
                        </label>
                        <label className="fd">
                          <span>تاریخ فروش</span>
                          <input type="text" placeholder="" value={v.f3} onChange={v.f3_s} />
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تکلیف هر مورد</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t">
                        <thead><tr><th scope="col">مورد</th><th scope="col">پس از انتقال</th></tr></thead>
                        <tbody>
                          <tr><th scope="row">تاریخچه مسیر تا امروز</th><td>برای مالک تازه بسته، در بایگانی شرکت</td></tr>
                          <tr><th scope="row">فاکتور و پرداخت‌ها</th><td>نزد مالک قبلی می‌ماند</td></tr>
                          <tr><th scope="row">اشتراک باقی‌مانده</th><td>به خودرو وصل می‌ماند</td></tr>
                          <tr><th scope="row">دستگاه و گارانتی</th><td>به مالک تازه می‌رسد</td></tr>
                          <tr><th scope="row">دسترسی خانواده</th><td>همه لغو می‌شود</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تأیید دو طرف</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      {v.a_off && (
                        <div className="stk">
                            <div className="sb"><span>علیرضا صادقی</span><span className="g v">تأیید کرد</span></div>
                            <div className="sb"><span>بهزاد کریمی</span><span className="g o">کد فرستاده شد</span></div>
                            <button className="b bp" onClick={v.a_do}>ثبت کد مالک تازه</button>
                          </div>
                      )}
                      {v.a_on && (
                        <div className="stk">
                            <p className="nt v">هر دو طرف تأیید کردند</p>
                            <Link className="b bp" to="/vehicle">انجام انتقال</Link>
                          </div>
                      )}
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پلاک هم عوض می‌شود؟</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <label className="ckl">
                        <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                        <span>
                          پلاک تازه را ثبت کن
                          <span className="m s" style={{ display: 'block' }}>پلاک قبلی در تاریخچه خودرو می‌ماند</span>
                        </span>
                      </label>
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
