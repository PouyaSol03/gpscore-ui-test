import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarMarketer from '../components/TopbarMarketer.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-mk-home.css?inline'

export default function MkHome() {
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="home" panel="marketer" /></div>
          <div className="col">
            <TopbarMarketer />
            <main className="body">
              <header className="sb wr">
                <div><h1>امروز</h1><p className="m">دوشنبه ۷ دی ۱۴۰۵</p></div>
                <div className="f wr"><Link className="b bp" to="/new-lead">ثبت سرنخ</Link></div>
              </header>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">هدف دی</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۸۲٪
                  </span>
                  <span className="m s">۱۲ از ۱۵ دستگاه</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">پورسانت دی</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۵٬۷۴۰٬۰۰۰
                  </span>
                  <span className="m s">تومان، منتظر تأیید</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">پیگیری امروز</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۶
                  </span>
                  <span className="m s">دو مورد تا ظهر</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">سرنخ باز</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۴۱
                  </span>
                  <span className="m s" />
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch">
                      <h2>کارهای امروز</h2>
                      <Link className="b" to="/mk-tasks" style={{ height: '32px', padding: '0 12px' }}>همه پیگیری‌ها</Link>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '640px' }}>
                        <thead>
                          <tr>
                            <th scope="col">زمان</th>
                            <th scope="col">مشتری</th>
                            <th scope="col">کار</th>
                            <th scope="col">مرحله</th>
                            <th scope="col" />
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">۱۰:۰۰</th>
                            <td>ترابری سپهر<span className="m s" style={{ display: 'block' }}>۱۲ کامیون، اصفهان</span></td>
                            <td>تماس، پاسخ درباره قیمت</td>
                            <td><span className="g u">سرنخ تازه</span></td>
                            <td><Link className="b" to="/mk-leads" style={{ height: '32px', padding: '0 12px' }}>باز کردن</Link></td>
                          </tr>
                          <tr>
                            <th scope="row">۱۱:۳۰</th>
                            <td>پخش نوین<span className="m s" style={{ display: 'block' }}>۱۸ وانت</span></td>
                            <td>پیگیری امضای قرارداد</td>
                            <td><span className="g o">منتظر امضا</span></td>
                            <td><Link className="b" to="/mk-leads" style={{ height: '32px', padding: '0 12px' }}>باز کردن</Link></td>
                          </tr>
                          <tr>
                            <th scope="row">۱۴:۰۰</th>
                            <td>سرویس مدارس آفتاب<span className="m s" style={{ display: 'block' }}>۲۶ ون</span></td>
                            <td><span className="g x">۲ روز دیر شده</span></td>
                            <td><span className="g ">بررسی نیاز</span></td>
                            <td><Link className="b" to="/mk-leads" style={{ height: '32px', padding: '0 12px' }}>باز کردن</Link></td>
                          </tr>
                          <tr>
                            <th scope="row">۱۶:۰۰</th>
                            <td>اجاره خودرو پارسیان<span className="m s" style={{ display: 'block' }}>۵۵ سواری</span></td>
                            <td>هماهنگی جلسه ۹ دی</td>
                            <td><span className="g ">بررسی نیاز</span></td>
                            <td><Link className="b" to="/mk-leads" style={{ height: '32px', padding: '0 12px' }}>باز کردن</Link></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تا هدف دی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div>
                          <div className="sb"><span>آرمان ربیعی</span><span className="k">۱۲ از ۱۵ دستگاه</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '100%', background: 'var(--primary)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>میانگین تیم</span><span className="k">۸ دستگاه</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '67%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                      </div>
                      <p className="nt" style={{ marginTop: '16px' }}>
                        با ۳ دستگاه دیگر به هدف می‌رسید. از دستگاه بیست‌ویکم، پورسانت هر دستگاه ۱٫۵ برابر است.
                      </p>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پیش‌فاکتورهای رو به پایان</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>پخش نوین</span>
                            <span className="m s" style={{ display: 'block' }}>اعتبار تا ۱۲ دی</span>
                          </span>
                          ۸۲٬۱۷۰٬۰۰۰
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>ترابری سپهر</span>
                            <span className="m s" style={{ display: 'block' }}>اعتبار تا ۱۴ دی</span>
                          </span>
                          ۵۴٬۷۸۰٬۰۰۰
                        </div>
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
