import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { s: 0 },
  fields: { f0: "GT06N", f1: "۱۲", f2: "فروش‌های بعدی" },
  checks: { c0: true, c1: true, c2: true, c3: false },
}

export default function Warranty() {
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
                <div><h1>گارانتی</h1><p className="m">مدت و شرط هر کالا، قرارداد قبلی تغییر نمی‌کند</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/settings">سرویس‌ها</Link>
                <Link to="/users">کاربران</Link>
                <Link to="/roles">نقش و دسترسی</Link>
                <Link to="/templates">قالب پیام</Link>
                <Link to="/api-keys">کلید API</Link>
                <Link to="/branches">شعبه‌ها</Link>
                <Link to="/warranty" aria-current="page">گارانتی</Link>
                <Link to="/audit">حسابرسی</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مدت گارانتی</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '640px' }}>
                        <thead>
                          <tr>
                            <th scope="col">کالا</th>
                            <th scope="col">مدت</th>
                            <th scope="col">شروع</th>
                            <th scope="col">جبران</th>
                            <th scope="col">در گارانتی</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr><th scope="row">FMC130</th><td>۱۸ ماه</td><td>روز فعال‌سازی</td><td>تعویض</td><td>۱٬۴۰۲</td></tr>
                          <tr><th scope="row">GT06N</th><td>۱۲ ماه</td><td>روز فعال‌سازی</td><td>تعمیر، سپس تعویض</td><td>۳۸۸</td></tr>
                          <tr><th scope="row">A210</th><td>۱۸ ماه</td><td>روز فعال‌سازی</td><td>تعویض</td><td>۲۱۴</td></tr>
                          <tr><th scope="row">سنسور سوخت</th><td>۶ ماه</td><td>روز نصب</td><td>تعویض</td><td>۹۶</td></tr>
                          <tr><th scope="row">خدمت نصب</th><td>۳ ماه</td><td>روز نصب</td><td>نصب دوباره</td><td>۱۶۴</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>چه چیزی گارانتی را متوقف می‌کند</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g2">
                        <label className="ckl"><input type="checkbox" checked={v.c0} onChange={v.c0_t} /><span>پلمب باز شده</span></label>
                        <label className="ckl"><input type="checkbox" checked={v.c1} onChange={v.c1_t} /><span>آسیب آب</span></label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c2} onChange={v.c2_t} />
                          <span>نصب بیرون از شرکت</span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c3} onChange={v.c3_t} />
                          <span>
                            پایان اشتراک
                            <span className="m s" style={{ display: 'block' }}>دستگاه سالم می‌ماند، خدمت قطع می‌شود</span>
                          </span>
                        </label>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تغییر</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>کالا</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="GT06N">GT06N</option>
                            <option value="FMC130">FMC130</option>
                            <option value="A210">A210</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>مدت، ماه</span>
                          <input type="text" placeholder="" value={v.f1} onChange={v.f1_s} />
                        </label>
                        <label className="fd">
                          <span>اجرا از</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="فروش‌های بعدی">فروش‌های بعدی</option>
                            <option value="همه دستگاه‌های فعال">همه دستگاه‌های فعال</option>
                          </select>
                        </label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ذخیره</button>
                        )}
                        {v.s_on && (
                          <div className="stk"><p className="nt v">از فروش بعدی اجرا می‌شود</p></div>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>هزینه گارانتی، دی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>تعویض</dt>
                        <dd>۹ دستگاه</dd>
                        <dt>هزینه</dt>
                        <dd>۱۶٫۶ میلیون تومان</dd>
                        <dt>پس‌گرفته از سازنده</dt>
                        <dd>۱۱٫۱ میلیون تومان</dd>
                      </dl>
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
