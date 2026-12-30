import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarMarketer from '../components/TopbarMarketer.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-mk-home.css?inline'

const initial = {
  toggles: { b: 0 },
  fields: { f0: "آرمان ربیعی", f1: "0912 000 4471", f2: "تهران و اصفهان", f3: "فارسی", f4: "" },
  checks: { c0: true, c1: true, c2: true },
}

export default function MkProfile() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="me" panel="marketer" /></div>
          <div className="col">
            <TopbarMarketer />
            <main className="body">
              <header className="sb wr">
                <div><h1>پروفایل و قرارداد</h1><p className="m">آرمان ربیعی، بازاریاب از فروردین ۱۴۰۴</p></div>
                <div className="f wr" />
              </header>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مشخصات</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g2">
                        <label className="fd"><span>نام</span><input type="text" placeholder="" value={v.f0} onChange={v.f0_s} /></label>
                        <label className="fd">
                          <span>موبایل</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f1} onChange={v.f1_s} />
                        </label>
                        <label className="fd">
                          <span>شهر فعالیت</span>
                          <input type="text" placeholder="" value={v.f2} onChange={v.f2_s} />
                        </label>
                        <label className="fd">
                          <span>زبان پیام‌ها</span>
                          <select value={v.f3} onChange={v.f3_s}>
                            <option value="فارسی">فارسی</option>
                            <option value="English">English</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>قرارداد همکاری</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>شماره</dt>
                        <dd>۱۴۰۵-M04</dd>
                        <dt>دوره</dt>
                        <dd>۱ فروردین تا ۲۹ اسفند ۱۴۰۵</dd>
                        <dt>مدیر</dt>
                        <dd>سمیرا کاظمی</dd>
                        <dt>پیش از پایان</dt>
                        <dd>خبر در ۳۰ روز مانده</dd>
                      </dl>
                      <div style={{ height: '14px' }} />
                      <div style={{ overflowX: 'auto' }}>
                        <table className="t">
                          <thead><tr><th scope="col">رویداد</th><th scope="col">نرخ</th></tr></thead>
                          <tbody>
                            <tr><th scope="row">فروش هر دستگاه</th><td>۱۲۰٬۰۰۰ تومان</td></tr>
                            <tr><th scope="row">اولین اشتراک</th><td>۱۰٪</td></tr>
                            <tr><th scope="row">تمدید تا ۲ سال</th><td>۳٪</td></tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مدارک</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li"><span className="x1"><span>کارت ملی</span></span><span className="g v">تأیید شد</span></div>
                        <div className="li">
                          <span className="x1">
                            <span>قرارداد امضاشده</span>
                            <span className="m s" style={{ display: 'block' }}>۱ فروردین</span>
                          </span>
                          <span className="g v">تأیید شد</span>
                        </div>
                        <div className="li">
                          <span className="x1"><span>گواهی ارزش افزوده</span></span>
                          <span className="g o">لازم نیست</span>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>حساب بانکی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <dl className="kv"><dt>شبا</dt><dd>پایان ۴۴۱۷</dd><dt>بانک</dt><dd>ملت</dd></dl>
                        {v.b_off && (
                          <button className="b" onClick={v.b_do} style={{ width: '100%' }}>تغییر حساب</button>
                        )}
                        {v.b_on && (
                          <><p className="nt">{"کد تأیید به "}<bdi dir="ltr">۰۹۱۲···۴۴۷۱</bdi>{" فرستاده شد."}</p><label className="fd">
                              <span>کد ۶ رقمی</span>
                              <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f4} onChange={v.f4_s} />
                            </label><Link className="b bp" to="/mk-profile" style={{ width: '100%', height: '44px' }}>ادامه</Link></>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>دیده نمی‌شود</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li"><span className="x1"><span>موقعیت و مسیر خودرو مشتری</span></span></div>
                        <div className="li"><span className="x1"><span>مانده و پرداخت مشتری دیگر</span></span></div>
                        <div className="li"><span className="x1"><span>سرنخ همکاران</span></span></div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>خبرها</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk">
                        <label className="ckl">
                          <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                          <span>سرنخ تازه از سایت</span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c1} onChange={v.c1_t} />
                          <span>پیش‌فاکتور رو به پایان</span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c2} onChange={v.c2_t} />
                          <span>تأیید یا برگشت پورسانت</span>
                        </label>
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
