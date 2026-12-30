import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { m: 0 },
  fields: { f0: "انبار مرکزی", f1: "نمایندگی اصفهان", f2: "امانی", f3: "TPX-44120" },
}

export default function StockMove() {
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
                <div><h1>انتقال بین انبارها</h1><p className="m">حواله ۱۴۰۵-۵۱۲، انبار مرکزی به نمایندگی اصفهان</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/inventory">موجودی</Link>
                <Link to="/products">کالا</Link>
                <Link to="/stock-in">خرید و رسید</Link>
                <Link to="/stock-move" aria-current="page">انتقال</Link>
                <Link to="/ret-customer">برگشت</Link>
                <Link to="/stock-count">انبارگردانی</Link>
              </nav>
              <nav className="stp" aria-label="مرحله‌ها">
                <Link className="dn" to="/reseller-order"><i>✓</i>درخواست کالا</Link>
                <Link className="cu" aria-current="step" to="/stock-move"><i>۲</i>حواله و ارسال</Link>
                <Link className="" to="/reseller"><i>۳</i>دریافت و فروش</Link>
                <Link className="" to="/settle"><i>۴</i>تسویه</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch">
                      <h2>دستگاه‌های حواله</h2>
                      <button className="b" style={{ height: '36px' }} data-mock="done">اسکن سریال</button>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '600px' }}>
                        <thead>
                          <tr>
                            <th scope="col">IMEI</th>
                            <th scope="col">مدل</th>
                            <th scope="col">وضعیت کالا</th>
                            <th scope="col">مالکیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row"><span className="id">352093081432005</span></th>
                            <td>FMC130</td>
                            <td><span className="g v">نو</span></td>
                            <td>امانی</td>
                          </tr>
                          <tr>
                            <th scope="row"><span className="id">352093081432013</span></th>
                            <td>FMC130</td>
                            <td><span className="g v">نو</span></td>
                            <td>امانی</td>
                          </tr>
                          <tr>
                            <th scope="row"><span className="id">352093081432021</span></th>
                            <td>FMC130</td>
                            <td><span className="g v">نو</span></td>
                            <td>امانی</td>
                          </tr>
                          <tr>
                            <th scope="row"><span className="id">359000001210017</span></th>
                            <td>GT06N</td>
                            <td><span className="g v">نو</span></td>
                            <td>فروش قطعی</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p className="m" style={{ padding: '12px 20px' }}>۴ از ۲۰ دستگاه اسکن شده</p>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>حواله</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>از</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="انبار مرکزی">انبار مرکزی</option>
                            <option value="انبار کرج">انبار کرج</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>به</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="نمایندگی اصفهان">نمایندگی اصفهان</option>
                            <option value="رضا مرادی، نصاب">رضا مرادی، نصاب</option>
                            <option value="قرنطینه">قرنطینه</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>نوع</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="امانی">امانی</option>
                            <option value="فروش قطعی">فروش قطعی</option>
                            <option value="برگشت">برگشت</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>بارنامه</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f3} onChange={v.f3_s} />
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>جابه‌جایی فیزیکی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      {v.m_off && (
                        <button className="b bp" onClick={v.m_do} style={{ width: '100%', height: '44px' }}>ثبت خروج از انبار</button>
                      )}
                      {v.m_on && (
                        <p className="nt o">در راه. تا تحویل نماینده، موجودی «در راه» است.</p>
                      )}
                      <p className="m s" style={{ marginTop: '12px' }}>
                        خروج کالا مالکیت را عوض نمی‌کند. مالکیت با فروش قطعی یا تسویه منتقل می‌شود.
                      </p>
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
