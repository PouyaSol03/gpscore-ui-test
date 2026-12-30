import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { act } from '../mock/store.js'
import { normalize } from '../mock/text.js'
import { digits } from '../mock/format.js'
import { toast } from '../mock/feedback.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { s: 0 },
  fields: { f0: "نمایندگی تبریز", f1: "یاشار قنبری", f2: "0914 000 2210", f3: "آذربایجان شرقی", f4: "", f5: "ندارد", f6: "B، ۱۲٪ تخفیف", f7: "۶۰٬۰۰۰٬۰۰۰", f8: "مجاز، تا ۱۰ دستگاه", f9: "نمایندگان ۱۴۰۵" },
  checks: { c0: true, c1: true, c2: false, c3: false },
}

export default function NewReseller() {
  const v = useFrameState(initial)
  const save = async () => {
    const credit = Number(normalize(v.f7).replace(/[,٬]/g, ''))
    if (!(credit >= 0)) return toast('سقف اعتبار باید عدد باشد')
    const made = await act('add', { kind: 'resellers', record: { name: v.f0.trim(), manager: v.f1, mobile: normalize(v.f2), region: v.f3, nationalId: v.f4, parent: v.f5, priceLevel: v.f6, consignment: v.f8, customers: 0, vehicles: 0, stock: 0, credit: `۰ از ${digits(credit / 1e6)} میلیون`, target: '۰٪', status: 'منتظر امضا', statusTone: 'o' } })
    if (made) v.s_do()
  }
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="resellers" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>نماینده تازه</h1><p className="m">ثبت، سطح قیمت و دسترسی</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/resellers" aria-current="page">نمایندگان</Link>
                <Link to="/marketers">بازاریابان</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>نماینده</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>نام نمایندگی</span>
                          <input type="text" placeholder="" value={v.f0} onChange={v.f0_s} />
                        </label>
                        <label className="fd"><span>مدیر</span><input type="text" placeholder="" value={v.f1} onChange={v.f1_s} /></label>
                        <label className="fd">
                          <span>موبایل</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f2} onChange={v.f2_s} />
                        </label>
                        <label className="fd">
                          <span>منطقه</span>
                          <select value={v.f3} onChange={v.f3_s}>
                            <option value="آذربایجان شرقی">آذربایجان شرقی</option>
                            <option value="اردبیل">اردبیل</option>
                            <option value="زنجان">زنجان</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>شناسه ملی</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f4} onChange={v.f4_s} />
                        </label>
                        <label className="fd">
                          <span>نماینده بالادست</span>
                          <select value={v.f5} onChange={v.f5_s}>
                            <option value="ندارد">ندارد</option>
                            <option value="نمایندگی اصفهان">نمایندگی اصفهان</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>قیمت و اعتبار</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>سطح قیمت</span>
                          <select value={v.f6} onChange={v.f6_s}>
                            <option value="B، ۱۲٪ تخفیف">B، ۱۲٪ تخفیف</option>
                            <option value="A، ۱۸٪ تخفیف">A، ۱۸٪ تخفیف</option>
                            <option value="C، بدون تخفیف">C، بدون تخفیف</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>سقف اعتبار، تومان</span>
                          <input type="text" placeholder="" value={v.f7} onChange={v.f7_s} />
                        </label>
                        <label className="fd">
                          <span>کالای امانی</span>
                          <select value={v.f8} onChange={v.f8_s}>
                            <option value="مجاز، تا ۱۰ دستگاه">مجاز، تا ۱۰ دستگاه</option>
                            <option value="غیرمجاز">غیرمجاز</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>دسترسی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g2">
                        <label className="ckl"><input type="checkbox" checked={v.c0} onChange={v.c0_t} /><span>ساخت مشتری</span></label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c1} onChange={v.c1_t} />
                          <span>فروش و فعال‌سازی</span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c2} onChange={v.c2_t} />
                          <span>دیدن موقعیت خودرو مشتری<span className="m s" style={{ display: 'block' }}>فقط با اجازه مشتری</span></span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c3} onChange={v.c3_t} />
                          <span>ساخت نماینده زیرمجموعه</span>
                        </label>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>کمیسیون</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>فرمول</span>
                          <select value={v.f9} onChange={v.f9_s}>
                            <option value="نمایندگان ۱۴۰۵">نمایندگان ۱۴۰۵</option>
                            <option value="دلخواه">دلخواه</option>
                          </select>
                        </label>
                        <dl className="kv">
                          <dt>فروش</dt>
                          <dd>۱۲٪ از قیمت پایه</dd>
                          <dt>تمدید</dt>
                          <dd>۸٪</dd>
                          <dt>تسویه</dt>
                          <dd>ماهانه</dd>
                        </dl>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px 18px' }}>
                      {v.s_off && (
                        <button className="b bp" onClick={save} style={{ width: '100%', height: '44px' }}>ثبت و فرستادن قرارداد</button>
                      )}
                      {v.s_on && (
                        <div className="stk">
                            <p className="nt v">{`قرارداد برای ${v.f1} پیامک شد.`} پس از امضا، ورود فعال می‌شود.</p>
                            <Link className="b" to="/resellers">دیدن نمایندگان</Link>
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
