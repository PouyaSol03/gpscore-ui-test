import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import { InvoiceRecord } from '../records/SalesRecords.jsx'
import withRecord from '../records/withRecord.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

export default withRecord(Invoice, InvoiceRecord, 'invoices')

function Invoice() {
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="fin" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>فاکتور ۱۴۰۵-۲۲۶۰</h1><p className="m">تاریخ ۷ دی ۱۴۰۵، همه مبلغ‌ها به تومان</p></div>
                <div className="f wr">
                  <Link className="b" to="/invoice">چاپ</Link>
                  <Link className="b bp" to="/invoice">دریافت PDF</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/invoices" aria-current="page">فاکتورها</Link>
                <Link to="/payments">پرداخت‌ها</Link>
                <Link to="/credit">اعتبار</Link>
                <Link to="/tax-settings">مالیات</Link>
                <Link to="/settle">کمیسیون و تسویه</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ padding: '28px 32px' }}>
                    <div className="sb" style={{ alignItems: 'flex-start', marginBottom: '24px' }}>
                      <div>
                        <span className="k" style={{ fontSize: '18px' }}>اکسیر ارتباط</span>
                        <p className="m">فروشنده، شناسه ملی [شناسه ملی شرکت]</p>
                      </div>
                      <div style={{ textAlign: 'end' }}>
                        <span className="k">ترابری سپهر</span>
                        <p className="m">اصفهان، شهرک صنعتی جی</p>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t">
                        <thead>
                          <tr>
                            <th scope="col">شرح</th>
                            <th scope="col">تعداد</th>
                            <th scope="col">قیمت واحد</th>
                            <th scope="col">تخفیف</th>
                            <th scope="col">جمع</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr><th scope="row">دستگاه FMC130</th><td>۱۲</td><td>۳٬۲۰۰٬۰۰۰</td><td>۱٬۹۲۰٬۰۰۰</td><td>۳۶٬۴۸۰٬۰۰۰</td></tr>
                          <tr><th scope="row">نصب در محل</th><td>۱۲</td><td>۴۵۰٬۰۰۰</td><td>۰</td><td>۵٬۴۰۰٬۰۰۰</td></tr>
                          <tr><th scope="row">اشتراک سالانه</th><td>۱۲</td><td>۴۸۰٬۰۰۰</td><td>۰</td><td>۵٬۷۶۰٬۰۰۰</td></tr>
                          <tr><th scope="row">بسته سیم‌کارت سالانه</th><td>۱۲</td><td>۱۸۰٬۰۰۰</td><td>۰</td><td>۲٬۱۶۰٬۰۰۰</td></tr>
                        </tbody>
                      </table>
                    </div>
                    <div style={{ maxWidth: '320px', marginInlineStart: 'auto', marginTop: '16px' }}>
                      <dl className="kv"><dt>جمع</dt><dd>۴۹٬۸۰۰٬۰۰۰</dd><dt>مالیات ۱۰٪</dt><dd>۴٬۹۸۰٬۰۰۰</dd></dl>
                      <div className="sb" style={{ borderTop: '1.5px solid var(--ink)', marginTop: '14px', paddingTop: '12px' }}>
                        <span className="k">جمع کل</span>
                        <span>
                          <span style={{ fontSize: '22px', fontWeight: 600 }}>۵۴٬۷۸۰٬۰۰۰</span>
                          {' '}
                          <span className="m s">تومان</span>
                        </span>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پرداخت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>وضعیت</dt>
                        <dd><span className="g v">پرداخت‌شده</span></dd>
                        <dt>روش</dt>
                        <dd>واریز بانکی</dd>
                        <dt>شناسه</dt>
                        <dd><span className="id">88214</span></dd>
                        <dt>تأیید</dt>
                        <dd>فرزاد مالکی، ۷ دی</dd>
                      </dl>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>سندهای وابسته</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <Link className="li" to="/order"><span className="x1"><span>سفارش ۱۴۰۵-۱۱۸۷</span></span></Link>
                        <Link className="li" to="/activate"><span className="x1"><span>فعال‌سازی ۱۲ اشتراک</span></span></Link>
                        <Link className="li" to="/payments"><span className="x1"><span>درخواست استرداد</span></span></Link>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>اصلاح</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="m">فاکتور صادرشده پاک نمی‌شود. برای تغییر، سند اصلاحی صادر کنید.</p>
                      <button className="b" style={{ width: '100%', marginTop: '12px' }} data-mock="done">صدور سند اصلاحی</button>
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
