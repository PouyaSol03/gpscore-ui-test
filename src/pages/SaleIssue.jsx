import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  tabs: { m: [2,0] },
  toggles: { s: 0, d: 0 },
  fields: { f0: "کیان فرهادی، اصفهان" },
}

export default function SaleIssue() {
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
                <div><h1>حواله فروش و تحویل</h1><p className="m">حواله ۱۴۰۵-۵۱۴، سفارش ۱۴۰۵-۱۱۸۷</p></div>
                <div className="f wr"><Link className="b" to="/stock-move">انتقال بین انبارها</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/inventory">موجودی</Link>
                <Link to="/products">کالا</Link>
                <Link to="/stock-in">خرید و رسید</Link>
                <Link to="/stock-move">انتقال</Link>
                <Link to="/ret-customer">برگشت</Link>
                <Link to="/stock-count">انبارگردانی</Link>
              </nav>
              <div>
                <div className="sgm" role="group">
                  <button onClick={v.m_0} aria-pressed={v.m_a0}>حواله فروش</button>
                  <button onClick={v.m_1} aria-pressed={v.m_a1}>تحویل به نصاب</button>
                </div>
              </div>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>کالا</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '560px' }}>
                        <thead>
                          <tr>
                            <th scope="col">کالا</th>
                            <th scope="col">سفارش</th>
                            <th scope="col">رزرو</th>
                            <th scope="col">اسکن‌شده</th>
                            <th scope="col">مانده</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr><th scope="row">FMC130</th><td>۱۲</td><td>۱۰</td><td>۱۰</td><td><span className="g x">۲</span></td></tr>
                          <tr><th scope="row">سیم‌کارت</th><td>۱۲</td><td>۱۲</td><td>۱۲</td><td><span className="g v">۰</span></td></tr>
                          <tr><th scope="row">رله ۲۴ ولت</th><td>۱۲</td><td>۱۲</td><td>۱۲</td><td><span className="g v">۰</span></td></tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>سریال‌ها</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '560px' }}>
                        <thead>
                          <tr><th scope="col">IMEI</th><th scope="col">مدل</th><th scope="col">محل</th><th scope="col">وضعیت</th></tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row"><span className="id">352093081431502</span></th>
                            <td>FMC130</td>
                            <td>قفسه B4</td>
                            <td><span className="g v">اسکن شد</span></td>
                          </tr>
                          <tr>
                            <th scope="row"><span className="id">352093081431510</span></th>
                            <td>FMC130</td>
                            <td>قفسه B4</td>
                            <td><span className="g v">اسکن شد</span></td>
                          </tr>
                          <tr>
                            <th scope="row"><span className="id">352093081429902</span></th>
                            <td>FMC130</td>
                            <td>—</td>
                            <td><span className="g x">فروخته شده، قابل فروش نیست</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  {v.m_w0 && (
                    <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                        <div className="sb ch"><h2>حواله فروش</h2></div>
                        <div style={{ padding: '4px 20px 18px' }}>
                          <div className="stk" style={{ gap: '14px' }}>
                            <dl className="kv">
                              <dt>مشتری</dt>
                              <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/customer">ترابری سپهر</Link></dd>
                              <dt>پرداخت</dt>
                              <dd><span className="g v">کامل</span></dd>
                              <dt>مالکیت</dt>
                              <dd>با ثبت حواله</dd>
                            </dl>
                            {v.s_off && (
                              <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ثبت خروج فروش</button>
                            )}
                            {v.s_on && (
                              <div className="stk">
                                  <p className="nt v">مالکیت ۱۰ دستگاه به ترابری سپهر منتقل شد. کالا هنوز در انبار است.</p>
                                </div>
                            )}
                          </div>
                        </div>
                      </section>
                  )}
                  {v.m_w1 && (
                    <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                        <div className="sb ch"><h2>تحویل به نصاب</h2></div>
                        <div style={{ padding: '4px 20px 18px' }}>
                          <div className="stk" style={{ gap: '14px' }}>
                            <label className="fd">
                              <span>نصاب</span>
                              <select value={v.f0} onChange={v.f0_s}>
                                <option value="کیان فرهادی، اصفهان">کیان فرهادی، اصفهان</option>
                                <option value="رضا مرادی">رضا مرادی</option>
                              </select>
                            </label>
                            <dl className="kv">
                              <dt>مأموریت</dt>
                              <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/install-job">۲۲۱۸</Link></dd>
                              <dt>کالا نزد او</dt>
                              <dd>۲ دستگاه</dd>
                            </dl>
                            {v.d_off && (
                              <button className="b bp" onClick={v.d_do} style={{ width: '100%', height: '44px' }}>ثبت تحویل</button>
                            )}
                            {v.d_on && (
                              <div className="stk"><p className="nt v">منتظر تأیید کیان در اپ نصاب</p></div>
                            )}
                          </div>
                        </div>
                      </section>
                  )}
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>چهار رویداد جدا</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1"><span>خروج فروش</span><span className="m s" style={{ display: 'block' }}>مالکیت</span></span>
                          امروز
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>تحویل به نصاب</span>
                            <span className="m s" style={{ display: 'block' }}>جابه‌جایی</span>
                          </span>
                          ۸ دی
                        </div>
                        <div className="li"><span className="x1"><span>نصب روی خودرو</span></span>۸ و ۹ دی</div>
                        <div className="li">
                          <span className="x1">
                            <span>فعال‌سازی</span>
                            <span className="m s" style={{ display: 'block' }}>شروع گارانتی</span>
                          </span>
                          پس از تست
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
