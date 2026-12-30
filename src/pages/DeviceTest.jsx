import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { t: 0, u: 0 },
}

export default function DeviceTest() {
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
                <div><h1>تست و نسخه دستگاه</h1><p className="m">5100214، A210</p></div>
                <div className="f wr"><Link className="b" to="/device">برگشت به دستگاه</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/sims">سیم‌کارت‌ها</Link>
                <Link to="/device-import">ورود گروهی دستگاه</Link>
                <Link to="/device-swap">تعویض دستگاه</Link>
                <Link to="/sensors">انواع سنسور</Link>
                <Link to="/sensor-calib">کالیبراسیون</Link>
                <Link to="/model-profile">پیکربندی مدل</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>آزمون سلامت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      {v.t_off && (
                        <div className="sb wr">
                            <p className="m">شش آزمون، حدود ۴۰ ثانیه. خودرو می‌تواند در حرکت باشد.</p>
                            <button className="b bp" onClick={v.t_do}>شروع آزمون</button>
                          </div>
                      )}
                      {v.t_on && (
                        <div style={{ overflowX: 'auto' }}>
                            <table className="t" style={{ minWidth: '480px' }}>
                              <thead><tr><th scope="col">آزمون</th><th scope="col">نتیجه</th><th scope="col">مقدار</th></tr></thead>
                              <tbody>
                                <tr><th scope="row">ارتباط با سرور</th><td><span className="g v">سالم</span></td><td>۰٫۴ ثانیه</td></tr>
                                <tr><th scope="row">ماهواره</th><td><span className="g v">سالم</span></td><td>۱۳ ماهواره</td></tr>
                                <tr><th scope="row">برق خودرو</th><td><span className="g v">سالم</span></td><td>۲۴٫۸ ولت</td></tr>
                                <tr><th scope="row">باتری داخلی</th><td><span className="g o">ضعیف</span></td><td>۳٫۶ ولت</td></tr>
                                <tr><th scope="row">سیم‌کارت</th><td><span className="g v">سالم</span></td><td>۴ از ۴</td></tr>
                                <tr><th scope="row">ورودی‌ها</th><td><span className="g v">سالم</span></td><td>سوییچ، درب</td></tr>
                              </tbody>
                            </table>
                          </div>
                      )}
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>سابقه اتصال به خودرو</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '600px' }}>
                        <thead>
                          <tr>
                            <th scope="col">خودرو</th>
                            <th scope="col">از</th>
                            <th scope="col">تا</th>
                            <th scope="col">نصاب</th>
                            <th scope="col">دلیل</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row"><Plate serial="IR77-345A12" width={130} style={{ flex: 'none' }} /></th>
                            <td>۵ آبان ۱۴۰۴</td>
                            <td>اکنون</td>
                            <td>مهسا نوری</td>
                            <td>تعویض دستگاه</td>
                          </tr>
                          <tr><th scope="row">انبار مرکزی</th><td>۲ مهر ۱۴۰۴</td><td>۵ آبان ۱۴۰۴</td><td>—</td><td>رسید ۱۱۴۷</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>نسخه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <dl className="kv">
                          <dt>سخت‌افزار</dt>
                          <dd>۲٫۱</dd>
                          <dt>Firmware</dt>
                          <dd><span className="id">1.4.2</span></dd>
                          <dt>نسخه تازه</dt>
                          <dd><span className="id">1.4.6</span></dd>
                        </dl>
                        <p className="nt o">هنگام به‌روزرسانی، دستگاه تا ۵ دقیقه موقعیت نمی‌فرستد. فقط با خودروی خاموش شروع می‌شود.</p>
                        {v.u_off && (
                          <button className="b bp" onClick={v.u_do} style={{ width: '100%', height: '44px' }}>به‌روزرسانی پس از توقف</button>
                        )}
                        {v.u_on && (
                          <div className="stk"><p className="nt v">در صف است و با خاموش شدن خودرو شروع می‌شود</p></div>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>اگر مشکل ماند</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk">
                        <Link className="b" to="/device-conn">تنظیمات اتصال</Link>
                        <Link className="b" to="/device-swap">تعویض دستگاه</Link>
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
