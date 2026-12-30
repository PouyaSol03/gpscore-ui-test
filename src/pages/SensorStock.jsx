import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  tabs: { t: [4,0] },
  rows: { t: [1,2,2,1,3] },
  toggles: { s: 0 },
  fields: { f0: "سطح سوخت", f1: "", f2: "انبار مرکزی" },
}

export default function SensorStock() {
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
                <div><h1>انبار سنسور</h1><p className="m">۷۴ سنسور با سریال</p></div>
                <div className="f wr">
                  <Link className="b" to="/sensors">انواع سنسور</Link>
                  <Link className="b bp" to="/sensor-attach">نصب روی خودرو</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/sims">سیم‌کارت‌ها</Link>
                <Link to="/device-import">ورود گروهی دستگاه</Link>
                <Link to="/device-swap">تعویض دستگاه</Link>
                <Link to="/sensors" aria-current="page">انواع سنسور</Link>
                <Link to="/sensor-calib">کالیبراسیون</Link>
                <Link to="/model-profile">پیکربندی مدل</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">سالم در انبار</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۴۱
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">نزد نصاب</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۹
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">نصب‌شده</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۴۸۶
                  </span>
                  <span className="m s">روی ۳۱۲ خودرو</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">خراب</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۶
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
                        <button onClick={v.t_1} aria-pressed={v.t_a1}>انبار</button>
                        <button onClick={v.t_2} aria-pressed={v.t_a2}>نصاب</button>
                        <button onClick={v.t_3} aria-pressed={v.t_a3}>خراب</button>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '760px' }}>
                        <thead>
                          <tr>
                            <th scope="col">سریال</th>
                            <th scope="col">نوع</th>
                            <th scope="col">سازنده</th>
                            <th scope="col">جا</th>
                            <th scope="col">کالیبراسیون</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ display: v.t_r0 }}>
                            <th scope="row"><span className="id">FS-20419</span></th>
                            <td>سطح سوخت</td>
                            <td>نوین سنج</td>
                            <td>انبار مرکزی</td>
                            <td>پس از نصب</td>
                            <td><span className="g v">سالم</span></td>
                          </tr>
                          <tr style={{ display: v.t_r1 }}>
                            <th scope="row"><span className="id">FS-20420</span></th>
                            <td>سطح سوخت</td>
                            <td>نوین سنج</td>
                            <td>امید حیدری</td>
                            <td>پس از نصب</td>
                            <td><span className="g v">سالم</span></td>
                          </tr>
                          <tr style={{ display: v.t_r2 }}>
                            <th scope="row"><span className="id">WG-00318</span></th>
                            <td>وزن بار</td>
                            <td>پارس لودسل</td>
                            <td>مهسا نوری</td>
                            <td>پس از نصب</td>
                            <td><span className="g v">سالم</span></td>
                          </tr>
                          <tr style={{ display: v.t_r3 }}>
                            <th scope="row"><span className="id">DR-0944</span></th>
                            <td>درب</td>
                            <td>الکترو پویا</td>
                            <td>انبار مرکزی</td>
                            <td>—</td>
                            <td><span className="g v">سالم</span></td>
                          </tr>
                          <tr style={{ display: v.t_r4 }}>
                            <th scope="row"><span className="id">FS-20377</span></th>
                            <td>سطح سوخت</td>
                            <td>نوین سنج</td>
                            <td>قرنطینه</td>
                            <td>—</td>
                            <td><span className="g x">خروجی ثابت</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>ورود سنسور</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>نوع</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="سطح سوخت">سطح سوخت</option>
                            <option value="وزن بار">وزن بار</option>
                            <option value="درب">درب</option>
                            <option value="دور موتور">دور موتور</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>سریال‌ها</span>
                          <textarea placeholder="هر سریال در یک خط" value={v.f1} onChange={v.f1_s} />
                        </label>
                        <label className="fd">
                          <span>انبار</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="انبار مرکزی">انبار مرکزی</option>
                            <option value="شعبه اصفهان">شعبه اصفهان</option>
                          </select>
                        </label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ثبت در انبار</button>
                        )}
                        {v.s_on && (
                          <div className="stk"><p className="nt v">به موجودی اضافه شد</p></div>
                        )}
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
