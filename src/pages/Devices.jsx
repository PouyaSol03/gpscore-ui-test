import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarLive from '../components/TopbarLive.jsx'
import useFrameState from '../lib/useFrameState.js'
import { Battery, DeviceState, PlateCell, Signal, Sub } from '../components/cells.jsx'
import { isNew, linkTo, listed, plateOf } from '../lib/records.js'
import { ago } from '../lib/ago.js'
import { useVehicles } from '../map/live.js'
import { day, digits, number, time } from '../mock/format.js'
import { useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-commands.css?inline'

const initial = {
  tabs: { s: [4,0] },
  toggles: { pf: 0 },
  fields: { f0: "همه", f1: "همه", f2: "همه", f3: "همه" },
}

export default function Devices() {
  const db = useData()
  const devices = listed(db.devices)
  const { list, now } = useVehicles()
  const live = (d) => list.find((x) => x.id === d.id && x.lat) ?? { place: d.place }
  const check = (d) => `q_${d.id}`
  const v = useFrameState({ ...initial, checks: Object.fromEntries(devices.map((d) => [check(d), false])) })
  const total = db.totals.devices + devices.length
  const of = (state) => devices.filter((d) => d.state === state).length
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="devices" panel="live" /></div>
          <div className="col">
            <TopbarLive />
            <main className="body">
              <header className="sb wr">
                <div><h1>دستگاه‌ها</h1><p className="m">{`${number(total)} دستگاه در ${digits(4 + db.projects.length)} پروژه`}</p></div>
                <div className="f wr">
                  <Link className="b" to="/device-import">ورود گروهی</Link>
                  <Link className="b bp" to="/new-device">
                    <Icon name="plus" />
                    دستگاه جدید
                  </Link>
                </div>
              </header>
              <section className="c" style={{ flex: 'none' }}>
                <div className="sb wr" style={{ padding: '16px 20px' }}>
                  <div className="sgm" role="group">
                    <button onClick={v.s_0} aria-pressed={v.s_a0}>{`همه ${number(total)}`}</button>
                    <button onClick={v.s_1} aria-pressed={v.s_a1}>{`آنلاین ${number(db.totals.devicesOnline + of('online'))}`}</button>
                    <button onClick={v.s_2} aria-pressed={v.s_a2}>آفلاین ۴۶</button>
                    <button onClick={v.s_3} aria-pressed={v.s_a3}>نامشخص ۱۸۲</button>
                  </div>
                  <div className="f">
                    <div style={{ position: 'relative' }}>
                      {v.pf_on && (
                        <><button className="b" style={{ boxShadow: '0 1px 3px rgba(27,34,64,.1)', height: '40px', background: 'var(--primary-soft)', borderColor: 'var(--primary)' }} onClick={v.pf_un} aria-expanded="true">
                            <Icon name="filter" />
                            فیلتر
                          </button><div className="pop" style={{ top: '48px', left: '0', width: '340px' }}>
                            <div className="g2" style={{ gap: '12px' }}>
                              <label className="fd">
                                <span>پروژه</span>
                                <select value={v.f0} onChange={v.f0_s}>
                                  <option value="همه">همه</option>
                                  <option value="راه‌داری شمال">راه‌داری شمال</option>
                                  <option value="پخش مرکزی">پخش مرکزی</option>
                                  {db.projects.map((x) => <option key={x.id}>{x.name}</option>)}
                                </select>
                              </label>
                              <label className="fd">
                                <span>گروه</span>
                                <select value={v.f1} onChange={v.f1_s}>
                                  <option value="همه">همه</option>
                                  <option value="ماشین‌آلات">ماشین‌آلات</option>
                                  {db.groups.map((x) => <option key={x.id}>{x.name}</option>)}
                                </select>
                              </label>
                              <label className="fd">
                                <span>مدل</span>
                                <select value={v.f2} onChange={v.f2_s}>
                                  <option value="همه">همه</option>
                                  <option value="A210">A210</option>
                                  <option value="FMC130">FMC130</option>
                                  <option value="GT06N">GT06N</option>
                                </select>
                              </label>
                              <label className="fd">
                                <span>باتری</span>
                                <select value={v.f3} onChange={v.f3_s}>
                                  <option value="همه">همه</option>
                                  <option value="کمتر از ۲۰٪">کمتر از ۲۰٪</option>
                                </select>
                              </label>
                            </div>
                            <button className="b bp" onClick={v.pf_un}>اعمال</button>
                          </div></>
                      )}
                      {v.pf_off && (
                        <button className="b" style={{ boxShadow: '0 1px 3px rgba(27,34,64,.1)', height: '40px' }} onClick={v.pf_do} aria-expanded="false">
                            <Icon name="filter" />
                            فیلتر
                          </button>
                      )}
                    </div>
                    <button className="b" data-mock="export">
                      <Icon name="download" />
                      خروجی اکسل
                    </button>
                  </div>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="t" style={{ minWidth: '1080px' }}>
                    <thead>
                      <tr>
                        <th scope="col" />
                        <th scope="col">دستگاه</th>
                        <th scope="col">پلاک</th>
                        <th scope="col">پروژه</th>
                        <th scope="col">وضعیت</th>
                        <th scope="col">حرکت و مکان</th>
                        <th scope="col">باتری و سیگنال</th>
                        <th scope="col">آخرین پیام</th>
                        <th scope="col" />
                      </tr>
                    </thead>
                    <tbody>
                      {devices.filter((d) => (
                        (v.s_w0 || v[`s_w${['', 'online', 'offline', 'unknown'].indexOf(d.state)}`])
                        && (v.f0 === 'همه' || d.project === v.f0) && (v.f1 === 'همه' || d.group === v.f1 || db.groups.some((g) => g.name === v.f1 && g.devices.includes(d.id)))
                        && (v.f2 === 'همه' || d.model === v.f2) && (v.f3 === 'همه' || d.battery < 20)
                      )).map((d) => (
                        <tr key={d.id}>
                          <td><input type="checkbox" aria-label={`انتخاب ${d.name}`} checked={!!v[check(d)]} onChange={v[`${check(d)}_t`]} /></td>
                          <td>
                            <Link to={linkTo('devices', d.id)} className="k" style={{ color: 'var(--ink)' }}>{d.name}</Link>
                            <span className="m id" style={{ display: 'block' }}>{d.imei}</span>
                          </td>
                          <td><PlateCell plate={plateOf(db, d)} width={126} none={<span className="m s" style={{ width: '126px', textAlign: 'center', flex: 'none' }}>بدون پلاک</span>} /></td>
                          <td>{d.project}</td>
                          <td><DeviceState state={d.state} /></td>
                          <td>{live(d).speed ? `${digits(live(d).speed)} km/h` : 'متوقف'}<Sub>{live(d).place}</Sub></td>
                          <td><span className="f" style={{ gap: '14px' }}><Battery value={d.battery} /><Signal value={d.signal} /></span></td>
                          <td>{live(d).seenAt ? ago(live(d).seenAt, now) : isNew(d) ? 'هنوز پیامی نیامده' : d.seen}<Sub>{live(d).seenAt ? (now - live(d).seenAt < 864e5 ? time(live(d).seenAt, true) : `${day(live(d).seenAt)}، ${time(live(d).seenAt)}`) : ''}</Sub></td>
                          <td>
                            <span className="f" style={{ gap: '0', justifyContent: 'flex-end' }}>
                            <Link className="ib" to={`/main?id=${d.id}`} aria-label="نمایش روی نقشه" title="نمایش روی نقشه">
                              <Icon name="pin" />
                            </Link>
                            <Link className="ib" to={`/replay?id=${d.id}`} aria-label="بازپخش مسیر" title="بازپخش مسیر">
                              <Icon name="play" />
                            </Link>
                            <Link className="ib" to="/commands" aria-label="فرستادن فرمان" title="فرستادن فرمان">
                              <Icon name="command" />
                            </Link>
                          </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {v.qon && (
                  <div className="sb wr" style={{ padding: '12px 20px', background: 'var(--primary-soft)', borderTop: '1px solid var(--c-c9ddfb)' }}>
                      <span className="k"><span>{v.qn}</span>{" دستگاه انتخاب شد"}</span>
                      <div className="f wr">
                        <Link className="b" to="/commands">فرمان گروهی</Link>
                        <Link className="b" to="/new-group">افزودن به گروه</Link>
                        <Link className="b" to="/projects">انتقال پروژه</Link>
                        <button className="b" data-mock="export">خروجی اکسل</button>
                      </div>
                    </div>
                )}
                {v.qoff && (
                  <div className="sb" style={{ padding: '12px 20px', borderTop: '1px solid var(--line-soft)' }}>
                      <span className="m">{`۱ تا ${digits(devices.length)} از ${number(total)}`}</span>
                      <nav className="f" style={{ gap: '4px' }} aria-label="صفحه‌ها">
                        <button className="ib" style={{ background: 'var(--primary-soft)', color: 'var(--primary-strong)', fontWeight: 600 }} data-mock="page">
                          ۱
                        </button>
                        <button className="ib" data-mock="page">۲</button>
                        <button className="ib" data-mock="page">۳</button>
                        <span className="m">…</span>
                        <button className="ib" data-mock="page">۱۱۳</button>
                      </nav>
                    </div>
                )}
              </section>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
