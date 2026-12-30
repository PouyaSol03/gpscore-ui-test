import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  tabs: { t: [4,0] },
  rows: { t: [1,2,3,3] },
  toggles: { s: 0 },
  fields: { f0: "359000001204274", f1: "خرابی" },
  checks: { c0: true, c1: false },
}

export default function RetCustomer() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="stock" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>برگشت از مشتری</h1><p className="m">۱۸ برگشت در دی، ۱۱ مورد بررسی نشده</p></div>
                <div className="f wr"><Link className="b" to="/ret-installer">برگشت از نصاب</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/inventory">موجودی</Link>
                <Link to="/products">کالا</Link>
                <Link to="/stock-in">خرید و رسید</Link>
                <Link to="/stock-move">انتقال</Link>
                <Link to="/ret-customer" aria-current="page">برگشت</Link>
                <Link to="/stock-count">انبارگردانی</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden' }}>
                    <div className="sb wr" style={{ padding: '14px 20px' }}>
                      <div className="sgm" role="group">
                        <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                        <button onClick={v.t_1} aria-pressed={v.t_a1}>بررسی نشده</button>
                        <button onClick={v.t_2} aria-pressed={v.t_a2}>گارانتی</button>
                        <button onClick={v.t_3} aria-pressed={v.t_a3}>سالم</button>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '790px' }}>
                        <thead>
                          <tr>
                            <th scope="col">سریال</th>
                            <th scope="col">مشتری</th>
                            <th scope="col">دلیل</th>
                            <th scope="col">تاریخ</th>
                            <th scope="col">نتیجه</th>
                            <th scope="col" />
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ display: v.t_r0 }}>
                            <th scope="row">
                              <span className="id">359000001204274</span>
                              <span className="m s" style={{ display: 'block' }}>GT06N</span>
                            </th>
                            <td>نگار شریفی</td>
                            <td>موقعیت به‌روز نمی‌شود</td>
                            <td>۷ دی</td>
                            <td><span className="g o">بررسی نشده</span></td>
                            <td><Link className="b" to="/new-repair" style={{ height: '32px', padding: '0 12px' }}>پذیرش</Link></td>
                          </tr>
                          <tr style={{ display: v.t_r1 }}>
                            <th scope="row">
                              <span className="id">352093081427004</span>
                              <span className="m s" style={{ display: 'block' }}>FMC130</span>
                            </th>
                            <td>ترابری البرز</td>
                            <td>روشن نمی‌شود</td>
                            <td>۶ دی</td>
                            <td><span className="g u">گارانتی</span></td>
                            <td><Link className="b" to="/repairs" style={{ height: '32px', padding: '0 12px' }}>تعمیر</Link></td>
                          </tr>
                          <tr style={{ display: v.t_r2 }}>
                            <th scope="row">
                              <span className="id">352093081425560</span>
                              <span className="m s" style={{ display: 'block' }}>FMC130</span>
                            </th>
                            <td>پخش نوین</td>
                            <td>فروش خودرو</td>
                            <td>۴ دی</td>
                            <td><span className="g v">سالم</span></td>
                            <td><Link className="b" to="/stock-move" style={{ height: '32px', padding: '0 12px' }}>به انبار</Link></td>
                          </tr>
                          <tr style={{ display: v.t_r3 }}>
                            <th scope="row">
                              <span className="id">359000001201555</span>
                              <span className="m s" style={{ display: 'block' }}>GT06N</span>
                            </th>
                            <td>مریم توکلی</td>
                            <td>لغو اشتراک</td>
                            <td>۲ دی</td>
                            <td><span className="g v">سالم</span></td>
                            <td><Link className="b" to="/stock-move" style={{ height: '32px', padding: '0 12px' }}>به انبار</Link></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>دلیل برگشت، دی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div>
                          <div className="sb"><span>خرابی آنتن</span><span className="k">۷</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '100%', background: 'var(--primary)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>فروش خودرو</span><span className="k">۵</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '71%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>لغو اشتراک</span><span className="k">۴</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '57%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>اشتباه در سفارش</span><span className="k">۲</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '29%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>ثبت برگشت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>IMEI یا سریال</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f0} onChange={v.f0_s} />
                        </label>
                        <dl className="kv">
                          <dt>مشتری</dt>
                          <dd>نگار شریفی</dd>
                          <dt>خودرو</dt>
                          <dd><Plate serial="IR11-719b24" width={130} style={{ flex: 'none' }} /></dd>
                          <dt>گارانتی</dt>
                          <dd><span className="g v">تا ۱۲ دی ۱۴۰۵</span></dd>
                        </dl>
                        <label className="fd">
                          <span>دلیل</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="خرابی">خرابی</option>
                            <option value="فروش خودرو">فروش خودرو</option>
                            <option value="لغو اشتراک">لغو اشتراک</option>
                            <option value="اشتباه در سفارش">اشتباه در سفارش</option>
                          </select>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                          <span>سیم‌کارت همراه دستگاه است</span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c1} onChange={v.c1_t} />
                          <span>جعبه و لوازم کامل است</span>
                        </label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>پذیرش و رسید</button>
                        )}
                        {v.s_on && (
                          <div className="stk">
                              <p className="nt v">رسید ۱۴۰۵-R118 برای مشتری پیامک شد</p>
                              <Link className="b" to="/new-repair">فرستادن به تعمیر</Link>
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
