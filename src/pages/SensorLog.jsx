import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  tabs: { t: [3,0] },
  rows: { t: [1,1,2,2,1] },
}

export default function SensorLog() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="devices" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>تاریخچه مقدار و خطا</h1><p className="m">FS-20418، سطح سوخت، ایسوزو NPR</p></div>
                <div className="f wr"><Link className="b" to="/sensor-chart">نمودار</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/sims">سیم‌کارت‌ها</Link>
                <Link to="/device-import">ورود گروهی دستگاه</Link>
                <Link to="/device-swap">تعویض دستگاه</Link>
                <Link to="/sensors">انواع سنسور</Link>
                <Link to="/sensor-calib">کالیبراسیون</Link>
                <Link to="/model-profile">پیکربندی مدل</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">مقدار امروز</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱٬۲۰۴
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">خطا</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۹
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">بیرون از بازه</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۶
                  </span>
                  <span className="m s">کمتر از ۰ لیتر</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">قطع ارتباط</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۳
                  </span>
                  <span className="m s" />
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden' }}>
                    <div className="sb wr" style={{ padding: '14px 20px' }}>
                      <div className="sgm" role="group">
                        <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                        <button onClick={v.t_1} aria-pressed={v.t_a1}>معتبر</button>
                        <button onClick={v.t_2} aria-pressed={v.t_a2}>خطا</button>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '720px' }}>
                        <thead>
                          <tr>
                            <th scope="col">زمان</th>
                            <th scope="col">خام</th>
                            <th scope="col">مقدار</th>
                            <th scope="col">کیفیت</th>
                            <th scope="col">چه شد</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ display: v.t_r0 }}>
                            <th scope="row">۱۵:۳۸:۴۶</th>
                            <td>۲٫۱۸ ولت</td>
                            <td>۱۶۸ لیتر</td>
                            <td><span className="g v">معتبر</span></td>
                            <td>نمایش داده شد</td>
                          </tr>
                          <tr style={{ display: v.t_r1 }}>
                            <th scope="row">۱۵:۲۰:۱۰</th>
                            <td>۲٫۲۰ ولت</td>
                            <td>۱۷۰ لیتر</td>
                            <td><span className="g v">معتبر</span></td>
                            <td>افت ناگهانی ثبت شد</td>
                          </tr>
                          <tr style={{ display: v.t_r2 }}>
                            <th scope="row">۱۴:۰۲:۳۱</th>
                            <td>۰٫۰۰ ولت</td>
                            <td>—</td>
                            <td><span className="g x">قطع سنسور</span></td>
                            <td>خطا ثبت شد، بدون نمایش</td>
                          </tr>
                          <tr style={{ display: v.t_r3 }}>
                            <th scope="row">۱۱:۴۷:۰۵</th>
                            <td>۵٫۰۰ ولت</td>
                            <td>—</td>
                            <td><span className="g x">بیرون از بازه</span></td>
                            <td>خطا ثبت شد، بدون نمایش</td>
                          </tr>
                          <tr style={{ display: v.t_r4 }}>
                            <th scope="row">۰۹:۱۲:۴۴</th>
                            <td>۱٫۹۶ ولت</td>
                            <td>۱۵۱ لیتر</td>
                            <td><span className="g v">معتبر</span></td>
                            <td>نمایش داده شد</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>خرابی یا رخداد واقعی؟</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="m">۹ خطا همه هنگام روشن شدن موتور است. الگو به اتصال سست می‌خورد، نه به کم شدن سوخت.</p>
                      <div style={{ height: '14px' }} />
                      <Link className="b" to="/new-ticket" style={{ width: '100%' }}>ثبت بازدید</Link>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>سنسور</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>نصب</dt>
                        <dd>۳ آبان ۱۴۰۵</dd>
                        <dt>نصاب</dt>
                        <dd>مهسا نوری</dd>
                        <dt>کالیبراسیون</dt>
                        <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/sensor-calib">۳ آبان ۱۴۰۵</Link></dd>
                        <dt>گارانتی</dt>
                        <dd>تا ۳ اردیبهشت ۱۴۰۶</dd>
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
