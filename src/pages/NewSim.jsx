import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { act, useData } from '../mock/store.js'
import { normalize } from '../mock/text.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  tabs: { m: [2,0] },
  toggles: { s: 0 },
  fields: { f0: "0935 000 1192", f1: "8998350000001192", f2: "ایرانسل", f3: "شرکت", f4: "۱۲ ماهه، ۵۰ MB در ماه", f5: "۵۰ MB", f6: "internet", f7: "", f8: "", f9: "" },
}

export default function NewSim() {
  const v = useFrameState(initial)
  const db = useData()
  const devices = db.devices.filter((d) => !db.sims.some((s) => s.deviceId === d.id))
  const taken = db.sims.some((s) => s.number === normalize(v.f0))
  const save = async () => {
    const made = await act('add', { kind: 'sims', record: { number: v.f0, iccid: v.f1, operator: v.f2, owner: v.f3, plan: v.f4.split('،')[0], usage: '۰', limit: v.f5, apn: v.f6, deviceId: v.f9, status: v.f9 ? 'فعال' : 'آماده', statusTone: v.f9 ? 'v' : '' } })
    if (made) v.s_do()
  }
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
                <div><h1>سیم‌کارت تازه</h1><p className="m">تکی یا فایل اپراتور</p></div>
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
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>سیم‌کارت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div style={{ marginBottom: '16px' }}>
                        <div className="sgm" role="group">
                          <button onClick={v.m_0} aria-pressed={v.m_a0}>تکی</button>
                          <button onClick={v.m_1} aria-pressed={v.m_a1}>فایل اکسل</button>
                        </div>
                      </div>
                      {v.m_w0 && (
                        <div className="g2">
                            <label className="fd">
                              <span>شماره</span>
                              <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f0} onChange={v.f0_s} />
                            </label>
                            <label className="fd">
                              <span>ICCID</span>
                              <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f1} onChange={v.f1_s} />
                            </label>
                            <label className="fd">
                              <span>اپراتور</span>
                              <select value={v.f2} onChange={v.f2_s}>
                                <option value="ایرانسل">ایرانسل</option>
                                <option value="همراه اول">همراه اول</option>
                                <option value="رایتل">رایتل</option>
                              </select>
                            </label>
                            <label className="fd">
                              <span>مالک</span>
                              <select value={v.f3} onChange={v.f3_s}><option value="شرکت">شرکت</option><option value="مشتری">مشتری</option></select>
                            </label>
                            <label className="fd">
                              <span>بسته</span>
                              <select value={v.f4} onChange={v.f4_s}>
                                <option value="۱۲ ماهه، ۵۰ MB در ماه">۱۲ ماهه، ۵۰ MB در ماه</option>
                                <option value="ماهانه">ماهانه</option>
                              </select>
                            </label>
                            <label className="fd">
                              <span>سقف مصرف ماه</span>
                              <input type="text" placeholder="" value={v.f5} onChange={v.f5_s} />
                            </label>
                          </div>
                      )}
                      {v.m_w1 && (
                        <div style={{ border: '1.5px dashed var(--c-c5cde0)', borderRadius: '12px', padding: '32px', textAlign: 'center' }}>
                            <p className="k">فایل اکسل اپراتور را بگذارید</p>
                            <p className="m s">ستون‌ها: شماره، ICCID، بسته، تاریخ فعال شدن</p>
                            <button className="b" style={{ marginTop: '12px' }} data-mock="upload">انتخاب فایل</button>
                          </div>
                      )}
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تنظیم اینترنت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>APN</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f6} onChange={v.f6_s} />
                        </label>
                        <label className="fd">
                          <span>نام کاربری APN</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f7} onChange={v.f7_s} />
                        </label>
                        <label className="fd">
                          <span>رمز APN</span>
                          <input type="password" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f8} onChange={v.f8_s} />
                        </label>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تخصیص</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>به</span>
                          <select value={v.f9} onChange={v.f9_s}><option value="">آزاد در انبار</option>{devices.map((d) => <option key={d.id} value={d.id}>{`دستگاه ${d.name}`}</option>)}</select>
                        </label>
                        {v.s_off && (
                          <button className="b bp" onClick={save} style={{ width: '100%', height: '44px' }}>ثبت سیم‌کارت</button>
                        )}
                        {v.s_on && (
                          <div className="stk">
                              <p className="nt v">{v.f9 ? 'ثبت شد و به دستگاه وصل شد' : 'ثبت شد و در موجودی آزاد است'}</p>
                              <Link className="b" to="/sims">دیدن سیم‌کارت‌ها</Link>
                            </div>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پیش از ثبت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1"><span>شماره تکراری نیست</span></span>
                          <span className={`g ${taken && v.s_off ? 'x' : 'v'}`}>{taken && v.s_off ? 'تکراری' : 'درست'}</span>
                        </div>
                        <div className="li"><span className="x1"><span>ICCID معتبر است</span></span><span className="g v">درست</span></div>
                        <div className="li">
                          <span className="x1"><span>بسته فعال است</span></span>
                          <span className="g o">تا ۱ ساعت</span>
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
