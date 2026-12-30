import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

export default function Marketers() {
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="resellers" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>بازاریابان</h1><p className="m">آذر و دی ۱۴۰۵، ۶ بازاریاب</p></div>
                <div className="f wr"><Link className="b" to="/mk-home">دیدن پنل بازاریاب</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/resellers">نمایندگان</Link>
                <Link to="/marketers" aria-current="page">بازاریابان</Link>
              </nav>
              <nav className="stp" aria-label="مرحله‌ها">
                <Link className="cu" aria-current="step" to="/marketers"><i>۱</i>فروش منتسب</Link>
                <Link className="" to="/settle"><i>۲</i>محاسبه و تأیید</Link>
                <Link className="" to="/payments"><i>۳</i>پرداخت</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>عملکرد</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '640px' }}>
                        <thead>
                          <tr>
                            <th scope="col">بازاریاب</th>
                            <th scope="col">سرنخ</th>
                            <th scope="col">پیگیری امروز</th>
                            <th scope="col">فروش منتسب</th>
                            <th scope="col">پورسانت دی</th>
                            <th scope="col">هدف</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row"><Link className="k" style={{ color: 'var(--ink)' }} to="/marketer-file">آرمان ربیعی</Link></th>
                            <td>۴۱</td>
                            <td>۶</td>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/order">۱۲ دستگاه</Link></td>
                            <td>۵٬۷۴۰٬۰۰۰</td>
                            <td>۸۲٪</td>
                          </tr>
                          <tr><th scope="row">لیلا صابری</th><td>۳۳</td><td>۴</td><td>۹ دستگاه</td><td>۴٬۱۲۰٬۰۰۰</td><td>۶۴٪</td></tr>
                          <tr>
                            <th scope="row">نوید فلاح</th>
                            <td>۱۸</td>
                            <td><span className="g x">۰، ۳ دیرشده</span></td>
                            <td>۲ دستگاه</td>
                            <td>۸۹۰٬۰۰۰</td>
                            <td>۲۱٪</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>فرمول پورسانت، قرارداد ۱۴۰۵</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t">
                        <thead><tr><th scope="col">رویداد</th><th scope="col">مبلغ</th></tr></thead>
                        <tbody>
                          <tr><th scope="row">فروش هر دستگاه</th><td>۱۲۰٬۰۰۰ تومان ثابت</td></tr>
                          <tr><th scope="row">اولین اشتراک</th><td>۱۰٪</td></tr>
                          <tr><th scope="row">تمدید تا ۲ سال</th><td>۳٪</td></tr>
                          <tr><th scope="row">بیش از ۲۰ دستگاه در ماه</th><td>۱٫۵ برابر</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>از سرنخ تا فروش، دی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div>
                          <div className="sb"><span>سرنخ</span><span className="k">۹۲</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '100%', background: 'var(--primary)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>تماس</span><span className="k">۶۱</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '66%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>پیش‌فاکتور</span><span className="k">۲۷</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '29%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>فروش</span><span className="k">۱۴</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '15%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px 18px' }}>
                      <p className="m" style={{ marginBottom: '12px' }}>بازاریاب موقعیت خودرو و اطلاعات مالی نامرتبط را نمی‌بیند.</p>
                      <Link className="b bp" to="/settle" style={{ width: '100%', height: '44px' }}>محاسبه پورسانت دی</Link>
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
