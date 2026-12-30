import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

export default function Help() {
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
                <div><h1>راهنما و آموزش</h1><p className="m">راهنمای کوتاه برای کارهای روزمره</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/tickets">تیکت‌ها</Link>
                <Link to="/complaints">شکایت‌ها</Link>
                <Link to="/survey">رضایت</Link>
                <Link to="/outage">وضعیت سرویس</Link>
                <Link to="/help" aria-current="page">راهنما</Link>
              </nav>
              <div className="g3 gp">
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>شروع کار</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <div>
                      <Link className="li" to="/new-device">
                        <span className="x1">
                          <span>ثبت اولین دستگاه</span>
                          <span className="m s" style={{ display: 'block' }}>۳ دقیقه</span>
                        </span>
                      </Link>
                      <Link className="li" to="/new-vehicle">
                        <span className="x1">
                          <span>ثبت خودرو و پلاک</span>
                          <span className="m s" style={{ display: 'block' }}>۲ دقیقه</span>
                        </span>
                      </Link>
                      <Link className="li" to="/install-job">
                        <span className="x1">
                          <span>نصب و تست دستگاه</span>
                          <span className="m s" style={{ display: 'block' }}>۶ دقیقه</span>
                        </span>
                      </Link>
                    </div>
                  </div>
                </section>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>کار با نقشه</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <div>
                      <Link className="li" to="/main">
                        <span className="x1">
                          <span>نقشه و خوشه‌ها</span>
                          <span className="m s" style={{ display: 'block' }}>۲ دقیقه</span>
                        </span>
                      </Link>
                      <Link className="li" to="/replay">
                        <span className="x1">
                          <span>بازپخش یک روز کاری</span>
                          <span className="m s" style={{ display: 'block' }}>۴ دقیقه</span>
                        </span>
                      </Link>
                      <Link className="li" to="/new-geofence">
                        <span className="x1"><span>رسم محدوده</span><span className="m s" style={{ display: 'block' }}>۳ دقیقه</span></span>
                      </Link>
                    </div>
                  </div>
                </section>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>مالی و تمدید</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <div>
                      <Link className="li" to="/renew-bulk">
                        <span className="x1">
                          <span>تمدید گروهی ناوگان</span>
                          <span className="m s" style={{ display: 'block' }}>۳ دقیقه</span>
                        </span>
                      </Link>
                      <Link className="li" to="/pay-result">
                        <span className="x1">
                          <span>پرداخت نامشخص چیست</span>
                          <span className="m s" style={{ display: 'block' }}>۱ دقیقه</span>
                        </span>
                      </Link>
                      <Link className="li" to="/invoice">
                        <span className="x1">
                          <span>دریافت فاکتور رسمی</span>
                          <span className="m s" style={{ display: 'block' }}>۱ دقیقه</span>
                        </span>
                      </Link>
                    </div>
                  </div>
                </section>
              </div>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پرسش‌های پرتکرار</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>چرا موقعیت خودرو قدیمی است؟</span>
                            <span className="m s" style={{ display: 'block' }}>
                              دستگاه در منطقه بدون پوشش داده را نگه می‌دارد و بعد می‌فرستد. زمان واقعی ثبت همیشه کنار نقطه می‌آید.
                            </span>
                          </span>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>اگر دستگاه عوض شود، سابقه خودرو پاک می‌شود؟</span>
                            <span className="m s" style={{ display: 'block' }}>
                              خیر. سابقه به خودرو وصل است و دستگاه تازه ادامه همان مسیر را ثبت می‌کند.
                            </span>
                          </span>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>پس از پایان اشتراک چه می‌شود؟</span>
                            <span className="m s" style={{ display: 'block' }}>
                              تا ۷ روز موقعیت زنده باز است. سپس فقط حساب و فاکتورها در دسترس می‌ماند.
                            </span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 340px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>معنی وضعیت‌ها</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>آنلاین</span>
                            <span className="m s" style={{ display: 'block' }}>پیام کمتر از ۱۰ دقیقه پیش</span>
                          </span>
                          <span className="g v">آنلاین</span>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>داده قدیمی</span>
                            <span className="m s" style={{ display: 'block' }}>بین ۱۰ دقیقه و ۲۴ ساعت</span>
                          </span>
                          <span className="g o">قدیمی</span>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>بدون ارتباط</span>
                            <span className="m s" style={{ display: 'block' }}>بیش از ۲۴ ساعت</span>
                          </span>
                          <span className="g x">آفلاین</span>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پاسخ را پیدا نکردید؟</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="m" style={{ marginBottom: '12px' }}>پشتیبانی شنبه تا پنجشنبه، ۸ تا ۲۰</p>
                      <Link className="b bp" to="/tickets">ثبت تیکت</Link>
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
