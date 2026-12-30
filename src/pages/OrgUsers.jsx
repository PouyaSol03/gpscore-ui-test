import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarOrg from '../components/TopbarOrg.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-mk-home.css?inline'

const initial = {
  toggles: { s: 0, d: 0 },
  fields: { f0: "نادر بهرامی", f1: "", f2: "ناظر شیفت" },
  checks: { c0: true, c1: false, c2: false, c3: true, c4: false, c5: false },
}

export default function OrgUsers() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="users" panel="org" /></div>
          <div className="col">
            <TopbarOrg />
            <main className="body">
              <header className="sb wr">
                <div><h1>کاربران سازمان</h1><p className="m">ترابری سپهر، ۵ کاربر</p></div>
                <div className="f wr" />
              </header>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '780px' }}>
                        <thead>
                          <tr>
                            <th scope="col">کاربر</th>
                            <th scope="col">نقش</th>
                            <th scope="col">خودروها</th>
                            <th scope="col">موقعیت زنده</th>
                            <th scope="col">تاریخچه</th>
                            <th scope="col">فرمان</th>
                            <th scope="col" />
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">مجید سپهری</th>
                            <td>مدیر سازمان</td>
                            <td>همه</td>
                            <td><span className="g v">دارد</span></td>
                            <td><span className="g v">دارد</span></td>
                            <td><span className="g v">دارد</span></td>
                            <td>—</td>
                          </tr>
                          <tr>
                            <th scope="row">فرزانه یوسفی</th>
                            <td>مالی</td>
                            <td>—</td>
                            <td><span className="g ">ندارد</span></td>
                            <td><span className="g ">ندارد</span></td>
                            <td><span className="g ">ندارد</span></td>
                            <td><Link className="b" to="/org-users" style={{ height: '32px', padding: '0 12px' }}>ویرایش</Link></td>
                          </tr>
                          <tr>
                            <th scope="row">مهدی سلیمی</th>
                            <td>راننده</td>
                            <td>۱ خودرو</td>
                            <td><span className="g ">ندارد</span></td>
                            <td><span className="g ">ندارد</span></td>
                            <td><span className="g ">ندارد</span></td>
                            <td><Link className="b" to="/org-users" style={{ height: '32px', padding: '0 12px' }}>ویرایش</Link></td>
                          </tr>
                          <tr>
                            <th scope="row">نادر بهرامی</th>
                            <td>ناظر شیفت، سفارشی</td>
                            <td>۶ خودرو</td>
                            <td><span className="g v">دارد</span></td>
                            <td><span className="g ">ندارد</span></td>
                            <td><span className="g ">ندارد</span></td>
                            <td><Link className="b" to="/org-users" style={{ height: '32px', padding: '0 12px' }}>ویرایش</Link></td>
                          </tr>
                          <tr>
                            <th scope="row">ژاله امیدی</th>
                            <td>ناظر شیفت، سفارشی</td>
                            <td>۶ خودرو</td>
                            <td><span className="g v">دارد</span></td>
                            <td><span className="g ">ندارد</span></td>
                            <td><span className="g ">ندارد</span></td>
                            <td><Link className="b" to="/org-users" style={{ height: '32px', padding: '0 12px' }}>ویرایش</Link></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>نقش سفارشی، ناظر شیفت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="ckl"><input type="checkbox" checked={v.c0} onChange={v.c0_t} /><span>موقعیت زنده</span></label>
                        <label className="ckl"><input type="checkbox" checked={v.c1} onChange={v.c1_t} /><span>تاریخچه مسیر</span></label>
                        <label className="ckl"><input type="checkbox" checked={v.c2} onChange={v.c2_t} /><span>خروجی اکسل</span></label>
                        <label className="ckl"><input type="checkbox" checked={v.c3} onChange={v.c3_t} /><span>هشدارها</span></label>
                        <label className="ckl"><input type="checkbox" checked={v.c4} onChange={v.c4_t} /><span>فرمان به دستگاه</span></label>
                        <label className="ckl"><input type="checkbox" checked={v.c5} onChange={v.c5_t} /><span>فاکتورها</span></label>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>لغو فوری دسترسی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>کاربر</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="نادر بهرامی">نادر بهرامی</option>
                            <option value="ژاله امیدی">ژاله امیدی</option>
                          </select>
                        </label>
                        <p className="m s">همه نشست‌های کاربر همان لحظه بسته می‌شود.</p>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>لغو دسترسی</button>
                        )}
                        {v.s_on && (
                          <div className="stk"><p className="nt v">دسترسی نادر بهرامی لغو و ۱ نشست بسته شد</p></div>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>دعوت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>موبایل</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f1} onChange={v.f1_s} />
                        </label>
                        <label className="fd">
                          <span>نقش</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="ناظر شیفت">ناظر شیفت</option>
                            <option value="مدیر سازمان">مدیر سازمان</option>
                            <option value="مالی">مالی</option>
                          </select>
                        </label>
                        {v.d_off && (
                          <button className="b bp" onClick={v.d_do} style={{ width: '100%', height: '44px' }}>فرستادن دعوت</button>
                        )}
                        {v.d_on && (
                          <div className="stk"><p className="nt v">دعوت پیامک شد</p></div>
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
