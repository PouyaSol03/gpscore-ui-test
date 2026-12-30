import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { act } from '../mock/store.js'
import { useNavigate } from 'react-router-dom'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { ts: 0 },
  fields: { f0: "اشتراک منقضی", f1: "بیش از ۳۰ روز", f2: "همه", f3: "اشتراک ردیاب شما پایان یافته است. تا ۱۵ دی با کد BACK-10 ده درصد کمتر تمدید کنید: {لینک} لغو: ۱۱", f4: "BACK-10", f5: "۹ دی ۱۴۰۵", f6: "۱۰:۰۰" },
  checks: { c0: true, c1: true },
}

export default function NewCampaign() {
  const v = useFrameState(initial)
  const navigate = useNavigate()
  const schedule = async (e) => {
    e.preventDefault()
    if (await act('edit', { kind: 'campaigns', id: 'c4', patch: { status: 'زمان‌بندی شد', statusTone: 'u', tab: 1, message: v.f3, code: v.f4, sendAt: `${v.f5}، ${v.f6}` } }, 'کمپین زمان‌بندی شد')) navigate('/campaigns')
  }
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
                <div><h1>برگشت مشتریان منقضی</h1><p className="m">پیش‌نویس کمپین پیامکی</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/leads">قیف فروش</Link>
                <Link to="/customers">مشتریان</Link>
                <Link to="/quotes">پیش‌فاکتورها</Link>
                <Link to="/orders">سفارش‌ها</Link>
                <Link to="/contracts">قراردادها</Link>
                <Link to="/campaigns" aria-current="page">کمپین‌ها</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مخاطب</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>گروه</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="اشتراک منقضی">اشتراک منقضی</option>
                            <option value="تمدید تا ۳۰ روز">تمدید تا ۳۰ روز</option>
                            <option value="سرنخ‌های سرد">سرنخ‌های سرد</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>منقضی از</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="بیش از ۳۰ روز">بیش از ۳۰ روز</option>
                            <option value="بیش از ۹۰ روز">بیش از ۹۰ روز</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>شهر</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="همه">همه</option>
                            <option value="تهران">تهران</option>
                            <option value="اصفهان">اصفهان</option>
                          </select>
                        </label>
                      </div>
                      <div style={{ marginTop: '16px' }}>
                        <div>
                          <div className="li"><span className="x1"><span>مشتری منقضی</span></span>۲۱۲</div>
                          <div className="li">
                            <span className="x1"><span>بدون رضایت پیامک تبلیغاتی، حذف می‌شود</span></span>
                            <bdi dir="ltr">−۷۴</bdi>
                          </div>
                          <div className="li"><span className="x1"><span>دریافت‌کننده</span></span>۱۳۸</div>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پیام</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>متن</span>
                          <textarea placeholder="" value={v.f3} onChange={v.f3_s} />
                          <span className="m s">۲ پیامک برای هر نفر</span>
                        </label>
                        <div className="g3">
                          <label className="fd">
                            <span>کد تخفیف</span>
                            <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f4} onChange={v.f4_s} />
                          </label>
                          <label className="fd">
                            <span>روز ارسال</span>
                            <input type="text" placeholder="" value={v.f5} onChange={v.f5_s} />
                          </label>
                          <label className="fd">
                            <span>ساعت</span>
                            <input type="text" placeholder="" value={v.f6} onChange={v.f6_s} />
                            <span className="m s">بین ۸ تا ۲۱</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>هزینه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv"><dt>۱۳۸ نفر × ۲ پیامک</dt><dd>۲۷۶</dd><dt>هر پیامک</dt><dd>۱۹۰</dd></dl>
                      <div className="sb" style={{ borderTop: '1.5px solid var(--ink)', marginTop: '14px', paddingTop: '12px' }}>
                        <span className="k">جمع</span>
                        <span>
                          <span style={{ fontSize: '22px', fontWeight: 600 }}>۵۲٬۴۴۰</span>
                          {' '}
                          <span className="m s">تومان</span>
                        </span>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>نتیجه را چطور بسنجیم</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk">
                        <label className="ckl">
                          <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                          <span>تمدید با کد BACK-10</span>
                        </label>
                        <label className="ckl"><input type="checkbox" checked={v.c1} onChange={v.c1_t} /><span>بازشدن لینک</span></label>
                      </div>
                      <p className="m s" style={{ marginTop: '10px' }}>تا ۳۰ روز پس از ارسال حساب می‌شود.</p>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پیش از ارسال</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      {v.ts_off && (
                        <div className="stk">
                            <p className="m">پیام آزمایشی به موبایل خودتان</p>
                            <button className="b" onClick={v.ts_do} style={{ width: '100%', height: '44px' }}>ارسال آزمایشی</button>
                            <button className="b bp" disabled={true} style={{ width: '100%', height: '44px' }}>پس از ارسال آزمایشی</button>
                          </div>
                      )}
                      {v.ts_on && (
                        <div className="stk">
                            <p className="nt v">پیام آزمایشی رسید</p>
                            <Link className="b bp" to="/campaigns" onClick={schedule} style={{ width: '100%', height: '44px' }}>زمان‌بندی کمپین</Link>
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
