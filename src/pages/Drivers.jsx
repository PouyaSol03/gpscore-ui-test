import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { Chip, Ltr, Maybe, PlateCell, Sub } from '../components/cells.jsx'
import { deviceOf, find } from '../lib/records.js'
import { digits, maskPhone, plateText } from '../mock/format.js'
import { act, run, useData } from '../mock/store.js'
import { FormButton } from '../records/parts.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { as: 0 },
  fields: { f0: "حامد نیکو", f1: "۱۲ ع ۸۰۷ ایران ۷۷، ایسوزو NQR", f2: "۱۴۰۵/۱۰/۸", f3: "" },
}

export default function Drivers() {
  const db = useData()
  const v = useFrameState({ ...initial, fields: { ...initial.fields, f0: 'd5', f1: 'v4' } })
  const free = db.drivers.filter((d) => !d.vehicleId).length
  const assign = async () => { if (await act('assignDriver', { driverId: v.f0, vehicleId: v.f1 })) v.as_do() }
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="drivers" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>رانندگان</h1><p className="m">{`${digits(db.totals.drivers + db.drivers.length)} راننده، ${digits(db.totals.driversFree + free)} بدون خودرو`}</p></div>
                <div className="f wr"><Link className="b bp" to="/missions">مأموریت تازه</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/drivers" aria-current="page">رانندگان</Link>
                <Link to="/missions">مأموریت‌ها</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch">
                      <h2>فهرست</h2>
                      <FormButton
                        label="افزودن راننده" style={{ height: '36px' }} title="راننده تازه" submit="افزودن"
                        onSubmit={(values) => run('add', { kind: 'drivers', record: { ...values, vehicleId: '', events: '۰', status: 'آماده', statusTone: 'u' } })}
                        fields={[{ name: 'name', label: 'نام' }, { name: 'mobile', label: 'موبایل', ltr: true }, { name: 'license', label: 'گواهی‌نامه', value: 'پایه یک', options: ['پایه یک', 'پایه دو', 'پایه سه'].map((x) => [x, x]) }]}
                      />
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '760px' }}>
                        <thead>
                          <tr>
                            <th scope="col">راننده</th>
                            <th scope="col">خودروی امروز</th>
                            <th scope="col">گواهی‌نامه</th>
                            <th scope="col">رویداد ۳۰ روز</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          {db.drivers.map((d) => (
                            <tr key={d.id}>
                              <th scope="row">{d.name}<Sub><Ltr>{maskPhone(d.mobile)}</Ltr></Sub></th>
                              <td><PlateCell plate={find(db.vehicles, d.vehicleId)?.plate} none="بدون خودرو" /></td>
                              <td><Maybe tone={d.licenseTone}>{d.license}</Maybe></td>
                              <td><Maybe tone={d.eventsTone}>{d.events}</Maybe></td>
                              <td><Chip tone={d.statusTone}>{d.status}</Chip></td>
                            </tr>
                          ))}
                    </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تخصیص خودرو</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>راننده</span>
                          <select value={v.f0} onChange={v.f0_s}>{db.drivers.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                          </select>
                        </label>
                        <label className="fd">
                          <span>خودرو</span>
                          <select value={v.f1} onChange={v.f1_s}>{db.vehicles.map((x) => <option key={x.id} value={x.id}>{`${plateText(x.plate)}، ${x.name}`}</option>)}
                          </select>
                        </label>
                        <div className="g2">
                          <label className="fd"><span>از</span><input type="text" placeholder="" value={v.f2} onChange={v.f2_s} /></label>
                          <label className="fd">
                            <span>تا</span>
                            <input type="text" placeholder="بدون پایان" value={v.f3} onChange={v.f3_s} />
                          </label>
                        </div>
                        {v.as_off && (
                          <button className="b bp" onClick={assign} style={{ width: '100%', height: '44px' }}>تخصیص</button>
                        )}
                        {v.as_on && (
                          <p className="nt v">تخصیص ثبت شد. راننده در اپ می‌بیند.</p>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>شناسایی راننده</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="m">کارت RFID روی ۴۱ خودرو فعال است. بدون کارت، رویداد «راننده ناشناس» ثبت می‌شود.</p>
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
