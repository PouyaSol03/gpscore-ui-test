import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  tabs: { t: [4,0] },
  rows: { t: [13,2,1] },
  toggles: { s: 0 },
  fields: { f0: "ایسوزو NPR، ۳۴۵", f1: "جریمه", f2: "۷ دی ۱۴۰۵", f3: "۱۱:۲۰", f4: "", f5: "راننده" },
}

export default function Violations() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="vehicle" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>تخلف و رخداد</h1><p className="m">ثبت دستی، بدون اتصال به سامانه‌های دولتی</p></div>
                <div className="f wr"><Link className="b" to="/costs">هزینه‌ها</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/fleet-dash">نمای ناوگان</Link>
                <Link to="/vehicles">خودروها</Link>
                <Link to="/service">سرویس و مدارک</Link>
                <Link to="/costs">هزینه و سوخت</Link>
                <Link to="/transfer">انتقال مالکیت</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden' }}>
                    <div className="sb wr" style={{ padding: '14px 20px' }}>
                      <div className="sgm" role="group">
                        <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                        <button onClick={v.t_1} aria-pressed={v.t_a1}>جریمه</button>
                        <button onClick={v.t_2} aria-pressed={v.t_a2}>تصادف</button>
                        <button onClick={v.t_3} aria-pressed={v.t_a3}>پرداخت‌نشده</button>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '800px' }}>
                        <thead>
                          <tr>
                            <th scope="col">تاریخ</th>
                            <th scope="col">خودرو</th>
                            <th scope="col">راننده</th>
                            <th scope="col">نوع</th>
                            <th scope="col">مبلغ، تومان</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ display: v.t_r0 }}>
                            <th scope="row">۵ دی</th>
                            <td><Plate serial="IR68-217A48" width={130} style={{ flex: 'none' }} /></td>
                            <td>سعید قاسمی</td>
                            <td>سرعت، آزادراه</td>
                            <td>۳۰۰٬۰۰۰</td>
                            <td><span className="g o">پرداخت‌نشده</span></td>
                          </tr>
                          <tr style={{ display: v.t_r1 }}>
                            <th scope="row">۲ دی</th>
                            <td><Plate serial="IR77-326A45" width={130} style={{ flex: 'none' }} /></td>
                            <td>حامد نیکو</td>
                            <td>برخورد با ستون انبار</td>
                            <td>۸٬۴۰۰٬۰۰۰</td>
                            <td><span className="g u">بیمه</span></td>
                          </tr>
                          <tr style={{ display: v.t_r2 }}>
                            <th scope="row">۲۱ آذر</th>
                            <td><Plate serial="IR77-345A12" width={130} style={{ flex: 'none' }} /></td>
                            <td>رضا مرادی</td>
                            <td>توقف ممنوع</td>
                            <td>۱۵۰٬۰۰۰</td>
                            <td><span className="g v">پرداخت شد</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch">
                      <h2>راننده در آن لحظه</h2>
                      <Link className="b" to="/replay" style={{ height: '32px', padding: '0 12px' }}>بازپخش ۵ دی، ۱۱:۲۰</Link>
                    </div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="m">راننده از روی مأموریت همان ساعت پیشنهاد می‌شود. مسیر همان زمان هم در بازپخش باز می‌شود.</p>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>ثبت تازه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>خودرو</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="ایسوزو NPR، ۳۴۵">ایسوزو NPR، ۳۴۵</option>
                            <option value="آمیکو، ۳۲۶">آمیکو، ۳۲۶</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>نوع</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="جریمه">جریمه</option>
                            <option value="تصادف">تصادف</option>
                            <option value="خرابی در راه">خرابی در راه</option>
                            <option value="سرقت بار">سرقت بار</option>
                          </select>
                        </label>
                        <div className="g2">
                          <label className="fd"><span>تاریخ</span><input type="text" placeholder="" value={v.f2} onChange={v.f2_s} /></label>
                          <label className="fd"><span>ساعت</span><input type="text" placeholder="" value={v.f3} onChange={v.f3_s} /></label>
                        </div>
                        <label className="fd">
                          <span>مبلغ، تومان</span>
                          <input type="text" placeholder="" value={v.f4} onChange={v.f4_s} />
                        </label>
                        <label className="fd">
                          <span>به حساب</span>
                          <select value={v.f5} onChange={v.f5_s}>
                            <option value="راننده">راننده</option>
                            <option value="شرکت">شرکت</option>
                            <option value="بیمه">بیمه</option>
                          </select>
                        </label>
                        <button className="b" data-mock="upload">افزودن تصویر</button>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ثبت</button>
                        )}
                        {v.s_on && (
                          <div className="stk"><p className="nt v">ثبت شد و در پرونده خودرو و راننده آمد</p></div>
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
