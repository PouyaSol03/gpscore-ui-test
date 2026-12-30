import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { t: [3,0] },
  rows: { t: [1,1,2,2,1] },
  toggles: { s: 0 },
  fields: { f0: "۴۵ ع ۳۲۶ ایران ۷۷", f1: "تعویض روغن", f2: "۱۸۴٬۴۲۰", f3: "۳٬۸۵۰٬۰۰۰", f4: "مجاز ستاری", f5: "۳ ساعت" },
}

export default function Service() {
  const v = useFrameState(initial)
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
                <div><h1>سرویس و مدارک</h1><p className="m">یادآوری بر پایه زمان، مسافت یا ساعت کارکرد موتور</p></div>
                <div className="f wr"><Link className="b bp" to="/service-rule">قاعده یادآوری</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/fleet-dash">نمای ناوگان</Link>
                <Link to="/vehicles">خودروها</Link>
                <Link to="/service" aria-current="page">سرویس و مدارک</Link>
                <Link to="/costs">هزینه و سوخت</Link>
                <Link to="/transfer">انتقال مالکیت</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden' }}>
                    <div style={{ padding: '14px 20px' }}>
                      <div className="sgm" role="group">
                        <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                        <button onClick={v.t_1} aria-pressed={v.t_a1}>سرویس</button>
                        <button onClick={v.t_2} aria-pressed={v.t_a2}>مدارک</button>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '760px' }}>
                        <thead>
                          <tr>
                            <th scope="col">خودرو</th>
                            <th scope="col">کار</th>
                            <th scope="col">سررسید</th>
                            <th scope="col">مانده</th>
                            <th scope="col" />
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ display: v.t_r0 }}>
                            <th scope="row"><Plate serial="IR77-326A45" width={130} style={{ flex: 'none' }} /></th>
                            <td>تعویض روغن<span className="m s" style={{ display: 'block' }}>هر ۱۰٬۰۰۰ کیلومتر</span></td>
                            <td>۱۸۴٬۰۰۰ کیلومتر</td>
                            <td><span className="g x">۴۲۰ کیلومتر گذشته</span></td>
                            <td><button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="done">ثبت انجام</button></td>
                          </tr>
                          <tr style={{ display: v.t_r1 }}>
                            <th scope="row"><Plate serial="IR77-345A12" width={130} style={{ flex: 'none' }} /></th>
                            <td>لنت ترمز<span className="m s" style={{ display: 'block' }}>هر ۴۰٬۰۰۰ کیلومتر</span></td>
                            <td>۱۹۰٬۰۰۰ کیلومتر</td>
                            <td>۵٬۷۹۰ کیلومتر</td>
                            <td><button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="done">ثبت انجام</button></td>
                          </tr>
                          <tr style={{ display: v.t_r2 }}>
                            <th scope="row"><Plate serial="IR77-807A12" width={130} style={{ flex: 'none' }} /></th>
                            <td>بیمه شخص ثالث</td>
                            <td>۲۲ دی ۱۴۰۵</td>
                            <td><span className="g o">۱۵ روز</span></td>
                            <td><button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="upload">بارگذاری</button></td>
                          </tr>
                          <tr style={{ display: v.t_r3 }}>
                            <th scope="row"><Plate serial="IR68-217A48" width={130} style={{ flex: 'none' }} /></th>
                            <td>معاینه فنی</td>
                            <td>۳ اسفند ۱۴۰۵</td>
                            <td>۵۶ روز</td>
                            <td><button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="upload">بارگذاری</button></td>
                          </tr>
                          <tr style={{ display: v.t_r4 }}>
                            <th scope="row"><Plate serial="IR55-862j35" width={130} style={{ flex: 'none' }} /></th>
                            <td>سرویس دوره‌ای<span className="m s" style={{ display: 'block' }}>هر ۲۵۰ ساعت موتور</span></td>
                            <td>۱٬۲۵۰ ساعت</td>
                            <td><span className="g o">۱۸ ساعت</span></td>
                            <td><button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="done">ثبت انجام</button></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>ثبت سرویس</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>خودرو</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="۴۵ ع ۳۲۶ ایران ۷۷">۴۵ ع ۳۲۶ ایران ۷۷</option>
                            <option value="۱۲ ع ۳۴۵ ایران ۷۷">۱۲ ع ۳۴۵ ایران ۷۷</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>کار</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="تعویض روغن">تعویض روغن</option>
                            <option value="لنت ترمز">لنت ترمز</option>
                            <option value="لاستیک">لاستیک</option>
                          </select>
                        </label>
                        <div className="g2">
                          <label className="fd"><span>کیلومتر</span><input type="text" placeholder="" value={v.f2} onChange={v.f2_s} /></label>
                          <label className="fd">
                            <span>هزینه، تومان</span>
                            <input type="text" placeholder="" value={v.f3} onChange={v.f3_s} />
                          </label>
                        </div>
                        <label className="fd">
                          <span>تعمیرگاه</span>
                          <input type="text" placeholder="" value={v.f4} onChange={v.f4_s} />
                        </label>
                        <label className="fd">
                          <span>زمان خواب</span>
                          <input type="text" placeholder="" value={v.f5} onChange={v.f5_s} />
                        </label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ثبت</button>
                        )}
                        {v.s_on && (
                          <p className="nt v">ثبت شد. نوبت بعدی: ۱۹۴٬۴۲۰ کیلومتر</p>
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
