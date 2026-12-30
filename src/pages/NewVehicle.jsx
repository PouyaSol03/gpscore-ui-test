import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { act, useData } from '../mock/store.js'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { freeDevices, linkTo } from '../lib/records.js'
import { customerOptions } from '../components/cells.jsx'
import { normalize } from '../mock/text.js'
import { useState } from 'react'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  fields: { f0: "۴۶", f1: "ع عمومی", f2: "۲۱۴", f3: "۱۳", f4: "ولوو", f5: "FH ۵۰۰", f6: "۱۴۰۰", f7: "YV2RT40A1LB", f8: "گازوییل", f9: "۳۱۸٬۴۰۰", f10: "ترابری سپهر", f11: "ترابری سپهر", f12: "اصفهان", f13: "352093081431502، FMC130" },
}

const LETTERS = { 'ع عمومی': 'A', 'ب شخصی': 'b', 'ت تاکسی': 'T', 'الف دولتی': 'f' }

export default function NewVehicle() {
  const db = useData()
  const navigate = useNavigate()
  const asked = useSearchParams()[0].get('customer')
  const free = freeDevices(db)
  const [start] = useState(() => {
    const customerId = db.customers.some((c) => c.id === asked) ? asked : 'sepehr'
    return { ...initial, fields: { ...initial.fields, f10: customerId, f11: customerId, f13: free.some((d) => d.id === '352093081431502') ? '352093081431502' : '' } }
  })
  const v = useFrameState(start)
  const plate = `IR${normalize(v.f3)}-${normalize(v.f2)}${LETTERS[v.f1]}${normalize(v.f0)}`
  const taken = db.vehicles.some((x) => x.plate === plate)
  const save = async (e) => {
    e.preventDefault()
    const made = await act('addVehicle', { plate, name: `${v.f4} ${v.f5}`.trim(), year: v.f6, chassis: v.f7, fuel: v.f8, odometer: v.f9, customerId: v.f10, operatorId: v.f11, group: v.f12, deviceId: v.f13 })
    if (made) navigate(linkTo('vehicles', made.id))
  }
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="vehicle" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>خودروی تازه</h1><p className="m">پلاک اجزای جدا دارد تا همیشه قابل جست‌وجو باشد</p></div>
                <div className="f wr"><Link className="b" to="/vehicles">انصراف</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/fleet-dash">نمای ناوگان</Link>
                <Link to="/vehicles" aria-current="page">خودروها</Link>
                <Link to="/service">سرویس و مدارک</Link>
                <Link to="/costs">هزینه و سوخت</Link>
                <Link to="/transfer">انتقال مالکیت</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پلاک</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g4">
                        <label className="fd"><span>دو رقم</span><input type="text" placeholder="" value={v.f0} onChange={v.f0_s} /></label>
                        <label className="fd">
                          <span>حرف</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="ع عمومی">ع عمومی</option>
                            <option value="ب شخصی">ب شخصی</option>
                            <option value="ت تاکسی">ت تاکسی</option>
                            <option value="الف دولتی">الف دولتی</option>
                          </select>
                        </label>
                        <label className="fd"><span>سه رقم</span><input type="text" placeholder="" value={v.f2} onChange={v.f2_s} /></label>
                        <label className="fd"><span>کد شهر</span><input type="text" placeholder="" value={v.f3} onChange={v.f3_s} /></label>
                      </div>
                      <div className="f" style={{ marginTop: '16px', gap: '16px' }}>
                        <Plate serial={plate} width={200} style={{ flex: 'none' }} />
                        <span className={`g ${taken ? 'x' : 'v'}`}>{taken ? 'روی خودروی دیگری فعال است' : 'روی خودروی دیگری فعال نیست'}</span>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مشخصات</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>سازنده</span>
                          <select value={v.f4} onChange={v.f4_s}>
                            <option value="ولوو">ولوو</option>
                            <option value="ایسوزو">ایسوزو</option>
                            <option value="ایران‌خودرو">ایران‌خودرو</option>
                          </select>
                        </label>
                        <label className="fd"><span>مدل</span><input type="text" placeholder="" value={v.f5} onChange={v.f5_s} /></label>
                        <label className="fd">
                          <span>سال ساخت</span>
                          <input type="text" placeholder="" value={v.f6} onChange={v.f6_s} />
                        </label>
                        <label className="fd">
                          <span>شماره شاسی</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f7} onChange={v.f7_s} />
                        </label>
                        <label className="fd">
                          <span>سوخت</span>
                          <select value={v.f8} onChange={v.f8_s}>
                            <option value="گازوییل">گازوییل</option>
                            <option value="بنزین">بنزین</option>
                            <option value="دوگانه‌سوز">دوگانه‌سوز</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>کیلومتر اولیه</span>
                          <input type="text" placeholder="" value={v.f9} onChange={v.f9_s} />
                          <span className="m s">منبع: کیلومترشمار</span>
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مالک و بهره‌بردار</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>مالک</span>
                          <select value={v.f10} onChange={v.f10_s}>{customerOptions(db)}</select>
                        </label>
                        <label className="fd">
                          <span>بهره‌بردار</span>
                          <select value={v.f11} onChange={v.f11_s}>{customerOptions(db)}</select>
                        </label>
                        <label className="fd">
                          <span>گروه</span>
                          <select value={v.f12} onChange={v.f12_s}>
                            <option value="اصفهان">اصفهان</option>
                            <option value="تهران">تهران</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>دستگاه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>دستگاه آزاد</span>
                          <select value={v.f13} onChange={v.f13_s}>{free.map((d) => <option key={d.id} value={d.id}>{[d.name, d.model].filter(Boolean).join("، ")}</option>)}<option value="">بعداً وصل می‌کنم</option></select>
                          <span className="m s">دستگاهی که روی خودروی دیگری فعال است در این فهرست نیست</span>
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مدارک</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1"><span>بیمه شخص ثالث</span></span>
                          <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="upload">بارگذاری</button>
                        </div>
                        <div className="li">
                          <span className="x1"><span>معاینه فنی</span></span>
                          <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="upload">بارگذاری</button>
                        </div>
                        <div className="li">
                          <span className="x1"><span>کارت خودرو</span></span>
                          <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="upload">بارگذاری</button>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px 18px' }}>
                      <Link className="b bp" to="/vehicles" onClick={save} style={{ width: '100%', height: '44px' }}>ثبت خودرو</Link>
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
