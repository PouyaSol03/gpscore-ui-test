import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { act } from '../mock/store.js'
import { useNavigate } from 'react-router-dom'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { p: [3,0] },
  toggles: { t: 0 },
  fields: { f0: "خروج شبانه از انبار", f1: "گروه انبار کرج، ۱۴ خودرو", f2: "خروج از محدوده", f3: "انبار کرج", f4: "۶۰ ثانیه", f5: "۲۰:۰۰ تا ۰۶:۰۰", f6: "مدیر ناوگان", f7: "حداکثر هر ۳۰ دقیقه یک بار", f8: "۳۰ دقیقه", f9: "مدیر شیفت" },
  checks: { c0: true, c1: true, c2: true, c3: false },
}

export default function NewRule() {
  const v = useFrameState(initial)
  const navigate = useNavigate()
  const save = (on) => async (e) => {
    e.preventDefault()
    const made = await act('add', { kind: 'rules', record: { name: v.f0.trim(), level: ['مهم', 'بحرانی', 'اطلاع‌رسانی'].find((_, i) => v[`p_w${i}`]), scope: v.f1.split('،')[0], condition: `${v.f2}، ${v.f4}`, hours: v.f5, to: v.f6, repeat: v.f7, count: '۰', falseRate: '—', on } })
    if (made) navigate('/alert-rules')
  }
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="alerts" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>قانون هشدار تازه</h1><p className="m">پیش از روشن‌شدن، روی ۳۰ روز گذشته آزمایش می‌شود</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/alerts">هشدارهای باز</Link>
                <Link to="/alert-rules" aria-current="page">قوانین هشدار</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>چه وقت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g2">
                        <label className="fd"><span>عنوان</span><input type="text" placeholder="" value={v.f0} onChange={v.f0_s} /></label>
                        <label className="fd">
                          <span>شامل</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="گروه انبار کرج، ۱۴ خودرو">گروه انبار کرج، ۱۴ خودرو</option>
                            <option value="همه خودروها">همه خودروها</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>شرط</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="خروج از محدوده">خروج از محدوده</option>
                            <option value="سرعت">سرعت</option>
                            <option value="قطع برق">قطع برق</option>
                            <option value="افت سوخت">افت سوخت</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>محدوده</span>
                          <select value={v.f3} onChange={v.f3_s}>
                            <option value="انبار کرج">انبار کرج</option>
                            <option value="انبار ستاری">انبار ستاری</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>تأیید شرط پس از</span>
                          <input type="text" placeholder="" value={v.f4} onChange={v.f4_s} />
                          <span className="m s">جلوی هشدار لحظه‌ای را می‌گیرد</span>
                        </label>
                        <label className="fd">
                          <span>ساعت فعال</span>
                          <input type="text" placeholder="" value={v.f5} onChange={v.f5_s} />
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>چه کسی و چگونه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div style={{ marginBottom: '16px' }}>
                        <div className="sgm" role="group">
                          <button onClick={v.p_0} aria-pressed={v.p_a0}>مهم</button>
                          <button onClick={v.p_1} aria-pressed={v.p_a1}>بحرانی</button>
                          <button onClick={v.p_2} aria-pressed={v.p_a2}>اطلاع‌رسانی</button>
                        </div>
                      </div>
                      <div className="g2">
                        <label className="ckl"><input type="checkbox" checked={v.c0} onChange={v.c0_t} /><span>اعلان در پنل</span></label>
                        <label className="ckl"><input type="checkbox" checked={v.c1} onChange={v.c1_t} /><span>پوش</span></label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c2} onChange={v.c2_t} />
                          <span>پیامک<span className="m s" style={{ display: 'block' }}>هر پیامک ۱۹۰ تومان</span></span>
                        </label>
                        <label className="ckl"><input type="checkbox" checked={v.c3} onChange={v.c3_t} /><span>وب‌هوک</span></label>
                      </div>
                      <div className="g2" style={{ marginTop: '16px' }}>
                        <label className="fd">
                          <span>دریافت‌کننده</span>
                          <select value={v.f6} onChange={v.f6_s}>
                            <option value="مدیر ناوگان">مدیر ناوگان</option>
                            <option value="مرکز کنترل">مرکز کنترل</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>تکرار</span>
                          <select value={v.f7} onChange={v.f7_s}>
                            <option value="حداکثر هر ۳۰ دقیقه یک بار">حداکثر هر ۳۰ دقیقه یک بار</option>
                            <option value="بدون محدودیت">بدون محدودیت</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>اگر رسیدگی نشد</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g2">
                        <label className="fd"><span>پس از</span><input type="text" placeholder="" value={v.f8} onChange={v.f8_s} /></label>
                        <label className="fd">
                          <span>ارجاع به</span>
                          <select value={v.f9} onChange={v.f9_s}>
                            <option value="مدیر شیفت">مدیر شیفت</option>
                            <option value="مدیر عملیات">مدیر عملیات</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>آزمایش روی ۳۰ روز گذشته</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      {v.t_off && (
                        <><p className="m" style={{ marginBottom: '12px' }}>پیش از روشن‌کردن ببینید چند بار خبر می‌داد.</p><button className="b" onClick={v.t_do} style={{ width: '100%', height: '44px' }}>آزمایش</button></>
                      )}
                      {v.t_on && (
                        <div className="stk">
                            <dl className="kv">
                              <dt>هشدار</dt>
                              <dd>۹ بار</dd>
                              <dt>خودروها</dt>
                              <dd>۴</dd>
                              <dt>پیامک</dt>
                              <dd>۹، ۱٬۷۱۰ تومان</dd>
                            </dl>
                            <p className="nt">۲ مورد زیر ۹۰ ثانیه بود و شاید لغزش GPS باشد.</p>
                          </div>
                      )}
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px 18px' }}>
                      <Link className="b bp" to="/alert-rules" onClick={save(true)} style={{ width: '100%', height: '44px' }}>ذخیره و روشن‌کردن</Link>
                      <Link className="b" to="/alert-rules" onClick={save(false)} style={{ width: '100%', marginTop: '8px' }}>ذخیره خاموش</Link>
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
