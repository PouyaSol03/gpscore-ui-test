import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  fields: { f0: "همه", f1: "همه", f2: "۳۰ روز گذشته" },
}

export default function StockReport() {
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
                <div><h1>گردش انبار</h1><p className="m">انبار مرکزی و دو شعبه، دی ۱۴۰۵</p></div>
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
                  <span className="m">ورود</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۴۲۰
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">خروج</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۳۱۸
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">مغایرت</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۳
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">گردش</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۲٫۴
                  </span>
                  <span className="m s">بار در فصل</span>
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>خروج در ماه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div role="img" aria-label="خروج انبار، دی ۳۱۸ کالا" style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '182px' }}>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۲۴۱</span>
                          <div style={{ height: '99px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">مرداد</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۲۶۲</span>
                          <div style={{ height: '107px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">شهریور</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۲۸۸</span>
                          <div style={{ height: '118px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">مهر</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۲۷۴</span>
                          <div style={{ height: '112px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">آبان</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۳۰۱</span>
                          <div style={{ height: '123px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">آذر</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s k">۳۱۸</span>
                          <div style={{ height: '130px', borderRadius: '4px 4px 0 0', background: 'var(--primary)', marginTop: '4px' }} />
                          <span className="m s">دی</span>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>هر کالا</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '720px' }}>
                        <thead>
                          <tr>
                            <th scope="col">کالا</th>
                            <th scope="col">اول دوره</th>
                            <th scope="col">ورود</th>
                            <th scope="col">خروج</th>
                            <th scope="col">برگشت</th>
                            <th scope="col">پایان</th>
                            <th scope="col">می‌رسد تا</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr><th scope="row">FMC130</th><td>۹۲</td><td>۱۲۰</td><td>۱۳۱</td><td>۵</td><td>۸۶</td><td>۲۰ روز</td></tr>
                          <tr>
                            <th scope="row">GT06N</th>
                            <td>۵۸</td>
                            <td>۰</td>
                            <td>۴۸</td>
                            <td>۴</td>
                            <td><span className="g x">۱۴</span></td>
                            <td><span className="g x">۹ روز</span></td>
                          </tr>
                          <tr><th scope="row">رله ۲۴ ولت</th><td>۹۲</td><td>۱۰۰</td><td>۵۴</td><td>۲</td><td>۱۴۰</td><td>۲ ماه</td></tr>
                          <tr>
                            <th scope="row">سیم‌کارت</th>
                            <td>۱۴۴</td>
                            <td>۱۰۰</td>
                            <td>۹۶</td>
                            <td>۰</td>
                            <td><span className="g o">۱۴۸</span></td>
                            <td>۴۶ روز</td>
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
                          <span>انبار</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="همه">همه</option>
                            <option value="انبار مرکزی">انبار مرکزی</option>
                            <option value="شعبه اصفهان">شعبه اصفهان</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>کالا</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="همه">همه</option>
                            <option value="با سریال">با سریال</option>
                            <option value="تعدادی">تعدادی</option>
                          </select>
                        </label>
                        <button className="b bp" style={{ width: '100%', height: '44px' }} data-mock="refresh">ساخت دوباره</button>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مغایرت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>رله ۲۴ ولت</span>
                            <span className="m s" style={{ display: 'block' }}>امید حیدری، حواله ۲۲۰۸</span>
                          </span>
                          <Link className="k" style={{ color: 'var(--ink)' }} to="/ret-installer">بررسی</Link>
                        </div>
                        <div className="li">
                          <span className="x1"><span>FMC130</span><span className="m s" style={{ display: 'block' }}>قفسه A2</span></span>
                          <Link className="k" style={{ color: 'var(--ink)' }} to="/stock-count">بررسی</Link>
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
