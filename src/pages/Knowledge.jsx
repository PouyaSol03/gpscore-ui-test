import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { h: 0 },
}

export default function Knowledge() {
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
                <div><h1>پایگاه دانش</h1><p className="m">۴۸ مقاله، برای پشتیبان‌ها</p></div>
                <div className="f wr"><Link className="b bp" to="/knowledge">مقاله تازه</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/tickets">تیکت‌ها</Link>
                <Link to="/complaints">شکایت‌ها</Link>
                <Link to="/survey">رضایت</Link>
                <Link to="/outage">وضعیت سرویس</Link>
                <Link to="/help">راهنما</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <section className="c pd" style={{ flex: '0 0 260px' }}>
                  <h2 style={{ marginBottom: '8px' }}>موضوع‌ها</h2>
                  <div>
                    <div className="li"><span className="x1"><span>موقعیت و GPS</span></span>۱۲</div>
                    <div className="li"><span className="x1"><span>سیم‌کارت و شبکه</span></span>۹</div>
                    <div className="li"><span className="x1"><span>سنسور</span></span>۸</div>
                    <div className="li"><span className="x1"><span>پرداخت و تمدید</span></span>۱۰</div>
                    <div className="li"><span className="x1"><span>نصب</span></span>۶</div>
                    <div className="li"><span className="x1"><span>حساب و ورود</span></span>۳</div>
                  </div>
                </section>
                <div className="stk" style={{ flex: 1, minWidth: '0', gap: '16px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>موقعیت به‌روز نمی‌شود</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="m" style={{ marginBottom: '12px' }}>نوشته مهسا نوری، بازبینی ۲ دی. در ۳۸ تیکت استفاده شده است.</p>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>۱. آخرین پیام را ببینید</span>
                            <span className="m s" style={{ display: 'block' }}>اگر کمتر از ۱۰ دقیقه است، ارتباط سالم است</span>
                          </span>
                          <Link className="k" style={{ color: 'var(--ink)' }} to="/device-test">تست دستگاه</Link>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>۲. تعداد ماهواره را بخوانید</span>
                            <span className="m s" style={{ display: 'block' }}>صفر یعنی آنتن یا پارکینگ سرپوشیده</span>
                          </span>
                          <Link className="k" style={{ color: 'var(--ink)' }} to="/device">دستگاه</Link>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>۳. از مشتری محل خودرو را بپرسید</span>
                            <span className="m s" style={{ display: 'block' }}>در فضای باز ۵ دقیقه صبر کنید</span>
                          </span>
                          تماس
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>۴. اگر ماند، بازدید ثبت کنید</span>
                            <span className="m s" style={{ display: 'block' }}>گارانتی را پیش از قول تعویض ببینید</span>
                          </span>
                          <Link className="k" style={{ color: 'var(--ink)' }} to="/new-repair">پذیرش</Link>
                        </div>
                      </div>
                      <div style={{ marginTop: '14px' }}>
                        {v.h_off && (
                          <div className="f">
                              <span className="m">مشکل را حل کرد؟</span>
                              <button className="b" onClick={v.h_do}>بله</button>
                            </div>
                        )}
                        {v.h_on && (
                          <p className="nt v">ثبت شد</p>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پرخواننده‌ترین</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '560px' }}>
                        <thead>
                          <tr>
                            <th scope="col">مقاله</th>
                            <th scope="col">خوانده‌شده</th>
                            <th scope="col">حل در اولین تماس</th>
                            <th scope="col">بازبینی</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr><th scope="row">پرداخت نامشخص چیست</th><td>۲۱۲</td><td>۸۸٪</td><td>۲۸ آذر</td></tr>
                          <tr><th scope="row">تنظیم APN دستی</th><td>۱۶۴</td><td>۷۴٪</td><td>۱۲ آذر</td></tr>
                          <tr>
                            <th scope="row">سنسور سوخت عدد ثابت می‌دهد</th>
                            <td>۹۷</td>
                            <td><span className="g o">۵۱٪</span></td>
                            <td><span className="g x">۴ ماه پیش</span></td>
                          </tr>
                        </tbody>
                      </table>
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
