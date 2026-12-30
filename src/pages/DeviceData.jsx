import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarLive from '../components/TopbarLive.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-commands.css?inline'

const initial = {
  tabs: { g: [5,0], m: [3,0], t: [3,0] },
}

export default function DeviceData() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="data" panel="live" /></div>
          <div className="col">
            <TopbarLive />
            <main className="body">
              <header className="sb wr">
                <div><h1>داده‌های دستگاه</h1></div>
                <div className="f wr">
                  <button className="b" data-mock="refresh">
                    <Icon name="refresh" />
                    بروزرسانی
                  </button>
                  <button className="b bp" data-mock="export">
                    <Icon name="download" />
                    خروجی اکسل
                  </button>
                </div>
              </header>
              <section className="c wr" style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '14px 20px' }}>
                <label className="gs" style={{ flex: '0 1 300px', background: 'var(--surface)', border: '1px solid var(--border-strong)' }}>
                  <Icon name="search" />
                  <input aria-label="دستگاه" defaultValue="5100214" />
                </label>
                <Plate serial="IR77-345A12" width={130} style={{ flex: 'none' }} />
                <span className="g v">
                  <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true" style={{ flex: 'none' }}>
                    <circle cx="8" cy="8" r="5.500" fill="var(--success)" />
                  </svg>
                  آنلاین
                </span>
                <span className="m id">359000001204000</span>
                <span style={{ marginInlineStart: 'auto' }}>
                  <div className="sgm" role="group">
                    <button onClick={v.g_0} aria-pressed={v.g_a0}>۱ روز</button>
                    <button onClick={v.g_1} aria-pressed={v.g_a1}>۳ روز</button>
                    <button onClick={v.g_2} aria-pressed={v.g_a2}>۱ هفته</button>
                    <button onClick={v.g_3} aria-pressed={v.g_a3}>۱ ماه</button>
                    <button onClick={v.g_4} aria-pressed={v.g_a4}>بازه دلخواه</button>
                  </div>
                </span>
              </section>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">مسافت</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۲۷۹
                  </span>
                  <span className="m s">کیلومتر</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">بیشترین سرعت</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۹۶
                  </span>
                  <span className="m s">km/h، ساعت ۱۰:۵۰</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">پیام دریافتی</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۲٬۳۱۸
                  </span>
                  <span className="m s">از ۲٬۳۳۱ پیام مورد انتظار</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">بدون داده</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۶
                  </span>
                  <span className="m s">دقیقه در دو بازه</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">آخرین پیام</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۵:۳۸
                  </span>
                  <span className="m s">همین الان</span>
                </div>
              </section>
              <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                <div className="sb ch">
                  <h2>روند روز</h2>
                  <div className="sgm" role="group">
                    <button onClick={v.m_0} aria-pressed={v.m_a0}>سرعت</button>
                    <button onClick={v.m_1} aria-pressed={v.m_a1}>برق خودرو</button>
                    <button onClick={v.m_2} aria-pressed={v.m_a2}>ماهواره</button>
                  </div>
                </div>
                <div style={{ padding: '4px 20px 18px' }}>
                  {v.m_w0 && (
                    <svg viewBox="0 -22 1000 198" style={{ display: 'block', width: '100%', height: 'auto' }} role="img" aria-label="سرعت در روز" fontFamily="Vazirmatn,Tahoma,sans-serif" fontSize="13" fill="var(--muted)">
                        <path d="M0 103H1000" stroke="var(--line-soft)" />
                        <text x="998" y="98" textAnchor="start">۴۰</text>
                        <path d="M0 57H1000" stroke="var(--line-soft)" />
                        <text x="998" y="52" textAnchor="start">۸۰</text>
                        <path d="M0 45H1000" stroke="var(--amber)" strokeWidth="1.500" strokeDasharray="5 5" />
                        <text x="0" y="39" textAnchor="end" fill="var(--warning)">سقف ۹۰ km/h</text>
                        <path d="M1000 150.0L962 150.0L923 105.7L885 75.3L846 67.2L808 82.3L769 150.0L731 150.0L692 150.0L654 98.7L615 77.7L577 59.0L538 45.0L500 38.0L462 67.2L423 103.3L385 150.0L346 150.0L308 150.0L269 150.0L231 109.2L192 73.0L154 54.3L115 63.7L77 80.0L38 89.3L0 75.3L0 150L1000 150Z" fill="var(--primary)" fillOpacity=".08" />
                        <path d="M0 150H1000" stroke="var(--border)" />
                        <path d="M1000 150.0L962 150.0L923 105.7L885 75.3L846 67.2L808 82.3L769 150.0L731 150.0L692 150.0L654 98.7L615 77.7L577 59.0L538 45.0L500 38.0L462 67.2L423 103.3L385 150.0L346 150.0L308 150.0L269 150.0L231 109.2L192 73.0L154 54.3L115 63.7L77 80.0L38 89.3L0 75.3" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinejoin="round" />
                        <circle cx="500" cy="38.0" r="5" fill="var(--primary)" stroke="var(--surface)" strokeWidth="2" />
                        <text x="500" y="26.0" textAnchor="middle" fill="var(--ink)" fontWeight="600" stroke="var(--surface)" strokeWidth="4" paintOrder="stroke">
                          ۹۶، ساعت ۱۰:۵۰
                        </text>
                        <text x="1000" y="170" textAnchor="start">۰۶:۰۰</text>
                        <text x="800" y="170" textAnchor="middle">۰۸:۰۰</text>
                        <text x="600" y="170" textAnchor="middle">۱۰:۰۰</text>
                        <text x="400" y="170" textAnchor="middle">۱۲:۰۰</text>
                        <text x="200" y="170" textAnchor="middle">۱۴:۰۰</text>
                        <text x="0" y="170" textAnchor="end">۱۵:۳۸</text>
                      </svg>
                  )}
                  {v.m_w1 && (
                    <svg viewBox="0 -22 1000 198" style={{ display: 'block', width: '100%', height: 'auto' }} role="img" aria-label="ولتاژ برق خودرو در روز" fontFamily="Vazirmatn,Tahoma,sans-serif" fontSize="13" fill="var(--muted)">
                        <path d="M0 103H1000" stroke="var(--line-soft)" />
                        <text x="998" y="98" textAnchor="start">۱۱</text>
                        <path d="M0 57H1000" stroke="var(--line-soft)" />
                        <text x="998" y="52" textAnchor="start">۲۲</text>
                        <path d="M1000 47.8L962 47.3L923 48.2L885 32.9L846 32.1L808 32.5L769 46.5L731 47.8L692 48.2L654 33.3L615 31.6L577 31.2L538 32.1L500 32.9L462 32.5L423 33.8L385 46.9L346 47.8L308 49.0L269 49.9L231 34.6L192 32.1L154 31.2L115 31.6L77 32.5L38 32.1L0 32.9L0 150L1000 150Z" fill="var(--primary)" fillOpacity=".08" />
                        <path d="M0 150H1000" stroke="var(--border)" />
                        <path d="M1000 47.8L962 47.3L923 48.2L885 32.9L846 32.1L808 32.5L769 46.5L731 47.8L692 48.2L654 33.3L615 31.6L577 31.2L538 32.1L500 32.9L462 32.5L423 33.8L385 46.9L346 47.8L308 49.0L269 49.9L231 34.6L192 32.1L154 31.2L115 31.6L77 32.5L38 32.1L0 32.9" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinejoin="round" />
                        <circle cx="269" cy="49.9" r="5" fill="var(--primary)" stroke="var(--surface)" strokeWidth="2" />
                        <text x="269" y="37.9" textAnchor="middle" fill="var(--ink)" fontWeight="600" stroke="var(--surface)" strokeWidth="4" paintOrder="stroke">
                          ۲۳٫۶ ولت
                        </text>
                        <text x="1000" y="170" textAnchor="start">۰۶:۰۰</text>
                        <text x="800" y="170" textAnchor="middle">۰۸:۰۰</text>
                        <text x="600" y="170" textAnchor="middle">۱۰:۰۰</text>
                        <text x="400" y="170" textAnchor="middle">۱۲:۰۰</text>
                        <text x="200" y="170" textAnchor="middle">۱۴:۰۰</text>
                        <text x="0" y="170" textAnchor="end">۱۵:۳۸</text>
                      </svg>
                  )}
                  {v.m_w2 && (
                    <svg viewBox="0 -22 1000 198" style={{ display: 'block', width: '100%', height: 'auto' }} role="img" aria-label="تعداد ماهواره در روز" fontFamily="Vazirmatn,Tahoma,sans-serif" fontSize="13" fill="var(--muted)">
                        <path d="M0 103H1000" stroke="var(--line-soft)" />
                        <text x="998" y="98" textAnchor="start">۵</text>
                        <path d="M0 57H1000" stroke="var(--line-soft)" />
                        <text x="998" y="52" textAnchor="start">۱۱</text>
                        <path d="M1000 71.2L962 62.5L923 45.0L885 45.0L846 36.2L808 45.0L769 53.8L731 53.8L692 62.5L654 45.0L615 36.2L577 36.2L538 45.0L500 36.2L462 45.0L423 53.8L385 80.0L346 88.8L308 88.8L269 80.0L231 45.0L192 36.2L154 36.2L115 45.0L77 45.0L38 36.2L0 36.2L0 150L1000 150Z" fill="var(--primary)" fillOpacity=".08" />
                        <path d="M0 150H1000" stroke="var(--border)" />
                        <path d="M1000 71.2L962 62.5L923 45.0L885 45.0L846 36.2L808 45.0L769 53.8L731 53.8L692 62.5L654 45.0L615 36.2L577 36.2L538 45.0L500 36.2L462 45.0L423 53.8L385 80.0L346 88.8L308 88.8L269 80.0L231 45.0L192 36.2L154 36.2L115 45.0L77 45.0L38 36.2L0 36.2" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinejoin="round" />
                        <circle cx="346" cy="88.8" r="5" fill="var(--primary)" stroke="var(--surface)" strokeWidth="2" />
                        <text x="346" y="76.8" textAnchor="middle" fill="var(--ink)" fontWeight="600" stroke="var(--surface)" strokeWidth="4" paintOrder="stroke">
                          ۷، زیر سقف
                        </text>
                        <text x="1000" y="170" textAnchor="start">۰۶:۰۰</text>
                        <text x="800" y="170" textAnchor="middle">۰۸:۰۰</text>
                        <text x="600" y="170" textAnchor="middle">۱۰:۰۰</text>
                        <text x="400" y="170" textAnchor="middle">۱۲:۰۰</text>
                        <text x="200" y="170" textAnchor="middle">۱۴:۰۰</text>
                        <text x="0" y="170" textAnchor="end">۱۵:۳۸</text>
                      </svg>
                  )}
                </div>
              </section>
              <section className="c" style={{ overflow: 'hidden' }}>
                <div className="sb" style={{ padding: '14px 20px' }}>
                  <div className="sgm" role="group">
                    <button onClick={v.t_0} aria-pressed={v.t_a0}>موقعیت‌ها</button>
                    <button onClick={v.t_1} aria-pressed={v.t_a1}>رویدادها</button>
                    <button onClick={v.t_2} aria-pressed={v.t_a2}>پیام خام</button>
                  </div>
                  <Link className="b" to="/main" style={{ height: '36px' }}>
                    <Icon name="pin" />
                    نمایش روی نقشه
                  </Link>
                </div>
                {v.t_w0 && (
                  <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '900px' }}>
                        <thead>
                          <tr>
                            <th scope="col">زمان GPS</th>
                            <th scope="col">ذخیره در سرور</th>
                            <th scope="col">مختصات</th>
                            <th scope="col">سرعت</th>
                            <th scope="col">سوییچ</th>
                            <th scope="col">حرکت</th>
                            <th scope="col">کیفیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>۱۵:۳۸:۴۶</td>
                            <td>۱۵:۳۸:۴۷</td>
                            <td><span className="id">35.7549, 51.3160</span></td>
                            <td>۶۴ km/h</td>
                            <td>روشن</td>
                            <td><span className="g u">در حرکت</span></td>
                            <td>خوب، ۱۱ ماهواره</td>
                          </tr>
                          <tr>
                            <td>۱۵:۳۸:۱۵</td>
                            <td>۱۵:۳۸:۱۶</td>
                            <td><span className="id">35.7506, 51.3211</span></td>
                            <td>۷۹ km/h</td>
                            <td>روشن</td>
                            <td><span className="g u">در حرکت</span></td>
                            <td>خوب، ۱۲ ماهواره</td>
                          </tr>
                          <tr>
                            <td>۱۵:۳۷:۴۴</td>
                            <td>۱۵:۳۷:۴۵</td>
                            <td><span className="id">35.7463, 51.3262</span></td>
                            <td>۸۱ km/h</td>
                            <td>روشن</td>
                            <td><span className="g u">در حرکت</span></td>
                            <td>خوب، ۱۳ ماهواره</td>
                          </tr>
                          <tr>
                            <td>۱۵:۳۷:۱۳</td>
                            <td>۱۵:۳۷:۱۴</td>
                            <td><span className="id">35.7420, 51.3313</span></td>
                            <td><span className="k" style={{ color: 'var(--warning)' }}>۹۳ km/h</span></td>
                            <td>روشن</td>
                            <td><span className="g u">در حرکت</span></td>
                            <td>خوب، ۱۱ ماهواره</td>
                          </tr>
                          <tr>
                            <td>۱۵:۳۶:۴۲</td>
                            <td>۱۵:۳۶:۴۳</td>
                            <td><span className="id">35.7377, 51.3364</span></td>
                            <td><span className="k" style={{ color: 'var(--warning)' }}>۹۶ km/h</span></td>
                            <td>روشن</td>
                            <td><span className="g u">در حرکت</span></td>
                            <td>خوب، ۱۲ ماهواره</td>
                          </tr>
                          <tr>
                            <td>۱۵:۳۶:۱۱</td>
                            <td>۱۵:۳۶:۱۲</td>
                            <td><span className="id">35.7334, 51.3415</span></td>
                            <td><span className="k" style={{ color: 'var(--warning)' }}>۹۵ km/h</span></td>
                            <td>روشن</td>
                            <td><span className="g u">در حرکت</span></td>
                            <td>خوب، ۱۳ ماهواره</td>
                          </tr>
                          <tr>
                            <td>۱۵:۳۵:۴۰</td>
                            <td>۱۵:۳۵:۴۱</td>
                            <td><span className="id">35.7291, 51.3466</span></td>
                            <td><span className="k" style={{ color: 'var(--warning)' }}>۹۱ km/h</span></td>
                            <td>روشن</td>
                            <td><span className="g u">در حرکت</span></td>
                            <td>خوب، ۱۱ ماهواره</td>
                          </tr>
                          <tr>
                            <td>۱۵:۳۵:۰۹</td>
                            <td>۱۵:۳۵:۱۰</td>
                            <td><span className="id">35.7248, 51.3517</span></td>
                            <td>۷۹ km/h</td>
                            <td>روشن</td>
                            <td><span className="g u">در حرکت</span></td>
                            <td>خوب، ۱۲ ماهواره</td>
                          </tr>
                          <tr>
                            <td>۱۵:۳۴:۳۸</td>
                            <td>۱۵:۳۴:۳۹</td>
                            <td><span className="id">35.7205, 51.3568</span></td>
                            <td>۴۹ km/h</td>
                            <td>روشن</td>
                            <td><span className="g u">در حرکت</span></td>
                            <td>خوب، ۱۳ ماهواره</td>
                          </tr>
                          <tr>
                            <td>۱۵:۳۴:۰۷</td>
                            <td>۱۵:۳۴:۰۸</td>
                            <td><span className="id">35.7162, 51.3619</span></td>
                            <td>۰ km/h</td>
                            <td>روشن</td>
                            <td><span className="g ">متوقف</span></td>
                            <td>خوب، ۱۱ ماهواره</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                )}
                {v.t_w1 && (
                  <div style={{ overflowX: 'auto' }}>
                      <table className="t">
                        <thead>
                          <tr><th scope="col">زمان</th><th scope="col">رویداد</th><th scope="col">مقدار</th><th scope="col">وضعیت</th></tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">۱۵:۳۸:۴۶</th>
                            <td>سرعت غیرمجاز</td>
                            <td>۹۶ در محدوده ۹۰</td>
                            <td><span className="g o">رسیدگی‌نشده</span></td>
                          </tr>
                          <tr>
                            <th scope="row">۱۴:۲۲:۱۰</th>
                            <td>ورود به محدوده</td>
                            <td>کارگاه پردیسان</td>
                            <td><span className="g v">ثبت شد</span></td>
                          </tr>
                          <tr><th scope="row">۰۹:۱۲:۰۴</th><td>سوییچ روشن</td><td>—</td><td><span className="g v">ثبت شد</span></td></tr>
                        </tbody>
                      </table>
                    </div>
                )}
                {v.t_w2 && (
                  <div style={{ padding: '4px 20px 20px' }}>
                      <pre className="cd">
                        {"۷۸ ۷۸ ۲۲ ۲۲ 1A ۰۱ ۰۶ 0F ۲۶ 2E CD ۰۳ D5 8A ۴۰ ۰۵ ۸۱ B1 ۶۰ ۴۰ D5 ۳۴ ۰۱ B0 ۲۳ ۱۳ ۸۸ ۰۰ 5C 0D 0A\n۷۸ ۷۸ 0A ۱۳ ۴۴ ۰۶ ۰۴ ۰۰ ۰۲ ۰۰ 1F 9A 4C 0D 0A"}
                      </pre>
                      <p className="m s" style={{ marginTop: '8px' }}>فقط مدیر سیستم پیام خام را می‌بیند.</p>
                    </div>
                )}
              </section>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
