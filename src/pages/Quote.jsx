import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { QuoteRecord } from '../records/SalesRecords.jsx'
import withRecord from '../records/withRecord.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { ok: 0 },
  fields: { f0: "نقدی", f1: "روز فعال‌سازی" },
}

export default withRecord(Quote, QuoteRecord, 'quotes')

function Quote() {
  const v = useFrameState(initial)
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
                <div><h1>پیش‌فاکتور ۱۴۰۵-۳۴۰۲</h1><p className="m">ترابری سپهر، اعتبار تا ۱۴ دی ۱۴۰۵</p></div>
                <div className="f wr"><Link className="b" to="/quote">دریافت PDF</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/leads">قیف فروش</Link>
                <Link to="/customers">مشتریان</Link>
                <Link to="/quotes" aria-current="page">پیش‌فاکتورها</Link>
                <Link to="/orders">سفارش‌ها</Link>
                <Link to="/contracts">قراردادها</Link>
                <Link to="/campaigns">کمپین‌ها</Link>
              </nav>
              <nav className="stp" aria-label="مرحله‌ها">
                <Link className="dn" to="/leads"><i>✓</i>سرنخ</Link>
                <Link className="cu" aria-current="step" to="/quote"><i>۲</i>پیش‌فاکتور</Link>
                <Link className="" to="/order"><i>۳</i>پرداخت و تخصیص</Link>
                <Link className="" to="/installs"><i>۴</i>نوبت نصب</Link>
                <Link className="" to="/install-job"><i>۵</i>نصب و تست</Link>
                <Link className="" to="/activate"><i>۶</i>فعال‌سازی</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch">
                      <h2>اقلام</h2>
                      <button className="b" style={{ height: '36px' }} data-mock="done">افزودن قلم</button>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '620px' }}>
                        <thead>
                          <tr>
                            <th scope="col">شرح</th>
                            <th scope="col">تعداد</th>
                            <th scope="col">قیمت واحد</th>
                            <th scope="col">جمع، تومان</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">دستگاه FMC130<span className="m s" style={{ display: 'block' }}>انبار مرکزی، ۸۶ موجود</span></th>
                            <td>۱۲</td>
                            <td>۳٬۲۰۰٬۰۰۰</td>
                            <td>۳۸٬۴۰۰٬۰۰۰</td>
                          </tr>
                          <tr>
                            <th scope="row">نصب در محل مشتری<span className="m s" style={{ display: 'block' }}>اصفهان</span></th>
                            <td>۱۲</td>
                            <td>۴۵۰٬۰۰۰</td>
                            <td>۵٬۴۰۰٬۰۰۰</td>
                          </tr>
                          <tr>
                            <th scope="row">
                              اشتراک سالانه نرم‌افزار
                              <span className="m s" style={{ display: 'block' }}>از روز فعال‌سازی</span>
                            </th>
                            <td>۱۲</td>
                            <td>۴۸۰٬۰۰۰</td>
                            <td>۵٬۷۶۰٬۰۰۰</td>
                          </tr>
                          <tr>
                            <th scope="row">بسته سیم‌کارت سالانه<span className="m s" style={{ display: 'block' }}>ایرانسل</span></th>
                            <td>۱۲</td>
                            <td>۱۸۰٬۰۰۰</td>
                            <td>۲٬۱۶۰٬۰۰۰</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>شرایط</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g2">
                        <label className="fd">
                          <span>روش پرداخت</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="نقدی">نقدی</option>
                            <option value="دو قسط">دو قسط</option>
                            <option value="پس از نصب">پس از نصب</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>شروع اشتراک</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="روز فعال‌سازی">روز فعال‌سازی</option>
                            <option value="روز فروش">روز فروش</option>
                            <option value="اولین اتصال">اولین اتصال</option>
                          </select>
                        </label>
                      </div>
                      <p className="nt" style={{ marginTop: '16px' }}>
                        دستگاه، اشتراک و سیم‌کارت جدا قیمت خورده‌اند و جدا تمدید می‌شوند.
                      </p>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>جمع</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>جمع اقلام</dt>
                        <dd>۵۱٬۷۲۰٬۰۰۰</dd>
                        <dt>تخفیف دستگاه، ۵٪</dt>
                        <dd><bdi dir="ltr">−۱٬۹۲۰٬۰۰۰</bdi></dd>
                        <dt>مالیات ۱۰٪</dt>
                        <dd>۴٬۹۸۰٬۰۰۰</dd>
                      </dl>
                      <div className="sb" style={{ borderTop: '1.5px solid var(--ink)', marginTop: '14px', paddingTop: '12px' }}>
                        <span className="k">قابل پرداخت</span>
                        <span>
                          <span style={{ fontSize: '22px', fontWeight: 600 }}>۵۴٬۷۸۰٬۰۰۰</span>
                          {' '}
                          <span className="m s">تومان</span>
                        </span>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تأیید مشتری</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      {v.ok_off && (
                        <div className="stk">
                            <p className="m">لینک تأیید با پیامک فرستاده می‌شود</p>
                            <button className="b bp" onClick={v.ok_do}>ثبت تأیید مشتری</button>
                            <button className="b" data-mock="done">ارسال دوباره لینک</button>
                          </div>
                      )}
                      {v.ok_on && (
                        <div className="stk">
                            <p className="nt v">مجید سپهری تأیید کرد، امروز ۱۱:۳۲</p>
                            <Link className="b bp" to="/new-contract">ساخت قرارداد</Link>
                            <Link className="b" to="/order">ساخت سفارش</Link>
                          </div>
                      )}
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
