import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  tabs: { t: [4,0], k: [3,0] },
  rows: { t: [1,23,1,2] },
  toggles: { s: 0 },
  fields: { f0: "پخش نوین", f1: "۸ دی، ۱۲:۰۰", f2: "دفتر مشتری", f3: "" },
}

export default function Activities() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="crm" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>فعالیت‌ها و جلسه‌ها</h1><p className="m">تیم فروش، ۵ تا ۱۰ دی</p></div>
                <div className="f wr"><Link className="b" to="/leads">قیف فروش</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/leads">قیف فروش</Link>
                <Link to="/customers">مشتریان</Link>
                <Link to="/quotes">پیش‌فاکتورها</Link>
                <Link to="/orders">سفارش‌ها</Link>
                <Link to="/contracts">قراردادها</Link>
                <Link to="/campaigns">کمپین‌ها</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">امروز</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۴
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">دیرشده</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۵
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">جلسه این هفته</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۶
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">تماس در دی</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۹۲
                  </span>
                  <span className="m s" />
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden' }}>
                    <div className="sb wr" style={{ padding: '14px 20px' }}>
                      <div className="sgm" role="group">
                        <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                        <button onClick={v.t_1} aria-pressed={v.t_a1}>تماس</button>
                        <button onClick={v.t_2} aria-pressed={v.t_a2}>جلسه</button>
                        <button onClick={v.t_3} aria-pressed={v.t_a3}>دیرشده</button>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '780px' }}>
                        <thead>
                          <tr>
                            <th scope="col">زمان</th>
                            <th scope="col">مشتری</th>
                            <th scope="col">کار</th>
                            <th scope="col">مسئول</th>
                            <th scope="col">نتیجه</th>
                            <th scope="col" />
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ display: v.t_r0 }}>
                            <th scope="row">امروز ۱۰:۰۰</th>
                            <td>ترابری سپهر</td>
                            <td>تلفن، قیمت</td>
                            <td>آرمان ربیعی</td>
                            <td><span className="g v">انجام شد</span></td>
                            <td><Link className="b" to="/lead" style={{ height: '32px', padding: '0 12px' }}>دیدن</Link></td>
                          </tr>
                          <tr style={{ display: v.t_r1 }}>
                            <th scope="row">امروز ۱۴:۰۰</th>
                            <td>سرویس مدارس آفتاب</td>
                            <td>دیدار</td>
                            <td>آرمان ربیعی</td>
                            <td><span className="g x">۲ روز دیر</span></td>
                            <td><Link className="b" to="/lead" style={{ height: '32px', padding: '0 12px' }}>دیدن</Link></td>
                          </tr>
                          <tr style={{ display: v.t_r2 }}>
                            <th scope="row">۸ دی ۰۹:۳۰</th>
                            <td>پیک بادپا</td>
                            <td>تلفن، پیشنهاد</td>
                            <td>لیلا صابری</td>
                            <td><span className="g ">مانده</span></td>
                            <td><Link className="b" to="/lead" style={{ height: '32px', padding: '0 12px' }}>دیدن</Link></td>
                          </tr>
                          <tr style={{ display: v.t_r3 }}>
                            <th scope="row">۹ دی ۱۱:۰۰</th>
                            <td>اجاره خودرو پارسیان</td>
                            <td>جلسه در دفتر مشتری</td>
                            <td>سمیرا کاظمی</td>
                            <td><span className="g ">مانده</span></td>
                            <td><Link className="b" to="/lead" style={{ height: '32px', padding: '0 12px' }}>دیدن</Link></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>فعالیت تازه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <div className="sgm" role="group">
                          <button onClick={v.k_0} aria-pressed={v.k_a0}>تماس</button>
                          <button onClick={v.k_1} aria-pressed={v.k_a1}>جلسه</button>
                          <button onClick={v.k_2} aria-pressed={v.k_a2}>پیامک</button>
                        </div>
                        <label className="fd">
                          <span>مشتری</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="پخش نوین">پخش نوین</option>
                            <option value="ترابری البرز">ترابری البرز</option>
                            <option value="پیک بادپا">پیک بادپا</option>
                          </select>
                        </label>
                        <label className="fd"><span>زمان</span><input type="text" placeholder="" value={v.f1} onChange={v.f1_s} /></label>
                        {v.k_w1 && (
                          <label className="fd"><span>جا</span><input type="text" placeholder="" value={v.f2} onChange={v.f2_s} /></label>
                        )}
                        <label className="fd"><span>یادداشت</span><textarea placeholder="" value={v.f3} onChange={v.f3_s} /></label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ثبت</button>
                        )}
                        {v.s_on && (
                          <div className="stk"><p className="nt v">ثبت شد و ۳۰ دقیقه پیش از آن یادآوری می‌شود</p></div>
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
