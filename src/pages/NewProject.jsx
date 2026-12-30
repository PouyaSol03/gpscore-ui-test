import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarLive from '../components/TopbarLive.jsx'
import useFrameState from '../lib/useFrameState.js'
import { act } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-new-device.css?inline'

const initial = {
  tabs: { c: [3,0], d: [2,0] },
  toggles: { ok: 0 },
  fields: { f0: "پخش غرب", f1: "سمیرا کاظمی", f2: "پیمان اسدی", f3: "عضو", f4: "پخش مرکزی، ۳۴۸ دستگاه", f5: "کامیون‌های پخش، ۱۳۲ دستگاه" },
}

export default function NewProject() {
  const v = useFrameState(initial)
  const save = async () => {
    const from = v.d_w1 ? v.f4.split('،')[0] : ''
    if (await act('addProject', { name: v.f0.trim(), owner: v.f1, members: [{ name: v.f2, role: v.f3 }], rules: ['راه‌داری شمال', 'پخش مرکزی', ''].find((_, i) => v[`c_w${i}`]), from })) v.ok_do()
  }
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="projects" panel="live" /></div>
          <div className="col">
            <TopbarLive />
            <main className="body">
              <header className="sb wr">
                <div>
                  <nav className="f s m" aria-label="مسیر صفحه" style={{ gap: '6px' }}>
                    <Link to="/projects">پروژه‌ها</Link>
                    <span aria-hidden="true">/</span>
                    <span>پروژه جدید</span>
                  </nav>
                  <h1>پروژه جدید</h1>
                </div>
                <div className="f wr" />
              </header>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مشخصات</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g2">
                        <label className="fd">
                          <span>نام پروژه</span>
                          <input type="text" placeholder="" value={v.f0} onChange={v.f0_s} />
                        </label>
                        <label className="fd">
                          <span>مالک</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="سمیرا کاظمی">سمیرا کاظمی</option>
                            <option value="نازنین راد">نازنین راد</option>
                            <option value="پیمان اسدی">پیمان اسدی</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>قاعده‌های سلامت داده</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <p className="m">از پروژه‌ای که خوب تنظیم شده کپی کنید. بعد قابل تغییر است.</p>
                        <div className="sgm" role="group">
                          <button onClick={v.c_0} aria-pressed={v.c_a0}>از راه‌داری شمال</button>
                          <button onClick={v.c_1} aria-pressed={v.c_a1}>از پخش مرکزی</button>
                          <button onClick={v.c_2} aria-pressed={v.c_a2}>همه خاموش</button>
                        </div>
                        {v.c_w0 && (
                          <div>
                              <div className="li">
                                <span className="x1">
                                  <span>GPS ثابت هنگام حرکت</span>
                                  <span className="m s" style={{ display: 'block' }}>۳۰۰ ثانیه، ۱۰ متر</span>
                                </span>
                                <span className="g o">هشدار</span>
                              </div>
                              <div className="li">
                                <span className="x1">
                                  <span>پرش موقعیت</span>
                                  <span className="m s" style={{ display: 'block' }}>۱۰۰۰ متر، ۲۰۰ km/h</span>
                                </span>
                                <span className="g x">حذف</span>
                              </div>
                              <div className="li">
                                <span className="x1">
                                  <span>قطع طولانی</span>
                                  <span className="m s" style={{ display: 'block' }}>۳۶۰۰ ثانیه</span>
                                </span>
                                <span className="g o">هشدار</span>
                              </div>
                            </div>
                        )}
                        {v.c_w1 && (
                          <div>
                              <div className="li">
                                <span className="x1">
                                  <span>قطع طولانی</span>
                                  <span className="m s" style={{ display: 'block' }}>۷۲۰۰ ثانیه</span>
                                </span>
                                <span className="g o">هشدار</span>
                              </div>
                              <div className="li">
                                <span className="x1">
                                  <span>اتصال پی‌درپی</span>
                                  <span className="m s" style={{ display: 'block' }}>۵ بار در ۶۰۰ ثانیه</span>
                                </span>
                                <span className="g o">هشدار</span>
                              </div>
                            </div>
                        )}
                        {v.c_w2 && (
                          <p className="nt o">بدون قاعده، موقعیت اشتباه هم ذخیره و فرستاده می‌شود.</p>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>اعضا</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>سمیرا کاظمی</span>
                            <span className="m s" style={{ display: 'block' }}>مالک پروژه</span>
                          </span>
                          <span className="g ">مدیر پروژه</span>
                        </div>
                      </div>
                      <div className="g2" style={{ marginTop: '8px', alignItems: 'end' }}>
                        <label className="fd">
                          <span>عضو تازه</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="پیمان اسدی">پیمان اسدی</option>
                            <option value="جواد نعمتی">جواد نعمتی</option>
                            <option value="سامانه ERP">سامانه ERP</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>نقش</span>
                          <select value={v.f3} onChange={v.f3_s}>
                            <option value="عضو">عضو</option>
                            <option value="مدیر پروژه">مدیر پروژه</option>
                            <option value="مشاهده‌گر">مشاهده‌گر</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>دستگاه‌ها</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <div className="sgm" role="group">
                          <button onClick={v.d_0} aria-pressed={v.d_a0}>خالی</button>
                          <button onClick={v.d_1} aria-pressed={v.d_a1}>انتقال از پروژه دیگر</button>
                        </div>
                        {v.d_w0 && (
                          <p className="m">پس از ساخت، دستگاه‌ها را تکی یا گروهی اضافه کنید.</p>
                        )}
                        {v.d_w1 && (
                          <><label className="fd">
                              <span>از پروژه</span>
                              <select value={v.f4} onChange={v.f4_s}>
                                <option value="پخش مرکزی، ۳۴۸ دستگاه">پخش مرکزی، ۳۴۸ دستگاه</option>
                                <option value="تاکسی شهری، ۲۰۵ دستگاه">تاکسی شهری، ۲۰۵ دستگاه</option>
                              </select>
                            </label><label className="fd">
                              <span>گروه</span>
                              <select value={v.f5} onChange={v.f5_s}>
                                <option value="کامیون‌های پخش، ۱۳۲ دستگاه">کامیون‌های پخش، ۱۳۲ دستگاه</option>
                                <option value="همه">همه</option>
                              </select>
                            </label><p className="nt o">۱۳۲ دستگاه از پخش مرکزی جدا می‌شود و اعضای آن پروژه دیگر آن‌ها را نمی‌بینند.</p></>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px 18px' }}>
                      {v.ok_off && (
                        <><button className="b bp" onClick={save} style={{ width: '100%', height: '44px' }}>ساخت پروژه</button><Link className="b" to="/projects" style={{ width: '100%', marginTop: '8px' }}>انصراف</Link></>
                      )}
                      {v.ok_on && (
                        <><p className="nt v" style={{ marginBottom: '10px' }}>{`پروژه ${v.f0} ساخته شد`}</p><div className="stk">
                            <Link className="b bp" to="/projects" style={{ width: '100%', height: '44px' }}>دیدن پروژه</Link>
                            <Link className="b" to="/device-import">ورود گروهی دستگاه</Link>
                          </div></>
                      )}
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
