import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  tabs: { g: [3,0] },
}

export default function SensorChart() {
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
                <div><h1>سطح سوخت، ایسوزو NPR</h1><p className="m">سنسور FS-20418، دستگاه 5100214</p></div>
                <div className="f wr">
                  <Link className="b" to="/sensor-log">تاریخچه مقدار</Link>
                  <Link className="b" to="/sensor-attach">سنسورهای خودرو</Link>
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
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">اکنون</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۶۸
                  </span>
                  <span className="m s">لیتر</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">مصرف امروز</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۳۲
                  </span>
                  <span className="m s">لیتر</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">سوخت‌گیری</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۴۲
                  </span>
                  <span className="m s">لیتر، ساعت ۱۲:۴۰</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">افت ناگهانی</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۲۴
                  </span>
                  <span className="m s">لیتر، ساعت ۱۵:۲۰</span>
                </div>
              </section>
              <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                <div className="sb ch">
                  <h2>امروز</h2>
                  <div className="sgm" role="group">
                    <button onClick={v.g_0} aria-pressed={v.g_a0}>امروز</button>
                    <button onClick={v.g_1} aria-pressed={v.g_a1}>۷ روز</button>
                    <button onClick={v.g_2} aria-pressed={v.g_a2}>۳۰ روز</button>
                  </div>
                </div>
                <div style={{ padding: '4px 20px 18px' }}>
                  <svg viewBox="0 -22 1000 238" style={{ display: 'block', width: '100%', height: 'auto' }} role="img" aria-label="سطح سوخت، سوخت‌گیری ۱۲:۴۰ و افت ناگهانی ۱۵:۲۰" fontFamily="Vazirmatn,Tahoma,sans-serif" fontSize="13" fill="var(--muted)">
                    <path d="M0 130H1000" stroke="var(--line-soft)" />
                    <text x="998" y="125" textAnchor="start">۸۷</text>
                    <path d="M0 70H1000" stroke="var(--line-soft)" />
                    <text x="998" y="65" textAnchor="start">۱۷۳</text>
                    <path d="M1000 64.0L962 68.2L923 72.3L885 75.8L846 80.6L808 80.6L769 80.6L731 85.5L692 91.0L654 95.8L615 101.4L577 106.2L538 106.2L500 106.2L462 112.5L423 118.0L385 122.8L346 129.1L308 30.8L269 34.9L231 39.8L192 39.8L154 45.3L115 50.8L77 55.7L38 72.3L0 73.7L0 190L1000 190Z" fill="var(--primary)" fillOpacity=".08" />
                    <path d="M0 190H1000" stroke="var(--border)" />
                    <path d="M1000 64.0L962 68.2L923 72.3L885 75.8L846 80.6L808 80.6L769 80.6L731 85.5L692 91.0L654 95.8L615 101.4L577 106.2L538 106.2L500 106.2L462 112.5L423 118.0L385 122.8L346 129.1L308 30.8L269 34.9L231 39.8L192 39.8L154 45.3L115 50.8L77 55.7L38 72.3L0 73.7" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinejoin="round" />
                    <circle cx="38" cy="72.3" r="5" fill="var(--primary)" stroke="var(--surface)" strokeWidth="2" />
                    <text x="38" y="60.3" textAnchor="middle" fill="var(--ink)" fontWeight="600" stroke="var(--surface)" strokeWidth="4" paintOrder="stroke">
                      افت ۲۴ لیتر
                    </text>
                    <text x="1000" y="210" textAnchor="start">۰۶:۰۰</text>
                    <text x="800" y="210" textAnchor="middle">۰۸:۰۰</text>
                    <text x="600" y="210" textAnchor="middle">۱۰:۰۰</text>
                    <text x="400" y="210" textAnchor="middle">۱۲:۰۰</text>
                    <text x="200" y="210" textAnchor="middle">۱۴:۰۰</text>
                    <text x="0" y="210" textAnchor="end">۱۶:۰۰</text>
                  </svg>
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>رویدادها</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '640px' }}>
                        <thead>
                          <tr>
                            <th scope="col">زمان</th>
                            <th scope="col">رویداد</th>
                            <th scope="col">مقدار</th>
                            <th scope="col">مکان</th>
                            <th scope="col" />
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">۱۵:۲۰</th>
                            <td><span className="g x">افت ناگهانی</span></td>
                            <td><bdi dir="ltr">−۲۴</bdi>{" لیتر در ۳ دقیقه"}</td>
                            <td>توقف، بزرگراه همت</td>
                            <td><Link className="b" to="/replay" style={{ height: '32px', padding: '0 12px' }}>بازپخش</Link></td>
                          </tr>
                          <tr>
                            <th scope="row">۱۲:۴۰</th>
                            <td><span className="g v">سوخت‌گیری</span></td>
                            <td>۱۴۲ لیتر</td>
                            <td>جایگاه آزادگان</td>
                            <td><Link className="b" to="/costs" style={{ height: '32px', padding: '0 12px' }}>ثبت هزینه</Link></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>اگر افت واقعی نباشد</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="m" style={{ marginBottom: '12px' }}>
                        شیب جاده یا خرابی سنسور هم افت نشان می‌دهد. کالیبراسیون ۳ آبان انجام شده است.
                      </p>
                      <Link className="b" to="/sensor-calib" style={{ width: '100%' }}>بررسی کالیبراسیون</Link>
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
