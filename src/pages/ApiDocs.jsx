import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { r: 0 },
}

export default function ApiDocs() {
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
                <div><h1>مستندات API</h1><p className="m">نسخه v1، محیط آزمایشی جدا</p></div>
                <div className="f wr"><Link className="b bp" to="/api-keys">گرفتن کلید</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/settings">سرویس‌ها</Link>
                <Link to="/users">کاربران</Link>
                <Link to="/roles">نقش و دسترسی</Link>
                <Link to="/templates">قالب پیام</Link>
                <Link to="/api-keys">کلید API</Link>
                <Link to="/branches">شعبه‌ها</Link>
                <Link to="/warranty">گارانتی</Link>
                <Link to="/audit">حسابرسی</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <section className="c pd" style={{ flex: '0 0 260px' }}>
                  <h2 style={{ marginBottom: '8px' }}>بخش‌ها</h2>
                  <div>
                    <div className="li"><span className="x1"><span>خودرو و راننده</span></span>۶</div>
                    <div className="li"><span className="x1"><span>موقعیت و رویداد</span></span>۵</div>
                    <div className="li"><span className="x1"><span>سفارش و اشتراک</span></span>۷</div>
                    <div className="li"><span className="x1"><span>وضعیت دستگاه</span></span>۳</div>
                    <div className="li"><span className="x1"><span>تیکت</span></span>۴</div>
                    <div className="li"><span className="x1"><span>وب‌هوک</span></span>۵</div>
                  </div>
                </section>
                <div className="stk" style={{ flex: 1, minWidth: '0', gap: '16px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>آخرین موقعیت خودرو</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p dir="ltr" className="id" style={{ background: 'var(--canvas)', borderRadius: '8px', padding: '12px', marginBottom: '14px' }}>
                        {"GET /v1/vehicles/{id}/position"}
                      </p>
                      <div style={{ overflowX: 'auto' }}>
                        <table className="t" style={{ minWidth: '480px' }}>
                          <thead><tr><th scope="col">فیلد</th><th scope="col">نوع</th><th scope="col">توضیح</th></tr></thead>
                          <tbody>
                            <tr><th scope="row"><span className="id">recorded_at</span></th><td>زمان UTC</td><td>زمان ثبت در دستگاه</td></tr>
                            <tr><th scope="row"><span className="id">received_at</span></th><td>زمان UTC</td><td>زمان رسیدن به سرور</td></tr>
                            <tr><th scope="row"><span className="id">valid</span></th><td>بولی</td><td>اعتبار موقعیت</td></tr>
                            <tr><th scope="row"><span className="id">speed_kmh</span></th><td>عدد</td><td>سرعت</td></tr>
                          </tbody>
                        </table>
                      </div>
                      <div style={{ marginTop: '14px' }}>
                        {v.r_off && (
                          <button className="b bp" onClick={v.r_do}>آزمایش با داده نمونه</button>
                        )}
                        {v.r_on && (
                          <pre dir="ltr" className="id" style={{ background: 'var(--canvas)', borderRadius: '8px', padding: '14px', margin: '0', lineHeight: '1.7' }}>
                              {"۲۰۰ OK\n\"recorded_at\": \"۲۰۲۶-۱۲-28T12:۰۸:46Z\"\n\"received_at\": \"۲۰۲۶-۱۲-28T12:۰۸:47Z\"\n\"valid\": true\n\"speed_kmh\": ۶۴"}
                            </pre>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>قاعده‌ها</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>محیط آزمایشی</dt>
                        <dd>داده ساختگی، کلید جدا</dd>
                        <dt>محدودیت</dt>
                        <dd>۶۰ درخواست در دقیقه</dd>
                        <dt>دیدن موقعیت</dt>
                        <dd>مجوز جدا لازم است</dd>
                        <dt>پایان پشتیبانی نسخه</dt>
                        <dd>۱۲ ماه پس از نسخه بعد</dd>
                      </dl>
                    </div>
                  </section>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
