import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { s: 0 },
  fields: { f0: "gps.example.com", f1: "5023", f2: "TCP", f3: "internet", f4: "", f5: "gps2.example.com", f6: "۳۰ ثانیه", f7: "۵ دقیقه", f8: "۳ دقیقه", f9: "۲۰ درجه", f10: "۲٬۰۰۰ موقعیت", f11: "تهران، سه ساعت و نیم جلوتر از UTC", f12: "" },
}

export default function DeviceConn() {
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
                <div><h1>تنظیمات اتصال 5100214</h1><p className="m">A210، خوانده‌شده از دستگاه در ۱۵:۲۰</p></div>
                <div className="f wr">
                  <Link className="b" to="/device-test">تست دستگاه</Link>
                  <Link className="b" to="/device">برگشت به دستگاه</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/sims">سیم‌کارت‌ها</Link>
                <Link to="/device-import">ورود گروهی دستگاه</Link>
                <Link to="/device-swap">تعویض دستگاه</Link>
                <Link to="/sensors">انواع سنسور</Link>
                <Link to="/sensor-calib">کالیبراسیون</Link>
                <Link to="/model-profile" aria-current="page">پیکربندی مدل</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>سرور و اینترنت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>نشانی سرور</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f0} onChange={v.f0_s} />
                        </label>
                        <label className="fd">
                          <span>درگاه</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f1} onChange={v.f1_s} />
                        </label>
                        <label className="fd">
                          <span>پروتکل انتقال</span>
                          <select value={v.f2} onChange={v.f2_s}><option value="TCP">TCP</option><option value="UDP">UDP</option></select>
                        </label>
                        <label className="fd">
                          <span>APN</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f3} onChange={v.f3_s} />
                        </label>
                        <label className="fd">
                          <span>نام کاربری APN</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f4} onChange={v.f4_s} />
                        </label>
                        <label className="fd">
                          <span>سرور پشتیبان</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f5} onChange={v.f5_s} />
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>زمان ارسال</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd"><span>در حرکت</span><input type="text" placeholder="" value={v.f6} onChange={v.f6_s} /></label>
                        <label className="fd"><span>در توقف</span><input type="text" placeholder="" value={v.f7} onChange={v.f7_s} /></label>
                        <label className="fd"><span>ضربان</span><input type="text" placeholder="" value={v.f8} onChange={v.f8_s} /></label>
                        <label className="fd">
                          <span>پس از تغییر زاویه</span>
                          <input type="text" placeholder="" value={v.f9} onChange={v.f9_s} />
                        </label>
                        <label className="fd">
                          <span>حافظه آفلاین</span>
                          <input type="text" placeholder="" value={v.f10} onChange={v.f10_s} />
                        </label>
                        <label className="fd">
                          <span>منطقه زمانی</span>
                          <select value={v.f11} onChange={v.f11_s}>
                            <option value="تهران، سه ساعت و نیم جلوتر از UTC">تهران، سه ساعت و نیم جلوتر از UTC</option>
                            <option value="UTC">UTC</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تفاوت با پیکربندی مدل</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>فاصله در حرکت</span>
                            <span className="m s" style={{ display: 'block' }}>مدل: ۶۰ ثانیه</span>
                          </span>
                          <span className="g o">۳۰ ثانیه</span>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>سرور پشتیبان</span>
                            <span className="m s" style={{ display: 'block' }}>مدل: ندارد</span>
                          </span>
                          <span className="g o">تنظیم شده</span>
                        </div>
                      </div>
                      <Link className="b" to="/model-profile" style={{ width: '100%', marginTop: '12px' }}>پیکربندی A210</Link>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>فرستادن به دستگاه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <p className="nt o">نشانی سرور اشتباه، ارتباط دستگاه را قطع می‌کند و باید حضوری درست شود.</p>
                        <label className="fd">
                          <span>دلیل</span>
                          <input type="text" placeholder="در حسابرسی می‌ماند" value={v.f12} onChange={v.f12_s} />
                        </label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>فرستادن تنظیمات</button>
                        )}
                        {v.s_on && (
                          <div className="stk">
                              <p className="nt v">فرستاده شد. اگر تا ۱۰ دقیقه پاسخی نرسد، تنظیم قبلی برمی‌گردد.</p>
                              <Link className="b" to="/commands">دیدن نتیجه فرمان</Link>
                            </div>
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
