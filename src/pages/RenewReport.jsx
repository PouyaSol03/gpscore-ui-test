import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  fields: { f0: "همه", f1: "همه", f2: "۳۰ روز گذشته" },
}

export default function RenewReport() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="replay" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>نرخ تمدید و ریزش</h1><p className="m">آذر ۱۴۰۵، ۶۴۰ اشتراک سررسید</p></div>
                <div className="f wr">
                  <Link className="b" to="/reports">همه گزارش‌ها</Link>
                  <Link className="b bp" to="/reports">خروجی اکسل</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/reports">گزارش‌ها</Link>
                <Link to="/trips">سفرها و توقف‌ها</Link>
                <Link to="/replay">بازپخش مسیر</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">تمدید شد</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۸۶٪
                  </span>
                  <span className="m s">۵۵۰ اشتراک</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">دیر تمدید شد</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۹٪
                  </span>
                  <span className="m s">در دوره ارفاق</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">ریزش</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۳٫۱٪
                  </span>
                  <span className="m s">۲۰ مشتری</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">درآمد تمدید</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۲۶۴
                  </span>
                  <span className="m s">میلیون تومان</span>
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>نرخ تمدید ماه‌ها، درصد</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div role="img" aria-label="نرخ تمدید از ۷۹ به ۸۶ درصد رسید" style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '182px' }}>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۷۹</span>
                          <div style={{ height: '119px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">تیر</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۸۱</span>
                          <div style={{ height: '122px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">مرداد</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۸۰</span>
                          <div style={{ height: '121px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">شهریور</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۸۳</span>
                          <div style={{ height: '125px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">مهر</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۸۳</span>
                          <div style={{ height: '125px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">آبان</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s k">۸۶</span>
                          <div style={{ height: '130px', borderRadius: '4px 4px 0 0', background: 'var(--primary)', marginTop: '4px' }} />
                          <span className="m s">آذر</span>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تاریخچه تمدید</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '680px' }}>
                        <thead>
                          <tr>
                            <th scope="col">زمان</th>
                            <th scope="col">مشتری</th>
                            <th scope="col">خودرو</th>
                            <th scope="col">مدت</th>
                            <th scope="col">راه</th>
                            <th scope="col">نتیجه</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">۳۰ آذر</th>
                            <td>آژانس نقش جهان</td>
                            <td>۷</td>
                            <td>۱۲ ماه</td>
                            <td>لینک پیامک</td>
                            <td><span className="g v">تمدید شد</span></td>
                          </tr>
                          <tr>
                            <th scope="row">۲۸ آذر</th>
                            <td>جواد ملکی</td>
                            <td>۱</td>
                            <td>—</td>
                            <td>تماس</td>
                            <td><span className="g x">فروش خودرو</span></td>
                          </tr>
                          <tr>
                            <th scope="row">۲۷ آذر</th>
                            <td>پیک بادپا</td>
                            <td>۴۰</td>
                            <td>۶ ماه</td>
                            <td>پیش‌فاکتور</td>
                            <td><span className="g v">تمدید شد</span></td>
                          </tr>
                          <tr>
                            <th scope="row">۲۵ آذر</th>
                            <td>الهام نصیری</td>
                            <td>۲</td>
                            <td>۱۲ ماه</td>
                            <td>نماینده</td>
                            <td><span className="g o">پس از ارفاق</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>فیلتر</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>بازه</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="۳۰ روز گذشته">۳۰ روز گذشته</option>
                            <option value="دی ۱۴۰۵">دی ۱۴۰۵</option>
                            <option value="سه ماه">سه ماه</option>
                            <option value="دلخواه">دلخواه</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>مشتری</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="همه">همه</option>
                            <option value="شخص">شخص</option>
                            <option value="شرکت">شرکت</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>نماینده</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="همه">همه</option>
                            <option value="اصفهان">اصفهان</option>
                            <option value="شیراز">شیراز</option>
                          </select>
                        </label>
                        <button className="b bp" style={{ width: '100%', height: '44px' }} data-mock="refresh">ساخت دوباره</button>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>چرا رفتند</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div>
                          <div className="sb"><span>قیمت</span><span className="k">۹</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '100%', background: 'var(--primary)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>فروش خودرو</span><span className="k">۷</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '78%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>نارضایتی</span><span className="k">۴</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '44%', background: 'var(--faint)' }} />
                          </div>
                        </div>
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
