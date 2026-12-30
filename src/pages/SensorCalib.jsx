import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { c: 0 },
}

export default function SensorCalib() {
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
                <div><h1>کالیبراسیون سنسور سوخت</h1><p className="m">ایسوزو NPR، باک ۳۰۰ لیتری، آنالوگ ۱</p></div>
                <div className="f wr"><Link className="b" to="/sensor-chart">نمودار سوخت</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/sims">سیم‌کارت‌ها</Link>
                <Link to="/device-import">ورود گروهی دستگاه</Link>
                <Link to="/device-swap">تعویض دستگاه</Link>
                <Link to="/sensors">انواع سنسور</Link>
                <Link to="/sensor-calib" aria-current="page">کالیبراسیون</Link>
                <Link to="/model-profile">پیکربندی مدل</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>منحنی ولتاژ به لیتر</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <svg viewBox="0 0 560 260" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="منحنی کالیبراسیون: ۰ تا ۳۰۰ لیتر برابر ۰ تا ۴٫۴ ولت">
                        <path d="M40 20H540" stroke="var(--line)" />
                        <path d="M40 70H540" stroke="var(--line)" />
                        <path d="M40 120H540" stroke="var(--line)" />
                        <path d="M40 170H540" stroke="var(--line)" />
                        <path d="M40 220H540" stroke="var(--line)" />
                        <polyline fill="none" stroke="var(--primary)" strokeWidth="2" points="40,220 138,180 236,142 334,104 432,64 530,24" />
                        <circle cx="40" cy="220" r="5" fill="var(--surface)" stroke="var(--primary)" strokeWidth="2" />
                        <text x="40" y="246" fontSize="13" textAnchor="middle" fill="var(--muted)">۰</text>
                        <circle cx="138" cy="180" r="5" fill="var(--surface)" stroke="var(--primary)" strokeWidth="2" />
                        <text x="138" y="246" fontSize="13" textAnchor="middle" fill="var(--muted)">۶۰</text>
                        <circle cx="236" cy="142" r="5" fill="var(--surface)" stroke="var(--primary)" strokeWidth="2" />
                        <text x="236" y="246" fontSize="13" textAnchor="middle" fill="var(--muted)">۱۲۰</text>
                        <circle cx="334" cy="104" r="5" fill="var(--surface)" stroke="var(--primary)" strokeWidth="2" />
                        <text x="334" y="246" fontSize="13" textAnchor="middle" fill="var(--muted)">۱۸۰</text>
                        <circle cx="432" cy="64" r="5" fill="var(--surface)" stroke="var(--primary)" strokeWidth="2" />
                        <text x="432" y="246" fontSize="13" textAnchor="middle" fill="var(--muted)">۲۴۰</text>
                        <circle cx="530" cy="24" r="5" fill="var(--surface)" stroke="var(--primary)" strokeWidth="2" />
                        <text x="530" y="246" fontSize="13" textAnchor="middle" fill="var(--muted)">۳۰۰</text>
                      </svg>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>۲۴ ساعت گذشته</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>{"سوخت‌گیری "}<bdi dir="ltr">+۱۴۲</bdi>{" لیتر"}</span>
                            <span className="m s" style={{ display: 'block' }}>جایگاه آزادگان، با رسید</span>
                          </span>
                          ۰۹:۱۲
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>مقدار نامعتبر ۵٫۱ ولت</span>
                            <span className="m s" style={{ display: 'block' }}>ثبت شد، در نمودار حساب نشد</span>
                          </span>
                          ۰۴:۳۳
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>پایان تفاوت با باک واقعی: ۲ لیتر</span>
                            <span className="m s" style={{ display: 'block' }}>در بازه پذیرفته</span>
                          </span>
                          دیروز
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>نقطه‌ها</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t">
                        <thead><tr><th scope="col">لیتر</th><th scope="col">ولت</th></tr></thead>
                        <tbody>
                          <tr><th scope="row">۰</th><td>۰</td></tr>
                          <tr><th scope="row">۶۰</th><td>۰٫۹</td></tr>
                          <tr><th scope="row">۱۲۰</th><td>۱٫۷۵</td></tr>
                          <tr><th scope="row">۱۸۰</th><td>۲٫۶۲</td></tr>
                          <tr><th scope="row">۲۴۰</th><td>۳٫۵</td></tr>
                          <tr><th scope="row">۳۰۰</th><td>۴٫۴</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>ثبت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk">
                        <dl className="kv">
                          <dt>کالیبره پیشین</dt>
                          <dd>۱۴ مرداد ۱۴۰۵</dd>
                          <dt>انجام‌دهنده</dt>
                          <dd>رضا مرادی</dd>
                          <dt>ضریب</dt>
                          <dd>۶۸٫۲ لیتر بر ولت</dd>
                        </dl>
                        {v.c_off && (
                          <button className="b bp" onClick={v.c_do} style={{ width: '100%', height: '44px', marginTop: '8px' }}>
                              ثبت کالیبراسیون
                            </button>
                        )}
                        {v.c_on && (
                          <p className="nt v">ثبت شد، ۷ دی ۱۴۰۵</p>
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
