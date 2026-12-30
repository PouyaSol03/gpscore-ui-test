import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { Chip, Ltr, Maybe, To } from '../components/cells.jsx'
import { find } from '../lib/records.js'
import { maskPhone, number } from '../mock/format.js'
import { useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { t: [3,0] },
  rows: { t: [1,2,1,1,2] },
  toggles: { s: 0 },
  fields: { f0: "۰۹۱۲ ۴۴۰ ۳۰۹۱", f1: "۰۹۳۵···۱۱۸۳، ایرانسل", f2: "پایان بسته" },
}

export default function Sims() {
  const v = useFrameState(initial)
  const db = useData()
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
                <div><h1>سیم‌کارت‌ها</h1><p className="m">{`${number(db.totals.sims + db.sims.length)} سیم‌کارت، هزینه این ماه ۵۸٫۶ میلیون تومان`}</p></div>
                <div className="f wr">
                  <Link className="b" to="/sim-costs">هزینه و شارژ</Link>
                  <button className="b" data-mock="upload">ورود گروهی</button>
                  <Link className="b bp" to="/new-sim">سیم‌کارت تازه</Link>
                </div>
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
                  <span className="m">فعال</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۳٬۷۰۱
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">بدون دستگاه</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۴۸
                  </span>
                  <span className="m s">آماده تخصیص</span>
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
                  <span className="m s">۳۰ روز گذشته</span>
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden' }}>
                    <div style={{ padding: '14px 20px' }}>
                      <div className="sgm" role="group">
                        <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                        <button onClick={v.t_1} aria-pressed={v.t_a1}>ایرانسل</button>
                        <button onClick={v.t_2} aria-pressed={v.t_a2}>همراه اول</button>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '800px' }}>
                        <thead>
                          <tr>
                            <th scope="col">شماره</th>
                            <th scope="col">اپراتور</th>
                            <th scope="col">دستگاه</th>
                            <th scope="col">بسته</th>
                            <th scope="col">مصرف ماه</th>
                            <th scope="col">مالک</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          {db.sims.filter((x) => v.t_w0 || (v.t_w1 ? x.operator === 'ایرانسل' : x.operator === 'همراه اول')).map((x) => {
                            const imei = x.deviceId ? find(db.devices, x.deviceId)?.imei : x.imei
                            const phone = <Ltr>{maskPhone(x.number)}</Ltr>
                            return (
                              <tr key={x.id}>
                                <th scope="row">{x.id === 's1' ? <To to="/sim-detail">{phone}</To> : phone}</th>
                                <td>{x.operator}</td>
                                <td>{imei ? <span className="id">{imei}</span> : 'بدون دستگاه'}</td>
                                <td><Maybe tone={x.planTone}>{x.plan}</Maybe></td>
                                <td>{x.usage}</td>
                                <td>{x.owner}</td>
                                <td><Chip tone={x.statusTone}>{x.status}</Chip></td>
                              </tr>
                            )
                          })}
                    </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 340px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تعویض سیم‌کارت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>شماره فعلی</span>
                          <input type="text" placeholder="" value={v.f0} onChange={v.f0_s} />
                        </label>
                        <label className="fd">
                          <span>سیم‌کارت تازه</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="۰۹۳۵···۱۱۸۳، ایرانسل">۰۹۳۵···۱۱۸۳، ایرانسل</option>
                            <option value="۰۹۳۵···۱۱۸۴، ایرانسل">۰۹۳۵···۱۱۸۴، ایرانسل</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>دلیل</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="پایان بسته">پایان بسته</option>
                            <option value="خرابی">خرابی</option>
                            <option value="تغییر اپراتور">تغییر اپراتور</option>
                          </select>
                        </label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>تعویض</button>
                        )}
                        {v.s_on && (
                          <p className="nt v">تعویض شد. مصرف و هزینه سیم‌کارت قبلی در سابقه ماند.</p>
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
