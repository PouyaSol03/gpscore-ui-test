import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  fields: { f0: "سمیرا کاظمی", f1: "۰۹۱۲ ۱۱۸ ۲۲۰۴", f2: "s.kazemi@example.com", f3: "فارسی", f4: "شمسی", f5: "تهران" },
  checks: { c0: true, c1: true, c2: true, c3: false },
}

export default function Profile() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="me" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>پروفایل من</h1><p className="m">آخرین ورود امروز ۰۹:۱۲ از تهران</p></div>
                <div className="f wr"><Link className="b bp" to="/profile">ذخیره</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/profile" aria-current="page">پروفایل من</Link>
                <Link to="/notices">اعلان‌ها</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>اطلاعات تماس</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g2">
                        <label className="fd">
                          <span>نام و نام خانوادگی</span>
                          <input type="text" placeholder="" value={v.f0} onChange={v.f0_s} />
                        </label>
                        <label className="fd">
                          <span>موبایل</span>
                          <input type="text" placeholder="" value={v.f1} onChange={v.f1_s} />
                          <span className="m s">تغییر شماره نیاز به کد تأیید دارد</span>
                        </label>
                        <label className="fd">
                          <span>ایمیل</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f2} onChange={v.f2_s} />
                        </label>
                        <label className="fd">
                          <span>زبان</span>
                          <select value={v.f3} onChange={v.f3_s}>
                            <option value="فارسی">فارسی</option>
                            <option value="English">English</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>تقویم</span>
                          <select value={v.f4} onChange={v.f4_s}>
                            <option value="شمسی">شمسی</option>
                            <option value="میلادی">میلادی</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>منطقه زمانی</span>
                          <select value={v.f5} onChange={v.f5_s}><option value="تهران">تهران</option><option value="UTC">UTC</option></select>
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch">
                      <h2>نشست‌های فعال</h2>
                      <button className="b" style={{ height: '36px', color: 'var(--danger)' }} data-mock="done">
                        خروج از همه دستگاه‌ها
                      </button>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t">
                        <thead>
                          <tr><th scope="col">دستگاه</th><th scope="col">مکان</th><th scope="col">آخرین فعالیت</th><th scope="col" /></tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">Chrome روی macOS</th>
                            <td>تهران</td>
                            <td><span className="g v">همین نشست</span></td>
                            <td>—</td>
                          </tr>
                          <tr>
                            <th scope="row">اپ اندروید</th>
                            <td>تهران</td>
                            <td>۲ ساعت پیش</td>
                            <td>
                              <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">پایان نشست</button>
                            </td>
                          </tr>
                          <tr>
                            <th scope="row">Chrome روی Windows</th>
                            <td>کرج</td>
                            <td>۳ دی، ۱۸:۴۰</td>
                            <td>
                              <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">پایان نشست</button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>امنیت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>رمز عبور</span>
                            <span className="m s" style={{ display: 'block' }}>آخرین تغییر ۴۸ روز پیش</span>
                          </span>
                          <Link className="b" to="/recover" style={{ height: '32px', padding: '0 12px' }}>تغییر</Link>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>ورود دومرحله‌ای</span>
                            <span className="m s" style={{ display: 'block' }}>برای نقش مدیر عملیات الزامی است</span>
                          </span>
                          <span className="g v">فعال</span>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>چه چیزی خبر بدهیم</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk">
                        <label className="ckl">
                          <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                          <span>هشدار بحرانی خودرو<span className="m s" style={{ display: 'block' }}>پیامک و پوش</span></span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c1} onChange={v.c1_t} />
                          <span>ارجاع تیکت به من<span className="m s" style={{ display: 'block' }}>پوش</span></span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c2} onChange={v.c2_t} />
                          <span>سررسید فاکتور و تمدید<span className="m s" style={{ display: 'block' }}>ایمیل روزانه</span></span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c3} onChange={v.c3_t} />
                          <span>گزارش هفتگی ناوگان<span className="m s" style={{ display: 'block' }}>ایمیل، شنبه‌ها</span></span>
                        </label>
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
