import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { t: 0 },
  fields: { f0: "یادآوری تمدید، ۷ روز", f1: "اشتراک خودروی {پلاک} تا {روز} روز دیگر تمام می‌شود. تمدید: {لینک}" },
}

export default function Templates() {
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
                <div><h1>قالب پیام</h1><p className="m">پیامک و پوش، ۳ متغیر مجاز در هر پیام</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/settings">سرویس‌ها</Link>
                <Link to="/users">کاربران</Link>
                <Link to="/roles">نقش و دسترسی</Link>
                <Link to="/templates" aria-current="page">قالب پیام</Link>
                <Link to="/api-keys">کلید API</Link>
                <Link to="/branches">شعبه‌ها</Link>
                <Link to="/warranty">گارانتی</Link>
                <Link to="/audit">حسابرسی</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>قالب‌ها</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '560px' }}>
                        <thead>
                          <tr>
                            <th scope="col">قالب</th>
                            <th scope="col">کانال</th>
                            <th scope="col">ارسال ماه</th>
                            <th scope="col">تحویل</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">یادآوری تمدید، ۷ روز</th>
                            <td>پیامک</td>
                            <td>۴۱۲</td>
                            <td>۹۴٪</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr>
                            <th scope="row">قطع برق اصلی</th>
                            <td>پیامک و پوش</td>
                            <td>۸۴</td>
                            <td>۹۷٪</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr>
                            <th scope="row">کد ورود</th>
                            <td>پیامک</td>
                            <td>۳٬۲۰۶</td>
                            <td>۹۱٪</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr>
                            <th scope="row">کد تحویل نصب</th>
                            <td>پیامک</td>
                            <td>۹۶</td>
                            <td>۹۵٪</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr>
                            <th scope="row">خوش‌آمد فعال‌سازی</th>
                            <td>پیامک</td>
                            <td>۵۸</td>
                            <td>—</td>
                            <td><span className="g o">منتظر تأیید اپراتور</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>ویرایش</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd"><span>عنوان</span><input type="text" placeholder="" value={v.f0} onChange={v.f0_s} /></label>
                        <label className="fd">
                          <span>متن</span>
                          <textarea placeholder="" value={v.f1} onChange={v.f1_s} />
                          <span className="m s">۲ پیامک، ۳۸۰ تومان</span>
                        </label>
                        <p className="nt">اشتراک خودروی ۲۴ ب ۷۱۹ ایران ۱۱ تا ۷ روز دیگر تمام می‌شود. تمدید: gps.ir/r/8k2</p>
                        {v.t_off && (
                          <button className="b bp" onClick={v.t_do} style={{ width: '100%', height: '44px' }}>ذخیره قالب</button>
                        )}
                        {v.t_on && (
                          <p className="nt v">ذخیره شد</p>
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
