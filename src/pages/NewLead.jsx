import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { act, useData } from '../mock/store.js'
import { linkTo } from '../lib/records.js'
import { useState } from 'react'
import { normalize } from '../mock/text.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { s: 0 },
  fields: { f0: "ترابری نسیم", f1: "پریسا عطایی", f2: "0913 000 5520", f3: "اصفهان", f4: "سایت", f5: "آرمان ربیعی", f6: "۲۰", f7: "کامیون", f8: "این ماه", f9: "تماس", f10: "۸ دی، ۱۰:۰۰" },
  checks: { c0: true, c1: true, c2: false, c3: false },
}

export default function NewLead() {
  const v = useFrameState(initial)
  const { customers, leads } = useData()
  const [lead, setLead] = useState()
  const NEEDS = ['قطع موتور از راه دور', 'سطح سوخت', 'گزارش راننده', 'اتصال به نرم‌افزار خودشان']
  const same = leads.some((l) => l.name === v.f0.trim() && l.id !== lead?.id) ? 'سرنخ' : customers.some((c) => c.name === v.f0.trim()) ? 'مشتری' : ''
  const save = async () => {
    const made = await act('add', { kind: 'leads', record: { name: v.f0.trim(), contact: v.f1, mobile: normalize(v.f2), city: v.f3, source: v.f4, owner: v.f5, qty: v.f6, kind: v.f7, when: v.f8, needs: NEEDS.filter((_, i) => v[`c${i}`]), next: `${v.f9}، ${v.f10}`, nextTone: '', stage: 'تازه', stageTone: 'u', tab: 1 } })
    if (made) { setLead(made); v.s_do() }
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
              <header className="sb wr"><div><h1>سرنخ تازه</h1><p className="m" /></div><div className="f wr" /></header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/leads" aria-current="page">قیف فروش</Link>
                <Link to="/customers">مشتریان</Link>
                <Link to="/quotes">پیش‌فاکتورها</Link>
                <Link to="/orders">سفارش‌ها</Link>
                <Link to="/contracts">قراردادها</Link>
                <Link to="/campaigns">کمپین‌ها</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مشتری</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>نام یا شرکت</span>
                          <input type="text" placeholder="" value={v.f0} onChange={v.f0_s} />
                        </label>
                        <label className="fd"><span>رابط</span><input type="text" placeholder="" value={v.f1} onChange={v.f1_s} /></label>
                        <label className="fd">
                          <span>موبایل</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f2} onChange={v.f2_s} />
                        </label>
                        <label className="fd">
                          <span>شهر</span>
                          <select value={v.f3} onChange={v.f3_s}>
                            <option value="اصفهان">اصفهان</option>
                            <option value="تهران">تهران</option>
                            <option value="شیراز">شیراز</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>منبع</span>
                          <select value={v.f4} onChange={v.f4_s}>
                            <option value="سایت">سایت</option>
                            <option value="نمایشگاه اصفهان">نمایشگاه اصفهان</option>
                            <option value="معرفی مشتری">معرفی مشتری</option>
                            <option value="تماس سرد">تماس سرد</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>مسئول</span>
                          <select value={v.f5} onChange={v.f5_s}>
                            <option value="آرمان ربیعی">آرمان ربیعی</option>
                            <option value="لیلا صابری">لیلا صابری</option>
                            <option value="صف مشترک">صف مشترک</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>نیاز</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>تعداد خودرو</span>
                          <input type="text" placeholder="" value={v.f6} onChange={v.f6_s} />
                        </label>
                        <label className="fd">
                          <span>نوع</span>
                          <select value={v.f7} onChange={v.f7_s}>
                            <option value="کامیون">کامیون</option>
                            <option value="وانت">وانت</option>
                            <option value="سواری">سواری</option>
                            <option value="ماشین‌آلات">ماشین‌آلات</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>زمان خرید</span>
                          <select value={v.f8} onChange={v.f8_s}>
                            <option value="این ماه">این ماه</option>
                            <option value="تا ۳ ماه">تا ۳ ماه</option>
                            <option value="نامشخص">نامشخص</option>
                          </select>
                        </label>
                      </div>
                      <div className="g2" style={{ marginTop: '14px' }}>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                          <span>قطع موتور از راه دور</span>
                        </label>
                        <label className="ckl"><input type="checkbox" checked={v.c1} onChange={v.c1_t} /><span>سطح سوخت</span></label>
                        <label className="ckl"><input type="checkbox" checked={v.c2} onChange={v.c2_t} /><span>گزارش راننده</span></label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c3} onChange={v.c3_t} />
                          <span>اتصال به نرم‌افزار خودشان</span>
                        </label>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تکراری نباشد</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      {same ? <p className="nt o">{`${v.f0} پیش‌تر به نام ${same} ثبت شده است.`}</p> : v.f0 !== 'ترابری نسیم' ? <p className="nt v">مورد مشابهی پیدا نشد.</p> : <p className="nt o" style={{ marginBottom: '14px' }}>
                        ترابری نسیم در خرداد ۱۴۰۴ سرنخ لیلا صابری بوده و به دلیل قیمت از دست رفته است.
                      </p>}
                      <Link className="b" to="/lead" style={{ width: '100%' }}>دیدن سابقه</Link>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>قدم بعدی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>کار</span>
                          <select value={v.f9} onChange={v.f9_s}>
                            <option value="تماس">تماس</option>
                            <option value="دیدار">دیدار</option>
                            <option value="فرستادن معرفی‌نامه">فرستادن معرفی‌نامه</option>
                          </select>
                        </label>
                        <label className="fd"><span>زمان</span><input type="text" placeholder="" value={v.f10} onChange={v.f10_s} /></label>
                        {v.s_off && (
                          <button className="b bp" onClick={save} style={{ width: '100%', height: '44px' }}>ثبت سرنخ</button>
                        )}
                        {v.s_on && (
                          <div className="stk">
                              <p className="nt v">{`ثبت شد و در کارهای فردای ${v.f5.split(' ')[0]} آمد`}</p>
                              <Link className="b bp" to={lead && linkTo('leads', lead.id)}>باز کردن سرنخ</Link>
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
