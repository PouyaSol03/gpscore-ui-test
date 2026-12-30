import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarReseller from '../components/TopbarReseller.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-mk-home.css?inline'

const initial = {
  tabs: { t: [4,0] },
  rows: { t: [1,1,2,3] },
}

export default function RsStock() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="stock" panel="reseller" /></div>
          <div className="col">
            <TopbarReseller />
            <main className="body">
              <header className="sb wr">
                <div><h1>موجودی من</h1><p className="m">نمایندگی اصفهان، ۷۳ دستگاه و ۲۹ لوازم</p></div>
                <div className="f wr">
                  <Link className="b" to="/rs-return">برگشت کالا</Link>
                  <Link className="b bp" to="/reseller-order">درخواست کالا</Link>
                </div>
              </header>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">امانی</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۵۴
                  </span>
                  <span className="m s">از سقف ۶۰</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">خریداری‌شده</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۴۸
                  </span>
                  <span className="m s">دستگاه و لوازم</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">در راه</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۲۰
                  </span>
                  <span className="m s">FMC130</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">معیوب</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۲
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
                        <button onClick={v.t_1} aria-pressed={v.t_a1}>امانی</button>
                        <button onClick={v.t_2} aria-pressed={v.t_a2}>خریداری</button>
                        <button onClick={v.t_3} aria-pressed={v.t_a3}>معیوب</button>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '760px' }}>
                        <thead>
                          <tr>
                            <th scope="col">سریال</th>
                            <th scope="col">مدل</th>
                            <th scope="col">نوع</th>
                            <th scope="col">از تاریخ</th>
                            <th scope="col">وضعیت</th>
                            <th scope="col" />
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ display: v.t_r0 }}>
                            <th scope="row"><span className="id">352093081429308</span></th>
                            <td>FMC130</td>
                            <td>امانی</td>
                            <td>۱۸ آذر</td>
                            <td><span className="g v">آزاد</span></td>
                            <td><Link className="b" to="/rs-activate" style={{ height: '32px', padding: '0 12px' }}>فعال‌سازی</Link></td>
                          </tr>
                          <tr style={{ display: v.t_r1 }}>
                            <th scope="row"><span className="id">352093081429316</span></th>
                            <td>FMC130</td>
                            <td>امانی</td>
                            <td>۱۸ آذر</td>
                            <td><span className="g u">رزرو کاشی نقش جهان</span></td>
                            <td><Link className="b" to="/rs-activate" style={{ height: '32px', padding: '0 12px' }}>فعال‌سازی</Link></td>
                          </tr>
                          <tr style={{ display: v.t_r2 }}>
                            <th scope="row"><span className="id">359000001207115</span></th>
                            <td>GT06N</td>
                            <td>خریداری</td>
                            <td>۲۹ آبان</td>
                            <td><span className="g v">آزاد</span></td>
                            <td><Link className="b" to="/rs-activate" style={{ height: '32px', padding: '0 12px' }}>فعال‌سازی</Link></td>
                          </tr>
                          <tr style={{ display: v.t_r3 }}>
                            <th scope="row"><span className="id">359000001207123</span></th>
                            <td>GT06N</td>
                            <td>خریداری</td>
                            <td>۲۹ آبان</td>
                            <td><span className="g x">روشن نمی‌شود</span></td>
                            <td><Link className="b" to="/rs-return" style={{ height: '32px', padding: '0 12px' }}>برگشت</Link></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>جمع هر کالا</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t">
                        <thead><tr><th scope="col">کالا</th><th scope="col">امانی</th><th scope="col">خریداری</th></tr></thead>
                        <tbody>
                          <tr><th scope="row">FMC130</th><td>۳۲</td><td>۱۴</td></tr>
                          <tr><th scope="row">GT06N</th><td>۱۸</td><td>۹</td></tr>
                          <tr><th scope="row">دکمه اضطراری</th><td><span className="g x">۴</span></td><td>۰</td></tr>
                          <tr><th scope="row">رله ۱۲ ولت</th><td>۰</td><td>۲۵</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>کالای امانی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="m">مالکیت با فروش به مشتری یا تسویه به شما منتقل می‌شود. تا آن زمان به نام شرکت است.</p>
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
