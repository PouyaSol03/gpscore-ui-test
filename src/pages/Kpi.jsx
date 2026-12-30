import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

export default function Kpi() {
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
                <div><h1>شاخص‌های کلیدی</h1><p className="m">آذر ۱۴۰۵ در برابر هدف سه‌ماهه</p></div>
                <div className="f wr"><Link className="b" to="/reports">همه گزارش‌ها</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/reports">گزارش‌ها</Link>
                <Link to="/trips">سفرها و توقف‌ها</Link>
                <Link to="/replay">بازپخش مسیر</Link>
              </nav>
              <div>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch">
                    <h2>کیفیت داده</h2>
                    <Link className="b" to="/health" style={{ height: '32px', padding: '0 12px' }}>سلامت ارتباط</Link>
                  </div>
                  <div style={{ overflowX: 'auto' }}>
                    <table className="t" style={{ minWidth: '680px' }}>
                      <thead>
                        <tr>
                          <th scope="col">شاخص</th>
                          <th scope="col">آذر</th>
                          <th scope="col">آبان</th>
                          <th scope="col">هدف</th>
                          <th scope="col">وضعیت</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row">دستگاه آنلاین</th>
                          <td>۹۵٫۱٪</td>
                          <td>۹۴٫۴٪</td>
                          <td>۹۶٪</td>
                          <td><span className="g o">نزدیک</span></td>
                        </tr>
                        <tr>
                          <th scope="row">موقعیت معتبر GPS</th>
                          <td>۹۸٫۷٪</td>
                          <td>۹۸٫۵٪</td>
                          <td>۹۸٪</td>
                          <td><span className="g v">رسیده</span></td>
                        </tr>
                        <tr>
                          <th scope="row">فاصله دو پیام</th>
                          <td>۳۴ ثانیه</td>
                          <td>۳۶ ثانیه</td>
                          <td>۴۰ ثانیه</td>
                          <td><span className="g v">رسیده</span></td>
                        </tr>
                        <tr>
                          <th scope="row">شناسایی قطعی</th>
                          <td>۱۱ دقیقه</td>
                          <td>۱۴ دقیقه</td>
                          <td>۱۰ دقیقه</td>
                          <td><span className="g o">نزدیک</span></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>
              <div>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch">
                    <h2>خدمت</h2>
                    <Link className="b" to="/tickets" style={{ height: '32px', padding: '0 12px' }}>تیکت‌ها</Link>
                  </div>
                  <div style={{ overflowX: 'auto' }}>
                    <table className="t" style={{ minWidth: '680px' }}>
                      <thead>
                        <tr>
                          <th scope="col">شاخص</th>
                          <th scope="col">آذر</th>
                          <th scope="col">آبان</th>
                          <th scope="col">هدف</th>
                          <th scope="col">وضعیت</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row">رسیدگی به هشدار بحرانی</th>
                          <td>۷ دقیقه</td>
                          <td>۹ دقیقه</td>
                          <td>۵ دقیقه</td>
                          <td><span className="g x">عقب</span></td>
                        </tr>
                        <tr>
                          <th scope="row">نصب موفق در اولین مراجعه</th>
                          <td>۹۲٪</td>
                          <td>۹۰٪</td>
                          <td>۹۵٪</td>
                          <td><span className="g o">نزدیک</span></td>
                        </tr>
                        <tr>
                          <th scope="row">حل تیکت</th>
                          <td>۹ ساعت</td>
                          <td>۱۱ ساعت</td>
                          <td>۸ ساعت</td>
                          <td><span className="g o">نزدیک</span></td>
                        </tr>
                        <tr>
                          <th scope="row">هشدار کاذب</th>
                          <td>۶٪</td>
                          <td>۸٪</td>
                          <td>۵٪</td>
                          <td><span className="g o">نزدیک</span></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>
              <div>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch">
                    <h2>کسب‌وکار</h2>
                    <Link className="b" to="/renew-report" style={{ height: '32px', padding: '0 12px' }}>تمدید و ریزش</Link>
                  </div>
                  <div style={{ overflowX: 'auto' }}>
                    <table className="t" style={{ minWidth: '680px' }}>
                      <thead>
                        <tr>
                          <th scope="col">شاخص</th>
                          <th scope="col">آذر</th>
                          <th scope="col">آبان</th>
                          <th scope="col">هدف</th>
                          <th scope="col">وضعیت</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row">نرخ تمدید</th>
                          <td>۸۶٪</td>
                          <td>۸۳٪</td>
                          <td>۸۵٪</td>
                          <td><span className="g v">رسیده</span></td>
                        </tr>
                        <tr>
                          <th scope="row">ریزش مشتری</th>
                          <td>۳٫۱٪</td>
                          <td>۳٫۴٪</td>
                          <td>۳٪</td>
                          <td><span className="g o">نزدیک</span></td>
                        </tr>
                        <tr>
                          <th scope="row">مغایرت انبار</th>
                          <td>۰٫۵٪</td>
                          <td>۰٫۷٪</td>
                          <td>۰٫۵٪</td>
                          <td><span className="g v">رسیده</span></td>
                        </tr>
                        <tr>
                          <th scope="row">مرجوعی دستگاه</th>
                          <td>۲٫۸٪</td>
                          <td>۲٫۹٪</td>
                          <td>۲٪</td>
                          <td><span className="g x">عقب</span></td>
                        </tr>
                      </tbody>
                    </table>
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
