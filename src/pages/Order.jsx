import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { OrderRecord } from '../records/SalesRecords.jsx'
import withRecord from '../records/withRecord.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { py: 0 },
}

export default withRecord(Order, OrderRecord, 'orders')

function Order() {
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
                <div><h1>سفارش ۱۴۰۵-۱۱۸۷</h1><p className="m">ترابری سپهر، ۱۲ دستگاه FMC130</p></div>
                <div className="f wr"><Link className="b" to="/sale-issue">حواله فروش</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/leads">قیف فروش</Link>
                <Link to="/customers">مشتریان</Link>
                <Link to="/quotes">پیش‌فاکتورها</Link>
                <Link to="/orders" aria-current="page">سفارش‌ها</Link>
                <Link to="/contracts">قراردادها</Link>
                <Link to="/campaigns">کمپین‌ها</Link>
              </nav>
              <nav className="stp" aria-label="مرحله‌ها">
                <Link className="dn" to="/leads"><i>✓</i>سرنخ</Link>
                <Link className="dn" to="/quote"><i>✓</i>پیش‌فاکتور</Link>
                <Link className="cu" aria-current="step" to="/order"><i>۳</i>پرداخت و تخصیص</Link>
                <Link className="" to="/installs"><i>۴</i>نوبت نصب</Link>
                <Link className="" to="/install-job"><i>۵</i>نصب و تست</Link>
                <Link className="" to="/activate"><i>۶</i>فعال‌سازی</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پرداخت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      {v.py_off && (
                        <div className="stk" style={{ gap: '14px' }}>
                            <div className="sb">
                              <span>واریز بانکی ۵۴٬۷۸۰٬۰۰۰ تومان، شناسه ۸۸۲۱۴</span>
                              <span className="g o">در انتظار تأیید مالی</span>
                            </div>
                            <p className="m">تا تأیید پرداخت، دستگاهی تخصیص نمی‌یابد و اشتراک شروع نمی‌شود.</p>
                            <div><button className="b bp" onClick={v.py_do}>تأیید پرداخت</button></div>
                          </div>
                      )}
                      {v.py_on && (
                        <p className="nt v">پرداخت تأیید شد. تخصیص کالا باز است.</p>
                      )}
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch">
                      <h2>تخصیص از انبار مرکزی</h2>
                      <button className="b" style={{ height: '36px' }} data-mock="done">اسکن سریال</button>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '600px' }}>
                        <thead>
                          <tr><th scope="col">IMEI</th><th scope="col">مدل</th><th scope="col">سیم‌کارت</th><th scope="col">وضعیت</th></tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row"><span className="id">352093081431502</span></th>
                            <td>FMC130</td>
                            <td><bdi dir="ltr">۰۹۳۵···۱۱۸۰</bdi></td>
                            <td><span className="g v">رزرو شد</span></td>
                          </tr>
                          <tr>
                            <th scope="row"><span className="id">352093081431510</span></th>
                            <td>FMC130</td>
                            <td><bdi dir="ltr">۰۹۳۵···۱۱۸۱</bdi></td>
                            <td><span className="g v">رزرو شد</span></td>
                          </tr>
                          <tr>
                            <th scope="row"><span className="id">352093081431528</span></th>
                            <td>FMC130</td>
                            <td><bdi dir="ltr">۰۹۳۵···۱۱۸۲</bdi></td>
                            <td><span className="g v">رزرو شد</span></td>
                          </tr>
                          <tr>
                            <th scope="row"><span className="id">352093081431536</span></th>
                            <td>FMC130</td>
                            <td>—</td>
                            <td><span className="g o">منتظر سیم‌کارت</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p className="m" style={{ padding: '12px 20px' }}>۴ از ۱۲ دستگاه اسکن شده</p>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>خلاصه سفارش</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>مشتری</dt>
                        <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/customer">ترابری سپهر</Link></dd>
                        <dt>مبلغ</dt>
                        <dd>۵۴٬۷۸۰٬۰۰۰ تومان</dd>
                        <dt>فروشنده</dt>
                        <dd>آرمان ربیعی</dd>
                        <dt>فاکتور</dt>
                        <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/invoice">۱۴۰۵-۲۲۶۰</Link></dd>
                        <dt>قرارداد</dt>
                        <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/contract">سالانه، نسخه ۲</Link></dd>
                      </dl>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>قدم بعدی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="m" style={{ marginBottom: '12px' }}>پس از تخصیص، زمان نصب با مشتری هماهنگ می‌شود</p>
                      {v.py_on && (
                        <Link className="b bp" to="/installs" style={{ width: '100%', height: '44px' }}>زمان‌بندی نصب</Link>
                      )}
                      {v.py_off && (
                        <button className="b bp" disabled={true} style={{ width: '100%', height: '44px' }}>پس از تأیید پرداخت</button>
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
