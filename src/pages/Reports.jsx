import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

export default function Reports() {
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="replay" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>گزارش‌ها</h1><p className="m">هر گزارش زمان تولید و داده‌های ناقص را نشان می‌دهد</p></div>
                <div className="f wr">
                  <Link className="b" to="/kpi">شاخص‌های کلیدی</Link>
                  <Link className="b bp" to="/report">ساخت گزارش</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/reports" aria-current="page">گزارش‌ها</Link>
                <Link to="/trips">سفرها و توقف‌ها</Link>
                <Link to="/replay">بازپخش مسیر</Link>
              </nav>
              <div className="g3 gp" style={{ alignItems: 'start' }}>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>عملیاتی</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <div>
                      <Link className="li" to="/trips"><span className="x1"><span>سفرها و توقف‌ها</span></span></Link>
                      <Link className="li" to="/report"><span className="x1"><span>پیمایش روزانه و ماهانه</span></span></Link>
                      <Link className="li" to="/speed-report"><span className="x1"><span>تخلف سرعت</span></span></Link>
                      <Link className="li" to="/fence-report"><span className="x1"><span>ورود و خروج محدوده</span></span></Link>
                      <Link className="li" to="/health"><span className="x1"><span>قطعی ارتباط و کیفیت GPS</span></span></Link>
                      <Link className="li" to="/sensor-calib"><span className="x1"><span>عملکرد سنسورها</span></span></Link>
                    </div>
                  </div>
                </section>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>ناوگان</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <div>
                      <Link className="li" to="/report"><span className="x1"><span>بهره‌وری خودرو</span></span></Link>
                      <Link className="li" to="/driver-report"><span className="x1"><span>بهره‌وری راننده</span></span></Link>
                      <Link className="li" to="/costs"><span className="x1"><span>هزینه نگهداری و سوخت</span></span></Link>
                      <Link className="li" to="/offline-report"><span className="x1"><span>دستگاه‌های آفلاین</span></span></Link>
                      <Link className="li" to="/report"><span className="x1"><span>خودروهای کم‌استفاده</span></span></Link>
                    </div>
                  </div>
                </section>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>تجاری</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <div>
                      <Link className="li" to="/revenue-report"><span className="x1"><span>فروش و درآمد اشتراک</span></span></Link>
                      <Link className="li" to="/renew-report"><span className="x1"><span>نرخ تمدید و ریزش</span></span></Link>
                      <Link className="li" to="/settle"><span className="x1"><span>کمیسیون</span></span></Link>
                      <Link className="li" to="/stock-report"><span className="x1"><span>گردش و مغایرت انبار</span></span></Link>
                      <Link className="li" to="/installer-report"><span className="x1"><span>عملکرد نصابان</span></span></Link>
                    </div>
                  </div>
                </section>
              </div>
              <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                <div className="sb ch">
                  <h2>زمان‌بندی‌شده</h2>
                  <button className="b" style={{ height: '36px' }} data-mock="done">زمان‌بندی تازه</button>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="t" style={{ minWidth: '760px' }}>
                    <thead>
                      <tr>
                        <th scope="col">گزارش</th>
                        <th scope="col">بازه</th>
                        <th scope="col">برای</th>
                        <th scope="col">زمان</th>
                        <th scope="col">قالب</th>
                        <th scope="col">آخرین اجرا</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">پیمایش هفتگی، پخش مهرآوران</th>
                        <td>۷ روز</td>
                        <td>۳ نفر</td>
                        <td>شنبه‌ها ۰۷:۰۰</td>
                        <td>اکسل</td>
                        <td><span className="g v">۵ دی</span></td>
                      </tr>
                      <tr>
                        <th scope="row">تخلف سرعت</th>
                        <td>۱ روز</td>
                        <td>مدیر ناوگان</td>
                        <td>هر روز ۰۶:۳۰</td>
                        <td>PDF</td>
                        <td><span className="g v">امروز</span></td>
                      </tr>
                      <tr>
                        <th scope="row">درآمد اشتراک</th>
                        <td>۱ ماه</td>
                        <td>مدیر شرکت</td>
                        <td>اول ماه</td>
                        <td>اکسل</td>
                        <td><span className="g x">خطا در ارسال ایمیل</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
