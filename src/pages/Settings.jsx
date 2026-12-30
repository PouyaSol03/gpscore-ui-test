import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  fields: { f0: "GPS-CORE", f1: "تومان" },
  checks: { c0: true, c1: true },
}

export default function Settings() {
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
                <div><h1>تنظیمات سرویس‌ها</h1><p className="m">هر ارائه‌دهنده بدون تغییر در برنامه عوض می‌شود</p></div>
                <div className="f wr">
                  <Link className="b" to="/plate-rules">الگوهای پلاک</Link>
                  <Link className="b bp" to="/settings">ذخیره</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/settings" aria-current="page">سرویس‌ها</Link>
                <Link to="/users">کاربران</Link>
                <Link to="/roles">نقش و دسترسی</Link>
                <Link to="/templates">قالب پیام</Link>
                <Link to="/api-keys">کلید API</Link>
                <Link to="/branches">شعبه‌ها</Link>
                <Link to="/warranty">گارانتی</Link>
                <Link to="/audit">حسابرسی</Link>
              </nav>
              <div className="g3 gp" style={{ alignItems: 'start' }}>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>پیامک</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <div>
                      <div className="li">
                        <span className="x1">
                          <span>کاوه‌نگار</span>
                          <span className="m s" style={{ display: 'block' }}>اصلی، تحویل ۹۱٪</span>
                        </span>
                        <span className="g v">روشن</span>
                      </div>
                      <div className="li">
                        <span className="x1">
                          <span>ملی‌پیامک</span>
                          <span className="m s" style={{ display: 'block' }}>جایگزین خودکار</span>
                        </span>
                        <span className="g ">آماده</span>
                      </div>
                    </div>
                  </div>
                </section>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>درگاه پرداخت</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <div>
                      <div className="li">
                        <span className="x1"><span>زیبال</span><span className="m s" style={{ display: 'block' }}>اصلی</span></span>
                        <span className="g o">کند</span>
                      </div>
                      <div className="li">
                        <span className="x1"><span>زرین‌پال</span><span className="m s" style={{ display: 'block' }}>جایگزین</span></span>
                        <span className="g ">آماده</span>
                      </div>
                    </div>
                  </div>
                </section>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>نقشه</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <div>
                      <div className="li">
                        <span className="x1"><span>نشان</span><span className="m s" style={{ display: 'block' }}>نقشه و مسیر</span></span>
                        <span className="g v">روشن</span>
                      </div>
                      <div className="li">
                        <span className="x1">
                          <span>OpenStreetMap</span>
                          <span className="m s" style={{ display: 'block' }}>جایگزین</span>
                        </span>
                        <span className="g ">آماده</span>
                      </div>
                    </div>
                  </div>
                </section>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>مدل و پروتکل دستگاه</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <div>
                      <div className="li">
                        <span className="x1">
                          <span>FMC130</span>
                          <span className="m s" style={{ display: 'block' }}>Teltonika Codec ۸</span>
                        </span>
                        ۱٬۷۱۸
                      </div>
                      <div className="li">
                        <span className="x1"><span>GT06N</span><span className="m s" style={{ display: 'block' }}>gt06</span></span>
                        ۱٬۴۲۰
                      </div>
                      <div className="li">
                        <span className="x1"><span>A210</span><span className="m s" style={{ display: 'block' }}>gt06</span></span>
                        ۶۱۰
                      </div>
                    </div>
                  </div>
                </section>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>نگهداری داده</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <div>
                      <div className="li"><span className="x1"><span>موقعیت خام</span></span>۱۲ ماه</div>
                      <div className="li"><span className="x1"><span>خلاصه سفر</span></span>۵ سال</div>
                      <div className="li"><span className="x1"><span>فاکتور و پرداخت</span></span>۱۰ سال</div>
                    </div>
                  </div>
                </section>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>امنیت</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <div>
                      <div className="li">
                        <span className="x1"><span>ورود دومرحله‌ای برای مدیران</span></span>
                        <span className="g v">اجباری</span>
                      </div>
                      <div className="li"><span className="x1"><span>پایان نشست بی‌کار</span></span>۳۰ دقیقه</div>
                      <div className="li">
                        <span className="x1">
                          <span>پشتیبان رمزنگاری‌شده</span>
                          <span className="m s" style={{ display: 'block' }}>آخرین آزمون بازیابی ۲۸ آذر</span>
                        </span>
                        <span className="g v">سالم</span>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
              <div className="g2 gp" style={{ alignItems: 'start' }}>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>تعطیلات و تقویم کاری</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <div className="stk">
                      <label className="ckl">
                        <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                        <span>تعطیلات رسمی ایران</span>
                      </label>
                      <label className="ckl">
                        <input type="checkbox" checked={v.c1} onChange={v.c1_t} />
                        <span>پنجشنبه نیمه‌وقت</span>
                      </label>
                    </div>
                  </div>
                </section>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>برند</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <div className="g2">
                      <label className="fd">
                        <span>نام در پنل</span>
                        <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f0} onChange={v.f0_s} />
                      </label>
                      <label className="fd">
                        <span>واحد پول</span>
                        <select value={v.f1} onChange={v.f1_s}><option value="تومان">تومان</option><option value="ریال">ریال</option></select>
                      </label>
                    </div>
                  </div>
                </section>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
