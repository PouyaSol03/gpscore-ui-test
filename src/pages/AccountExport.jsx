import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { s: 0 },
  fields: { f0: "۱ تا ۷ دی", f1: "اکسل", f2: "ریال" },
  checks: { c0: true },
}

export default function AccountExport() {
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
                <div><h1>خروجی حسابداری</h1><p className="m">سند فروش، دریافت و استرداد</p></div>
                <div className="f wr"><Link className="b" to="/invoices">فاکتورها</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/invoices">فاکتورها</Link>
                <Link to="/payments">پرداخت‌ها</Link>
                <Link to="/credit">اعتبار</Link>
                <Link to="/tax-settings">مالیات</Link>
                <Link to="/settle">کمیسیون و تسویه</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پیش‌نمایش سند دی</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '600px' }}>
                        <thead>
                          <tr>
                            <th scope="col">حساب</th>
                            <th scope="col">شرح</th>
                            <th scope="col">بدهکار، تومان</th>
                            <th scope="col">بستانکار، تومان</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr><th scope="row">بدهکاران تجاری</th><td>فروش دی</td><td>۶۱۲٬۰۰۰٬۰۰۰</td><td>—</td></tr>
                          <tr><th scope="row">فروش اشتراک</th><td>۶۲٪</td><td>—</td><td>۳۴۴٬۹۴۵٬۰۰۰</td></tr>
                          <tr><th scope="row">فروش کالا و نصب</th><td>۳۸٪</td><td>—</td><td>۲۱۱٬۴۱۹٬۰۰۰</td></tr>
                          <tr><th scope="row">مالیات فروش</th><td>۱۰٪</td><td>—</td><td>۵۵٬۶۳۶٬۰۰۰</td></tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="sb" style={{ padding: '14px 20px', borderTop: '1.5px solid var(--ink)' }}>
                      <span className="k">تراز</span>
                      <span>{"۶۱۲٬۰۰۰٬۰۰۰ "}<span className="m">در هر دو سو</span></span>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>ارسال‌های قبلی</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '560px' }}>
                        <thead>
                          <tr>
                            <th scope="col">دوره</th>
                            <th scope="col">سند</th>
                            <th scope="col">قالب</th>
                            <th scope="col">فرستنده</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">آذر ۱۴۰۵</th>
                            <td>۳۴۲</td>
                            <td>اکسل</td>
                            <td>سارا نجفی</td>
                            <td><span className="g v">بسته شد</span></td>
                          </tr>
                          <tr>
                            <th scope="row">آبان ۱۴۰۵</th>
                            <td>۳۱۸</td>
                            <td>API</td>
                            <td>خودکار</td>
                            <td><span className="g v">بسته شد</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>خروجی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>دوره</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="۱ تا ۷ دی">۱ تا ۷ دی</option>
                            <option value="آذر ۱۴۰۵">آذر ۱۴۰۵</option>
                            <option value="دلخواه">دلخواه</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>قالب</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="اکسل">اکسل</option>
                            <option value="CSV">CSV</option>
                            <option value="ارسال با API">ارسال با API</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>واحد پول</span>
                          <select value={v.f2} onChange={v.f2_s}><option value="ریال">ریال</option><option value="تومان">تومان</option></select>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                          <span>مشتریان حقوقی با شناسه ملی</span>
                        </label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ساخت خروجی</button>
                        )}
                        {v.s_on && (
                          <div className="stk"><p className="nt v">فایل ساخته شد. گرفتن خروجی به نام شما ثبت شد.</p></div>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پیش از بستن دوره</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>پرداخت نامشخص</span>
                            <span className="m s" style={{ display: 'block' }}>پخش مهرآوران</span>
                          </span>
                          <Link className="k" style={{ color: 'var(--ink)' }} to="/payments">۱ مورد</Link>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>استرداد باز</span>
                            <span className="m s" style={{ display: 'block' }}>مریم توکلی</span>
                          </span>
                          <Link className="k" style={{ color: 'var(--ink)' }} to="/refund">۱ مورد</Link>
                        </div>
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
