import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  fields: { f0: "همه", f1: "۳۰ روز گذشته" },
}

export default function DefectReport() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="replay" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>معیوب و مرجوعی</h1><p className="m">شش ماه گذشته، ۱۳۱ دستگاه</p></div>
                <div className="f wr">
                  <Link className="b" to="/reports">همه گزارش‌ها</Link>
                  <Link className="b bp" to="/reports">خروجی اکسل</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/reports">گزارش‌ها</Link>
                <Link to="/trips">سفرها و توقف‌ها</Link>
                <Link to="/replay">بازپخش مسیر</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">GT06N</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۶٫۱٪
                  </span>
                  <span className="m s">از ۱٬۴۲۰</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">A210</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۳٫۲٪
                  </span>
                  <span className="m s">از ۶۱۰</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">FMC130</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱٫۴٪
                  </span>
                  <span className="m s">از ۱٬۷۱۸</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">هزینه گارانتی</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۷۴
                  </span>
                  <span className="m s">میلیون تومان</span>
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>علت خرابی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div>
                          <div className="sb"><span>آنتن</span><span className="k">۵۲ دستگاه</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '100%', background: 'var(--primary)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>برق ورودی</span><span className="k">۳۱</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '60%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>آب‌خوردگی</span><span className="k">۲۴</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '46%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>باتری</span><span className="k">۲۴</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '46%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>سری‌های پرخرابی</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '640px' }}>
                        <thead>
                          <tr>
                            <th scope="col">رسید خرید</th>
                            <th scope="col">مدل</th>
                            <th scope="col">تأمین‌کننده</th>
                            <th scope="col">تعداد</th>
                            <th scope="col">خراب</th>
                            <th scope="col">کار</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">۱۱۳۲</th>
                            <td>GT06N</td>
                            <td>نوین ردیاب</td>
                            <td>۲۰۰</td>
                            <td><span className="g x">۱۹</span></td>
                            <td><Link className="b" to="/suppliers" style={{ height: '32px', padding: '0 12px' }}>پیگیری سازنده</Link></td>
                          </tr>
                          <tr><th scope="row">۱۱۴۷</th><td>FMC130</td><td>پارس تراشه</td><td>۳۰۰</td><td>۴</td><td>—</td></tr>
                          <tr>
                            <th scope="row">۱۱۲۰</th>
                            <td>A210</td>
                            <td>نوین ردیاب</td>
                            <td>۱۰۰</td>
                            <td><span className="g o">۵</span></td>
                            <td><Link className="b" to="/suppliers" style={{ height: '32px', padding: '0 12px' }}>پیگیری سازنده</Link></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>فیلتر</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>بازه</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="۳۰ روز گذشته">۳۰ روز گذشته</option>
                            <option value="دی ۱۴۰۵">دی ۱۴۰۵</option>
                            <option value="سه ماه">سه ماه</option>
                            <option value="دلخواه">دلخواه</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>مدل</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="همه">همه</option>
                            <option value="GT06N">GT06N</option>
                            <option value="A210">A210</option>
                            <option value="FMC130">FMC130</option>
                          </select>
                        </label>
                        <button className="b bp" style={{ width: '100%', height: '44px' }} data-mock="refresh">ساخت دوباره</button>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>درباره این گزارش</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>ساخته‌شده</dt>
                        <dd>۷ دی، ۱۵:۴۰</dd>
                        <dt>منبع</dt>
                        <dd>تعمیرات و برگشت</dd>
                        <dt>داده ناقص</dt>
                        <dd>ندارد</dd>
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
