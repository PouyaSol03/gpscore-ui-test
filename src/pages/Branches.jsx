import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { s: 0 },
  fields: { f0: "شعبه تبریز", f1: "انتخاب نشده", f2: "" },
  checks: { c0: true, c1: true, c2: false, c3: false, c4: true },
}

export default function Branches() {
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
                <div><h1>شرکت و شعبه‌ها</h1><p className="m">اکسیر ارتباط، ۳ شعبه</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/settings">سرویس‌ها</Link>
                <Link to="/users">کاربران</Link>
                <Link to="/roles">نقش و دسترسی</Link>
                <Link to="/templates">قالب پیام</Link>
                <Link to="/api-keys">کلید API</Link>
                <Link to="/branches" aria-current="page">شعبه‌ها</Link>
                <Link to="/warranty">گارانتی</Link>
                <Link to="/audit">حسابرسی</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>شعبه‌ها</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '640px' }}>
                        <thead>
                          <tr>
                            <th scope="col">شعبه</th>
                            <th scope="col">مدیر</th>
                            <th scope="col">کاربر</th>
                            <th scope="col">انبار</th>
                            <th scope="col">مشتری</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">تهران، مرکزی</th>
                            <td>سمیرا کاظمی</td>
                            <td>۱۴</td>
                            <td>انبار مرکزی</td>
                            <td>۸۱۲</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr>
                            <th scope="row">اصفهان</th>
                            <td>کاوه رحیمی</td>
                            <td>۵</td>
                            <td>شعبه اصفهان</td>
                            <td>۲۶۴</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr>
                            <th scope="row">مشهد</th>
                            <td>نسترن وفایی</td>
                            <td>۴</td>
                            <td>شعبه مشهد</td>
                            <td>۱۷۱</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>هر شعبه چه چیزی را می‌بیند</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g2">
                        <label className="ckl"><input type="checkbox" checked={v.c0} onChange={v.c0_t} /><span>فقط مشتری خودش</span></label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c1} onChange={v.c1_t} />
                          <span>موجودی انبار دیگر شعبه‌ها<span className="m s" style={{ display: 'block' }}>برای درخواست انتقال</span></span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c2} onChange={v.c2_t} />
                          <span>گزارش فروش دیگر شعبه‌ها</span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c3} onChange={v.c3_t} />
                          <span>قیمت و تخفیف خودش</span>
                        </label>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>شعبه تازه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd"><span>نام</span><input type="text" placeholder="" value={v.f0} onChange={v.f0_s} /></label>
                        <label className="fd">
                          <span>مدیر</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="انتخاب نشده">انتخاب نشده</option>
                            <option value="کاوه رحیمی">کاوه رحیمی</option>
                          </select>
                        </label>
                        <label className="fd"><span>نشانی</span><input type="text" placeholder="" value={v.f2} onChange={v.f2_s} /></label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c4} onChange={v.c4_t} />
                          <span>انبار جدا داشته باشد</span>
                        </label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ساخت شعبه</button>
                        )}
                        {v.s_on && (
                          <div className="stk"><p className="nt v">شعبه و انبار آن ساخته شد</p></div>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch">
                      <h2>شرکت</h2>
                      <Link className="b" to="/tax-settings" style={{ height: '32px', padding: '0 12px' }}>مشخصات مالی</Link>
                    </div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>نام</dt>
                        <dd>اکسیر ارتباط</dd>
                        <dt>شماره‌گذاری فاکتور</dt>
                        <dd>مشترک</dd>
                        <dt>تقویم</dt>
                        <dd>شمسی</dd>
                      </dl>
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
