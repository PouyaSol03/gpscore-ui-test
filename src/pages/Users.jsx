import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { t: [4,0] },
  rows: { t: [1,1,1,2,3] },
  toggles: { u: 0 },
  fields: { f0: "جواد کریمی، پخش مهرآوران", f1: "", f2: "مدیر ناوگان" },
}

export default function Users() {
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
                <div><h1>کاربران</h1><p className="m">۸۶ کاربر در ۳ سازمان</p></div>
                <div className="f wr">
                  <Link className="b" to="/companies">سازمان‌ها</Link>
                  <Link className="b" to="/roles">نقش‌ها</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/settings">سرویس‌ها</Link>
                <Link to="/users" aria-current="page">کاربران</Link>
                <Link to="/roles">نقش و دسترسی</Link>
                <Link to="/templates">قالب پیام</Link>
                <Link to="/api-keys">کلید API</Link>
                <Link to="/branches">شعبه‌ها</Link>
                <Link to="/warranty">گارانتی</Link>
                <Link to="/audit">حسابرسی</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden' }}>
                    <div style={{ padding: '14px 20px' }}>
                      <div className="sgm" role="group">
                        <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                        <button onClick={v.t_1} aria-pressed={v.t_a1}>شرکت</button>
                        <button onClick={v.t_2} aria-pressed={v.t_a2}>نماینده</button>
                        <button onClick={v.t_3} aria-pressed={v.t_a3}>مشتری</button>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '760px' }}>
                        <thead>
                          <tr>
                            <th scope="col">کاربر</th>
                            <th scope="col">نقش</th>
                            <th scope="col">محدوده</th>
                            <th scope="col">ورود دومرحله‌ای</th>
                            <th scope="col">آخرین ورود</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ display: v.t_r0 }}>
                            <th scope="row">
                              سمیرا کاظمی
                              <span className="m s" style={{ display: 'block' }}><bdi dir="ltr">۰۹۱۲···۲۲۰۴</bdi></span>
                            </th>
                            <td>مدیر عملیات</td>
                            <td>همه پروژه‌ها</td>
                            <td><span className="g v">فعال</span></td>
                            <td>امروز ۰۹:۱۲</td>
                          </tr>
                          <tr style={{ display: v.t_r1 }}>
                            <th scope="row">
                              فرزاد مالکی
                              <span className="m s" style={{ display: 'block' }}><bdi dir="ltr">۰۹۱۲···۷۱۸۰</bdi></span>
                            </th>
                            <td>کارشناس مالی</td>
                            <td>مالی</td>
                            <td><span className="g v">فعال</span></td>
                            <td>امروز ۰۸:۵۰</td>
                          </tr>
                          <tr style={{ display: v.t_r2 }}>
                            <th scope="row">
                              رضا مرادی
                              <span className="m s" style={{ display: 'block' }}><bdi dir="ltr">۰۹۱۲···۳۳۴۱</bdi></span>
                            </th>
                            <td>نصاب</td>
                            <td>مأموریت‌های خودش</td>
                            <td><span className="g ">لازم نیست</span></td>
                            <td>امروز ۰۸:۴۱</td>
                          </tr>
                          <tr style={{ display: v.t_r3 }}>
                            <th scope="row">
                              حامد رستگار
                              <span className="m s" style={{ display: 'block' }}><bdi dir="ltr">۰۹۱۳···۶۶۲۰</bdi></span>
                            </th>
                            <td>نماینده</td>
                            <td>نمایندگی اصفهان</td>
                            <td><span className="g x">خاموش</span></td>
                            <td>دیروز</td>
                          </tr>
                          <tr style={{ display: v.t_r4 }}>
                            <th scope="row">
                              مجید سپهری
                              <span className="m s" style={{ display: 'block' }}><bdi dir="ltr">۰۹۱۳···۷۱۲۰</bdi></span>
                            </th>
                            <td>مشتری سازمانی</td>
                            <td>ترابری سپهر</td>
                            <td><span className="g v">فعال</span></td>
                            <td>دیروز</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 340px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>قطع دسترسی فوری</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="m" style={{ marginBottom: '12px' }}>
                        مشتری سازمانی دسترسی یک کارمند را لغو می‌کند. دیدن موقعیت همان لحظه بسته می‌شود.
                      </p>
                      <label className="fd">
                        <span>کاربر</span>
                        <select value={v.f0} onChange={v.f0_s}>
                          <option value="جواد کریمی، پخش مهرآوران">جواد کریمی، پخش مهرآوران</option>
                          <option value="مینا سعادت">مینا سعادت</option>
                        </select>
                      </label>
                      <div style={{ marginTop: '14px' }}>
                        {v.u_off && (
                          <button className="b" onClick={v.u_do} style={{ width: '100%', height: '44px', color: 'var(--danger)' }}>
                              لغو دسترسی
                            </button>
                        )}
                        {v.u_on && (
                          <p className="nt v">۲ نشست بسته شد و دسترسی لغو شد، ۱۵:۴۴</p>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>دعوت کاربر</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>موبایل</span>
                          <input type="text" placeholder="۰۹…" value={v.f1} onChange={v.f1_s} />
                        </label>
                        <label className="fd">
                          <span>نقش</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="مدیر ناوگان">مدیر ناوگان</option>
                            <option value="اپراتور مرکز کنترل">اپراتور مرکز کنترل</option>
                            <option value="حسابرس">حسابرس</option>
                          </select>
                        </label>
                        <button className="b bp" data-mock="done">فرستادن دعوت</button>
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
