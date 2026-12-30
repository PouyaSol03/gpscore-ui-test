import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { Chip, Maybe, Sub } from '../components/cells.jsx'
import { digits, number } from '../mock/format.js'
import { act, useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { s: 0 },
  fields: { f0: "", f1: "", f2: "دستگاه", f3: "۳۰ روز پس از تحویل" },
}

export default function Suppliers() {
  const v = useFrameState(initial)
  const db = useData()
  const save = async () => { if (await act('add', { kind: 'suppliers', record: { name: v.f0, contact: v.f1, goods: v.f2, terms: v.f3, bought: 0, delivery: '—', faults: '—', balance: 0, status: 'فعال', statusTone: 'v' } })) v.s_do() }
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
                <div><h1>تأمین‌کنندگان</h1><p className="m">{`${digits(db.suppliers.length)} شرکت، خرید امسال ۲٬۳۱۰ میلیون تومان`}</p></div>
                <div className="f wr"><Link className="b bp" to="/new-po">سفارش خرید</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/inventory">موجودی</Link>
                <Link to="/products">کالا</Link>
                <Link to="/stock-in" aria-current="page">خرید و رسید</Link>
                <Link to="/stock-move">انتقال</Link>
                <Link to="/ret-customer">برگشت</Link>
                <Link to="/stock-count">انبارگردانی</Link>
              </nav>
              <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                <div style={{ overflowX: 'auto' }}>
                  <table className="t" style={{ minWidth: '960px' }}>
                    <thead>
                      <tr>
                        <th scope="col">نام</th>
                        <th scope="col">کالا</th>
                        <th scope="col">خرید امسال، تومان</th>
                        <th scope="col">زمان تحویل</th>
                        <th scope="col">خرابی در گارانتی</th>
                        <th scope="col">مانده</th>
                        <th scope="col">وضعیت</th>
                      </tr>
                    </thead>
                    <tbody>
                      {db.suppliers.map((s) => (
                        <tr key={s.id}>
                          <th scope="row">{s.name}{s.contact && <Sub>{s.contact}</Sub>}</th>
                          <td>{s.goods}</td>
                          <td>{number(s.bought)}</td>
                          <td>{s.delivery}</td>
                          <td><Maybe tone={s.faultsTone}>{s.faults}</Maybe></td>
                          <td>{number(s.balance)}</td>
                          <td><Chip tone={s.statusTone}>{s.status}</Chip></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
              <div className="g2 gp" style={{ alignItems: 'start' }}>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>خرابی در گارانتی، دستگاه از هر ۱۰۰</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div>
                        <div className="sb"><span>نوین ردیاب</span><span className="k">۵٫۲</span></div>
                        <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                          <div style={{ height: '6px', borderRadius: '3px', width: '100%', background: 'var(--primary)' }} />
                        </div>
                      </div>
                      <div>
                        <div className="sb"><span>پارس تراشه</span><span className="k">۱٫۴</span></div>
                        <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                          <div style={{ height: '6px', borderRadius: '3px', width: '27%', background: 'var(--faint)' }} />
                        </div>
                      </div>
                      <div>
                        <div className="sb"><span>الکترو پویا</span><span className="k">۰٫۸</span></div>
                        <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                          <div style={{ height: '6px', borderRadius: '3px', width: '15%', background: 'var(--faint)' }} />
                        </div>
                      </div>
                    </div>
                    <p className="m s" style={{ marginTop: '14px' }}>خرابی GT06N بیشتر از آنتن است، ۹ دستگاه در آذر.</p>
                  </div>
                </section>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>تأمین‌کننده تازه</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <div className="stk" style={{ gap: '14px' }}>
                      <div className="g2">
                        <label className="fd">
                          <span>نام شرکت</span>
                          <input type="text" placeholder="" value={v.f0} onChange={v.f0_s} />
                        </label>
                        <label className="fd">
                          <span>تلفن</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f1} onChange={v.f1_s} />
                        </label>
                        <label className="fd">
                          <span>کالا</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="دستگاه">دستگاه</option>
                            <option value="سیم‌کارت">سیم‌کارت</option>
                            <option value="لوازم نصب">لوازم نصب</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>پرداخت</span>
                          <select value={v.f3} onChange={v.f3_s}>
                            <option value="۳۰ روز پس از تحویل">۳۰ روز پس از تحویل</option>
                            <option value="نقدی">نقدی</option>
                          </select>
                        </label>
                      </div>
                      {v.s_off && (
                        <button className="b bp" onClick={save} style={{ width: '100%', height: '44px' }}>ثبت</button>
                      )}
                      {v.s_on && (
                        <div className="stk"><p className="nt v">ثبت شد</p></div>
                      )}
                    </div>
                  </div>
                </section>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
