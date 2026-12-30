import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  tabs: { b: [3,0] },
  toggles: { s: 0 },
  fields: { f0: "تعویض روغن", f1: "همه کامیون‌ها، ۳۸ خودرو", f2: "۱۰٬۰۰۰ کیلومتر", f3: "۵۰۰ کیلومتر", f4: "۱۲ ماه", f5: "۳۰ روز", f6: "۲۵۰ ساعت", f7: "۲۰ ساعت", f8: "اپ و پیامک" },
  checks: { c0: true, c1: true, c2: false },
}

export default function ServiceRule() {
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
                <div><h1>قاعده یادآوری</h1><p className="m">بر پایه مسافت، زمان یا ساعت موتور</p></div>
                <div className="f wr" />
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
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>کار و دوره</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g2">
                        <label className="fd">
                          <span>کار</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="تعویض روغن">تعویض روغن</option>
                            <option value="لنت ترمز">لنت ترمز</option>
                            <option value="فیلتر هوا">فیلتر هوا</option>
                            <option value="بیمه">بیمه</option>
                            <option value="معاینه فنی">معاینه فنی</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>برای</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="همه کامیون‌ها، ۳۸ خودرو">همه کامیون‌ها، ۳۸ خودرو</option>
                            <option value="گروه پخش تهران">گروه پخش تهران</option>
                            <option value="یک خودرو">یک خودرو</option>
                          </select>
                        </label>
                      </div>
                      <div style={{ margin: '16px 0' }}>
                        <div className="sgm" role="group">
                          <button onClick={v.b_0} aria-pressed={v.b_a0}>مسافت</button>
                          <button onClick={v.b_1} aria-pressed={v.b_a1}>زمان</button>
                          <button onClick={v.b_2} aria-pressed={v.b_a2}>ساعت موتور</button>
                        </div>
                      </div>
                      {v.b_w0 && (
                        <div className="g2">
                            <label className="fd"><span>هر</span><input type="text" placeholder="" value={v.f2} onChange={v.f2_s} /></label>
                            <label className="fd">
                              <span>یادآوری پیش از</span>
                              <input type="text" placeholder="" value={v.f3} onChange={v.f3_s} />
                            </label>
                          </div>
                      )}
                      {v.b_w1 && (
                        <div className="g2">
                            <label className="fd"><span>هر</span><input type="text" placeholder="" value={v.f4} onChange={v.f4_s} /></label>
                            <label className="fd">
                              <span>یادآوری پیش از</span>
                              <input type="text" placeholder="" value={v.f5} onChange={v.f5_s} />
                            </label>
                          </div>
                      )}
                      {v.b_w2 && (
                        <div className="g2">
                            <label className="fd"><span>هر</span><input type="text" placeholder="" value={v.f6} onChange={v.f6_s} /></label>
                            <label className="fd">
                              <span>یادآوری پیش از</span>
                              <input type="text" placeholder="" value={v.f7} onChange={v.f7_s} />
                            </label>
                          </div>
                      )}
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>با این قاعده، همین حالا</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '600px' }}>
                        <thead>
                          <tr>
                            <th scope="col">خودرو</th>
                            <th scope="col">آخرین سرویس</th>
                            <th scope="col">سررسید</th>
                            <th scope="col">مانده</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row"><Plate serial="IR77-326A45" width={130} style={{ flex: 'none' }} /></th>
                            <td>۱۷۴٬۰۰۰ کیلومتر</td>
                            <td>۱۸۴٬۰۰۰ کیلومتر</td>
                            <td><span className="g x">۴۲۰ کیلومتر گذشته</span></td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR77-345A12" width={130} style={{ flex: 'none' }} /></th>
                            <td>۱۷۶٬۸۰۰ کیلومتر</td>
                            <td>۱۸۶٬۸۰۰ کیلومتر</td>
                            <td>۲٬۵۹۰ کیلومتر</td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR68-217A48" width={130} style={{ flex: 'none' }} /></th>
                            <td>۹۱٬۲۰۰ کیلومتر</td>
                            <td>۱۰۱٬۲۰۰ کیلومتر</td>
                            <td>۶٬۱۴۰ کیلومتر</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>خبر به</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="ckl"><input type="checkbox" checked={v.c0} onChange={v.c0_t} /><span>مدیر ناوگان</span></label>
                        <label className="ckl"><input type="checkbox" checked={v.c1} onChange={v.c1_t} /><span>راننده</span></label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c2} onChange={v.c2_t} />
                          <span>تعمیرگاه طرف قرارداد</span>
                        </label>
                        <label className="fd">
                          <span>کانال</span>
                          <select value={v.f8} onChange={v.f8_s}>
                            <option value="اپ و پیامک">اپ و پیامک</option>
                            <option value="فقط اپ">فقط اپ</option>
                          </select>
                        </label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ذخیره قاعده</button>
                        )}
                        {v.s_on && (
                          <div className="stk">
                              <p className="nt v">روشن شد. اولین یادآوری همین امروز می‌رود.</p>
                              <Link className="b" to="/service">دیدن سررسیدها</Link>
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
