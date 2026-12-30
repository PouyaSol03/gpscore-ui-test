import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarLive from '../components/TopbarLive.jsx'
import useFrameState from '../lib/useFrameState.js'
import { act, useData } from '../mock/store.js'
import { useNavigate } from 'react-router-dom'
import { DeviceState, PlateCell } from '../components/cells.jsx'
import { listed, plateOf } from '../lib/records.js'
import { digits, number } from '../mock/format.js'
import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-new-device.css?inline'

const initial = {
  fields: { f0: "ناوگان شمال", f1: "راه‌داری شمال", f2: "اعضای پروژه" },
  checks: { c8: false },
}

export default function NewGroup() {
  const db = useData()
  const navigate = useNavigate()
  const all = listed(db.devices)
  const devices = [...all.filter((d) => d.createdAt), ...all.filter((d) => !d.createdAt).slice(0, 8)]
  const check = (d) => `q_${d.id}`
  const [start] = useState(() => ({ ...initial, checks: { ...initial.checks, ...Object.fromEntries(devices.map((d) => [check(d), ['5100214', '5100221'].includes(d.id)])) } }))
  const v = useFrameState(start)
  const save = async (e) => {
    e.preventDefault()
    if (await act('add', { kind: 'groups', record: { name: v.f0.trim(), project: v.f1, visible: v.f2, devices: devices.filter((d) => v[check(d)]).map((d) => d.id) } })) navigate('/groups')
  }
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="groups" panel="live" /></div>
          <div className="col">
            <TopbarLive />
            <main className="body">
              <header className="sb wr">
                <div>
                  <nav className="f s m" aria-label="مسیر صفحه" style={{ gap: '6px' }}>
                    <Link to="/groups">گروه‌ها</Link>
                    <span aria-hidden="true">/</span>
                    <span>گروه جدید</span>
                  </nav>
                  <h1>گروه جدید</h1>
                </div>
                <div className="f wr" />
              </header>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden' }}>
                    <div className="sb wr" style={{ padding: '16px 20px' }}>
                      <h2>دستگاه‌ها</h2>
                      <label className="gs" style={{ flex: '0 1 280px' }}>
                        <Icon name="search" />
                        <input aria-label="جست‌وجوی دستگاه" placeholder="نام، پلاک یا IMEI" />
                      </label>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '600px' }}>
                        <thead>
                          <tr>
                            <th scope="col" />
                            <th scope="col">دستگاه</th>
                            <th scope="col">پلاک</th>
                            <th scope="col">وضعیت</th>
                            <th scope="col">مکان</th>
                          </tr>
                        </thead>
                        <tbody>
                        {devices.map((d) => (
                          <tr key={d.id}>
                            <td><input type="checkbox" aria-label={`انتخاب ${d.name}`} checked={!!v[check(d)]} onChange={v[`${check(d)}_t`]} /></td>
                            <td><span className="k">{d.name}</span><span className="m s" style={{ display: 'block' }}>{d.project}</span></td>
                            <td><PlateCell plate={plateOf(db, d)} width={126} none={<span className="m s" style={{ width: '126px', textAlign: 'center', flex: 'none' }}>بدون پلاک</span>} /></td>
                            <td><DeviceState state={d.state} /></td>
                            <td>{d.place}</td>
                          </tr>
                        ))}
                    </tbody>
                      </table>
                    </div>
                    <div className="sb" style={{ padding: '12px 20px', borderTop: '1px solid var(--line-soft)' }}>
                      <span className="m">{`${digits(devices.length)} از ${number(db.totals.devices + all.length)} دستگاه`}</span>
                      <button className="b" style={{ height: '36px' }} data-mock="more">بقیه دستگاه‌ها</button>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>گروه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd"><span>نام</span><input type="text" placeholder="" value={v.f0} onChange={v.f0_s} /></label>
                        <label className="fd">
                          <span>پروژه</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="راه‌داری شمال">راه‌داری شمال</option>
                            <option value="پخش مرکزی">پخش مرکزی</option>
                            <option value="همه پروژه‌ها">همه پروژه‌ها</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>چه کسی ببیند</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="اعضای پروژه">اعضای پروژه</option>
                            <option value="فقط من">فقط من</option>
                            <option value="نماینده پروژه">نماینده پروژه</option>
                          </select>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c8} onChange={v.c8_t} />
                          <span>دستگاه‌های تازه این پروژه خودکار اضافه شوند</span>
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px 18px' }}>
                      <div className="sb" style={{ marginBottom: '14px' }}>
                        <span className="m">انتخاب‌شده</span>
                        <span className="k" style={{ fontSize: '22px' }}><span>{v.qn}</span>{" دستگاه"}</span>
                      </div>
                      {v.qon && (
                        <Link className="b bp" to="/groups" onClick={save} style={{ width: '100%', height: '44px' }}>ساخت گروه</Link>
                      )}
                      {v.qoff && (
                        <p className="nt o">دست‌کم یک دستگاه انتخاب کنید.</p>
                      )}
                      <Link className="b" to="/groups" style={{ width: '100%', marginTop: '8px' }}>انصراف</Link>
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
