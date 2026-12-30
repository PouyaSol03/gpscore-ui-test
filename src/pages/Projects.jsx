import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarLive from '../components/TopbarLive.jsx'
import useFrameState from '../lib/useFrameState.js'
import { digits } from '../mock/format.js'
import { removeWithUndo, useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-geofences.css?inline'

const initial = {
  tabs: { p: [4,0], t: [4,0], r0: [4,0], r1: [4,1], r2: [4,2], r3: [2,0], r4: [2,1] },
  toggles: { sv: 0, ts: 0 },
  fields: { f0: "300", f1: "10", f2: "1000", f3: "200", f4: "5", f5: "600", f6: "3600", f7: "https://erp.example.com/positions", f8: "JSON", f9: "با هر پیام" },
  checks: { c0: true },
}

export default function Projects() {
  const v = useFrameState(initial)
  const { devices, projects } = useData()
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
                <div><h1>پروژه‌ها</h1><p className="m">هر دستگاه در یک پروژه است، هر کاربر می‌تواند عضو چند پروژه باشد</p></div>
                <div className="f wr">
                  <Link className="b bp" to="/new-project">
                    <Icon name="plus" />
                    پروژه جدید
                  </Link>
                </div>
              </header>
              <div className="wr" style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <section className="c" style={{ flex: '0 0 288px', overflow: 'hidden' }}>
                  <button className="lr" style={{ display: 'flex', padding: '14px 16px' }} onClick={v.p_0} aria-pressed={v.p_a0}>
                    <span style={{ flex: 1 }}>
                      <span className="k" style={{ display: 'block' }}>راه‌داری شمال</span>
                      <span className="m s">۶۱۲ دستگاه، ۴ عضو</span>
                    </span>
                    <span className="g o">۳ هشدار</span>
                  </button>
                  <button className="lr" style={{ display: 'flex', padding: '14px 16px' }} onClick={v.p_1} aria-pressed={v.p_a1}>
                    <span style={{ flex: 1 }}>
                      <span className="k" style={{ display: 'block' }}>پخش مرکزی</span>
                      <span className="m s">۳۴۸ دستگاه، ۳ عضو</span>
                    </span>
                    <span className="g o">۲ هشدار</span>
                  </button>
                  <button className="lr" style={{ display: 'flex', padding: '14px 16px' }} onClick={v.p_2} aria-pressed={v.p_a2}>
                    <span style={{ flex: 1 }}>
                      <span className="k" style={{ display: 'block' }}>تاکسی شهری</span>
                      <span className="m s">۲۰۵ دستگاه، ۲ عضو</span>
                    </span>
                    <span className="g o">۱ هشدار</span>
                  </button>
                  <button className="lr" style={{ display: 'flex', padding: '14px 16px' }} onClick={v.p_3} aria-pressed={v.p_a3}>
                    <span style={{ flex: 1 }}>
                      <span className="k" style={{ display: 'block' }}>خودروهای اداری</span>
                      <span className="m s">۷۵ دستگاه، ۲ عضو</span>
                    </span>
                    <span className="g v">سالم</span>
                  </button>
                  {projects.map((x) => (
                    <div className="lr" key={x.id} style={{ display: 'flex', padding: '14px 16px' }}>
                      <span style={{ flex: 1 }}><span className="k" style={{ display: 'block' }}>{x.name}</span><span className="m s">{`${digits(devices.filter((d) => d.project === x.name).length)} دستگاه، مالک ${x.owner}`}</span></span>
                      <button className="b" style={{ height: '32px', padding: '0 12px' }} onClick={() => removeWithUndo('projects', x.id, x.name)}>حذف</button>
                    </div>
                  ))}
                </section>
                <section className="c" style={{ flex: 1, minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb wr" style={{ padding: '16px 20px' }}>
                    <div>
                      {v.p_w0 && (
                        <><h2 style={{ fontSize: '18px' }}>راه‌داری شمال</h2><p className="m s">۶۱۲ دستگاه، ساخته‌شده در مهر ۱۴۰۴</p></>
                      )}
                      {v.p_w1 && (
                        <><h2 style={{ fontSize: '18px' }}>پخش مرکزی</h2><p className="m s">۳۴۸ دستگاه، ساخته‌شده در مهر ۱۴۰۴</p></>
                      )}
                      {v.p_w2 && (
                        <><h2 style={{ fontSize: '18px' }}>تاکسی شهری</h2><p className="m s">۲۰۵ دستگاه، ساخته‌شده در مهر ۱۴۰۴</p></>
                      )}
                      {v.p_w3 && (
                        <><h2 style={{ fontSize: '18px' }}>خودروهای اداری</h2><p className="m s">۷۵ دستگاه، ساخته‌شده در مهر ۱۴۰۴</p></>
                      )}
                    </div>
                    <button className="b" data-mock="done">
                      <Icon name="edit" />
                      ویرایش نام
                    </button>
                  </div>
                  <div style={{ padding: '0 20px 16px' }}>
                    <div className="sgm" role="group">
                      <button onClick={v.t_0} aria-pressed={v.t_a0}>قاعده‌ها</button>
                      <button onClick={v.t_1} aria-pressed={v.t_a1}>اعضا</button>
                      <button onClick={v.t_2} aria-pressed={v.t_a2}>ارسال اطلاعات</button>
                      <button onClick={v.t_3} aria-pressed={v.t_a3}>دستگاه‌های هشدار</button>
                    </div>
                  </div>
                  {v.t_w0 && (
                    <><div className="wr" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto 300px', gap: '20px', alignItems: 'center', padding: '16px 20px', borderTop: '1px solid var(--line-soft)' }}>
                        <div>
                          <span className="k">زمان GPS تکراری</span>
                          <span className="m s" style={{ display: 'block' }}>پیام زمان پیام قبلی را تکرار می‌کند</span>
                        </div>
                        <span />
                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                          <div className="sgm" role="group">
                            <button onClick={v.r0_0} aria-pressed={v.r0_a0}>خاموش</button>
                            <button onClick={v.r0_1} aria-pressed={v.r0_a1}>هشدار</button>
                            <button onClick={v.r0_2} aria-pressed={v.r0_a2}>حذف</button>
                            <button onClick={v.r0_3} aria-pressed={v.r0_a3}>بدون ارسال</button>
                          </div>
                        </div>
                      </div><div className="wr" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto 300px', gap: '20px', alignItems: 'center', padding: '16px 20px', borderTop: '1px solid var(--line-soft)' }}>
                        <div>
                          <span className="k">GPS ثابت هنگام حرکت</span>
                          <span className="m s" style={{ display: 'block' }}>دستگاه حرکت گزارش می‌دهد، مختصات عوض نمی‌شود</span>
                        </div>
                        <div className="f" style={{ gap: '12px' }}>
                          <label className="f s" style={{ gap: '6px' }}>
                            <span className="m" style={{ whiteSpace: 'nowrap' }}>مدت، ثانیه</span>
                            <input value={v.f0} onChange={v.f0_s} dir="ltr" style={{ width: '64px', height: '36px', border: '1px solid var(--border-strong)', borderRadius: '8px', textAlign: 'center', background: 'var(--surface)' }} />
                          </label>
                          <label className="f s" style={{ gap: '6px' }}>
                            <span className="m" style={{ whiteSpace: 'nowrap' }}>فاصله، متر</span>
                            <input value={v.f1} onChange={v.f1_s} dir="ltr" style={{ width: '64px', height: '36px', border: '1px solid var(--border-strong)', borderRadius: '8px', textAlign: 'center', background: 'var(--surface)' }} />
                          </label>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                          <div className="sgm" role="group">
                            <button onClick={v.r1_0} aria-pressed={v.r1_a0}>خاموش</button>
                            <button onClick={v.r1_1} aria-pressed={v.r1_a1}>هشدار</button>
                            <button onClick={v.r1_2} aria-pressed={v.r1_a2}>حذف</button>
                            <button onClick={v.r1_3} aria-pressed={v.r1_a3}>بدون ارسال</button>
                          </div>
                        </div>
                      </div><div className="wr" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto 300px', gap: '20px', alignItems: 'center', padding: '16px 20px', borderTop: '1px solid var(--line-soft)' }}>
                        <div>
                          <span className="k">پرش موقعیت</span>
                          <span className="m s" style={{ display: 'block' }}>جابه‌جایی که در آن زمان ممکن نیست</span>
                        </div>
                        <div className="f" style={{ gap: '12px' }}>
                          <label className="f s" style={{ gap: '6px' }}>
                            <span className="m" style={{ whiteSpace: 'nowrap' }}>فاصله، متر</span>
                            <input value={v.f2} onChange={v.f2_s} dir="ltr" style={{ width: '64px', height: '36px', border: '1px solid var(--border-strong)', borderRadius: '8px', textAlign: 'center', background: 'var(--surface)' }} />
                          </label>
                          <label className="f s" style={{ gap: '6px' }}>
                            <span className="m" style={{ whiteSpace: 'nowrap' }}>سرعت، km/h</span>
                            <input value={v.f3} onChange={v.f3_s} dir="ltr" style={{ width: '64px', height: '36px', border: '1px solid var(--border-strong)', borderRadius: '8px', textAlign: 'center', background: 'var(--surface)' }} />
                          </label>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                          <div className="sgm" role="group">
                            <button onClick={v.r2_0} aria-pressed={v.r2_a0}>خاموش</button>
                            <button onClick={v.r2_1} aria-pressed={v.r2_a1}>هشدار</button>
                            <button onClick={v.r2_2} aria-pressed={v.r2_a2}>حذف</button>
                            <button onClick={v.r2_3} aria-pressed={v.r2_a3}>بدون ارسال</button>
                          </div>
                        </div>
                      </div><div className="wr" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto 300px', gap: '20px', alignItems: 'center', padding: '16px 20px', borderTop: '1px solid var(--line-soft)' }}>
                        <div>
                          <span className="k">اتصال پی‌درپی</span>
                          <span className="m s" style={{ display: 'block' }}>اتصال دوباره در زمان کوتاه</span>
                        </div>
                        <div className="f" style={{ gap: '12px' }}>
                          <label className="f s" style={{ gap: '6px' }}>
                            <span className="m" style={{ whiteSpace: 'nowrap' }}>تعداد</span>
                            <input value={v.f4} onChange={v.f4_s} dir="ltr" style={{ width: '64px', height: '36px', border: '1px solid var(--border-strong)', borderRadius: '8px', textAlign: 'center', background: 'var(--surface)' }} />
                          </label>
                          <label className="f s" style={{ gap: '6px' }}>
                            <span className="m" style={{ whiteSpace: 'nowrap' }}>بازه، ثانیه</span>
                            <input value={v.f5} onChange={v.f5_s} dir="ltr" style={{ width: '64px', height: '36px', border: '1px solid var(--border-strong)', borderRadius: '8px', textAlign: 'center', background: 'var(--surface)' }} />
                          </label>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                          <div className="sgm" role="group">
                            <button onClick={v.r3_0} aria-pressed={v.r3_a0}>خاموش</button>
                            <button onClick={v.r3_1} aria-pressed={v.r3_a1}>هشدار</button>
                          </div>
                        </div>
                      </div><div className="wr" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto 300px', gap: '20px', alignItems: 'center', padding: '16px 20px', borderTop: '1px solid var(--line-soft)' }}>
                        <div>
                          <span className="k">قطع طولانی</span>
                          <span className="m s" style={{ display: 'block' }}>پیامی در این مدت نرسیده است</span>
                        </div>
                        <div className="f" style={{ gap: '12px' }}>
                          <label className="f s" style={{ gap: '6px' }}>
                            <span className="m" style={{ whiteSpace: 'nowrap' }}>مدت، ثانیه</span>
                            <input value={v.f6} onChange={v.f6_s} dir="ltr" style={{ width: '64px', height: '36px', border: '1px solid var(--border-strong)', borderRadius: '8px', textAlign: 'center', background: 'var(--surface)' }} />
                          </label>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                          <div className="sgm" role="group">
                            <button onClick={v.r4_0} aria-pressed={v.r4_a0}>خاموش</button>
                            <button onClick={v.r4_1} aria-pressed={v.r4_a1}>هشدار</button>
                          </div>
                        </div>
                      </div><div className="sb wr" style={{ padding: '16px 20px', borderTop: '1px solid var(--line-soft)' }}>
                        <p className="m s">حذف: موقعیت ذخیره نمی‌شود. بدون ارسال: ذخیره می‌شود ولی به مقصد نمی‌رود.</p>
                        {v.sv_off && (
                          <button className="b bp" onClick={v.sv_do}>ذخیره قاعده‌ها</button>
                        )}
                        {v.sv_on && (
                          <span className="nt v">ذخیره شد، از پیام بعدی اجرا می‌شود</span>
                        )}
                      </div></>
                  )}
                  {v.t_w1 && (
                    <><div style={{ overflowX: 'auto' }}>
                        <table className="t" style={{ minWidth: '640px' }}>
                          <thead>
                            <tr>
                              <th scope="col">نام</th>
                              <th scope="col">نقش در پروژه</th>
                              <th scope="col">دستگاه‌ها</th>
                              <th scope="col">آخرین ورود</th>
                              <th scope="col" />
                            </tr>
                          </thead>
                          <tbody>
                            <tr><th scope="row">سمیرا کاظمی</th><td>مدیر پروژه</td><td>همه</td><td>امروز ۱۵:۳۰</td><td>—</td></tr>
                            <tr>
                              <th scope="row">پیمان اسدی</th>
                              <td>عضو</td>
                              <td>۲۰۰ دستگاه</td>
                              <td>امروز ۱۱:۱۲</td>
                              <td>
                                <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">حذف از پروژه</button>
                              </td>
                            </tr>
                            <tr>
                              <th scope="row">سامانه ERP</th>
                              <td>عضو</td>
                              <td>همه</td>
                              <td>امروز ۱۵:۳۸</td>
                              <td>
                                <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">حذف از پروژه</button>
                              </td>
                            </tr>
                            <tr>
                              <th scope="row">جواد نعمتی</th>
                              <td>مشاهده‌گر</td>
                              <td>۴۸ دستگاه</td>
                              <td>۵ دی ۱۷:۲۰</td>
                              <td>
                                <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">حذف از پروژه</button>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div><div style={{ padding: '16px 20px' }}>
                        <Link className="b" to="/new-account">
                          <Icon name="plus" />
                          عضو تازه
                        </Link>
                      </div></>
                  )}
                  {v.t_w2 && (
                    <div className="g2" style={{ padding: '16px 20px 20px', alignItems: 'start' }}>
                        <div className="stk" style={{ gap: '14px' }}>
                          <label className="fd">
                            <span>نشانی مقصد</span>
                            <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f7} onChange={v.f7_s} />
                          </label>
                          <label className="fd">
                            <span>قالب</span>
                            <select value={v.f8} onChange={v.f8_s}><option value="JSON">JSON</option><option value="CSV">CSV</option></select>
                          </label>
                          <label className="fd">
                            <span>زمان ارسال</span>
                            <select value={v.f9} onChange={v.f9_s}>
                              <option value="با هر پیام">با هر پیام</option>
                              <option value="هر ۱ دقیقه">هر ۱ دقیقه</option>
                              <option value="هر ۵ دقیقه">هر ۵ دقیقه</option>
                            </select>
                          </label>
                          <label className="ckl">
                            <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                            <span>پیام نرسیده در قرنطینه بماند و دوباره فرستاده شود</span>
                          </label>
                          <div className="f">
                            <button className="b bp" onClick={v.sv_do}>ذخیره</button>
                            {v.ts_off && (
                              <button className="b" onClick={v.ts_do}>آزمایش مقصد</button>
                            )}
                            {v.ts_on && (
                              <span className="nt x">پاسخی از مقصد نرسید، ۱۰ ثانیه</span>
                            )}
                          </div>
                        </div>
                        <div className="stk">
                          <p className="nt x">
                            <span className="k" style={{ display: 'block' }}>مقصد از ۱۵:۲۶ پاسخ نمی‌دهد</span>
                            ۱۲٬۴۰۰ پیام در قرنطینه است. پس از وصل شدن، به ترتیب فرستاده می‌شود.
                          </p>
                          <dl className="kv">
                            <dt>آخرین ارسال موفق</dt>
                            <dd>۱۵:۲۶:۰۴</dd>
                            <dt>تلاش بعدی</dt>
                            <dd>۲۰ ثانیه دیگر</dd>
                            <dt>نگهداری در قرنطینه</dt>
                            <dd>۴۸ ساعت</dd>
                          </dl>
                        </div>
                      </div>
                  )}
                  {v.t_w3 && (
                    <div style={{ overflowX: 'auto' }}>
                        <table className="t">
                          <thead>
                            <tr>
                              <th scope="col">دستگاه</th>
                              <th scope="col">قاعده</th>
                              <th scope="col">عمل</th>
                              <th scope="col">شروع</th>
                              <th scope="col">جزئیات</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100214</Link></td>
                              <td>پرش موقعیت</td>
                              <td><span className="g x">حذف ۴ موقعیت</span></td>
                              <td>۱۱:۲۰</td>
                              <td>۱٬۲۴۰ متر در ۲ ثانیه</td>
                            </tr>
                            <tr>
                              <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100221</Link></td>
                              <td>GPS ثابت هنگام حرکت</td>
                              <td><span className="g o">هشدار</span></td>
                              <td>۱۴:۵۱</td>
                              <td>۳۴۰ ثانیه، ۴ متر</td>
                            </tr>
                            <tr>
                              <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100270</Link></td>
                              <td>قطع طولانی</td>
                              <td><span className="g o">هشدار</span></td>
                              <td>۱۳:۰۲</td>
                              <td>۱ ساعت و ۱۲ دقیقه</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                  )}
                </section>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
