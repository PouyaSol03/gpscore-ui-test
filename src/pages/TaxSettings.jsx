import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { s: 0 },
  fields: { f0: "سال-شماره", f1: "۲۲۶۱", f2: "اول هر سال", f3: "اکسیر ارتباط", f4: "", f5: "", f6: "", f7: "روزانه، ۲۳:۰۰" },
  checks: { c0: false, c1: false },
}

export default function TaxSettings() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="fin" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>مالیات و شماره فاکتور</h1><p className="m" /></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/invoices">فاکتورها</Link>
                <Link to="/payments">پرداخت‌ها</Link>
                <Link to="/credit">اعتبار</Link>
                <Link to="/tax-settings" aria-current="page">مالیات</Link>
                <Link to="/settle">کمیسیون و تسویه</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>نرخ مالیات</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '560px' }}>
                        <thead>
                          <tr><th scope="col">از تاریخ</th><th scope="col">نرخ</th><th scope="col">روی</th><th scope="col">وضعیت</th></tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">۱ فروردین ۱۴۰۵</th>
                            <td>۱۰٪</td>
                            <td>کالا و خدمت</td>
                            <td><span className="g v">جاری</span></td>
                          </tr>
                          <tr>
                            <th scope="row">۱ فروردین ۱۴۰۳</th>
                            <td>۱۰٪</td>
                            <td>کالا و خدمت</td>
                            <td><span className="g ">پایان‌یافته</span></td>
                          </tr>
                          <tr>
                            <th scope="row">۱ فروردین ۱۴۰۱</th>
                            <td>۹٪</td>
                            <td>کالا و خدمت</td>
                            <td><span className="g ">پایان‌یافته</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p className="m s" style={{ padding: '0 20px 16px' }}>فاکتور قدیمی با نرخ روز خودش می‌ماند.</p>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>معاف یا نرخ جدا</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g2">
                        <label className="ckl">
                          <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                          <span>سیم‌کارت شرکت با نرخ خودش</span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c1} onChange={v.c1_t} />
                          <span>هزینه حمل بدون مالیات</span>
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>شماره‌گذاری</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd"><span>الگو</span><input type="text" placeholder="" value={v.f0} onChange={v.f0_s} /></label>
                        <label className="fd">
                          <span>شماره بعدی</span>
                          <input type="text" placeholder="" value={v.f1} onChange={v.f1_s} />
                        </label>
                        <label className="fd">
                          <span>شروع از نو</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="اول هر سال">اول هر سال</option>
                            <option value="هرگز">هرگز</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مشخصات فروشنده</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>نام رسمی</span>
                          <input type="text" placeholder="" value={v.f3} onChange={v.f3_s} />
                        </label>
                        <label className="fd">
                          <span>شناسه ملی</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f4} onChange={v.f4_s} />
                          <span className="m s">هنوز وارد نشده است</span>
                        </label>
                        <label className="fd">
                          <span>کد اقتصادی</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f5} onChange={v.f5_s} />
                        </label>
                        <label className="fd"><span>نشانی</span><textarea placeholder="" value={v.f6} onChange={v.f6_s} /></label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>سامانه مؤدیان</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <p className="m">فاکتورهای رسمی پس از صدور فرستاده می‌شوند.</p>
                        <label className="fd">
                          <span>ارسال</span>
                          <select value={v.f7} onChange={v.f7_s}>
                            <option value="روزانه، ۲۳:۰۰">روزانه، ۲۳:۰۰</option>
                            <option value="بلافاصله">بلافاصله</option>
                            <option value="دستی">دستی</option>
                          </select>
                        </label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ذخیره</button>
                        )}
                        {v.s_on && (
                          <div className="stk"><p className="nt v">ذخیره شد</p></div>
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
