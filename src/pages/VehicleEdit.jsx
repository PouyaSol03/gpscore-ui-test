import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { p: 0, s: 0 },
  fields: { f0: "۱۲", f1: "ع", f2: "۳۴۵", f3: "۷۷", f4: "ایسوزو NPR", f5: "۱۳۹۹", f6: "سفید", f7: "NAG0000000001180", f8: "4HK1-000918", f9: "کامیونت", f10: "گازوییل", f11: "۲۴۰", f12: "۵٬۲۰۰", f13: "۱۸۴٬۲۱۰ کیلومتر", f14: "CAN", f15: "۶٬۴۱۲", f16: "پخش مهرآوران", f17: "پخش مهرآوران", f18: "پخش تهران", f19: "رضا مرادی", f20: "" },
}

export default function VehicleEdit() {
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
                <div><h1>ویرایش خودرو</h1><p className="m">ایسوزو NPR، پخش مهرآوران</p></div>
                <div className="f wr" />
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
                      <div className="wr" style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                        <Plate serial="IR77-345A12" width={220} style={{ flex: 'none' }} />
                        <div style={{ flex: 1, minWidth: '0' }}>
                          {v.p_off && (
                            <><p className="m" style={{ marginBottom: '10px' }}>تعویض پلاک، تاریخچه مسیر را جدا نمی‌کند.</p><button className="b" onClick={v.p_do}>تعویض پلاک</button></>
                          )}
                          {v.p_on && (
                            <div className="g4">
                                <label className="fd"><span>دو رقم</span><input type="text" placeholder="" value={v.f0} onChange={v.f0_s} /></label>
                                <label className="fd">
                                  <span>حرف</span>
                                  <select value={v.f1} onChange={v.f1_s}>
                                    <option value="ع">ع</option>
                                    <option value="ب">ب</option>
                                    <option value="ت">ت</option>
                                    <option value="الف">الف</option>
                                  </select>
                                </label>
                                <label className="fd"><span>سه رقم</span><input type="text" placeholder="" value={v.f2} onChange={v.f2_s} /></label>
                                <label className="fd"><span>کد شهر</span><input type="text" placeholder="" value={v.f3} onChange={v.f3_s} /></label>
                              </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مشخصات</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>سازنده و مدل</span>
                          <input type="text" placeholder="" value={v.f4} onChange={v.f4_s} />
                        </label>
                        <label className="fd"><span>سال</span><input type="text" placeholder="" value={v.f5} onChange={v.f5_s} /></label>
                        <label className="fd"><span>رنگ</span><input type="text" placeholder="" value={v.f6} onChange={v.f6_s} /></label>
                        <label className="fd">
                          <span>شماره شاسی</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f7} onChange={v.f7_s} />
                        </label>
                        <label className="fd">
                          <span>شماره موتور</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f8} onChange={v.f8_s} />
                        </label>
                        <label className="fd">
                          <span>نوع</span>
                          <select value={v.f9} onChange={v.f9_s}>
                            <option value="کامیونت">کامیونت</option>
                            <option value="کامیون">کامیون</option>
                            <option value="وانت">وانت</option>
                            <option value="سواری">سواری</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>سوخت</span>
                          <select value={v.f10} onChange={v.f10_s}>
                            <option value="گازوییل">گازوییل</option>
                            <option value="بنزین">بنزین</option>
                            <option value="دوگانه‌سوز">دوگانه‌سوز</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>گنجایش باک، لیتر</span>
                          <input type="text" placeholder="" value={v.f11} onChange={v.f11_s} />
                        </label>
                        <label className="fd">
                          <span>گنجایش بار، کیلوگرم</span>
                          <input type="text" placeholder="" value={v.f12} onChange={v.f12_s} />
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>کیلومتر</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>کیلومترشمار</span>
                          <input type="text" placeholder="" value={v.f13} onChange={v.f13_s} />
                        </label>
                        <label className="fd">
                          <span>منبع</span>
                          <select value={v.f14} onChange={v.f14_s}>
                            <option value="CAN">CAN</option>
                            <option value="GPS">GPS</option>
                            <option value="دستی">دستی</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>ساعت کارکرد موتور</span>
                          <input type="text" placeholder="" value={v.f15} onChange={v.f15_s} />
                        </label>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تعلق</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>مالک</span>
                          <select value={v.f16} onChange={v.f16_s}>
                            <option value="پخش مهرآوران">پخش مهرآوران</option>
                            <option value="لیزینگ پارس">لیزینگ پارس</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>بهره‌بردار</span>
                          <select value={v.f17} onChange={v.f17_s}>
                            <option value="پخش مهرآوران">پخش مهرآوران</option>
                            <option value="ترابری سپهر">ترابری سپهر</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>گروه</span>
                          <select value={v.f18} onChange={v.f18_s}>
                            <option value="پخش تهران">پخش تهران</option>
                            <option value="انبار کرج">انبار کرج</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>راننده اصلی</span>
                          <select value={v.f19} onChange={v.f19_s}>
                            <option value="رضا مرادی">رضا مرادی</option>
                            <option value="سعید قاسمی">سعید قاسمی</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>دلیل تغییر</span>
                          <input type="text" placeholder="در سرگذشت خودرو می‌ماند" value={v.f20} onChange={v.f20_s} />
                        </label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ذخیره</button>
                        )}
                        {v.s_on && (
                          <div className="stk">
                              <p className="nt v">ذخیره شد و در سرگذشت آمد</p>
                              <Link className="b" to="/vehicle">دیدن پرونده</Link>
                            </div>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>بیرون بردن از ناوگان</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="m" style={{ marginBottom: '12px' }}>فروش یا اسقاط. دستگاه آزاد می‌شود و تاریخچه می‌ماند.</p>
                      <Link className="b" to="/transfer" style={{ width: '100%' }}>فروش یا انتقال</Link>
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
