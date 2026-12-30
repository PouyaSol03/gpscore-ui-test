import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarLive from '../components/TopbarLive.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-commands.css?inline'

const initial = {
  tabs: { m: [2,0], c: [5,0], hs: [3,0] },
  toggles: { sf: 0, rk: 0 },
  fields: { f0: "نازنین راد، مدیر سیستم", f1: "5100214، راه‌داری شمال", f2: "ماشین‌آلات، ۴۸ دستگاه", f3: "بررسی وضعیت پس از تماس راننده" },
  checks: { c0: true },
}

export default function Commands() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="commands" panel="live" /></div>
          <div className="col">
            <TopbarLive />
            <main className="body">
              <header className="sb wr">
                <div><h1>فرمان‌ها</h1><p className="m">هر فرمان دلیل، فرستنده و نتیجه دارد و پاک نمی‌شود</p></div>
                <div className="f wr">
                  <Link className="b" to="/audit">سابقه در حسابرسی</Link>
                  <Link className="b" to="/roles">دسترسی فرمان‌ها</Link>
                </div>
              </header>
              <div className="wr" style={{ display: 'flex', gap: '8px', alignItems: 'stretch' }}>
                <section className="c pd" style={{ flex: '1.7 1 600px', minWidth: '0' }}>
                  <div className="sb" style={{ marginBottom: '16px' }}>
                    <h2>فرمان تازه</h2>
                    <div className="sgm" role="group">
                      <button onClick={v.m_0} aria-pressed={v.m_a0}>یک دستگاه</button>
                      <button onClick={v.m_1} aria-pressed={v.m_a1}>گروه</button>
                    </div>
                  </div>
                  <div className="stk" style={{ gap: '16px' }}>
                    <div className="g2">
                      {v.m_w0 && (
                        <label className="fd">
                            <span>دستگاه</span>
                            <select value={v.f1} onChange={v.f1_s}>
                              <option value="5100214، راه‌داری شمال">5100214، راه‌داری شمال</option>
                              <option value="5100221، راه‌داری شمال">5100221، راه‌داری شمال</option>
                              <option value="5100236، پخش مرکزی">5100236، پخش مرکزی</option>
                            </select>
                          </label>
                      )}
                      {v.m_w1 && (
                        <label className="fd">
                            <span>گروه</span>
                            <select value={v.f2} onChange={v.f2_s}>
                              <option value="ماشین‌آلات، ۴۸ دستگاه">ماشین‌آلات، ۴۸ دستگاه</option>
                              <option value="کامیون‌های پخش، ۱۳۲ دستگاه">کامیون‌های پخش، ۱۳۲ دستگاه</option>
                            </select>
                          </label>
                      )}
                      <label className="fd">
                        <span>دلیل</span>
                        <input type="text" placeholder="" value={v.f3} onChange={v.f3_s} />
                        <span className="m s">در حسابرسی می‌ماند</span>
                      </label>
                    </div>
                    <div className="fd">
                      <span>فرمان</span>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,minmax(0,1fr))', gap: '8px' }}>
                        <button className="op" onClick={v.c_0} aria-pressed={v.c_a0}>
                          <span className="k" style={{ display: 'block' }}>وضعیت</span>
                          <span className="id m">STATUS#</span>
                        </button>
                        <button className="op" onClick={v.c_1} aria-pressed={v.c_a1}>
                          <span className="k" style={{ display: 'block' }}>موقعیت</span>
                          <span className="id m">WHERE#</span>
                        </button>
                        <button className="op" onClick={v.c_2} aria-pressed={v.c_a2}>
                          <span className="k" style={{ display: 'block' }}>قطع موتور</span>
                          <span className="id m">RELAY,1#</span>
                        </button>
                        <button className="op" onClick={v.c_3} aria-pressed={v.c_a3}>
                          <span className="k" style={{ display: 'block' }}>وصل موتور</span>
                          <span className="id m">RELAY,0#</span>
                        </button>
                        <button className="op" onClick={v.c_4} aria-pressed={v.c_a4}>
                          <span className="k" style={{ display: 'block' }}>فاصله ارسال</span>
                          <span className="id m">TIMER,30#</span>
                        </button>
                      </div>
                    </div>
                    <label className="ckl">
                      <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                      <span>اگر دستگاه آفلاین بود، تا ۲۴ ساعت در صف بماند</span>
                    </label>
                  </div>
                </section>
                <section className="c pd" style={{ flex: '1 1 340px', minWidth: '0' }}>
                  <h2 style={{ marginBottom: '12px' }}>ارسال</h2>
                  <div className="f" style={{ marginBottom: '14px' }}>
                    <Plate serial="IR77-345A12" width={130} style={{ flex: 'none' }} />
                    <span className="g v">
                      <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true" style={{ flex: 'none' }}>
                        <circle cx="8" cy="8" r="5.500" fill="var(--success)" />
                      </svg>
                      آنلاین
                    </span>
                  </div>
                  <dl className="kv">
                    <dt>آخرین پیام</dt>
                    <dd>همین الان</dd>
                    <dt>سرعت</dt>
                    <dd>۶۴ km/h</dd>
                    <dt>مکان</dt>
                    <dd>بزرگراه همت</dd>
                  </dl>
                  <div style={{ height: '16px' }} />
                  {v.c_w0 && (
                    <div className="stk" style={{ gap: '14px' }}>
                        {v.sf_off && (
                          <button className="b bp" onClick={v.sf_do} style={{ width: '100%', height: '44px' }}>ارسال فرمان</button>
                        )}
                        {v.sf_on && (
                          <><ol className="lc" style={{ padding: '0', margin: '0' }}>
                              <li className="d">
                                درخواست
                                <span className="m s" style={{ display: 'block', minHeight: '21px' }}>۱۵:۳۹:۰۲</span>
                              </li>
                              <li className="d">ارسال<span className="m s" style={{ display: 'block', minHeight: '21px' }}>۱۵:۳۹:۰۲</span></li>
                              <li className="d">دریافت<span className="m s" style={{ display: 'block', minHeight: '21px' }}>۱۵:۳۹:۰۳</span></li>
                              <li className="d">اجرا<span className="m s" style={{ display: 'block', minHeight: '21px' }}>۱۵:۳۹:۰۴</span></li>
                            </ol><p className="nt v">{"پاسخ دستگاه: "}<bdi>OK</bdi>، در ۲ ثانیه</p></>
                        )}
                      </div>
                  )}
                  {v.c_w1 && (
                    <div className="stk" style={{ gap: '14px' }}>
                        {v.sf_off && (
                          <button className="b bp" onClick={v.sf_do} style={{ width: '100%', height: '44px' }}>ارسال فرمان</button>
                        )}
                        {v.sf_on && (
                          <><ol className="lc" style={{ padding: '0', margin: '0' }}>
                              <li className="d">
                                درخواست
                                <span className="m s" style={{ display: 'block', minHeight: '21px' }}>۱۵:۳۹:۰۲</span>
                              </li>
                              <li className="d">ارسال<span className="m s" style={{ display: 'block', minHeight: '21px' }}>۱۵:۳۹:۰۲</span></li>
                              <li className="d">دریافت<span className="m s" style={{ display: 'block', minHeight: '21px' }}>۱۵:۳۹:۰۳</span></li>
                              <li className="d">اجرا<span className="m s" style={{ display: 'block', minHeight: '21px' }}>۱۵:۳۹:۰۴</span></li>
                            </ol><p className="nt v">{"پاسخ دستگاه: "}<bdi>OK</bdi>، در ۲ ثانیه</p></>
                        )}
                      </div>
                  )}
                  {v.c_w2 && (
                    <div className="stk" style={{ gap: '14px' }}>
                        <p className="nt x">
                          این فرمان بر حرکت خودرو اثر دارد. خودرو همین حالا ۶۴ km/h سرعت دارد. قطع موتور فقط پس از توقف کامل اجرا می‌شود.
                        </p>
                        {v.rk_off && (
                          <><label className="fd">
                              <span>نفر دوم برای تأیید</span>
                              <select value={v.f0} onChange={v.f0_s}>
                                <option value="نازنین راد، مدیر سیستم">نازنین راد، مدیر سیستم</option>
                                <option value="پیمان اسدی، نماینده">پیمان اسدی، نماینده</option>
                              </select>
                            </label><button className="b bp" onClick={v.rk_do} style={{ width: '100%', height: '44px' }}>فرستادن برای تأیید</button></>
                        )}
                        {v.rk_on && (
                          <><ol className="lc" style={{ padding: '0', margin: '0' }}>
                              <li className="w">
                                درخواست
                                <span className="m s" style={{ display: 'block', minHeight: '21px' }}>۱۵:۳۹:۰۲</span>
                              </li>
                              <li className="">ارسال<span className="m s" style={{ display: 'block', minHeight: '21px' }} /></li>
                              <li className="">دریافت<span className="m s" style={{ display: 'block', minHeight: '21px' }} /></li>
                              <li className="">اجرا<span className="m s" style={{ display: 'block', minHeight: '21px' }} /></li>
                            </ol><p className="nt o">منتظر تأیید نازنین راد. تا آن زمان چیزی به دستگاه نمی‌رود.</p></>
                        )}
                      </div>
                  )}
                  {v.c_w3 && (
                    <div className="stk" style={{ gap: '14px' }}>
                        <p className="nt x">
                          این فرمان بر حرکت خودرو اثر دارد. خودرو همین حالا ۶۴ km/h سرعت دارد. قطع موتور فقط پس از توقف کامل اجرا می‌شود.
                        </p>
                        {v.rk_off && (
                          <><label className="fd">
                              <span>نفر دوم برای تأیید</span>
                              <select value={v.f0} onChange={v.f0_s}>
                                <option value="نازنین راد، مدیر سیستم">نازنین راد، مدیر سیستم</option>
                                <option value="پیمان اسدی، نماینده">پیمان اسدی، نماینده</option>
                              </select>
                            </label><button className="b bp" onClick={v.rk_do} style={{ width: '100%', height: '44px' }}>فرستادن برای تأیید</button></>
                        )}
                        {v.rk_on && (
                          <><ol className="lc" style={{ padding: '0', margin: '0' }}>
                              <li className="w">
                                درخواست
                                <span className="m s" style={{ display: 'block', minHeight: '21px' }}>۱۵:۳۹:۰۲</span>
                              </li>
                              <li className="">ارسال<span className="m s" style={{ display: 'block', minHeight: '21px' }} /></li>
                              <li className="">دریافت<span className="m s" style={{ display: 'block', minHeight: '21px' }} /></li>
                              <li className="">اجرا<span className="m s" style={{ display: 'block', minHeight: '21px' }} /></li>
                            </ol><p className="nt o">منتظر تأیید نازنین راد. تا آن زمان چیزی به دستگاه نمی‌رود.</p></>
                        )}
                      </div>
                  )}
                  {v.c_w4 && (
                    <div className="stk" style={{ gap: '14px' }}>
                        {v.sf_off && (
                          <button className="b bp" onClick={v.sf_do} style={{ width: '100%', height: '44px' }}>ارسال فرمان</button>
                        )}
                        {v.sf_on && (
                          <><ol className="lc" style={{ padding: '0', margin: '0' }}>
                              <li className="d">
                                درخواست
                                <span className="m s" style={{ display: 'block', minHeight: '21px' }}>۱۵:۳۹:۰۲</span>
                              </li>
                              <li className="d">ارسال<span className="m s" style={{ display: 'block', minHeight: '21px' }}>۱۵:۳۹:۰۲</span></li>
                              <li className="d">دریافت<span className="m s" style={{ display: 'block', minHeight: '21px' }}>۱۵:۳۹:۰۳</span></li>
                              <li className="d">اجرا<span className="m s" style={{ display: 'block', minHeight: '21px' }}>۱۵:۳۹:۰۴</span></li>
                            </ol><p className="nt v">{"پاسخ دستگاه: "}<bdi>OK</bdi>، در ۲ ثانیه</p></>
                        )}
                      </div>
                  )}
                </section>
              </div>
              <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                <div className="sb ch">
                  <h2>تاریخچه فرمان</h2>
                  <div className="sgm" role="group">
                    <button onClick={v.hs_0} aria-pressed={v.hs_a0}>همه</button>
                    <button onClick={v.hs_1} aria-pressed={v.hs_a1}>در جریان</button>
                    <button onClick={v.hs_2} aria-pressed={v.hs_a2}>ناموفق</button>
                  </div>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="t" style={{ minWidth: '1000px' }}>
                    <thead>
                      <tr>
                        <th scope="col">دستور</th>
                        <th scope="col">دستگاه</th>
                        <th scope="col">دلیل</th>
                        <th scope="col">زمان</th>
                        <th scope="col">مرحله</th>
                        <th scope="col">نتیجه</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><span className="id k">RELAY,0#</span></td>
                        <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100214</Link></td>
                        <td>برگشت رله پس از سرویس</td>
                        <td>۱۵:۲۰:۱۱</td>
                        <td>
                          <div style={{ width: '300px' }}>
                            <ol className="lc" style={{ padding: '0', margin: '0' }}>
                              <li className="d">درخواست<span className="m s" style={{ display: 'none' }} /></li>
                              <li className="d">ارسال<span className="m s" style={{ display: 'none' }} /></li>
                              <li className="d">دریافت<span className="m s" style={{ display: 'none' }} /></li>
                              <li className="d">اجرا<span className="m s" style={{ display: 'none' }} /></li>
                            </ol>
                          </div>
                        </td>
                        <td>
                          <span className="g v">اجرا شد</span>
                          <span className="m s" style={{ display: 'block' }}>{"پاسخ "}<bdi>OK</bdi>، ۲ ثانیه</span>
                        </td>
                      </tr>
                      <tr>
                        <td><span className="id k">WHERE#</span></td>
                        <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100221</Link></td>
                        <td>پیداکردن خودرو</td>
                        <td>۱۴:۵۸:۴۰</td>
                        <td>
                          <div style={{ width: '300px' }}>
                            <ol className="lc" style={{ padding: '0', margin: '0' }}>
                              <li className="d">درخواست<span className="m s" style={{ display: 'none' }} /></li>
                              <li className="d">ارسال<span className="m s" style={{ display: 'none' }} /></li>
                              <li className="d">دریافت<span className="m s" style={{ display: 'none' }} /></li>
                              <li className="d">اجرا<span className="m s" style={{ display: 'none' }} /></li>
                            </ol>
                          </div>
                        </td>
                        <td>
                          <span className="g v">اجرا شد</span>
                          <span className="m s" style={{ display: 'block' }}>{"پاسخ "}<bdi>OK</bdi>، ۱ ثانیه</span>
                        </td>
                      </tr>
                      <tr>
                        <td><span className="id k">TIMER,30#</span></td>
                        <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100267</Link></td>
                        <td>کاهش فاصله ارسال</td>
                        <td>۱۴:۴۱:۰۲</td>
                        <td>
                          <div style={{ width: '300px' }}>
                            <ol className="lc" style={{ padding: '0', margin: '0' }}>
                              <li className="d">درخواست<span className="m s" style={{ display: 'none' }} /></li>
                              <li className="w">ارسال<span className="m s" style={{ display: 'none' }} /></li>
                              <li className="">دریافت<span className="m s" style={{ display: 'none' }} /></li>
                              <li className="">اجرا<span className="m s" style={{ display: 'none' }} /></li>
                            </ol>
                          </div>
                        </td>
                        <td>
                          <span className="g o">در صف</span>
                          <span className="m s" style={{ display: 'block' }}>دستگاه آفلاین است</span>
                        </td>
                      </tr>
                      <tr>
                        <td><span className="id k">RELAY,1#</span></td>
                        <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100236</Link></td>
                        <td>سرقت، پرونده ۱۴۰۵-۸۸</td>
                        <td>۱۳:۴۰:۱۸</td>
                        <td>
                          <div style={{ width: '300px' }}>
                            <ol className="lc" style={{ padding: '0', margin: '0' }}>
                              <li className="d">درخواست<span className="m s" style={{ display: 'none' }} /></li>
                              <li className="d">ارسال<span className="m s" style={{ display: 'none' }} /></li>
                              <li className="w">دریافت<span className="m s" style={{ display: 'none' }} /></li>
                              <li className="">اجرا<span className="m s" style={{ display: 'none' }} /></li>
                            </ol>
                          </div>
                        </td>
                        <td>
                          <span className="g o">دریافت شد</span>
                          <span className="m s" style={{ display: 'block' }}>منتظر توقف کامل</span>
                        </td>
                      </tr>
                      <tr>
                        <td><span className="id k">STATUS#</span></td>
                        <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100253</Link></td>
                        <td>بررسی وضعیت</td>
                        <td>۱۳:۱۲:۳۰</td>
                        <td>
                          <div style={{ width: '300px' }}>
                            <ol className="lc" style={{ padding: '0', margin: '0' }}>
                              <li className="d">درخواست<span className="m s" style={{ display: 'none' }} /></li>
                              <li className="d">ارسال<span className="m s" style={{ display: 'none' }} /></li>
                              <li className="e">ناموفق<span className="m s" style={{ display: 'none' }} /></li>
                              <li className="">اجرا<span className="m s" style={{ display: 'none' }} /></li>
                            </ol>
                          </div>
                        </td>
                        <td><span className="g x">ناموفق</span><span className="m s" style={{ display: 'block' }}>پاسخی نرسید</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
