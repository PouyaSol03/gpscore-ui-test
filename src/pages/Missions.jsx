import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { act, useData } from '../mock/store.js'
import { Chip, PlateCell } from '../components/cells.jsx'
import { find } from '../lib/records.js'
import { digits } from '../mock/format.js'
import { toast } from '../mock/feedback.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { m: 0 },
  fields: { f0: "پخش شرق، نوبت عصر", f1: "d1", f2: "ستاری تا پخش همت", f3: "انبار ستاری، فروشگاه رسالت، فروشگاه لویزان", f4: "۱۴:۰۰", f5: "۱۸:۳۰" },
}

export default function Missions() {
  const db = useData()
  const crew = db.drivers.filter((d) => d.vehicleId)
  const v = useFrameState(initial)
  const driver = find(crew, v.f1) ?? crew[0]
  const save = async () => {
    if (!driver) return toast('راننده‌ای خودرو ندارد')
    if (await act('add', { kind: 'missions', record: { title: v.f0.trim(), driverId: driver.id, vehicleId: driver.vehicleId, route: v.f2, stops: v.f3, start: v.f4, end: v.f5, done: false } })) v.m_do()
  }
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
                <div><h1>مأموریت‌ها</h1><p className="m">{`دوشنبه ۷ دی، ${digits(38 + db.missions.length)} مأموریت`}</p></div>
                <div className="f wr">
                  <Link className="b" to="/routes">مسیرهای مجاز</Link>
                  <Link className="b" to="/trips">سفرهای انجام‌شده</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/drivers">رانندگان</Link>
                <Link to="/missions" aria-current="page">مأموریت‌ها</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">تکمیل‌شده</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۲۱
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">در مسیر</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۴
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">دیرکرد</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۳
                  </span>
                  <span className="m s">بیش از ۲۰ دقیقه</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">تحویل موفق</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۹۶٪
                  </span>
                  <span className="m s">۳۰ روز گذشته</span>
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  {db.missions.length > 0 && (
                    <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                      <div className="sb ch"><h2>مأموریت‌های فرستاده‌شده</h2></div>
                      <div style={{ padding: '4px 20px 18px' }}>
                        {db.missions.map((x) => (
                          <div className="li" key={x.id}>
                            <PlateCell plate={find(db.vehicles, x.vehicleId)?.plate} />
                            <span className="x1"><span>{x.title}</span><span className="m s" style={{ display: 'block' }}>{`${find(db.drivers, x.driverId)?.name}، ${x.start} تا ${x.end}`}</span></span>
                            <Chip tone={x.done ? 'v' : 'u'}>{x.done ? 'تحویل شد' : 'فرستاده شد'}</Chip>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>برنامه امروز</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="sb m s" style={{ paddingInlineStart: '146px' }}>
                        <span>۰۶:۰۰</span>
                        <span>۱۰:۰۰</span>
                        <span>۱۴:۰۰</span>
                        <span>۱۸:۰۰</span>
                      </div>
                      <div className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)', gap: '16px' }}>
                        <Plate serial="IR77-345A12" width={130} style={{ flex: 'none' }} />
                        <div style={{ flex: 1, height: '36px', background: 'var(--canvas)', borderRadius: '8px', position: 'relative' }}>
                          <span style={{ position: 'absolute', top: '0', bottom: '0', right: '8%', width: '46%', borderRadius: '8px', padding: '0 10px', display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', overflow: 'hidden', background: 'var(--c-d6e6fc)' }}>
                            پخش همت، ۳ ایستگاه
                          </span>
                        </div>
                      </div>
                      <div className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)', gap: '16px' }}>
                        <Plate serial="IR68-217A48" width={130} style={{ flex: 'none' }} />
                        <div style={{ flex: 1, height: '36px', background: 'var(--canvas)', borderRadius: '8px', position: 'relative' }}>
                          <span style={{ position: 'absolute', top: '0', bottom: '0', right: '4%', width: '38%', borderRadius: '8px', padding: '0 10px', display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', overflow: 'hidden', background: 'var(--c-d6e6fc)' }}>
                            انبار کرج، ۵ ایستگاه
                          </span>
                        </div>
                      </div>
                      <div className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)', gap: '16px' }}>
                        <Plate serial="IR55-862j35" width={130} style={{ flex: 'none' }} />
                        <div style={{ flex: 1, height: '36px', background: 'var(--canvas)', borderRadius: '8px', position: 'relative' }}>
                          <span style={{ position: 'absolute', top: '0', bottom: '0', right: '22%', width: '30%', borderRadius: '8px', padding: '0 10px', display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', overflow: 'hidden', background: 'var(--c-fbd9d5)' }}>
                            دیرکرد ۳۵ دقیقه، ستاری
                          </span>
                        </div>
                      </div>
                      <div className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)', gap: '16px' }}>
                        <Plate serial="IR77-326A45" width={130} style={{ flex: 'none' }} />
                        <div style={{ flex: 1, height: '36px', background: 'var(--canvas)', borderRadius: '8px', position: 'relative' }}>
                          <span style={{ position: 'absolute', top: '0', bottom: '0', right: '50%', width: '40%', borderRadius: '8px', padding: '0 10px', display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', overflow: 'hidden', background: 'var(--fill-strong)' }}>
                            پخش شرق، از ۱۲:۰۰
                          </span>
                        </div>
                      </div>
                      <div className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)', gap: '16px' }}>
                        <Plate serial="IR77-807A12" width={130} style={{ flex: 'none' }} />
                        <div style={{ flex: 1, height: '36px', background: 'var(--canvas)', borderRadius: '8px', position: 'relative' }}>
                          <span style={{ position: 'absolute', top: '0', bottom: '0', right: '60%', width: '26%', borderRadius: '8px', padding: '0 10px', display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', overflow: 'hidden', background: 'var(--c-ffe7bf)' }}>
                            بدون راننده
                          </span>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مأموریت تازه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd"><span>عنوان</span><input type="text" placeholder="" value={v.f0} onChange={v.f0_s} /></label>
                        <label className="fd">
                          <span>خودرو و راننده</span>
                          <select value={v.f1} onChange={v.f1_s}>{crew.map((d) => <option key={d.id} value={d.id}>{`${find(db.vehicles, d.vehicleId)?.name}، ${d.name}`}</option>)}</select>
                        </label>
                        <label className="fd">
                          <span>مسیر مجاز</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="ستاری تا پخش همت">ستاری تا پخش همت</option>
                            <option value="کرج تا رسالت">کرج تا رسالت</option>
                            <option value="بدون مسیر ثابت">بدون مسیر ثابت</option>
                          </select>
                        </label>
                        <label className="fd"><span>ایستگاه‌ها</span><textarea placeholder="" value={v.f3} onChange={v.f3_s} /></label>
                        <div className="g2">
                          <label className="fd"><span>شروع</span><input type="text" placeholder="" value={v.f4} onChange={v.f4_s} /></label>
                          <label className="fd"><span>پایان</span><input type="text" placeholder="" value={v.f5} onChange={v.f5_s} /></label>
                        </div>
                        {v.m_off && (
                          <button className="b bp" onClick={save} style={{ width: '100%', height: '44px' }}>فرستادن برای راننده</button>
                        )}
                        {v.m_on && (
                          <div className="stk">
                              <p className="nt v">{`برای ${driver?.name} فرستاده شد`}</p>
                              <Link className="b" to="/driver-jobs">دیدن در اپ راننده</Link>
                            </div>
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
