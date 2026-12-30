import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { Chip, Num, To } from '../components/cells.jsx'
import { SAMPLE, customerName, invoiceState, isNew, linkTo } from '../lib/records.js'
import { day, digits, number } from '../mock/format.js'
import { useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { t: [4,0] },
  rows: { t: [1,2,1,3,3] },
}

export default function Invoices() {
  const v = useFrameState(initial)
  const db = useData()
  const inTab = (tab) => v.t_w0 || !!v[`t_w${tab}`]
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
                <div><h1>فاکتورها</h1><p className="m">{`دی ۱۴۰۵، ${digits(db.totals.invoices + db.invoices.length)} سند`}</p></div>
                <div className="f wr"><Link className="b bp" to="/new-invoice">فاکتور تازه</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/invoices" aria-current="page">فاکتورها</Link>
                <Link to="/payments">پرداخت‌ها</Link>
                <Link to="/credit">اعتبار</Link>
                <Link to="/tax-settings">مالیات</Link>
                <Link to="/settle">کمیسیون و تسویه</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">فروش این ماه</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۶۱۲
                  </span>
                  <span className="m s">میلیون تومان</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">وصول‌شده</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۵۴۸
                  </span>
                  <span className="m s">میلیون تومان</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">سررسید گذشته</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۴۱
                  </span>
                  <span className="m s">۱۱ مشتری</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">اشتراک، از کل</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۶۲٪
                  </span>
                  <span className="m s" />
                </div>
              </section>
              <section className="c" style={{ overflow: 'hidden' }}>
                <div className="sb wr" style={{ padding: '14px 20px' }}>
                  <div className="sgm" role="group">
                    <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                    <button onClick={v.t_1} aria-pressed={v.t_a1}>پرداخت‌شده</button>
                    <button onClick={v.t_2} aria-pressed={v.t_a2}>باز</button>
                    <button onClick={v.t_3} aria-pressed={v.t_a3}>سررسید گذشته</button>
                  </div>
                  <Link to="/account-export" className="b" style={{ height: '36px' }}>خروجی حسابداری</Link>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="t" style={{ minWidth: '860px' }}>
                    <thead>
                      <tr>
                        <th scope="col">شماره</th>
                        <th scope="col">مشتری</th>
                        <th scope="col">شرح</th>
                        <th scope="col">تاریخ</th>
                        <th scope="col">مبلغ، تومان</th>
                        <th scope="col">وضعیت</th>
                      </tr>
                    </thead>
                    <tbody>
                      {db.invoices.map((i) => ({ ...i, ...invoiceState(i) })).filter((i) => inTab(i.tab)).map((i) => (
                        <tr key={i.id}>
                          <th scope="row"><Num kind="invoices" record={i} always /></th>
                          <td>{isNew(i) || i.customerId === SAMPLE.customers ? <To to={linkTo('customers', i.customerId)}>{customerName(db, i.customerId)}</To> : customerName(db, i.customerId)}</td>
                          <td>{i.title}</td>
                          <td>{i.day ?? day(i.createdAt)}</td>
                          <td>{number(i.amount)}</td>
                          <td><Chip tone={i.statusTone}>{i.status}</Chip></td>
                        </tr>
                      ))}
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
