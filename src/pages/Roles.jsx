import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { r: 0 },
  fields: { f0: "سرپرست انبار" },
  checks: { c0: true, c1: false, c2: false },
}

export default function Roles() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="settings" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>نقش و دسترسی</h1><p className="m">نقش می‌گوید چه کاری، محدوده می‌گوید روی کدام خودرو</p></div>
                <div className="f wr"><Link className="b" to="/users">کاربران</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/settings">سرویس‌ها</Link>
                <Link to="/users">کاربران</Link>
                <Link to="/roles" aria-current="page">نقش و دسترسی</Link>
                <Link to="/templates">قالب پیام</Link>
                <Link to="/api-keys">کلید API</Link>
                <Link to="/branches">شعبه‌ها</Link>
                <Link to="/warranty">گارانتی</Link>
                <Link to="/audit">حسابرسی</Link>
              </nav>
              <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                <div className="sb ch"><h2>ماتریس دسترسی</h2></div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="t" style={{ minWidth: '860px' }}>
                    <thead>
                      <tr>
                        <th scope="col">مجوز</th>
                        <th scope="col" style={{ textAlign: 'center' }}>مدیر عملیات</th>
                        <th scope="col" style={{ textAlign: 'center' }}>مرکز کنترل</th>
                        <th scope="col" style={{ textAlign: 'center' }}>مدیر ناوگان</th>
                        <th scope="col" style={{ textAlign: 'center' }}>پشتیبانی</th>
                        <th scope="col" style={{ textAlign: 'center' }}>نماینده</th>
                        <th scope="col" style={{ textAlign: 'center' }}>نصاب</th>
                        <th scope="col" style={{ textAlign: 'center' }}>حسابرس</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">دیدن موقعیت زنده</th>
                        <td style={{ textAlign: 'center' }}><span className="k" style={{ color: 'var(--success)' }}>✓</span></td>
                        <td style={{ textAlign: 'center' }}><span className="k" style={{ color: 'var(--success)' }}>✓</span></td>
                        <td style={{ textAlign: 'center' }}><span className="k" style={{ color: 'var(--success)' }}>✓</span></td>
                        <td style={{ textAlign: 'center' }}><span className="g o">محدود</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                      </tr>
                      <tr>
                        <th scope="row">دیدن تاریخچه مسیر</th>
                        <td style={{ textAlign: 'center' }}><span className="k" style={{ color: 'var(--success)' }}>✓</span></td>
                        <td style={{ textAlign: 'center' }}><span className="k" style={{ color: 'var(--success)' }}>✓</span></td>
                        <td style={{ textAlign: 'center' }}><span className="k" style={{ color: 'var(--success)' }}>✓</span></td>
                        <td style={{ textAlign: 'center' }}><span className="g o">محدود</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="k" style={{ color: 'var(--success)' }}>✓</span></td>
                      </tr>
                      <tr>
                        <th scope="row">گرفتن خروجی</th>
                        <td style={{ textAlign: 'center' }}><span className="k" style={{ color: 'var(--success)' }}>✓</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="k" style={{ color: 'var(--success)' }}>✓</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="k" style={{ color: 'var(--success)' }}>✓</span></td>
                      </tr>
                      <tr>
                        <th scope="row">فرستادن فرمان</th>
                        <td style={{ textAlign: 'center' }}><span className="k" style={{ color: 'var(--success)' }}>✓</span></td>
                        <td style={{ textAlign: 'center' }}><span className="g o">محدود</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                      </tr>
                      <tr>
                        <th scope="row">ثبت و تعویض دستگاه</th>
                        <td style={{ textAlign: 'center' }}><span className="k" style={{ color: 'var(--success)' }}>✓</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="g o">محدود</span></td>
                        <td style={{ textAlign: 'center' }}><span className="g o">محدود</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                      </tr>
                      <tr>
                        <th scope="row">دیدن محل نصب</th>
                        <td style={{ textAlign: 'center' }}><span className="k" style={{ color: 'var(--success)' }}>✓</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="g o">محدود</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                      </tr>
                      <tr>
                        <th scope="row">فاکتور و پرداخت</th>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="g o">محدود</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="k" style={{ color: 'var(--success)' }}>✓</span></td>
                      </tr>
                      <tr>
                        <th scope="row">تغییر نقش و دسترسی</th>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                        <td style={{ textAlign: 'center' }}><span className="m">—</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
              <div className="g2 gp" style={{ alignItems: 'start' }}>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>معنی «محدود»</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <div>
                      <div className="li">
                        <span className="x1">
                          <span>مرکز کنترل، فرمان</span>
                          <span className="m s" style={{ display: 'block' }}>فرمان حساس تأیید نفر دوم می‌خواهد</span>
                        </span>
                      </div>
                      <div className="li">
                        <span className="x1">
                          <span>پشتیبانی، موقعیت</span>
                          <span className="m s" style={{ display: 'block' }}>فقط تا وقتی تیکت همان خودرو باز است</span>
                        </span>
                      </div>
                      <div className="li">
                        <span className="x1">
                          <span>نصاب، محل نصب</span>
                          <span className="m s" style={{ display: 'block' }}>فقط در روزهای مأموریت خودش</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </section>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>نقش سفارشی مشتری</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <div className="stk" style={{ gap: '14px' }}>
                      <label className="fd"><span>نام نقش</span><input type="text" placeholder="" value={v.f0} onChange={v.f0_s} /></label>
                      <div>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                          <span>دیدن موقعیت زنده</span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c1} onChange={v.c1_t} />
                          <span>دیدن تاریخچه مسیر</span>
                        </label>
                        <label className="ckl"><input type="checkbox" checked={v.c2} onChange={v.c2_t} /><span>گرفتن خروجی</span></label>
                      </div>
                      {v.r_off && (
                        <button className="b bp" onClick={v.r_do}>ساخت نقش</button>
                      )}
                      {v.r_on && (
                        <p className="nt v">نقش ساخته شد</p>
                      )}
                    </div>
                  </div>
                </section>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
