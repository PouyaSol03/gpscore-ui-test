import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  fields: { f0: "همه", f1: "همه", f2: "۳۰ روز گذشته" },
}

export default function FenceReport() {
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
                <div><h1>ورود و خروج محدوده</h1><p className="m">پخش مهرآوران، ۱ تا ۷ دی</p></div>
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
                  <span className="m">ورود</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۳۴۲
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">خروج</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۳۳۹
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">توقف بیش از حد</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۱۱
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">بیرون از ساعت</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۶
                  </span>
                  <span className="m s" />
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>حضور در نقاط مهم</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '620px' }}>
                        <thead>
                          <tr>
                            <th scope="col">محدوده</th>
                            <th scope="col">ورود</th>
                            <th scope="col">میانگین حضور</th>
                            <th scope="col">طولانی‌ترین</th>
                            <th scope="col">بیرون از ساعت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr><th scope="row">انبار ستاری</th><td>۱۲۸</td><td>۴۲ دقیقه</td><td>۳:۱۰</td><td>۰</td></tr>
                          <tr>
                            <th scope="row">فروشگاه رسالت</th>
                            <td>۷۴</td>
                            <td>۱۸ دقیقه</td>
                            <td><span className="g x">۱:۵۵</span></td>
                            <td>۲</td>
                          </tr>
                          <tr><th scope="row">پخش همت</th><td>۶۹</td><td>۲۱ دقیقه</td><td>۰:۵۸</td><td>۴</td></tr>
                          <tr><th scope="row">تعمیرگاه بعثت</th><td>۸</td><td>۴:۲۰</td><td>۹:۰۵</td><td>۰</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>ریز رویداد</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '680px' }}>
                        <thead>
                          <tr>
                            <th scope="col">زمان</th>
                            <th scope="col">خودرو</th>
                            <th scope="col">محدوده</th>
                            <th scope="col">رویداد</th>
                            <th scope="col">مدت</th>
                            <th scope="col" />
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">۷ دی، ۱۵:۰۹</th>
                            <td><Plate serial="IR68-217A48" width={130} style={{ flex: 'none' }} /></td>
                            <td>انبار ستاری</td>
                            <td><span className="g x">خروج بیرون از ساعت</span></td>
                            <td>—</td>
                            <td><Link className="b" to="/replay" style={{ height: '32px', padding: '0 12px' }}>بازپخش</Link></td>
                          </tr>
                          <tr>
                            <th scope="row">۷ دی، ۱۴:۲۰</th>
                            <td><Plate serial="IR77-345A12" width={130} style={{ flex: 'none' }} /></td>
                            <td>پخش همت</td>
                            <td><span className="g v">ورود</span></td>
                            <td>۰:۲۲</td>
                            <td><Link className="b" to="/replay" style={{ height: '32px', padding: '0 12px' }}>بازپخش</Link></td>
                          </tr>
                          <tr>
                            <th scope="row">۷ دی، ۱۳:۴۱</th>
                            <td><Plate serial="IR77-326A45" width={130} style={{ flex: 'none' }} /></td>
                            <td>فروشگاه رسالت</td>
                            <td><span className="g o">توقف طولانی</span></td>
                            <td>۱:۵۵</td>
                            <td><Link className="b" to="/replay" style={{ height: '32px', padding: '0 12px' }}>بازپخش</Link></td>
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
                            <option value="دی ۱۴۰۵">دی ۱۴۰۵</option>
                            <option value="سه ماه">سه ماه</option>
                            <option value="دلخواه">دلخواه</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>محدوده</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="همه">همه</option>
                            <option value="انبار ستاری">انبار ستاری</option>
                            <option value="پخش همت">پخش همت</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>رویداد</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="همه">همه</option>
                            <option value="ورود">ورود</option>
                            <option value="خروج">خروج</option>
                            <option value="توقف طولانی">توقف طولانی</option>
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
                        <dd>موقعیت هر ۳۰ ثانیه</dd>
                        <dt>داده ناقص</dt>
                        <dd>۱ خودرو، ۲ روز</dd>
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
