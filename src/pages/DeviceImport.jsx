import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { i: 0 },
}

export default function DeviceImport() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="devices" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>ورود گروهی دستگاه</h1><p className="m">فایل اکسل با ستون‌های IMEI، سریال و مدل</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/sims">سیم‌کارت‌ها</Link>
                <Link to="/device-import" aria-current="page">ورود گروهی دستگاه</Link>
                <Link to="/device-swap">تعویض دستگاه</Link>
                <Link to="/sensors">انواع سنسور</Link>
                <Link to="/sensor-calib">کالیبراسیون</Link>
                <Link to="/model-profile">پیکربندی مدل</Link>
              </nav>
              <nav className="stp" aria-label="مرحله‌ها">
                <span className="e dn"><i>✓</i>بارگذاری فایل</span>
                <span className="e dn"><i>✓</i>تطبیق ستون‌ها</span>
                <span className="e cu"><i>۳</i>بررسی خطا</span>
                <span className="e"><i>۴</i>ثبت در انبار</span>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>ردیف‌های نیازمند اصلاح</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '640px' }}>
                        <thead>
                          <tr>
                            <th scope="col">ردیف</th>
                            <th scope="col">IMEI</th>
                            <th scope="col">مدل</th>
                            <th scope="col">مشکل</th>
                            <th scope="col" />
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">۱۷</th>
                            <td><span className="id">35209308143150</span></td>
                            <td>FMC130</td>
                            <td><span className="g x">۱۴ رقم، باید ۱۵ باشد</span></td>
                            <td><button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="done">اصلاح</button></td>
                          </tr>
                          <tr>
                            <th scope="row">۴۲</th>
                            <td><span className="id">352093081429175</span></td>
                            <td>FMC130</td>
                            <td><span className="g x">از قبل روی خودرو نصب است</span></td>
                            <td><button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">حذف ردیف</button></td>
                          </tr>
                          <tr>
                            <th scope="row">۸۸</th>
                            <td><span className="id">359000001209100</span></td>
                            <td>GT-6N</td>
                            <td><span className="g o">مدل ناشناس، شاید GT06N</span></td>
                            <td><button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="done">پذیرش GT06N</button></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>shipment-0710.xlsx</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>کل ردیف</dt>
                        <dd>۱۲۰</dd>
                        <dt>سالم</dt>
                        <dd><span className="g v">۱۱۷</span></dd>
                        <dt>نیازمند اصلاح</dt>
                        <dd><span className="g x">۳</span></dd>
                        <dt>تأمین‌کننده</dt>
                        <dd>پارس تراشه</dd>
                        <dt>انبار مقصد</dt>
                        <dd>انبار مرکزی</dd>
                      </dl>
                      <div className="stk" style={{ marginTop: '16px' }}>
                        {v.i_off && (
                          <><button className="b bp" onClick={v.i_do}>ثبت ۱۱۷ ردیف سالم</button><button className="b" data-mock="export">دریافت فایل خطاها</button></>
                        )}
                        {v.i_on && (
                          <><p className="nt v">۱۱۷ دستگاه به انبار مرکزی اضافه شد</p><Link className="b bp" to="/inventory">دیدن در انبار</Link></>
                        )}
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
