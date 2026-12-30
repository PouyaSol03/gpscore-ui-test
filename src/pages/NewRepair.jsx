import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { act, useData } from '../mock/store.js'
import { customerName, find } from '../lib/records.js'
import { useState } from 'react'
import { normalize } from '../mock/text.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { s: 0 },
  fields: { f0: "359000001204274", f1: "مشتری", f2: "از دیروز ظهر موقعیت در آزادی مانده است", f3: "مهسا نوری، ۴ دستگاه", f4: "مشتری دستگاه جایگزین دارد" },
  checks: { c0: true, c1: false, c2: true, c3: true },
}

export default function NewRepair() {
  const v = useFrameState(initial)
  const db = useData()
  const [repair, setRepair] = useState()
  const number = repair?.id ?? `T${207 + db.repairs.length}`
  const sample = v.f0 === initial.fields.f0
  const device = db.devices.find((d) => d.imei === normalize(v.f0))
  const vehicle = find(db.vehicles, device?.vehicleId)
  const save = async () => {
    const made = await act('add', { kind: 'repairs', record: { imei: v.f0, title: `${device?.model ?? (sample ? 'GT06N' : 'دستگاه')}، ${v.f1}`, note: v.f2, technician: v.f3.split('،')[0], priority: v.f4 } })
    if (made) { setRepair(made); v.s_do() }
  }
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="install" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>پذیرش دستگاه</h1><p className="m">{`رسید تعمیر ۱۴۰۵-${number}`}</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/installs">تقویم نصب</Link>
                <Link to="/repairs" aria-current="page">تعمیرات</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>دستگاه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g2">
                        <label className="fd">
                          <span>IMEI</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f0} onChange={v.f0_s} />
                        </label>
                        <label className="fd">
                          <span>آورنده</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="مشتری">مشتری</option>
                            <option value="نصاب">نصاب</option>
                            <option value="انبار">انبار</option>
                          </select>
                        </label>
                      </div>
                      <div style={{ marginTop: '16px' }}>
                        {sample ? (<dl className="kv">
                          <dt>مدل</dt>
                          <dd>GT06N</dd>
                          <dt>مشتری</dt>
                          <dd>نگار شریفی</dd>
                          <dt>گارانتی</dt>
                          <dd><span className="g v">تا ۱۲ دی ۱۴۰۵</span></dd>
                          <dt>تیکت</dt>
                          <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/ticket">۲۲۱۴</Link></dd>
                          <dt>تعمیر قبلی</dt>
                          <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/repair-history">یک بار، مهر ۱۴۰۵</Link></dd>
                        </dl>) : device ? <dl className="kv"><dt>مدل</dt><dd>{device.model ?? '—'}</dd><dt>مشتری</dt><dd>{vehicle ? customerName(db, vehicle.customerId) : '—'}</dd></dl> : <p className="nt o">دستگاهی با این IMEI ثبت نشده است.</p>}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>وضع ظاهری</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g2">
                        <label className="ckl"><input type="checkbox" checked={v.c0} onChange={v.c0_t} /><span>بدنه سالم</span></label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c1} onChange={v.c1_t} />
                          <span>
                            پلمب باز نشده
                            <span className="m s" style={{ display: 'block' }}>باز بودن پلمب، گارانتی را متوقف می‌کند</span>
                          </span>
                        </label>
                        <label className="ckl"><input type="checkbox" checked={v.c2} onChange={v.c2_t} /><span>آنتن همراه است</span></label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c3} onChange={v.c3_t} />
                          <span>سیم‌کارت همراه است</span>
                        </label>
                      </div>
                      <div style={{ marginTop: '14px' }}>
                        <label className="fd"><span>شرح مشتری</span><textarea placeholder="" value={v.f2} onChange={v.f2_s} /></label>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مسیر کار</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>تعمیرکار</span>
                          <select value={v.f3} onChange={v.f3_s}>
                            <option value="مهسا نوری، ۴ دستگاه">مهسا نوری، ۴ دستگاه</option>
                            <option value="امید حیدری، ۷ دستگاه">امید حیدری، ۷ دستگاه</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>فوریت</span>
                          <select value={v.f4} onChange={v.f4_s}>
                            <option value="مشتری دستگاه جایگزین دارد">مشتری دستگاه جایگزین دارد</option>
                            <option value="مشتری منتظر است">مشتری منتظر است</option>
                          </select>
                        </label>
                        <dl className="kv"><dt>زمان تخمینی</dt><dd>۴ روز</dd><dt>هزینه</dt><dd>رایگان، گارانتی</dd></dl>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px 18px' }}>
                      {v.s_off && (
                        <button className="b bp" onClick={save} style={{ width: '100%', height: '44px' }}>پذیرش و چاپ رسید</button>
                      )}
                      {v.s_on && (
                        <div className="stk">
                            <p className="nt v">{`پذیرش شد. برچسب ${number} آماده چاپ است.`}</p>
                            <Link className="b" to="/repairs">دیدن تعمیرات</Link>
                          </div>
                      )}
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
