import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { e: [2,0] },
  toggles: { k: 0 },
  fields: { f0: "داشبورد مدیریت" },
  checks: { c0: true, c1: false, c2: true },
}

export default function ApiKeys() {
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
                <div><h1>کلید API و وب‌هوک</h1><p className="m">کلید آزمایشی و عملیاتی جدا هستند</p></div>
                <div className="f wr"><Link className="b" to="/api-docs">مستندات</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/settings">سرویس‌ها</Link>
                <Link to="/users">کاربران</Link>
                <Link to="/roles">نقش و دسترسی</Link>
                <Link to="/templates">قالب پیام</Link>
                <Link to="/api-keys" aria-current="page">کلید API</Link>
                <Link to="/branches">شعبه‌ها</Link>
                <Link to="/warranty">گارانتی</Link>
                <Link to="/audit">حسابرسی</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>کلیدها</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '720px' }}>
                        <thead>
                          <tr>
                            <th scope="col">نام</th>
                            <th scope="col">محیط</th>
                            <th scope="col">دسترسی</th>
                            <th scope="col">درخواست امروز</th>
                            <th scope="col">انقضا</th>
                            <th scope="col" />
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">حسابداری سپهر</th>
                            <td><span className="g v">عملیاتی</span></td>
                            <td>فاکتور، خواندن</td>
                            <td>۱٬۲۰۴</td>
                            <td>۳۰ اسفند ۱۴۰۵</td>
                            <td><button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">ابطال</button></td>
                          </tr>
                          <tr>
                            <th scope="row">ERP پخش مهرآوران</th>
                            <td><span className="g v">عملیاتی</span></td>
                            <td>آخرین موقعیت</td>
                            <td>۴۸٬۳۱۰</td>
                            <td>۷ دی ۱۴۰۶</td>
                            <td><button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">ابطال</button></td>
                          </tr>
                          <tr>
                            <th scope="row">تست تیم فنی</th>
                            <td><span className="g ">آزمایشی</span></td>
                            <td>همه</td>
                            <td>۳۲۲</td>
                            <td>بدون انقضا</td>
                            <td><button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">ابطال</button></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>وب‌هوک‌ها</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '620px' }}>
                        <thead>
                          <tr>
                            <th scope="col">نشانی</th>
                            <th scope="col">رویداد</th>
                            <th scope="col">آخرین پاسخ</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row"><span className="id">erp.mehravaran.example/gps</span></th>
                            <td>هشدار بحرانی</td>
                            <td>۲۰۰، ۱۴۰ ms</td>
                            <td><span className="g v">سالم</span></td>
                          </tr>
                          <tr>
                            <th scope="row"><span className="id">crm.sepehr.example/hook</span></th>
                            <td>پایان اشتراک</td>
                            <td>۵۰۰، ۳ تلاش</td>
                            <td><span className="g x">خطا</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>کلید تازه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd"><span>نام</span><input type="text" placeholder="" value={v.f0} onChange={v.f0_s} /></label>
                        <div className="sgm" role="group">
                          <button onClick={v.e_0} aria-pressed={v.e_a0}>آزمایشی</button>
                          <button onClick={v.e_1} aria-pressed={v.e_a1}>عملیاتی</button>
                        </div>
                        <div>
                          <label className="ckl"><input type="checkbox" checked={v.c0} onChange={v.c0_t} /><span>آخرین موقعیت</span></label>
                          <label className="ckl">
                            <input type="checkbox" checked={v.c1} onChange={v.c1_t} />
                            <span>تاریخچه مسیر<span className="m s" style={{ display: 'block' }}>نیاز به تأیید مدیر شرکت</span></span>
                          </label>
                          <label className="ckl"><input type="checkbox" checked={v.c2} onChange={v.c2_t} /><span>رویدادها</span></label>
                        </div>
                        {v.k_off && (
                          <button className="b bp" onClick={v.k_do} style={{ width: '100%', height: '44px' }}>ساخت کلید</button>
                        )}
                        {v.k_on && (
                          <p className="nt o">کلید ساخته شد و فقط همین یک بار نمایش داده می‌شود.</p>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>محدودیت نرخ</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv"><dt>هر کلید</dt><dd>۶۰ درخواست در دقیقه</dd><dt>نسخه</dt><dd>v1</dd></dl>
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
