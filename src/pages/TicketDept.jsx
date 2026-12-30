import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  tabs: { u: [3,0] },
  toggles: { s: 0 },
  fields: { f0: "سارا نجفی، ۱۱ تیکت", f1: "فرزاد مالکی، ۹ تیکت", f2: "آرمان ربیعی", f3: "پیش‌فاکتور ۳۳۹۱ در درگاه نامشخص مانده" },
  checks: { c0: true },
}

export default function TicketDept() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="tickets" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>ارجاع بین واحدها</h1><p className="m">تیکت ۲۲۱۳، پول کم شده و تمدید نشده</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/tickets" aria-current="page">تیکت‌ها</Link>
                <Link to="/complaints">شکایت‌ها</Link>
                <Link to="/survey">رضایت</Link>
                <Link to="/outage">وضعیت سرویس</Link>
                <Link to="/help">راهنما</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>گردش تیکت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>ثبت شد</span>
                            <span className="m s" style={{ display: 'block' }}>مشتری، پخش مهرآوران</span>
                          </span>
                          امروز ۱۵:۳۱
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>واحد فنی</span>
                            <span className="m s" style={{ display: 'block' }}>فرزاد مالکی: مشکل فنی نیست، پرداخت نامشخص است</span>
                          </span>
                          ۱۲ دقیقه
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>واحد مالی</span>
                            <span className="m s" style={{ display: 'block' }}>منتظر بررسی درگاه</span>
                          </span>
                          <span className="g o">اکنون</span>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>بار هر واحد</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '560px' }}>
                        <thead>
                          <tr>
                            <th scope="col">واحد</th>
                            <th scope="col">باز</th>
                            <th scope="col">بی‌پاسخ</th>
                            <th scope="col">میانگین پاسخ</th>
                            <th scope="col">نفر حاضر</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr><th scope="row">فنی</th><td>۲۸</td><td>۳</td><td>۴۶ دقیقه</td><td>۴</td></tr>
                          <tr>
                            <th scope="row">مالی</th>
                            <td>۱۱</td>
                            <td><span className="g x">۳</span></td>
                            <td>۱ ساعت و ۵۰ دقیقه</td>
                            <td>۱</td>
                          </tr>
                          <tr><th scope="row">فروش</th><td>۸</td><td>۰</td><td>۳۴ دقیقه</td><td>۳</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>ارجاع تازه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <div className="sgm" role="group">
                          <button onClick={v.u_0} aria-pressed={v.u_a0}>مالی</button>
                          <button onClick={v.u_1} aria-pressed={v.u_a1}>فنی</button>
                          <button onClick={v.u_2} aria-pressed={v.u_a2}>فروش</button>
                        </div>
                        {v.u_w0 && (
                          <label className="fd">
                              <span>مسئول</span>
                              <select value={v.f0} onChange={v.f0_s}>
                                <option value="سارا نجفی، ۱۱ تیکت">سارا نجفی، ۱۱ تیکت</option>
                                <option value="صف واحد مالی">صف واحد مالی</option>
                              </select>
                            </label>
                        )}
                        {v.u_w1 && (
                          <label className="fd">
                              <span>مسئول</span>
                              <select value={v.f1} onChange={v.f1_s}>
                                <option value="فرزاد مالکی، ۹ تیکت">فرزاد مالکی، ۹ تیکت</option>
                                <option value="مهسا نوری، ۶ تیکت">مهسا نوری، ۶ تیکت</option>
                              </select>
                            </label>
                        )}
                        {v.u_w2 && (
                          <label className="fd">
                              <span>مسئول</span>
                              <select value={v.f2} onChange={v.f2_s}>
                                <option value="آرمان ربیعی">آرمان ربیعی</option>
                                <option value="لیلا صابری">لیلا صابری</option>
                              </select>
                            </label>
                        )}
                        <label className="fd">
                          <span>یادداشت برای همکار</span>
                          <textarea placeholder="" value={v.f3} onChange={v.f3_s} />
                          <span className="m s">مشتری این متن را نمی‌بیند</span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                          <span>مهلت پاسخ از نو حساب نشود</span>
                        </label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ارجاع</button>
                        )}
                        {v.s_on && (
                          <div className="stk">
                              <p className="nt v">به واحد مالی رفت. مشتری نام واحد تازه را می‌بیند.</p>
                              <Link className="b" to="/ticket">برگشت به تیکت</Link>
                            </div>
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
