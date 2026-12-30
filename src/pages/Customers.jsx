import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { Ltr, Maybe, Sub, To } from '../components/cells.jsx'
import { customerSummary, linkTo, listed } from '../lib/records.js'
import { digits, maskPhone, number } from '../mock/format.js'
import { useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { t: [3,0] },
  rows: { t: [1,1,1,1,2,2,2] },
}

export default function Customers() {
  const v = useFrameState(initial)
  const db = useData()
  const customers = listed(db.customers)
  const companies = customers.filter((c) => c.type === 'شرکت').length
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
                <div><h1>مشتریان</h1><p className="m">{`${number(db.totals.customers + customers.length)} مشتری، ۳٬۷۴۸ خودرو`}</p></div>
                <div className="f wr"><Link className="b bp" to="/new-customer">مشتری تازه</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/leads">قیف فروش</Link>
                <Link to="/customers" aria-current="page">مشتریان</Link>
                <Link to="/quotes">پیش‌فاکتورها</Link>
                <Link to="/orders">سفارش‌ها</Link>
                <Link to="/contracts">قراردادها</Link>
                <Link to="/campaigns">کمپین‌ها</Link>
              </nav>
              <section className="c" style={{ overflow: 'hidden' }}>
                <div className="sb wr" style={{ padding: '14px 20px' }}>
                  <div className="sgm" role="group">
                    <button onClick={v.t_0} aria-pressed={v.t_a0}>{`همه ${number(db.totals.customers + customers.length)}`}</button>
                    <button onClick={v.t_1} aria-pressed={v.t_a1}>{`شرکت ${number(db.totals.companies + companies)}`}</button>
                    <button onClick={v.t_2} aria-pressed={v.t_a2}>{`شخص ${number(db.totals.customers - db.totals.companies + customers.length - companies)}`}</button>
                  </div>
                  <input aria-label="جست‌وجو" placeholder="نام، موبایل یا پلاک" style={{ height: '40px', width: '280px', maxWidth: '100%', border: '1px solid var(--border-strong)', borderRadius: '10px', padding: '0 12px' }} />
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="t" style={{ minWidth: '900px' }}>
                    <thead>
                      <tr>
                        <th scope="col">مشتری</th>
                        <th scope="col">نوع</th>
                        <th scope="col">خودرو</th>
                        <th scope="col">نماینده</th>
                        <th scope="col">نزدیک‌ترین تمدید</th>
                        <th scope="col">مانده حساب</th>
                      </tr>
                    </thead>
                    <tbody>
                      {customers.filter((c) => v.t_w0 || v.t_w1 === (c.type === 'شرکت')).map((c) => {
                        const s = customerSummary(db, c)
                        return (
                          <tr key={c.id}>
                            <th scope="row"><To to={linkTo('customers', c.id)}>{c.name}</To><Sub>{c.type === 'شرکت' ? c.city : <Ltr>{maskPhone(c.mobile)}</Ltr>}</Sub></th>
                            <td>{c.type}</td>
                            <td>{digits(s.fleet)}</td>
                            <td>{c.reseller}</td>
                            <td><Maybe tone={s.renewalTone}>{s.renewal}</Maybe></td>
                            <td>{s.debt}</td>
                          </tr>
                        )
                      })}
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
