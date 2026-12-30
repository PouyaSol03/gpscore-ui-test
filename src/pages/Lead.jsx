import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import LeadRecord from '../records/LeadRecord.jsx'
import withRecord from '../records/withRecord.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { nx: 0 },
  fields: { f0: "۱۲", f1: "کامیون و تریلی", f2: "FMC130", f3: "سالانه", f4: "می‌خواهند ورود و خروج از انبار اصفهان و قطع برق دستگاه را فوری بدانند" },
}

export default withRecord(Lead, LeadRecord, 'leads')

function Lead() {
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
                <div><h1>ترابری سپهر</h1><p className="m">سرنخ از معرفی مشتری، ثبت ۵ دی ۱۴۰۵</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/leads" aria-current="page">قیف فروش</Link>
                <Link to="/customers">مشتریان</Link>
                <Link to="/quotes">پیش‌فاکتورها</Link>
                <Link to="/orders">سفارش‌ها</Link>
                <Link to="/contracts">قراردادها</Link>
                <Link to="/campaigns">کمپین‌ها</Link>
              </nav>
              <nav className="stp" aria-label="مرحله‌ها">
                <Link className="cu" aria-current="step" to="/leads"><i>۱</i>سرنخ</Link>
                <Link className="" to="/quote"><i>۲</i>پیش‌فاکتور</Link>
                <Link className="" to="/order"><i>۳</i>پرداخت و تخصیص</Link>
                <Link className="" to="/installs"><i>۴</i>نوبت نصب</Link>
                <Link className="" to="/install-job"><i>۵</i>نصب و تست</Link>
                <Link className="" to="/activate"><i>۶</i>فعال‌سازی</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>نیاز مشتری</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g2">
                        <label className="fd">
                          <span>تعداد خودرو</span>
                          <input type="text" placeholder="" value={v.f0} onChange={v.f0_s} />
                        </label>
                        <label className="fd">
                          <span>نوع ناوگان</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="کامیون و تریلی">کامیون و تریلی</option>
                            <option value="وانت">وانت</option>
                            <option value="سواری">سواری</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>مدل پیشنهادی</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="FMC130">FMC130</option>
                            <option value="GT06N">GT06N</option>
                            <option value="A210">A210</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>اشتراک</span>
                          <select value={v.f3} onChange={v.f3_s}>
                            <option value="سالانه">سالانه</option>
                            <option value="شش‌ماهه">شش‌ماهه</option>
                            <option value="سه‌ماهه">سه‌ماهه</option>
                          </select>
                        </label>
                      </div>
                      <div style={{ marginTop: '16px' }}>
                        <label className="fd"><span>توضیح</span><textarea placeholder="" value={v.f4} onChange={v.f4_s} /></label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch">
                      <h2>فعالیت‌ها</h2>
                      <button className="b" style={{ height: '36px' }} data-mock="done">ثبت تماس</button>
                    </div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>تماس تلفنی، ۸ دقیقه</span>
                            <span className="m s" style={{ display: 'block' }}>
                              آرمان ربیعی: مدیر عملیات تصمیم‌گیر است، پیش‌فاکتور می‌خواهد
                            </span>
                          </span>
                          امروز ۱۰:۲۰
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>پیامک معرفی فرستاده شد</span>
                            <span className="m s" style={{ display: 'block' }}>تحویل شد</span>
                          </span>
                          ۵ دی، ۱۶:۰۵
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>سرنخ ثبت شد</span>
                            <span className="m s" style={{ display: 'block' }}>معرف: ترابری البرز</span>
                          </span>
                          ۵ دی، ۱۵:۴۸
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مسئول تماس</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>نام</dt>
                        <dd>مجید سپهری</dd>
                        <dt>سمت</dt>
                        <dd>مدیر عملیات</dd>
                        <dt>موبایل</dt>
                        <dd><bdi dir="ltr">۰۹۱۳···۷۱۲۰</bdi></dd>
                        <dt>شهر</dt>
                        <dd>اصفهان</dd>
                      </dl>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>قدم بعدی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      {v.nx_off && (
                        <div className="stk" style={{ gap: '12px' }}>
                            <p>ارسال پیش‌فاکتور تا ۸ دی</p>
                            <button className="b" onClick={v.nx_do}>انجام شد</button>
                          </div>
                      )}
                      {v.nx_on && (
                        <p className="nt v">انجام شد. قدم بعدی: پیگیری تأیید، ۱۰ دی</p>
                      )}
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px 18px' }}>
                      <Link className="b bp" to="/quote" style={{ width: '100%', height: '44px' }}>ساخت پیش‌فاکتور</Link>
                      <button className="b" style={{ width: '100%', marginTop: '8px', color: 'var(--danger)' }} data-mock="done">
                        ثبت شکست با دلیل
                      </button>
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
