import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarLive from '../components/TopbarLive.jsx'
import useFrameState from '../lib/useFrameState.js'
import { act, useData } from '../mock/store.js'
import { freeVehicles, linkTo } from '../lib/records.js'
import { plateText } from '../mock/format.js'
import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import { imeiProblem, nextDevice } from '../mock/devices.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-new-device.css?inline'

const initial = {
  tabs: { m: [3,0] },
  toggles: { cr: 0, ok: 0 },
  fields: { f0: "359000001204012", f1: "0935 000 1190", f2: "5100326", f3: "راه‌داری شمال", f4: "ماشین‌آلات" },
}

export default function NewDevice() {
  const db = useData()
  const [start] = useState(() => ({ ...initial, fields: { ...nextDevice(db), f3: 'راه‌داری شمال', f4: 'ماشین‌آلات', f5: '' } }))
  const v = useFrameState(start)
  const [device, setDevice] = useState()
  const vehicles = freeVehicles(db)
  const problem = v.ok_off && imeiProblem(v.f0, db.devices)
  const save = async () => {
    const made = await act('addDevice', { imei: v.f0, sim: v.f1, name: v.f2.trim(), model: ['A210', 'FMC130', 'GT06N'].find((_, i) => v[`m_w${i}`]), project: v.f3, group: v.f4, vehicleId: v.cr_on ? v.f5 || vehicles[0]?.id : '' })
    if (made) { setDevice(made); v.ok_do() }
  }
  const another = () => {
    Object.entries(nextDevice(db)).forEach(([k, value]) => v[`${k}_s`]({ target: { value } }))
    v.cr_un()
    v.ok_un()
  }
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
                <div>
                  <nav className="f s m" aria-label="مسیر صفحه" style={{ gap: '6px' }}>
                    <Link to="/devices">دستگاه‌ها</Link>
                    <span aria-hidden="true">/</span>
                    <span>دستگاه جدید</span>
                  </nav>
                  <h1>دستگاه جدید</h1>
                  <p className="m">ثبت، پیکربندی و دیدن اولین پیام در یک صفحه</p>
                </div>
                <div className="f wr" />
              </header>
              <div className="wr" style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '1.6 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>شناسه دستگاه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g2">
                        <label className="fd">
                          <span>IMEI</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f0} onChange={v.f0_s} />
                          <span className="m s" style={problem ? { color: 'var(--danger)' } : undefined}>{problem || 'درست است، ۱۵ رقم و تکراری نیست'}</span>
                        </label>
                        <label className="fd">
                          <span>شماره سیم‌کارت</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f1} onChange={v.f1_s} />
                          <span className="m s">از سیم‌کارت‌های آزاد انبار</span>
                        </label>
                      </div>
                      <div className="fd" style={{ marginTop: '16px' }}>
                        <span>مدل</span>
                        <div>
                          <div className="sgm" role="group">
                            <button onClick={v.m_0} aria-pressed={v.m_a0}>A210</button>
                            <button onClick={v.m_1} aria-pressed={v.m_a1}>FMC130</button>
                            <button onClick={v.m_2} aria-pressed={v.m_a2}>GT06N</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>کجا دیده شود</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>نام</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f2} onChange={v.f2_s} />
                        </label>
                        <label className="fd">
                          <span>پروژه</span>
                          <select value={v.f3} onChange={v.f3_s}>
                            <option value="راه‌داری شمال">راه‌داری شمال</option>
                            <option value="پخش مرکزی">پخش مرکزی</option>
                            <option value="تاکسی شهری">تاکسی شهری</option>
                            <option value="خودروهای اداری">خودروهای اداری</option>
                              {db.projects.map((x) => <option key={x.id}>{x.name}</option>)}
                          </select>
                        </label>
                        <label className="fd">
                          <span>گروه</span>
                          <select value={v.f4} onChange={v.f4_s}>
                            <option value="ماشین‌آلات">ماشین‌آلات</option>
                            <option value="بدون گروه">بدون گروه</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>خودرو</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      {v.cr_off && (
                        <div className="sb wr">
                            <p className="m">بعداً هم می‌شود. تا آن زمان، دستگاه «بدون پلاک» دیده می‌شود.</p>
                            <button className="b" onClick={v.cr_do}>انتخاب خودرو</button>
                          </div>
                      )}
                      {v.cr_on && (
                            <div className="f wr">
                              {vehicles.length > 0
                                ? <select className="pick" aria-label="خودروی بدون دستگاه" value={v.f5 || vehicles[0].id} onChange={v.f5_s}>{vehicles.map((x) => <option key={x.id} value={x.id}>{`${plateText(x.plate)}، ${x.name}`}</option>)}</select>
                                : <span className="x1">خودروی بدون دستگاه نیست. <Link to="/new-vehicle">ثبت خودرو</Link></span>}
                              <button className="b" onClick={v.cr_un}>برداشتن</button>
                            </div>
                          )}
                    </div>
                  </section>
                </div>
                <div className="stk" style={{ flex: '1 1 360px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پیکربندی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      {v.m_w0 && (
                        <div className="stk" style={{ gap: '14px' }}>
                            <p className="m">این سه پیامک را به شماره سیم‌کارت دستگاه بفرستید.</p>
                            <div className="f" style={{ background: 'var(--canvas)', borderRadius: '10px', padding: '10px 14px' }}>
                              <span style={{ flex: 1, minWidth: '0' }}>
                                <span className="m s" style={{ display: 'block' }}>نشانی سرور</span>
                                <span className="id" style={{ display: 'block', textAlign: 'left', overflowWrap: 'anywhere' }}>
                                  SERVER,1,gps.example.com,5023,0#
                                </span>
                              </span>
                              <button className="ib" aria-label="کپی" title="کپی" data-mock="copy">
                                <Icon name="copy" size={16} />
                              </button>
                            </div>
                            <div className="f" style={{ background: 'var(--canvas)', borderRadius: '10px', padding: '10px 14px' }}>
                              <span style={{ flex: 1, minWidth: '0' }}>
                                <span className="m s" style={{ display: 'block' }}>اینترنت سیم‌کارت</span>
                                <span className="id" style={{ display: 'block', textAlign: 'left', overflowWrap: 'anywhere' }}>APN,internet#</span>
                              </span>
                              <button className="ib" aria-label="کپی" title="کپی" data-mock="copy">
                                <Icon name="copy" size={16} />
                              </button>
                            </div>
                            <div className="f" style={{ background: 'var(--canvas)', borderRadius: '10px', padding: '10px 14px' }}>
                              <span style={{ flex: 1, minWidth: '0' }}>
                                <span className="m s" style={{ display: 'block' }}>فاصله ارسال</span>
                                <span className="id" style={{ display: 'block', textAlign: 'left', overflowWrap: 'anywhere' }}>TIMER,30#</span>
                              </span>
                              <button className="ib" aria-label="کپی" title="کپی" data-mock="copy">
                                <Icon name="copy" size={16} />
                              </button>
                            </div>
                            <dl className="kv">
                              <dt>پروتکل</dt>
                              <dd><bdi dir="ltr">gt06</bdi></dd>
                              <dt>درگاه</dt>
                              <dd><bdi dir="ltr">۵۰۲۳</bdi></dd>
                            </dl>
                          </div>
                      )}
                      {v.m_w1 && (
                        <div className="stk" style={{ gap: '14px' }}>
                            <p className="m">این سه پیامک را به شماره سیم‌کارت دستگاه بفرستید.</p>
                            <div className="f" style={{ background: 'var(--canvas)', borderRadius: '10px', padding: '10px 14px' }}>
                              <span style={{ flex: 1, minWidth: '0' }}>
                                <span className="m s" style={{ display: 'block' }}>نشانی سرور</span>
                                <span className="id" style={{ display: 'block', textAlign: 'left', overflowWrap: 'anywhere' }}>
                                  setparam 2004:gps.example.com;2005:5027
                                </span>
                              </span>
                              <button className="ib" aria-label="کپی" title="کپی" data-mock="copy">
                                <Icon name="copy" size={16} />
                              </button>
                            </div>
                            <div className="f" style={{ background: 'var(--canvas)', borderRadius: '10px', padding: '10px 14px' }}>
                              <span style={{ flex: 1, minWidth: '0' }}>
                                <span className="m s" style={{ display: 'block' }}>اینترنت سیم‌کارت</span>
                                <span className="id" style={{ display: 'block', textAlign: 'left', overflowWrap: 'anywhere' }}>
                                  setparam 2001:internet
                                </span>
                              </span>
                              <button className="ib" aria-label="کپی" title="کپی" data-mock="copy">
                                <Icon name="copy" size={16} />
                              </button>
                            </div>
                            <div className="f" style={{ background: 'var(--canvas)', borderRadius: '10px', padding: '10px 14px' }}>
                              <span style={{ flex: 1, minWidth: '0' }}>
                                <span className="m s" style={{ display: 'block' }}>فاصله ارسال</span>
                                <span className="id" style={{ display: 'block', textAlign: 'left', overflowWrap: 'anywhere' }}>
                                  setparam 10050:30
                                </span>
                              </span>
                              <button className="ib" aria-label="کپی" title="کپی" data-mock="copy">
                                <Icon name="copy" size={16} />
                              </button>
                            </div>
                            <dl className="kv">
                              <dt>پروتکل</dt>
                              <dd><bdi dir="ltr">Teltonika Codec ۸</bdi></dd>
                              <dt>درگاه</dt>
                              <dd><bdi dir="ltr">۵۰۲۷</bdi></dd>
                            </dl>
                          </div>
                      )}
                      {v.m_w2 && (
                        <div className="stk" style={{ gap: '14px' }}>
                            <p className="m">این سه پیامک را به شماره سیم‌کارت دستگاه بفرستید.</p>
                            <div className="f" style={{ background: 'var(--canvas)', borderRadius: '10px', padding: '10px 14px' }}>
                              <span style={{ flex: 1, minWidth: '0' }}>
                                <span className="m s" style={{ display: 'block' }}>نشانی سرور</span>
                                <span className="id" style={{ display: 'block', textAlign: 'left', overflowWrap: 'anywhere' }}>
                                  SERVER,1,gps.example.com,5023,0#
                                </span>
                              </span>
                              <button className="ib" aria-label="کپی" title="کپی" data-mock="copy">
                                <Icon name="copy" size={16} />
                              </button>
                            </div>
                            <div className="f" style={{ background: 'var(--canvas)', borderRadius: '10px', padding: '10px 14px' }}>
                              <span style={{ flex: 1, minWidth: '0' }}>
                                <span className="m s" style={{ display: 'block' }}>اینترنت سیم‌کارت</span>
                                <span className="id" style={{ display: 'block', textAlign: 'left', overflowWrap: 'anywhere' }}>APN,internet#</span>
                              </span>
                              <button className="ib" aria-label="کپی" title="کپی" data-mock="copy">
                                <Icon name="copy" size={16} />
                              </button>
                            </div>
                            <div className="f" style={{ background: 'var(--canvas)', borderRadius: '10px', padding: '10px 14px' }}>
                              <span style={{ flex: 1, minWidth: '0' }}>
                                <span className="m s" style={{ display: 'block' }}>فاصله ارسال</span>
                                <span className="id" style={{ display: 'block', textAlign: 'left', overflowWrap: 'anywhere' }}>TIMER,30#</span>
                              </span>
                              <button className="ib" aria-label="کپی" title="کپی" data-mock="copy">
                                <Icon name="copy" size={16} />
                              </button>
                            </div>
                            <dl className="kv">
                              <dt>پروتکل</dt>
                              <dd><bdi dir="ltr">gt06</bdi></dd>
                              <dt>درگاه</dt>
                              <dd><bdi dir="ltr">۵۰۲۳</bdi></dd>
                            </dl>
                          </div>
                      )}
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>اولین پیام</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      {v.ok_off && (
                        <><p className="nt" style={{ marginBottom: '14px' }}>دستگاه را روشن کنید. پس از ثبت، منتظر اولین پیام می‌مانیم.</p><div className="stk">
                            <button className="b bp" onClick={save} style={{ width: '100%', height: '44px' }}>ثبت دستگاه</button>
                            <Link className="b" to="/devices" style={{ width: '100%' }}>انصراف</Link>
                          </div></>
                      )}
                      {v.ok_on && (
                        <><p className="nt v" style={{ marginBottom: '14px' }}>اولین پیام رسید: ۱۲ ماهواره، GSM ۴ از ۴</p><div className="stk">
                            <Link className="b bp" to={device && linkTo('devices', device.id)} style={{ width: '100%', height: '44px' }}>دیدن دستگاه</Link>
                            <button className="b" onClick={another}>ثبت دستگاه بعدی</button>
                          </div></>
                      )}
                    </div>
                  </section>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
