import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  fields: { f0: "۱ ساعت", f1: "همه", f2: "۳۰ روز گذشته" },
}

export default function OfflineReport() {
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
                <div><h1>دستگاه‌های آفلاین</h1><p className="m">۱۴۶ دستگاه از ۳٬۹۴۲</p></div>
                <div className="f wr">
                  <Link className="b" to="/reports">همه گزارش‌ها</Link>
                  <Link className="b bp" to="/reports">خروجی اکسل</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/reports" aria-current="page">گزارش‌ها</Link>
                <Link to="/trips">سفرها و توقف‌ها</Link>
                <Link to="/replay">بازپخش مسیر</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">آفلاین</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۴۶
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">بیش از ۷ روز</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۳۴
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">بیشترین دلیل</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    برق
                  </span>
                  <span className="m s">خودرو خاموش یا قطع</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">بازدید لازم</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۲۶
                  </span>
                  <span className="m s" />
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>چرا آفلاین‌اند</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div>
                          <div className="sb"><span>برق خودرو قطع</span><span className="k">۵۸ دستگاه</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '100%', background: 'var(--primary)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>بیرون از پوشش شبکه</span><span className="k">۴۱</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '71%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>بسته سیم‌کارت تمام</span><span className="k">۲۷</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '47%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>خرابی دستگاه</span><span className="k">۲۰</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '34%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>فهرست</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '720px' }}>
                        <thead>
                          <tr>
                            <th scope="col">دستگاه</th>
                            <th scope="col">پلاک</th>
                            <th scope="col">آخرین پیام</th>
                            <th scope="col">دلیل احتمالی</th>
                            <th scope="col">کار بعدی</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row"><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100267</Link></th>
                            <td><Plate serial="IR10-283f14" width={130} style={{ flex: 'none' }} /></td>
                            <td>۴ دی، ۱۱:۰۲</td>
                            <td><span className="g x">باتری ۱۷٪، برق قطع</span></td>
                            <td><Link className="b" to="/installs" style={{ height: '32px', padding: '0 12px' }}>نوبت بازدید</Link></td>
                          </tr>
                          <tr>
                            <th scope="row">352093081429175</th>
                            <td><Plate serial="IR68-217A48" width={130} style={{ flex: 'none' }} /></td>
                            <td>۵ دی، ۲۰:۱۴</td>
                            <td><span className="g o">بیرون از پوشش</span></td>
                            <td>—</td>
                          </tr>
                          <tr>
                            <th scope="row">359000001204685</th>
                            <td>—</td>
                            <td>۲۹ آذر</td>
                            <td><span className="g x">بسته سیم تمام</span></td>
                            <td><Link className="b" to="/sim-costs" style={{ height: '32px', padding: '0 12px' }}>شارژ سیم</Link></td>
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
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="۳۰ روز گذشته">۳۰ روز گذشته</option>
                            <option value="۷ روز گذشته">۷ روز گذشته</option>
                            <option value="دی ۱۴۰۵">دی ۱۴۰۵</option>
                            <option value="دلخواه">دلخواه</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>بیش از</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="۱ ساعت">۱ ساعت</option>
                            <option value="۱ روز">۱ روز</option>
                            <option value="۷ روز">۷ روز</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>پروژه</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="همه">همه</option>
                            <option value="راه‌داری شمال">راه‌داری شمال</option>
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
                        <dd>آخرین پیام دستگاه</dd>
                        <dt>داده ناقص</dt>
                        <dd>بدون داده ناقص</dd>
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
