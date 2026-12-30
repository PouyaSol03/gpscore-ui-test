import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarReseller from '../components/TopbarReseller.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-mk-home.css?inline'

const initial = {
  toggles: { t: 0, s: 0 },
  fields: { f0: "کاشی نقش جهان", f1: "0913 000 5502", f2: "شرکت", f3: "نیسان، فاقد پلاک", f4: "پایه، ۴۸۰٬۰۰۰", f5: "نصاب نمایندگی", f6: "352093081429308", f7: "0935 000 1204" },
}

export default function RsActivate() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="cust" panel="reseller" /></div>
          <div className="col">
            <TopbarReseller />
            <main className="body">
              <header className="sb wr">
                <div><h1>فروش و فعال‌سازی</h1><p className="m">۴۸ فعال‌سازی در دی</p></div>
                <div className="f wr" />
              </header>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مشتری و خودرو</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>نام مشتری</span>
                          <input type="text" placeholder="" value={v.f0} onChange={v.f0_s} />
                        </label>
                        <label className="fd">
                          <span>موبایل</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f1} onChange={v.f1_s} />
                        </label>
                        <label className="fd">
                          <span>نوع</span>
                          <select value={v.f2} onChange={v.f2_s}><option value="شرکت">شرکت</option><option value="شخص">شخص</option></select>
                        </label>
                        <label className="fd">
                          <span>پلاک یا نام خودرو</span>
                          <input type="text" placeholder="" value={v.f3} onChange={v.f3_s} />
                        </label>
                        <label className="fd">
                          <span>طرح</span>
                          <select value={v.f4} onChange={v.f4_s}>
                            <option value="پایه، ۴۸۰٬۰۰۰">پایه، ۴۸۰٬۰۰۰</option>
                            <option value="ناوگان، ۶۹۰٬۰۰۰">ناوگان، ۶۹۰٬۰۰۰</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>نصاب</span>
                          <select value={v.f5} onChange={v.f5_s}>
                            <option value="نصاب نمایندگی">نصاب نمایندگی</option>
                            <option value="درخواست از شرکت">درخواست از شرکت</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>دستگاه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g2">
                        <label className="fd">
                          <span>IMEI</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f6} onChange={v.f6_s} />
                        </label>
                        <label className="fd">
                          <span>سیم‌کارت</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f7} onChange={v.f7_s} />
                        </label>
                      </div>
                      <div style={{ marginTop: '16px' }}>
                        {v.t_off && (
                          <div className="sb wr">
                              <p className="m">سریال، سیم‌کارت و اولین پیام بررسی می‌شود.</p>
                              <button className="b" onClick={v.t_do}>بررسی دستگاه</button>
                            </div>
                        )}
                        {v.t_on && (
                          <div>
                              <div className="li">
                                <span className="x1">
                                  <span>سریال در موجودی شماست</span>
                                  <span className="m s" style={{ display: 'block' }}>امانی</span>
                                </span>
                                <span className="g v">درست</span>
                              </div>
                              <div className="li">
                                <span className="x1"><span>روی خودروی دیگری نیست</span></span>
                                <span className="g v">درست</span>
                              </div>
                              <div className="li">
                                <span className="x1">
                                  <span>اولین پیام</span>
                                  <span className="m s" style={{ display: 'block' }}>۱۱ ماهواره</span>
                                </span>
                                <span className="g v">رسید</span>
                              </div>
                            </div>
                        )}
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مبلغ</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>دستگاه FMC130</dt>
                        <dd>۳٬۲۰۰٬۰۰۰</dd>
                        <dt>نصب</dt>
                        <dd>۴۵۰٬۰۰۰</dd>
                        <dt>اشتراک سالانه</dt>
                        <dd>۴۸۰٬۰۰۰</dd>
                        <dt>مالیات ۱۰٪</dt>
                        <dd>۴۱۳٬۰۰۰</dd>
                      </dl>
                      <div className="sb" style={{ borderTop: '1.5px solid var(--ink)', marginTop: '14px', paddingTop: '12px' }}>
                        <span className="k">قابل پرداخت</span>
                        <span>
                          <span style={{ fontSize: '22px', fontWeight: 600 }}>۴٬۵۴۳٬۰۰۰</span>
                          {' '}
                          <span className="m s">تومان</span>
                        </span>
                      </div>
                      <div style={{ height: '12px' }} />
                      <dl className="kv"><dt>سهم شما از دستگاه</dt><dd>۳۸۴٬۰۰۰</dd><dt>سهم شما از اشتراک</dt><dd>۹۶٬۰۰۰</dd></dl>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <p className="nt o">فعال‌سازی پیش از پرداخت برای نمایندگی شما بسته است.</p>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>فرستادن لینک پرداخت</button>
                        )}
                        {v.s_on && (
                          <div className="stk">
                              <p className="nt v">لینک پیامک شد. با تأیید درگاه، دستگاه خودکار فعال می‌شود.</p>
                              <Link className="b" to="/reseller-cust">مشتریان من</Link>
                            </div>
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
