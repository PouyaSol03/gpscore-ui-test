import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { fx: 0, ac: 0 },
}

export default function Activate() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="install" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>فعال‌سازی</h1><p className="m">پیش از شروع اشتراک، تطابق خودرو و دستگاه بررسی می‌شود</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/installs" aria-current="page">تقویم نصب</Link>
                <Link to="/repairs">تعمیرات</Link>
              </nav>
              <nav className="stp" aria-label="مرحله‌ها">
                <Link className="dn" to="/leads"><i>✓</i>سرنخ</Link>
                <Link className="dn" to="/quote"><i>✓</i>پیش‌فاکتور</Link>
                <Link className="dn" to="/order"><i>✓</i>پرداخت و تخصیص</Link>
                <Link className="dn" to="/installs"><i>✓</i>نوبت نصب</Link>
                <Link className="dn" to="/install-job"><i>✓</i>نصب و تست</Link>
                <Link className="cu" aria-current="step" to="/activate"><i>۶</i>فعال‌سازی</Link>
              </nav>
              {v.fx_off && (
                <div className="nt x sb">
                    <p>
                      {"دستگاه "}
                      <span className="id">352093081431528</span>
                      {" هنوز روی خودروی دیگری فعال است. یک دستگاه روی دو خودرو فعال نمی‌شود."}
                    </p>
                    <span className="f">
                      <Link className="b" to="/device-swap">نصب دستگاه دیگر</Link>
                      <button className="b bp" onClick={v.fx_do}>جداکردن از خودروی قبلی</button>
                    </span>
                  </div>
              )}
              {v.fx_on && (
                <p className="nt v">تعارض رفع شد. جداشدن با نام شما و ساعت ثبت شد.</p>
              )}
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>آماده فعال‌سازی</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '700px' }}>
                        <thead>
                          <tr>
                            <th scope="col">خودرو</th>
                            <th scope="col">دستگاه</th>
                            <th scope="col">سیم‌کارت</th>
                            <th scope="col">آخرین پیام</th>
                            <th scope="col">بررسی</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row"><Plate serial="IR13-214A46" width={130} style={{ flex: 'none' }} /></th>
                            <td><span className="id">352093081431502</span></td>
                            <td><bdi dir="ltr">۰۹۳۵···۱۱۸۰</bdi></td>
                            <td>۸ ثانیه پیش</td>
                            <td><span className="g v">بدون تعارض</span></td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR13-215A46" width={130} style={{ flex: 'none' }} /></th>
                            <td><span className="id">352093081431510</span></td>
                            <td><bdi dir="ltr">۰۹۳۵···۱۱۸۱</bdi></td>
                            <td>۵ ثانیه پیش</td>
                            <td><span className="g v">بدون تعارض</span></td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR13-318A52" width={130} style={{ flex: 'none' }} /></th>
                            <td><span className="id">352093081431528</span></td>
                            <td><bdi dir="ltr">۰۹۳۵···۱۱۸۲</bdi></td>
                            <td>۱۲ ثانیه پیش</td>
                            <td><span className="g o">سریال تکراری</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>از امروز شروع می‌شود</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>اشتراک نرم‌افزار</dt>
                        <dd>تا ۷ دی ۱۴۰۶</dd>
                        <dt>بسته سیم‌کارت</dt>
                        <dd>تا ۷ دی ۱۴۰۶</dd>
                        <dt>گارانتی دستگاه</dt>
                        <dd>۱۸ ماه</dd>
                      </dl>
                      <div style={{ marginTop: '16px' }}>
                        {v.fx_on && (
                          <>{v.ac_off && (
                              <button className="b bp" onClick={v.ac_do} style={{ width: '100%', height: '44px' }}>فعال‌سازی</button>
                            )}{v.ac_on && (
                              <div className="stk">
                                  <p className="nt v">فعال شد. پیامک خوش‌آمد رفت.</p>
                                  <Link className="b" to="/vehicle">دیدن پرونده خودرو</Link>
                                  <Link className="b" to="/main">دیدن روی نقشه</Link>
                                </div>
                            )}</>
                        )}
                        {v.fx_off && (
                          <button className="b bp" disabled={true} style={{ width: '100%', height: '44px' }}>ابتدا تعارض را رفع کنید</button>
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
