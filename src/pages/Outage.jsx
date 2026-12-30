import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { o: 0 },
  fields: { f0: "تأخیر در تأیید پرداخت", f1: "پرداخت‌ها با چند دقیقه تأخیر تأیید می‌شوند. اگر مبلغ کم شده، دوباره پرداخت نکنید.", f2: "همه مشتریان" },
}

export default function Outage() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="tickets" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>وضعیت سرویس</h1><p className="m">آنچه مشتری در اپ می‌بیند</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/tickets">تیکت‌ها</Link>
                <Link to="/complaints">شکایت‌ها</Link>
                <Link to="/survey">رضایت</Link>
                <Link to="/outage" aria-current="page">وضعیت سرویس</Link>
                <Link to="/help">راهنما</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>سرویس‌ها</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>دریافت داده دستگاه</span>
                            <span className="m s" style={{ display: 'block' }}>میانگین تأخیر ۱٫۸ ثانیه</span>
                          </span>
                          <span className="g v">سالم</span>
                        </div>
                        <div className="li"><span className="x1"><span>نقشه</span></span><span className="g v">سالم</span></div>
                        <div className="li">
                          <span className="x1">
                            <span>پیامک</span>
                            <span className="m s" style={{ display: 'block' }}>تحویل ۹۱٪، کندی اپراتور</span>
                          </span>
                          <span className="g o">کند</span>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>درگاه پرداخت</span>
                            <span className="m s" style={{ display: 'block' }}>تأیید با تأخیر تا ۱۵ دقیقه</span>
                          </span>
                          <span className="g o">کند</span>
                        </div>
                        <div className="li"><span className="x1"><span>API</span></span><span className="g v">سالم</span></div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>رخدادهای اخیر</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>کندی تأیید پرداخت</span>
                            <span className="m s" style={{ display: 'block' }}>از ۱۵:۱۰، در حال پیگیری با درگاه</span>
                          </span>
                          <span className="g o">باز</span>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>قطعی دریافت GT06N</span>
                            <span className="m s" style={{ display: 'block' }}>۴ دی، ۲۲ دقیقه. داده‌ها با زمان واقعی بازیابی شد</span>
                          </span>
                          <span className="g v">بسته</span>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>اطلاعیه تازه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd"><span>عنوان</span><input type="text" placeholder="" value={v.f0} onChange={v.f0_s} /></label>
                        <label className="fd"><span>متن</span><textarea placeholder="" value={v.f1} onChange={v.f1_s} /></label>
                        <label className="fd">
                          <span>برای</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="همه مشتریان">همه مشتریان</option>
                            <option value="فقط سازمان‌ها">فقط سازمان‌ها</option>
                          </select>
                        </label>
                        {v.o_off && (
                          <button className="b bp" onClick={v.o_do} style={{ width: '100%', height: '44px' }}>نمایش در اپ و پنل</button>
                        )}
                        {v.o_on && (
                          <p className="nt v">نمایش داده شد، ۱۵:۴۲</p>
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
