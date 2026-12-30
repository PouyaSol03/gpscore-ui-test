import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

export default function Campaign() {
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="crm" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>نمایشگاه حمل‌ونقل اصفهان</h1><p className="m">۱۸ تا ۲۱ آذر ۱۴۰۵، مسئول: آرمان ربیعی</p></div>
                <div className="f wr">
                  <Link className="b" to="/new-campaign">تکرار کمپین</Link>
                  <Link className="b bp" to="/campaign">خروجی نتیجه</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/leads">قیف فروش</Link>
                <Link to="/customers">مشتریان</Link>
                <Link to="/quotes">پیش‌فاکتورها</Link>
                <Link to="/orders">سفارش‌ها</Link>
                <Link to="/contracts">قراردادها</Link>
                <Link to="/campaigns" aria-current="page">کمپین‌ها</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">هزینه</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۴۸
                  </span>
                  <span className="m s">میلیون تومان</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">سرنخ</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۶۴
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">فروش</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۹
                  </span>
                  <span className="m s">مشتری</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">هزینه هر فروش</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۵٫۳
                  </span>
                  <span className="m s">میلیون تومان</span>
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>از سرنخ تا فروش</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div>
                          <div className="sb"><span>سرنخ</span><span className="k">۶۴</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '100%', background: 'var(--primary)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>تماس موفق</span><span className="k">۴۱</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '64%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>پیش‌فاکتور</span><span className="k">۱۷</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '27%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>فروش</span><span className="k">۹</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '14%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch">
                      <h2>سرنخ‌های باز</h2>
                      <Link className="b" to="/leads" style={{ height: '32px', padding: '0 12px' }}>همه سرنخ‌ها</Link>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '640px' }}>
                        <thead>
                          <tr>
                            <th scope="col">مشتری</th>
                            <th scope="col">خودرو</th>
                            <th scope="col">مرحله</th>
                            <th scope="col">مسئول</th>
                            <th scope="col">قدم بعدی</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">پخش نوین</th>
                            <td>۱۸</td>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/quote">پیش‌فاکتور</Link></td>
                            <td>لیلا صابری</td>
                            <td><span className="g o">امضای قرارداد</span></td>
                          </tr>
                          <tr>
                            <th scope="row">آموزشگاه رانندگی مهر</th>
                            <td>۸</td>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/leads">سرنخ</Link></td>
                            <td>آرمان ربیعی</td>
                            <td><span className="g x">بدون پیگیری</span></td>
                          </tr>
                          <tr>
                            <th scope="row">سرویس مدارس آفتاب</th>
                            <td>۲۶</td>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/leads">بررسی نیاز</Link></td>
                            <td>آرمان ربیعی</td>
                            <td><span className="g o">۲ روز دیر</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>هزینه‌ها</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>غرفه</dt>
                        <dd>۳۰٬۰۰۰٬۰۰۰</dd>
                        <dt>چاپ و هدیه</dt>
                        <dd>۱۱٬۰۰۰٬۰۰۰</dd>
                        <dt>سفر دو نفر</dt>
                        <dd>۷٬۰۰۰٬۰۰۰</dd>
                      </dl>
                      <div className="sb" style={{ borderTop: '1.5px solid var(--ink)', marginTop: '14px', paddingTop: '12px' }}>
                        <span className="k">جمع</span>
                        <span>
                          <span style={{ fontSize: '22px', fontWeight: 600 }}>۴۸٬۰۰۰٬۰۰۰</span>
                          {' '}
                          <span className="m s">تومان</span>
                        </span>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>فروش به نام چه کسی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li"><span className="x1"><span>آرمان ربیعی</span></span>۵ مشتری</div>
                        <div className="li"><span className="x1"><span>لیلا صابری</span></span>۴ مشتری</div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px 18px' }}>
                      <p className="m" style={{ marginBottom: '12px' }}>پورسانت این فروش‌ها طبق فرمول بازاریاب حساب شده است.</p>
                      <Link className="b" to="/marketers" style={{ width: '100%' }}>عملکرد بازاریابان</Link>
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
