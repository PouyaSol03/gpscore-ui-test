import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarMarketer from '../components/TopbarMarketer.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-mk-home.css?inline'

const initial = {
  tabs: { d: [3,0] },
  toggles: { k0: 0, k1: 0, k2: 0, k3: 0 },
  fields: { f0: "پاسخ داد", f1: "", f2: "۲ روز دیگر", f3: "پاسخ داد", f4: "", f5: "۲ روز دیگر", f6: "پاسخ داد", f7: "", f8: "۲ روز دیگر", f9: "پاسخ داد", f10: "", f11: "۲ روز دیگر" },
}

export default function MkTasks() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="tasks" panel="marketer" /></div>
          <div className="col">
            <TopbarMarketer />
            <main className="body">
              <header className="sb wr">
                <div><h1>پیگیری‌ها</h1><p className="m">هر تماس با نتیجه و زمان بعدی بسته می‌شود</p></div>
                <div className="f wr"><Link className="b" to="/new-lead">ثبت سرنخ</Link></div>
              </header>
              <div>
                <div className="sgm" role="group">
                  <button onClick={v.d_0} aria-pressed={v.d_a0}>امروز ۶</button>
                  <button onClick={v.d_1} aria-pressed={v.d_a1}>فردا ۴</button>
                  <button onClick={v.d_2} aria-pressed={v.d_a2}>این هفته ۱۱</button>
                </div>
              </div>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px 18px' }}>
                      {v.d_w0 && (
                        <><div style={{ padding: '16px 0', borderTop: '1px solid var(--line-soft)' }}>
                            {v.k0_off && (
                              <div className="sb wr">
                                  <div>
                                    <span className="k">ترابری سپهر</span>
                                    <span className="m s" style={{ display: 'block' }}>۱۰:۰۰، تماس درباره قیمت</span>
                                  </div>
                                  <div className="f">
                                    <span className="g u">تا ۲۰ دقیقه دیگر</span>
                                    <button className="b" onClick={v.k0_do}>ثبت نتیجه</button>
                                  </div>
                                </div>
                            )}
                            {v.k0_on && (
                              <div className="stk">
                                  <span className="k">ترابری سپهر</span>
                                  <div className="g3">
                                    <label className="fd">
                                      <span>نتیجه</span>
                                      <select value={v.f0} onChange={v.f0_s}>
                                        <option value="پاسخ داد">پاسخ داد</option>
                                        <option value="پاسخ نداد">پاسخ نداد</option>
                                        <option value="زمان دیگر">زمان دیگر</option>
                                        <option value="منصرف شد">منصرف شد</option>
                                      </select>
                                    </label>
                                    <label className="fd">
                                      <span>یادداشت</span>
                                      <input type="text" placeholder="یک جمله کافی است" value={v.f1} onChange={v.f1_s} />
                                    </label>
                                    <label className="fd">
                                      <span>پیگیری بعدی</span>
                                      <select value={v.f2} onChange={v.f2_s}>
                                        <option value="۲ روز دیگر">۲ روز دیگر</option>
                                        <option value="یک هفته دیگر">یک هفته دیگر</option>
                                        <option value="لازم نیست">لازم نیست</option>
                                      </select>
                                    </label>
                                  </div>
                                  <div className="f">
                                    <Link className="b bp" to="/mk-tasks">ذخیره</Link>
                                    <button className="b" onClick={v.k0_un}>انصراف</button>
                                  </div>
                                </div>
                            )}
                          </div><div style={{ padding: '16px 0', borderTop: '1px solid var(--line-soft)' }}>
                            {v.k1_off && (
                              <div className="sb wr">
                                  <div>
                                    <span className="k">پخش نوین</span>
                                    <span className="m s" style={{ display: 'block' }}>۱۱:۳۰، پیگیری امضا</span>
                                  </div>
                                  <div className="f"><span className="g ">تلفن</span><button className="b" onClick={v.k1_do}>ثبت نتیجه</button></div>
                                </div>
                            )}
                            {v.k1_on && (
                              <div className="stk">
                                  <span className="k">پخش نوین</span>
                                  <div className="g3">
                                    <label className="fd">
                                      <span>نتیجه</span>
                                      <select value={v.f3} onChange={v.f3_s}>
                                        <option value="پاسخ داد">پاسخ داد</option>
                                        <option value="پاسخ نداد">پاسخ نداد</option>
                                        <option value="زمان دیگر">زمان دیگر</option>
                                        <option value="منصرف شد">منصرف شد</option>
                                      </select>
                                    </label>
                                    <label className="fd">
                                      <span>یادداشت</span>
                                      <input type="text" placeholder="یک جمله کافی است" value={v.f4} onChange={v.f4_s} />
                                    </label>
                                    <label className="fd">
                                      <span>پیگیری بعدی</span>
                                      <select value={v.f5} onChange={v.f5_s}>
                                        <option value="۲ روز دیگر">۲ روز دیگر</option>
                                        <option value="یک هفته دیگر">یک هفته دیگر</option>
                                        <option value="لازم نیست">لازم نیست</option>
                                      </select>
                                    </label>
                                  </div>
                                  <div className="f">
                                    <Link className="b bp" to="/mk-tasks">ذخیره</Link>
                                    <button className="b" onClick={v.k1_un}>انصراف</button>
                                  </div>
                                </div>
                            )}
                          </div><div style={{ padding: '16px 0', borderTop: '1px solid var(--line-soft)' }}>
                            {v.k2_off && (
                              <div className="sb wr">
                                  <div>
                                    <span className="k">سرویس مدارس آفتاب</span>
                                    <span className="m s" style={{ display: 'block' }}>از ۵ دی مانده، دیدار حضوری</span>
                                  </div>
                                  <div className="f">
                                    <span className="g x">۲ روز دیر</span>
                                    <button className="b" onClick={v.k2_do}>ثبت نتیجه</button>
                                  </div>
                                </div>
                            )}
                            {v.k2_on && (
                              <div className="stk">
                                  <span className="k">سرویس مدارس آفتاب</span>
                                  <div className="g3">
                                    <label className="fd">
                                      <span>نتیجه</span>
                                      <select value={v.f6} onChange={v.f6_s}>
                                        <option value="پاسخ داد">پاسخ داد</option>
                                        <option value="پاسخ نداد">پاسخ نداد</option>
                                        <option value="زمان دیگر">زمان دیگر</option>
                                        <option value="منصرف شد">منصرف شد</option>
                                      </select>
                                    </label>
                                    <label className="fd">
                                      <span>یادداشت</span>
                                      <input type="text" placeholder="یک جمله کافی است" value={v.f7} onChange={v.f7_s} />
                                    </label>
                                    <label className="fd">
                                      <span>پیگیری بعدی</span>
                                      <select value={v.f8} onChange={v.f8_s}>
                                        <option value="۲ روز دیگر">۲ روز دیگر</option>
                                        <option value="یک هفته دیگر">یک هفته دیگر</option>
                                        <option value="لازم نیست">لازم نیست</option>
                                      </select>
                                    </label>
                                  </div>
                                  <div className="f">
                                    <Link className="b bp" to="/mk-tasks">ذخیره</Link>
                                    <button className="b" onClick={v.k2_un}>انصراف</button>
                                  </div>
                                </div>
                            )}
                          </div><div style={{ padding: '16px 0', borderTop: '1px solid var(--line-soft)' }}>
                            {v.k3_off && (
                              <div className="sb wr">
                                  <div>
                                    <span className="k">اجاره خودرو پارسیان</span>
                                    <span className="m s" style={{ display: 'block' }}>۱۶:۰۰، هماهنگی جلسه</span>
                                  </div>
                                  <div className="f"><span className="g ">تلفن</span><button className="b" onClick={v.k3_do}>ثبت نتیجه</button></div>
                                </div>
                            )}
                            {v.k3_on && (
                              <div className="stk">
                                  <span className="k">اجاره خودرو پارسیان</span>
                                  <div className="g3">
                                    <label className="fd">
                                      <span>نتیجه</span>
                                      <select value={v.f9} onChange={v.f9_s}>
                                        <option value="پاسخ داد">پاسخ داد</option>
                                        <option value="پاسخ نداد">پاسخ نداد</option>
                                        <option value="زمان دیگر">زمان دیگر</option>
                                        <option value="منصرف شد">منصرف شد</option>
                                      </select>
                                    </label>
                                    <label className="fd">
                                      <span>یادداشت</span>
                                      <input type="text" placeholder="یک جمله کافی است" value={v.f10} onChange={v.f10_s} />
                                    </label>
                                    <label className="fd">
                                      <span>پیگیری بعدی</span>
                                      <select value={v.f11} onChange={v.f11_s}>
                                        <option value="۲ روز دیگر">۲ روز دیگر</option>
                                        <option value="یک هفته دیگر">یک هفته دیگر</option>
                                        <option value="لازم نیست">لازم نیست</option>
                                      </select>
                                    </label>
                                  </div>
                                  <div className="f">
                                    <Link className="b bp" to="/mk-tasks">ذخیره</Link>
                                    <button className="b" onClick={v.k3_un}>انصراف</button>
                                  </div>
                                </div>
                            )}
                          </div></>
                      )}
                      {v.d_w1 && (
                        <div>
                            <div className="li">
                              <span className="x1">
                                <span>پیک بادپا</span>
                                <span className="m s" style={{ display: 'block' }}>۰۹:۳۰، ارسال پیشنهاد</span>
                              </span>
                              <span className="g ">تلفن</span>
                            </div>
                            <div className="li">
                              <span className="x1">
                                <span>ترابری البرز</span>
                                <span className="m s" style={{ display: 'block' }}>۱۲:۰۰، افزایش ۶ دستگاه</span>
                              </span>
                              <span className="g ">تلفن</span>
                            </div>
                            <div className="li">
                              <span className="x1">
                                <span>تاکسی‌سرویس ونک</span>
                                <span className="m s" style={{ display: 'block' }}>۱۴:۰۰، رضایت پس از نصب</span>
                              </span>
                              <span className="g ">تلفن</span>
                            </div>
                            <div className="li">
                              <span className="x1">
                                <span>پخش مهرآوران</span>
                                <span className="m s" style={{ display: 'block' }}>۱۵:۰۰، تمدید قرارداد</span>
                              </span>
                              <span className="g ">دیدار</span>
                            </div>
                          </div>
                      )}
                      {v.d_w2 && (
                        <><p className="m">۱۱ پیگیری در این هفته، بیشتر در چهارشنبه.</p><div role="img" aria-label="تعداد پیگیری هر روز هفته" style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '172px' }}>
                            <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                              <span className="s k">۶</span>
                              <div style={{ height: '120px', borderRadius: '4px 4px 0 0', background: 'var(--primary)', marginTop: '4px' }} />
                              <span className="m s">دوشنبه</span>
                            </div>
                            <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                              <span className="s m">۴</span>
                              <div style={{ height: '80px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                              <span className="m s">سه‌شنبه</span>
                            </div>
                            <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                              <span className="s m">۵</span>
                              <div style={{ height: '100px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                              <span className="m s">چهارشنبه</span>
                            </div>
                            <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                              <span className="s m">۳</span>
                              <div style={{ height: '60px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                              <span className="m s">پنجشنبه</span>
                            </div>
                            <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                              <span className="s m">۲</span>
                              <div style={{ height: '40px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                              <span className="m s">شنبه</span>
                            </div>
                          </div></>
                      )}
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>نتیجه تماس‌ها، دی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div>
                          <div className="sb"><span>پاسخ داد</span><span className="k">۶۱ تماس</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '100%', background: 'var(--primary)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>پاسخ نداد</span><span className="k">۲۴</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '39%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>منصرف شد</span><span className="k">۷</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '11%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>بهترین ساعت تماس</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="m">۱۰ تا ۱۲ صبح، ۷۲٪ تماس‌ها پاسخ داشته‌اند. بعد از ۱۶ این عدد ۳۸٪ است.</p>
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
