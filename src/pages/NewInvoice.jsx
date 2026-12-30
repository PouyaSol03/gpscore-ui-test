import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { act, useData } from '../mock/store.js'
import { linkTo } from '../lib/records.js'
import { digits, number } from '../mock/format.js'
import { useState } from 'react'
import { FormButton } from '../records/parts.jsx'
import { customerOptions } from '../components/cells.jsx'
import { normalize } from '../mock/text.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { s: 0 },
  fields: { f0: "alborz", f1: "10100000000", f2: "فروش کالا و خدمت", f3: "پرداخت تا ۱۴ دی", f4: "امروز، ۷ دی ۱۴۰۵", f5: "۷ روز" },
  checks: { c0: true },
}

export default function NewInvoice() {
  const v = useFrameState(initial)
  const db = useData()
  const [invoice, setInvoice] = useState()
  const [lines, setLines] = useState([
    { title: 'دستگاه FMC130', qty: 6, price: 3200000 },
    { title: 'نصب در محل', qty: 6, price: 450000 },
    { title: 'اشتراک سالانه', qty: 6, price: 480000 },
  ])
  const net = lines.reduce((sum, l) => sum + l.qty * l.price, 0)
  const vat = Math.round(net * 0.1)
  const addLine = ({ title, qty, price }) => {
    const line = { title: title.trim(), qty: Number(normalize(qty)), price: Number(normalize(price).replace(/[,٬]/g, '')) }
    if (!line.title) throw new Error('شرح قلم را بنویسید')
    if (!Number.isInteger(line.qty) || line.qty < 1 || !(line.price > 0)) throw new Error('تعداد و قیمت باید عدد باشند')
    setLines([...lines, line])
  }
  const save = async () => {
    const made = await act('addInvoice', { customerId: v.f0, title: v.f2, lines, note: v.f3, dueDays: { '۷ روز': 7, '۳۰ روز': 30 }[v.f5] ?? 0 })
    if (made) { setInvoice(made); v.s_do() }
  }
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="fin" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>فاکتور تازه</h1><p className="m">پیش‌نویس، شماره هنگام صدور داده می‌شود</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/invoices" aria-current="page">فاکتورها</Link>
                <Link to="/payments">پرداخت‌ها</Link>
                <Link to="/credit">اعتبار</Link>
                <Link to="/tax-settings">مالیات</Link>
                <Link to="/settle">کمیسیون و تسویه</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>خریدار</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>مشتری</span>
                          <select value={v.f0} onChange={v.f0_s}>{customerOptions(db)}</select>
                        </label>
                        <label className="fd">
                          <span>شناسه ملی</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f1} onChange={v.f1_s} />
                        </label>
                        <label className="fd">
                          <span>نوع</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="فروش کالا و خدمت">فروش کالا و خدمت</option>
                            <option value="فقط اشتراک">فقط اشتراک</option>
                            <option value="اصلاحی">اصلاحی</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>اقلام</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '600px' }}>
                        <thead>
                          <tr>
                            <th scope="col">شرح</th>
                            <th scope="col">تعداد</th>
                            <th scope="col">قیمت واحد</th>
                            <th scope="col">تخفیف</th>
                            <th scope="col">جمع، تومان</th>
                          </tr>
                        </thead>
                        <tbody>
                          {lines.map((l, i) => (
                            <tr key={i}><th scope="row">{l.title}</th><td>{digits(l.qty)}</td><td>{number(l.price)}</td><td>—</td><td>{number(l.qty * l.price)}</td></tr>
                          ))}
                    </tbody>
                      </table>
                    </div>
                    <div style={{ padding: '12px 20px 18px' }}>
                      {v.s_off && <FormButton label="افزودن قلم" style={{ height: '36px' }} title="قلم تازه" submit="افزودن" onSubmit={addLine} fields={[{ name: 'title', label: 'شرح' }, { name: 'qty', label: 'تعداد', value: '۱' }, { name: 'price', label: 'قیمت واحد، تومان' }]} />}
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>یادداشت روی فاکتور</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <label className="fd"><span>متن</span><textarea placeholder="" value={v.f3} onChange={v.f3_s} /></label>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>جمع</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv"><dt>کالا و خدمت</dt><dd>{number(net)}</dd><dt>مالیات ۱۰٪</dt><dd>{number(vat)}</dd></dl>
                      <div className="sb" style={{ borderTop: '1.5px solid var(--ink)', marginTop: '14px', paddingTop: '12px' }}>
                        <span className="k">قابل پرداخت</span>
                        <span>
                          <span style={{ fontSize: '22px', fontWeight: 600 }}>{number(net + vat)}</span>
                          {' '}
                          <span className="m s">تومان</span>
                        </span>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>صدور</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>تاریخ</span>
                          <select value={v.f4} onChange={v.f4_s}>
                            <option value="امروز، ۷ دی ۱۴۰۵">امروز، ۷ دی ۱۴۰۵</option>
                            <option value="دلخواه">دلخواه</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>مهلت پرداخت</span>
                          <select value={v.f5} onChange={v.f5_s}>
                            <option value="۷ روز">۷ روز</option>
                            <option value="۳۰ روز">۳۰ روز</option>
                            <option value="نقدی">نقدی</option>
                          </select>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                          <span>لینک پرداخت پیامک شود</span>
                        </label>
                        <p className="m s">پس از صدور، تغییر فقط با سند اصلاحی ممکن است.</p>
                        {v.s_off && (
                          <button className="b bp" onClick={save} style={{ width: '100%', height: '44px' }}>صدور فاکتور</button>
                        )}
                        {v.s_on && (
                          <div className="stk">
                              <p className="nt v">{`فاکتور ${digits(invoice?.id)} صادر شد`}</p>
                              <Link className="b bp" to={invoice && linkTo('invoices', invoice.id)}>دیدن فاکتور</Link>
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
