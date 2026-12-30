import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  tabs: { r: [3,0] },
  toggles: { a: 0, s: 0 },
  fields: { f0: "۲۲۱۳، پژو ۲۰۷", f1: "" },
}

export default function RetInstaller() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="stock" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>برگشت از نصاب</h1><p className="m">کالای نزد نصاب با حواله و مصرف واقعی تطبیق می‌شود</p></div>
                <div className="f wr"><Link className="b" to="/ret-customer">برگشت مشتری</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/inventory">موجودی</Link>
                <Link to="/products">کالا</Link>
                <Link to="/stock-in">خرید و رسید</Link>
                <Link to="/stock-move">انتقال</Link>
                <Link to="/ret-customer" aria-current="page">برگشت</Link>
                <Link to="/stock-count">انبارگردانی</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>امید حیدری، حواله ۲۲۰۸</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '560px' }}>
                        <thead>
                          <tr>
                            <th scope="col">کالا</th>
                            <th scope="col">تحویل</th>
                            <th scope="col">نصب‌شده</th>
                            <th scope="col">برگشت</th>
                            <th scope="col">اختلاف</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr><th scope="row">FMC130</th><td>۶</td><td>۴</td><td>۲</td><td><span className="g v">۰</span></td></tr>
                          <tr><th scope="row">رله ۲۴ ولت</th><td>۶</td><td>۴</td><td>۱</td><td><span className="g x">۱</span></td></tr>
                          <tr><th scope="row">سیم نصب</th><td>۶</td><td>۵</td><td>۱</td><td><span className="g v">۰</span></td></tr>
                          <tr><th scope="row">سیم‌کارت</th><td>۶</td><td>۴</td><td>۲</td><td><span className="g v">۰</span></td></tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>سریال‌های برگشتی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>352093081431502</span>
                            <span className="m s" style={{ display: 'block' }}>FMC130، جعبه باز نشده</span>
                          </span>
                          <span className="g v">سالم</span>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>352093081431677</span>
                            <span className="m s" style={{ display: 'block' }}>FMC130، جعبه باز</span>
                          </span>
                          <span className="g o">تست لازم</span>
                        </div>
                      </div>
                      {v.a_off && (
                        <div style={{ marginTop: '12px' }}><button className="b" onClick={v.a_do}>اسکن سریال بعدی</button></div>
                      )}
                      {v.a_on && (
                        <p className="nt o" style={{ marginTop: '12px' }}>
                            352093081429175 در حواله ۲۲۰۸ نیست. به نام مهسا نوری ثبت شده است.
                          </p>
                      )}
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>یک رله کم است</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <div className="sgm" role="group">
                          <button onClick={v.r_0} aria-pressed={v.r_a0}>مصرف شد</button>
                          <button onClick={v.r_1} aria-pressed={v.r_a1}>گم شد</button>
                          <button onClick={v.r_2} aria-pressed={v.r_a2}>خراب بود</button>
                        </div>
                        {v.r_w0 && (
                          <label className="fd">
                              <span>در کدام نصب</span>
                              <select value={v.f0} onChange={v.f0_s}>
                                <option value="۲۲۱۳، پژو ۲۰۷">۲۲۱۳، پژو ۲۰۷</option>
                                <option value="۲۲۱۱، تاکسی ونک">۲۲۱۱، تاکسی ونک</option>
                              </select>
                            </label>
                        )}
                        {v.r_w1 && (
                          <p className="nt o">۲۸۰٬۰۰۰ تومان در حساب نصاب ثبت می‌شود، پس از تأیید مدیر انبار.</p>
                        )}
                        {v.r_w2 && (
                          <label className="fd"><span>توضیح</span><input type="text" placeholder="" value={v.f1} onChange={v.f1_s} /></label>
                        )}
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ثبت برگشت</button>
                        )}
                        {v.s_on && (
                          <div className="stk">
                              <p className="nt v">برگشت ثبت شد. دستگاه سالم به موجودی و دستگاه باز به صف تست رفت.</p>
                              <Link className="b" to="/inventory">دیدن موجودی</Link>
                            </div>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>نزد نصابان</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>رضا مرادی</span>
                            <span className="m s" style={{ display: 'block' }}>۳ دستگاه، ۲ روز</span>
                          </span>
                          <span className="g v">عادی</span>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>مهسا نوری</span>
                            <span className="m s" style={{ display: 'block' }}>۲ دستگاه، ۱ روز</span>
                          </span>
                          <span className="g v">عادی</span>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>امید حیدری</span>
                            <span className="m s" style={{ display: 'block' }}>۲ دستگاه، ۱۹ روز</span>
                          </span>
                          <span className="g x">دیر</span>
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
