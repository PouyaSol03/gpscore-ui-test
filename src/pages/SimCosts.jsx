import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  tabs: { t: [3,0] },
  rows: { t: [1,2,1,2] },
  toggles: { s: 0 },
  fields: { f0: "۱۲ ماهه، ۱۸۰٬۰۰۰ تومان" },
}

export default function SimCosts() {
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
                <div><h1>هزینه و شارژ سیم‌کارت</h1><p className="m">دی ۱۴۰۵، ۳٬۹۱۲ سیم‌کارت</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/sims" aria-current="page">سیم‌کارت‌ها</Link>
                <Link to="/device-import">ورود گروهی دستگاه</Link>
                <Link to="/device-swap">تعویض دستگاه</Link>
                <Link to="/sensors">انواع سنسور</Link>
                <Link to="/sensor-calib">کالیبراسیون</Link>
                <Link to="/model-profile">پیکربندی مدل</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">هزینه دی</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۵۸٫۶
                  </span>
                  <span className="m s">میلیون تومان</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">میانگین هر سیم</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۴٬۹۸۰
                  </span>
                  <span className="m s">تومان</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">بسته رو به پایان</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۴۱
                  </span>
                  <span className="m s">تا ۷ روز</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">بدون مصرف</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۲۲
                  </span>
                  <span className="m s">۳٫۳ میلیون تومان در سال</span>
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden' }}>
                    <div className="sb wr" style={{ padding: '14px 20px' }}>
                      <div className="sgm" role="group">
                        <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                        <button onClick={v.t_1} aria-pressed={v.t_a1}>ایرانسل</button>
                        <button onClick={v.t_2} aria-pressed={v.t_a2}>همراه اول</button>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '720px' }}>
                        <thead>
                          <tr>
                            <th scope="col">تاریخ</th>
                            <th scope="col">اپراتور</th>
                            <th scope="col">بابت</th>
                            <th scope="col">تعداد</th>
                            <th scope="col">مبلغ، تومان</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ display: v.t_r0 }}>
                            <th scope="row">۶ دی</th>
                            <td>ایرانسل</td>
                            <td>بسته ۱۲ ماهه</td>
                            <td>۹۶</td>
                            <td>۱۷٬۲۸۰٬۰۰۰</td>
                            <td><span className="g v">پرداخت شد</span></td>
                          </tr>
                          <tr style={{ display: v.t_r1 }}>
                            <th scope="row">۵ دی</th>
                            <td>همراه اول</td>
                            <td>بسته ۱۲ ماهه</td>
                            <td>۴۰</td>
                            <td>۸٬۴۰۰٬۰۰۰</td>
                            <td><span className="g v">پرداخت شد</span></td>
                          </tr>
                          <tr style={{ display: v.t_r2 }}>
                            <th scope="row">۳ دی</th>
                            <td>ایرانسل</td>
                            <td>مصرف مازاد</td>
                            <td>۱۸</td>
                            <td>۱٬۲۴۰٬۰۰۰</td>
                            <td><span className="g o">بررسی</span></td>
                          </tr>
                          <tr style={{ display: v.t_r3 }}>
                            <th scope="row">۱ دی</th>
                            <td>همراه اول</td>
                            <td>آبونمان ماه</td>
                            <td>۶۱۲</td>
                            <td>۱۲٬۲۴۰٬۰۰۰</td>
                            <td><span className="g v">پرداخت شد</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>شش ماه گذشته، میلیون تومان</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div role="img" aria-label="هزینه سیم‌کارت، دی ۵۸٫۶ میلیون تومان" style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '172px' }}>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۴۹٫۲</span>
                          <div style={{ height: '101px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">مرداد</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۵۱٫۰</span>
                          <div style={{ height: '104px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">شهریور</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۵۲٫۴</span>
                          <div style={{ height: '107px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">مهر</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۵۴٫۸</span>
                          <div style={{ height: '112px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">آبان</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۵۶٫۱</span>
                          <div style={{ height: '115px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">آذر</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s k">۵۸٫۶</span>
                          <div style={{ height: '120px', borderRadius: '4px 4px 0 0', background: 'var(--primary)', marginTop: '4px' }} />
                          <span className="m s">دی</span>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>شارژ گروهی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <p className="m">۴۱ سیم‌کارت تا ۷ روز دیگر قطع می‌شود.</p>
                        <label className="fd">
                          <span>بسته</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="۱۲ ماهه، ۱۸۰٬۰۰۰ تومان">۱۲ ماهه، ۱۸۰٬۰۰۰ تومان</option>
                            <option value="ماهانه، ۱۹٬۰۰۰ تومان">ماهانه، ۱۹٬۰۰۰ تومان</option>
                          </select>
                        </label>
                        <dl className="kv"><dt>جمع</dt><dd>۷٬۳۸۰٬۰۰۰ تومان</dd><dt>پرداخت از</dt><dd>اعتبار اپراتور</dd></dl>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>شارژ ۴۱ سیم‌کارت</button>
                        )}
                        {v.s_on && (
                          <div className="stk"><p className="nt v">سفارش شارژ ثبت شد. نتیجه تا یک ساعت دیگر می‌آید.</p></div>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مصرف بیشتر از بسته</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span><bdi dir="ltr">۰۹۱۲···۷۷۴۵</bdi></span>
                            <span className="m s" style={{ display: 'block' }}>۴۱ MB از ۳۰</span>
                          </span>
                          <Link className="k" style={{ color: 'var(--ink)' }} to="/sim-detail">باز کردن</Link>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span><bdi dir="ltr">۰۹۳۵···۲۲۱۰</bdi></span>
                            <span className="m s" style={{ display: 'block' }}>۲۲ MB از ۲۰</span>
                          </span>
                          <Link className="k" style={{ color: 'var(--ink)' }} to="/sim-detail">باز کردن</Link>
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
