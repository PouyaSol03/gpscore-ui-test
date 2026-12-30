import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { act, useData } from '../mock/store.js'
import { linkTo } from '../lib/records.js'
import { PlateCell, customerOptions } from '../components/cells.jsx'
import { digits, plateText } from '../mock/format.js'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { toast } from '../mock/feedback.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { d: 0, s: 0 },
  fields: { f0: "موقعیت به‌روز نمی‌شود", f1: "بحرانی، خودرو در خطر", f2: "از دیروز ظهر ماشین روی نقشه در آزادی مانده.", f3: "نگار شریفی", f4: "فنی", f5: "خودکار، کم‌کارترین نفر" },
}

export default function NewTicket() {
  const db = useData()
  const asked = useSearchParams()[0].get('customer')
  const [start] = useState(() => ({ ...initial, fields: { ...initial.fields, f3: db.customers.some((c) => c.id === asked) ? asked : 'negar', f6: '' } }))
  const v = useFrameState(start)
  const [ticket, setTicket] = useState()
  const plates = v.f3 === 'negar' ? ['IR11-719b24'] : db.vehicles.filter((x) => x.customerId === v.f3).map((x) => x.plate)
  const plate = plates.includes(v.f6) ? v.f6 : plates[0] ?? ''
  const save = async () => {
    if (!v.f2.trim()) return toast('شرح مشکل را بنویسید')
    const made = await act('addTicket', { source: 'company', topic: v.f0, severity: v.f1, body: v.f2, customerId: v.f3, plate, unit: v.f4, owner: v.f5.startsWith('خودکار') ? '' : v.f5 })
    if (made) { setTicket(made); v.s_do() }
  }
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="tickets" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr"><div><h1>تیکت تازه</h1><p className="m" /></div><div className="f wr" /></header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/tickets" aria-current="page">تیکت‌ها</Link>
                <Link to="/complaints">شکایت‌ها</Link>
                <Link to="/survey">رضایت</Link>
                <Link to="/outage">وضعیت سرویس</Link>
                <Link to="/help">راهنما</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مشکل</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g2">
                        <label className="fd">
                          <span>موضوع</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="موقعیت به‌روز نمی‌شود">موقعیت به‌روز نمی‌شود</option>
                            <option value="دستگاه روشن نمی‌شود">دستگاه روشن نمی‌شود</option>
                            <option value="پرداخت و تمدید">پرداخت و تمدید</option>
                            <option value="آموزش">آموزش</option>
                            <option value="سایر">سایر</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>شدت</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="بحرانی، خودرو در خطر">بحرانی، خودرو در خطر</option>
                            <option value="مهم">مهم</option>
                            <option value="عادی">عادی</option>
                          </select>
                        </label>
                      </div>
                      <div style={{ marginTop: '16px' }}>
                        <label className="fd"><span>شرح</span><textarea placeholder="" value={v.f2} onChange={v.f2_s} /></label>
                      </div>
                      <div className="f" style={{ marginTop: '14px' }}>
                        <button className="b" data-mock="upload">افزودن عکس</button>
                        <span className="m s">تا ۵ فایل</span>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>بررسی خودکار دستگاه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      {v.d_off && (
                        <div className="sb wr">
                            <p className="m">پیش از فرستادن، وضعیت دستگاه خوانده می‌شود.</p>
                            <button className="b" onClick={v.d_do}>بررسی دستگاه</button>
                          </div>
                      )}
                      {v.d_on && (
                        <><div>
                            <div className="li">
                              <span className="x1">
                                <span>ارتباط با سرور</span>
                                <span className="m s" style={{ display: 'block' }}>۸ ثانیه پیش</span>
                              </span>
                              <span className="g v">سالم</span>
                            </div>
                            <div className="li">
                              <span className="x1"><span>برق خودرو</span><span className="m s" style={{ display: 'block' }}>۱۲٫۴ ولت</span></span>
                              <span className="g v">سالم</span>
                            </div>
                            <div className="li">
                              <span className="x1">
                                <span>ماهواره</span>
                                <span className="m s" style={{ display: 'block' }}>۰ ماهواره از دیروز ۱۲:۱۰</span>
                              </span>
                              <span className="g x">مشکل آنتن</span>
                            </div>
                          </div><p className="nt" style={{ marginTop: '12px' }}>
                            خاموش و روشن کردن خودرو این مشکل را حل نمی‌کند. بازدید لازم است.
                          </p></>
                      )}
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مشتری و خودرو</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>مشتری</span>
                          <select value={v.f3} onChange={v.f3_s}>{customerOptions(db)}</select>
                        </label>
                        <div className="sb">
                          <span className="m">خودرو</span>
                          <PlateCell plate={plate} width={150} none="خودرویی ثبت نشده است" />
                          {plates.length > 1 && <select className="pick" aria-label="انتخاب خودرو" value={plate} onChange={v.f6_s}>{plates.map((x) => <option key={x} value={x}>{plateText(x)}</option>)}</select>}
                        </div>
                        {v.f3 === 'negar' && (<dl className="kv">
                          <dt>اشتراک</dt>
                          <dd><span className="g o">۵ روز مانده</span></dd>
                          <dt>گارانتی</dt>
                          <dd><span className="g v">دارد</span></dd>
                        </dl>)}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مسیر</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>واحد</span>
                          <select value={v.f4} onChange={v.f4_s}>
                            <option value="فنی">فنی</option>
                            <option value="مالی">مالی</option>
                            <option value="فروش">فروش</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>مسئول</span>
                          <select value={v.f5} onChange={v.f5_s}>
                            <option value="خودکار، کم‌کارترین نفر">خودکار، کم‌کارترین نفر</option>
                            <option value="سمیرا کاظمی">سمیرا کاظمی</option>
                            <option value="فرزاد مالکی">فرزاد مالکی</option>
                          </select>
                        </label>
                        <dl className="kv"><dt>مهلت پاسخ</dt><dd>{{ مهم: '۴ ساعت', عادی: '۲۴ ساعت' }[v.f1] ?? '۲ ساعت'}</dd></dl>
                        {v.s_off && (
                          <button className="b bp" onClick={save} style={{ width: '100%', height: '44px' }}>ثبت تیکت</button>
                        )}
                        {v.s_on && (
                          <div className="stk">
                              <p className="nt v">{`تیکت ${digits(ticket?.id)} ثبت شد و شماره آن پیامک شد`}</p>
                              <Link className="b bp" to={ticket && linkTo('tickets', ticket.id)}>باز کردن تیکت</Link>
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
