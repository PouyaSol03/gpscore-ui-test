import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { t: [3,0] },
  rows: { t: [1,1,2,2,2] },
  toggles: { s: 0 },
}

export default function Settle() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="fin" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>کمیسیون و تسویه</h1><p className="m">دی ۱۴۰۵، نمایندگان و بازاریابان</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/invoices">فاکتورها</Link>
                <Link to="/payments">پرداخت‌ها</Link>
                <Link to="/credit">اعتبار</Link>
                <Link to="/tax-settings">مالیات</Link>
                <Link to="/settle" aria-current="page">کمیسیون و تسویه</Link>
              </nav>
              <nav className="stp" aria-label="مرحله‌ها">
                <Link className="dn" to="/marketers"><i>✓</i>فروش منتسب</Link>
                <Link className="cu" aria-current="step" to="/settle"><i>۲</i>محاسبه و تأیید</Link>
                <Link className="" to="/payments"><i>۳</i>پرداخت</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">محاسبه‌شده</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۲۱٫۴
                  </span>
                  <span className="m s">میلیون تومان</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">منتظر تأیید</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۴۸٫۹
                  </span>
                  <span className="m s">میلیون تومان</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">قابل پرداخت</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۶٫۲
                  </span>
                  <span className="m s">میلیون تومان</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">برگشت‌خورده</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۱٫۱
                  </span>
                  <span className="m s">۲ مورد</span>
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden' }}>
                    <div style={{ padding: '14px 20px' }}>
                      <div className="sgm" role="group">
                        <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                        <button onClick={v.t_1} aria-pressed={v.t_a1}>نماینده</button>
                        <button onClick={v.t_2} aria-pressed={v.t_a2}>بازاریاب</button>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '720px' }}>
                        <thead>
                          <tr>
                            <th scope="col">گیرنده</th>
                            <th scope="col">بابت</th>
                            <th scope="col">مبنا</th>
                            <th scope="col">مبلغ</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ display: v.t_r0 }}>
                            <th scope="row">نمایندگی شیراز</th>
                            <td>تمدید و فروش</td>
                            <td>۳۱۸٬۳۰۰٬۰۰۰</td>
                            <td>۳۸٬۲۰۰٬۰۰۰</td>
                            <td><span className="g o">منتظر تأیید</span></td>
                          </tr>
                          <tr style={{ display: v.t_r1 }}>
                            <th scope="row">نمایندگی اصفهان</th>
                            <td>تمدید ۴۱ خودرو</td>
                            <td>۱۹٬۶۸۰٬۰۰۰</td>
                            <td>۱٬۹۶۸٬۰۰۰</td>
                            <td><span className="g v">قابل پرداخت</span></td>
                          </tr>
                          <tr style={{ display: v.t_r2 }}>
                            <th scope="row">آرمان ربیعی</th>
                            <td>۱۲ دستگاه، ترابری سپهر</td>
                            <td>۴۳٬۰۰۰٬۰۰۰</td>
                            <td>۲٬۰۱۶٬۰۰۰</td>
                            <td><span className="g o">منتظر تأیید</span></td>
                          </tr>
                          <tr style={{ display: v.t_r3 }}>
                            <th scope="row">لیلا صابری</th>
                            <td>۹ دستگاه</td>
                            <td>۲۸٬۸۰۰٬۰۰۰</td>
                            <td>۱٬۵۱۲٬۰۰۰</td>
                            <td><span className="g v">پرداخت‌شده</span></td>
                          </tr>
                          <tr style={{ display: v.t_r4 }}>
                            <th scope="row">نوید فلاح</th>
                            <td>برگشت ۲ دستگاه</td>
                            <td><bdi dir="ltr">−۶٬۴۰۰٬۰۰۰</bdi></td>
                            <td><bdi dir="ltr">−۲۴۰٬۰۰۰</bdi></td>
                            <td><span className="g x">برگشت‌خورده</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 340px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>آرمان ربیعی، ترابری سپهر</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv"><dt>۱۲ دستگاه × ۱۲۰٬۰۰۰</dt><dd>۱٬۴۴۰٬۰۰۰</dd><dt>۱۰٪ اولین اشتراک</dt><dd>۵۷۶٬۰۰۰</dd></dl>
                      <div className="sb" style={{ borderTop: '1.5px solid var(--ink)', marginTop: '14px', paddingTop: '12px' }}>
                        <span className="k">پورسانت</span>
                        <span>
                          <span style={{ fontSize: '22px', fontWeight: 600 }}>۲٬۰۱۶٬۰۰۰</span>
                          {' '}
                          <span className="m s">تومان</span>
                        </span>
                      </div>
                      <div className="stk" style={{ marginTop: '16px' }}>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>تأیید پورسانت</button>
                        )}
                        {v.s_on && (
                          <><p className="nt v">تأیید شد و قابل پرداخت است</p><Link className="b bp" to="/payments">رفتن به پرداخت</Link></>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>قاعده برگشت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="m">اگر کالا برگردد یا قرارداد لغو شود، پورسانت همان مورد منفی ثبت می‌شود و ردیف قبلی می‌ماند.</p>
                      <Link className="b" to="/reseller-file" style={{ width: '100%', marginTop: '12px' }}>ثبت برگشت کالا</Link>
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
