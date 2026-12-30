import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { act, useData } from '../mock/store.js'
import { useNavigate } from 'react-router-dom'
import { linkTo } from '../lib/records.js'
import { normalize } from '../mock/text.js'
import { toast } from '../mock/feedback.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { k: [2,1] },
  fields: { f0: "", f1: "", f2: "ترابری سپهر", f3: "", f4: "", f5: "", f6: "مجید سپهری", f7: "۰۹۱۳ ۲۲۰ ۷۱۲۰", f8: "اصفهان", f9: "اصفهان", f10: "", f11: "تهران مرکز", f12: "شهرک صنعتی جی، خیابان دوم" },
  checks: { c0: true, c1: true, c2: false },
}

export default function NewCustomer() {
  const v = useFrameState(initial)
  const navigate = useNavigate()
  const { resellers } = useData()
  const save = async (e) => {
    e.preventDefault()
    if (!v.c0) return toast('پذیرش قرارداد پردازش داده مکانی الزامی است')
    const person = v.k_w0
    const made = await act('add', { kind: 'customers', record: {
      type: person ? 'شخص' : 'شرکت', name: (person ? v.f0 : v.f2).trim(), nationalId: normalize(person ? v.f1 : v.f3), economicCode: person ? '' : v.f4, registration: person ? '' : v.f5,
      contact: v.f6.trim(), mobile: v.f7, province: v.f8, city: v.f9, postcode: v.f10, reseller: v.f11, address: v.f12.trim(), consent: true, serviceSms: v.c1, promoSms: v.c2,
    } }, 'مشتری ثبت شد')
    if (made) navigate(linkTo('customers', made.id))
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
                <div><h1>مشتری تازه</h1><p className="m">موبایل تکراری پیش از ثبت بررسی می‌شود</p></div>
                <div className="f wr"><Link className="b" to="/customers">انصراف</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/leads">قیف فروش</Link>
                <Link to="/customers" aria-current="page">مشتریان</Link>
                <Link to="/quotes">پیش‌فاکتورها</Link>
                <Link to="/orders">سفارش‌ها</Link>
                <Link to="/contracts">قراردادها</Link>
                <Link to="/campaigns">کمپین‌ها</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مشخصات</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="sgm" role="group">
                        <button onClick={v.k_0} aria-pressed={v.k_a0}>شخص</button>
                        <button onClick={v.k_1} aria-pressed={v.k_a1}>شرکت</button>
                      </div>
                      <div className="stk" style={{ gap: '16px', marginTop: '16px' }}>
                        {v.k_w0 && (
                          <div className="g2">
                              <label className="fd">
                                <span>نام و نام خانوادگی</span>
                                <input type="text" placeholder="" value={v.f0} onChange={v.f0_s} />
                              </label>
                              <label className="fd"><span>کد ملی</span><input type="text" placeholder="" value={v.f1} onChange={v.f1_s} /></label>
                            </div>
                        )}
                        {v.k_w1 && (
                          <div className="g2">
                              <label className="fd">
                                <span>نام شرکت</span>
                                <input type="text" placeholder="" value={v.f2} onChange={v.f2_s} />
                              </label>
                              <label className="fd">
                                <span>شناسه ملی</span>
                                <input type="text" placeholder="۱۱ رقم" value={v.f3} onChange={v.f3_s} />
                              </label>
                              <label className="fd">
                                <span>کد اقتصادی</span>
                                <input type="text" placeholder="" value={v.f4} onChange={v.f4_s} />
                              </label>
                              <label className="fd">
                                <span>شماره ثبت</span>
                                <input type="text" placeholder="" value={v.f5} onChange={v.f5_s} />
                              </label>
                            </div>
                        )}
                        <div className="g2">
                          <label className="fd">
                            <span>مسئول تماس</span>
                            <input type="text" placeholder="" value={v.f6} onChange={v.f6_s} />
                          </label>
                          <label className="fd"><span>موبایل</span><input type="text" placeholder="" value={v.f7} onChange={v.f7_s} /></label>
                          <label className="fd">
                            <span>استان</span>
                            <select value={v.f8} onChange={v.f8_s}>
                              <option value="اصفهان">اصفهان</option>
                              <option value="تهران">تهران</option>
                              <option value="البرز">البرز</option>
                              <option value="فارس">فارس</option>
                            </select>
                          </label>
                          <label className="fd">
                            <span>شهر</span>
                            <select value={v.f9} onChange={v.f9_s}>
                              <option value="اصفهان">اصفهان</option>
                              <option value="کاشان">کاشان</option>
                              <option value="نجف‌آباد">نجف‌آباد</option>
                            </select>
                          </label>
                          <label className="fd">
                            <span>کد پستی</span>
                            <input type="text" placeholder="۱۰ رقم" value={v.f10} onChange={v.f10_s} />
                          </label>
                          <label className="fd">
                            <span>نماینده</span>
                            <select value={v.f11} onChange={v.f11_s}><option>تهران مرکز</option>{resellers.map((r) => <option key={r.id}>{r.name}</option>)}</select>
                          </label>
                        </div>
                        <label className="fd"><span>نشانی</span><input type="text" placeholder="" value={v.f12} onChange={v.f12_s} /></label>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>رضایت‌ها</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk">
                        <label className="ckl">
                          <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                          <span>قرارداد پردازش داده مکانی<span className="m s" style={{ display: 'block' }}>نسخه ۳، الزامی</span></span>
                        </label>
                        <label className="ckl"><input type="checkbox" checked={v.c1} onChange={v.c1_t} /><span>پیامک خدماتی</span></label>
                        <label className="ckl"><input type="checkbox" checked={v.c2} onChange={v.c2_t} /><span>پیامک تبلیغاتی</span></label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px 18px' }}>
                      <p className="nt">نماینده موقعیت خودروها را نمی‌بیند، مگر مشتری اجازه دهد.</p>
                      <Link className="b bp" to="/customers" onClick={save} style={{ width: '100%', height: '44px', marginTop: '16px' }}>ثبت مشتری</Link>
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
