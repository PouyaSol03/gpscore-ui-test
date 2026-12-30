import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { z: 0 },
}

export default function StockCount() {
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
                <div><h1>انبارگردانی</h1><p className="m">انبار مرکزی، شمارش ۷ دی ۱۴۰۵</p></div>
                <div className="f wr"><Link className="b" to="/audit">تاریخچه اصلاح‌ها</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/inventory">موجودی</Link>
                <Link to="/products">کالا</Link>
                <Link to="/stock-in">خرید و رسید</Link>
                <Link to="/stock-move">انتقال</Link>
                <Link to="/ret-customer">برگشت</Link>
                <Link to="/stock-count" aria-current="page">انبارگردانی</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">در سامانه</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱٬۲۸۴
                  </span>
                  <span className="m s">دستگاه</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">شمرده‌شده</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱٬۲۷۹
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">مغایرت</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۷
                  </span>
                  <span className="m s">۰٫۵٪</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">مانده</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۰
                  </span>
                  <span className="m s">قفسه</span>
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مغایرت‌ها</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '720px' }}>
                        <thead>
                          <tr>
                            <th scope="col">IMEI</th>
                            <th scope="col">در سامانه</th>
                            <th scope="col">در شمارش</th>
                            <th scope="col">دلیل</th>
                            <th scope="col" />
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row"><span className="id">352093081429902</span></th>
                            <td>انبار مرکزی</td>
                            <td><span className="g x">پیدا نشد</span></td>
                            <td>در دست بررسی</td>
                            <td><button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="done">ثبت دلیل</button></td>
                          </tr>
                          <tr>
                            <th scope="row"><span className="id">359000001207719</span></th>
                            <td>نصب‌شده</td>
                            <td><span className="g o">در قفسه C4</span></td>
                            <td>برگشت ثبت نشده</td>
                            <td><Link className="b" to="/repairs" style={{ height: '32px', padding: '0 12px' }}>ثبت برگشت</Link></td>
                          </tr>
                          <tr>
                            <th scope="row"><span className="id">352093081428110</span></th>
                            <td>نمایندگی کرج</td>
                            <td><span className="g o">در قفسه A2</span></td>
                            <td>حواله ناقص</td>
                            <td><Link className="b" to="/stock-move" style={{ height: '32px', padding: '0 12px' }}>اصلاح حواله</Link></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>بستن شمارش</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="m" style={{ marginBottom: '12px' }}>
                        هر اصلاح با دلیل، نام کاربر و زمان ثبت می‌شود و ردیف قبلی پاک نمی‌شود.
                      </p>
                      {v.z_off && (
                        <button className="b bp" onClick={v.z_do} style={{ width: '100%', height: '44px' }}>ارسال برای تأیید مدیر</button>
                      )}
                      {v.z_on && (
                        <p className="nt o">منتظر تأیید مدیر شرکت</p>
                      )}
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پیشرفت قفسه‌ها</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div>
                          <div className="sb"><span>قفسه A</span><span className="k">۴۲۰ از ۴۲۱</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '82%', background: 'var(--primary)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>قفسه B</span><span className="k">۵۱۲ از ۵۱۲</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '100%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>قفسه C</span><span className="k">۳۴۷ از ۳۵۱</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '68%', background: 'var(--faint)' }} />
                          </div>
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
