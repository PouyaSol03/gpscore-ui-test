import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { InstallRecord } from '../records/SalesRecords.jsx'
import withRecord from '../records/withRecord.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { dl: 0 },
  checks: { c0: true, c1: true, c2: true, c3: true, c4: false, c5: false },
}

export default withRecord(InstallJob, InstallRecord, 'installs')

function InstallJob() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="install" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>مأموریت ۲۲۱۸</h1><p className="m">ترابری سپهر، سه‌شنبه ۸ دی، ۰۸:۳۰</p></div>
                <div className="f wr"><Link className="b" to="/installer">نمای نصاب</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/installs" aria-current="page">تقویم نصب</Link>
                <Link to="/repairs">تعمیرات</Link>
              </nav>
              <nav className="stp" aria-label="مرحله‌ها">
                <Link className="dn" to="/leads"><i>✓</i>سرنخ</Link>
                <Link className="dn" to="/quote"><i>✓</i>پیش‌فاکتور</Link>
                <Link className="dn" to="/order"><i>✓</i>پرداخت و تخصیص</Link>
                <Link className="dn" to="/installs"><i>✓</i>نوبت نصب</Link>
                <Link className="cu" aria-current="step" to="/install-job"><i>۵</i>نصب و تست</Link>
                <Link className="" to="/activate"><i>۶</i>فعال‌سازی</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>خودروها و تست</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '780px' }}>
                        <thead>
                          <tr>
                            <th scope="col">خودرو</th>
                            <th scope="col">IMEI</th>
                            <th scope="col">پیام زنده</th>
                            <th scope="col">GPS</th>
                            <th scope="col">ورودی‌ها</th>
                            <th scope="col">نتیجه</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row"><Plate serial="IR13-214A46" width={130} style={{ flex: 'none' }} /></th>
                            <td><span className="id">352093081431502</span></td>
                            <td><span className="g v">۸ ثانیه پیش</span></td>
                            <td>۱۱ ماهواره</td>
                            <td>سوییچ، برق</td>
                            <td><span className="g v">آماده</span></td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR13-215A46" width={130} style={{ flex: 'none' }} /></th>
                            <td><span className="id">352093081431510</span></td>
                            <td><span className="g v">۵ ثانیه پیش</span></td>
                            <td>۹ ماهواره</td>
                            <td>سوییچ، برق</td>
                            <td><span className="g v">آماده</span></td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR13-318A52" width={130} style={{ flex: 'none' }} /></th>
                            <td><span className="id">352093081431528</span></td>
                            <td><span className="g o">منتظر پیام</span></td>
                            <td>—</td>
                            <td>—</td>
                            <td><span className="g o">در حال نصب</span></td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR13-402A52" width={130} style={{ flex: 'none' }} /></th>
                            <td>—</td>
                            <td>—</td>
                            <td>—</td>
                            <td>—</td>
                            <td><span className="g ">شروع نشده</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>چک‌لیست هر خودرو</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g2">
                        <label className="ckl">
                          <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                          <span>پلاک با خودرو یکی است</span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c1} onChange={v.c1_t} />
                          <span>سریال دستگاه و سیم‌کارت ثبت شد</span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c2} onChange={v.c2_t} />
                          <span>برق و اتصال‌ها سالم است</span>
                        </label>
                        <label className="ckl"><input type="checkbox" checked={v.c3} onChange={v.c3_t} /><span>داده معتبر رسید</span></label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c4} onChange={v.c4_t} />
                          <span>ورودی‌ها آزمایش شد</span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c5} onChange={v.c5_t} />
                          <span>آموزش اولیه به راننده داده شد</span>
                        </label>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مأموریت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>نصاب</dt>
                        <dd>کیان فرهادی</dd>
                        <dt>نشانی</dt>
                        <dd>اصفهان، شهرک صنعتی جی</dd>
                        <dt>تماس</dt>
                        <dd>مجید سپهری</dd>
                        <dt>دسترسی نصاب</dt>
                        <dd>فقط ۸ و ۹ دی</dd>
                      </dl>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>محل نصب</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="nt o">این توضیح فقط برای نصاب و مدیر عملیات دیده می‌شود.</p>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تحویل</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      {v.dl_off && (
                        <div className="stk">
                            <p className="m">کد تحویل برای مشتری پیامک می‌شود</p>
                            <button className="b bp" onClick={v.dl_do}>ارسال کد تحویل</button>
                          </div>
                      )}
                      {v.dl_on && (
                        <div className="stk">
                            <p className="nt v">مشتری با کد تأیید کرد</p>
                            <Link className="b bp" to="/activate">فعال‌سازی</Link>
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
