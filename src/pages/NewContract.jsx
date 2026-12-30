import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { act, useData } from '../mock/store.js'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { SAMPLE, find, linkTo } from '../lib/records.js'
import { digits, maskPhone, number } from '../mock/format.js'
import { useState } from 'react'
import { toast } from '../mock/feedback.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { sg: 0, s: 0 },
  fields: { f0: "سالانه ناوگان، نسخه ۲", f1: "روز فعال‌سازی", f2: "۱۲ ماه", f3: "پیش‌پرداخت سالانه", f4: "تمدید با تأیید مشتری", f5: "۳۰ روز پیش از پایان", f6: "۲ ساعت", f7: "۲ روز کاری", f8: "۱۲ ماه", f9: "" },
  checks: { c0: true, c1: true, c2: false, c3: true },
}

export default function NewContract() {
  const v = useFrameState(initial)
  const db = useData()
  const navigate = useNavigate()
  const quote = find(db.quotes, useSearchParams()[0].get('quote')) ?? find(db.quotes, SAMPLE.quotes)
  const customer = find(db.customers, quote.customerId)
  const signer = customer.contact || customer.name
  const [contract, setContract] = useState()
  const subscription = quote.qty * 480000
  const sim = quote.qty * 180000
  const vat = (subscription + sim) * 0.1
  const create = async (then) => {
    const made = contract ?? await act('addContract', {
      customerId: customer.id, quoteId: quote.id, kind: v.f0.split('،')[0], qty: quote.qty, amount: subscription + sim + vat, months: { '۲۴ ماه': 24, '۳۶ ماه': 36 }[v.f2] ?? 12,
      terms: [['قالب', v.f0], ['شروع', v.f1], ['مدت', v.f2], ['پرداخت', v.f3], ['در پایان', v.f4], ['اعلام لغو', v.f5], ['پاسخ به تیکت بحرانی', v.f6], ['تعویض دستگاه خراب', v.f7], ['نگهداری تاریخچه', v.f8]],
    })
    if (made) { setContract(made); then() }
  }
  const sign = async (e) => {
    e.preventDefault()
    if (!v.f9.trim()) return toast('کد مشتری را بنویسید')
    if (await act('signContract', { id: contract.id })) navigate(linkTo('contracts', contract.id))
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
                <div><h1>قرارداد تازه</h1><p className="m">{`از پیش‌فاکتور ${digits(quote.id)}، ${customer.name}`}</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/leads">قیف فروش</Link>
                <Link to="/customers">مشتریان</Link>
                <Link to="/quotes">پیش‌فاکتورها</Link>
                <Link to="/orders">سفارش‌ها</Link>
                <Link to="/contracts" aria-current="page">قراردادها</Link>
                <Link to="/campaigns">کمپین‌ها</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>نوع و مدت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>قالب</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="سالانه ناوگان، نسخه ۲">سالانه ناوگان، نسخه ۲</option>
                            <option value="سازمانی">سازمانی</option>
                            <option value="نمایندگی">نمایندگی</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>شروع</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="روز فعال‌سازی">روز فعال‌سازی</option>
                            <option value="روز امضا">روز امضا</option>
                            <option value="تاریخ دلخواه">تاریخ دلخواه</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>مدت</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="۱۲ ماه">۱۲ ماه</option>
                            <option value="۲۴ ماه">۲۴ ماه</option>
                            <option value="۳۶ ماه">۳۶ ماه</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>پرداخت</span>
                          <select value={v.f3} onChange={v.f3_s}>
                            <option value="پیش‌پرداخت سالانه">پیش‌پرداخت سالانه</option>
                            <option value="ماهانه">ماهانه</option>
                            <option value="پس از نصب">پس از نصب</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>در پایان</span>
                          <select value={v.f4} onChange={v.f4_s}>
                            <option value="تمدید با تأیید مشتری">تمدید با تأیید مشتری</option>
                            <option value="تمدید خودکار">تمدید خودکار</option>
                            <option value="پایان">پایان</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>اعلام لغو</span>
                          <input type="text" placeholder="" value={v.f5} onChange={v.f5_s} />
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تعهد خدمت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>پاسخ به تیکت بحرانی</span>
                          <input type="text" placeholder="" value={v.f6} onChange={v.f6_s} />
                        </label>
                        <label className="fd">
                          <span>تعویض دستگاه خراب</span>
                          <input type="text" placeholder="" value={v.f7} onChange={v.f7_s} />
                        </label>
                        <label className="fd">
                          <span>نگهداری تاریخچه</span>
                          <input type="text" placeholder="" value={v.f8} onChange={v.f8_s} />
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مالکیت و داده</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk">
                        <label className="ckl">
                          <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                          <span>مالکیت دستگاه پس از پرداخت به مشتری می‌رسد</span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c1} onChange={v.c1_t} />
                          <span>
                            پردازش داده مکانی، نسخه ۳
                            <span className="m s" style={{ display: 'block' }}>بدون این بند، دستگاه فعال نمی‌شود</span>
                          </span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c2} onChange={v.c2_t} />
                          <span>دسترسی نماینده به موقعیت خودروها</span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c3} onChange={v.c3_t} />
                          <span>تحویل نسخه داده‌ها هنگام پایان قرارداد</span>
                        </label>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مبلغ سالانه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>{`اشتراک، ${digits(quote.qty)} خودرو`}</dt>
                        <dd>{number(subscription)}</dd>
                        <dt>{`بسته سیم‌کارت، ${digits(quote.qty)}`}</dt>
                        <dd>{number(sim)}</dd>
                        <dt>مالیات ۱۰٪</dt>
                        <dd>{number(vat)}</dd>
                      </dl>
                      <div className="sb" style={{ borderTop: '1.5px solid var(--ink)', marginTop: '14px', paddingTop: '12px' }}>
                        <span className="k">جمع</span>
                        <span>
                          <span style={{ fontSize: '22px', fontWeight: 600 }}>{number(subscription + sim + vat)}</span>
                          {' '}
                          <span className="m s">تومان</span>
                        </span>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>امضاکننده</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>نام</dt>
                        <dd>{signer}</dd>
                        <dt>سمت</dt>
                        <dd>{customer.id === 'sepehr' ? 'مدیر عملیات' : '—'}</dd>
                        <dt>موبایل</dt>
                        <dd><bdi dir="ltr">{maskPhone(customer.mobile || '—')}</bdi></dd>
                      </dl>
                      <div className="stk" style={{ marginTop: '16px' }}>
                        {v.sg_off && (
                          <button className="b bp" onClick={() => create(v.sg_do)} style={{ width: '100%', height: '44px' }}>فرستادن برای امضا</button>
                        )}
                        {v.sg_on && (
                          <div className="stk">
                              <p className="nt v">{`کد امضا برای ${signer} پیامک شد`}</p>
                              <label className="fd">
                                <span>کد مشتری</span>
                                <input type="text" placeholder="۶ رقم" value={v.f9} onChange={v.f9_s} />
                              </label>
                              <Link className="b bp" to="/contracts" onClick={sign} style={{ width: '100%', height: '44px' }}>ثبت امضا</Link>
                            </div>
                        )}
                        {v.s_off && (
                          <button className="b" onClick={() => create(v.s_do)} style={{ width: '100%' }}>ذخیره پیش‌نویس</button>
                        )}
                        {v.s_on && (
                          <p className="nt v">پیش‌نویس ذخیره شد</p>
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
