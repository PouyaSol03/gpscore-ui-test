import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { Chip, Num, To } from '../components/cells.jsx'
import { SAMPLE, contractState, customerName, isNew, linkTo } from '../lib/records.js'
import { digits, number } from '../mock/format.js'
import { useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { t: [4,0] },
  rows: { t: [1,2,1,3,3] },
}

export default function Contracts() {
  const v = useFrameState(initial)
  const db = useData()
  const inTab = (tab) => v.t_w0 || !!v[`t_w${tab}`]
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
                <div><h1>قراردادها</h1><p className="m">{`${digits(db.totals.contracts + db.contracts.length)} قرارداد شرکتی، ۹ قرارداد نمایندگی`}</p></div>
                <div className="f wr"><Link className="b bp" to="/new-contract">قرارداد تازه</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/leads">قیف فروش</Link>
                <Link to="/customers">مشتریان</Link>
                <Link to="/quotes">پیش‌فاکتورها</Link>
                <Link to="/orders">سفارش‌ها</Link>
                <Link to="/contracts" aria-current="page">قراردادها</Link>
                <Link to="/campaigns">کمپین‌ها</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">جاری</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۸۱
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">منتظر امضا</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۶
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">پایان تا ۳۰ روز</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۵
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">پایان‌یافته</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۸
                  </span>
                  <span className="m s" />
                </div>
              </section>
              <section className="c" style={{ overflow: 'hidden' }}>
                <div style={{ padding: '14px 20px' }}>
                  <div className="sgm" role="group">
                    <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                    <button onClick={v.t_1} aria-pressed={v.t_a1}>جاری</button>
                    <button onClick={v.t_2} aria-pressed={v.t_a2}>منتظر امضا</button>
                    <button onClick={v.t_3} aria-pressed={v.t_a3}>رو به پایان</button>
                  </div>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="t" style={{ minWidth: '980px' }}>
                    <thead>
                      <tr>
                        <th scope="col">شماره</th>
                        <th scope="col">طرف قرارداد</th>
                        <th scope="col">نوع</th>
                        <th scope="col">خودرو</th>
                        <th scope="col">شروع</th>
                        <th scope="col">پایان</th>
                        <th scope="col">مبلغ سالانه، تومان</th>
                        <th scope="col">وضعیت</th>
                      </tr>
                    </thead>
                    <tbody>
                      {db.contracts.map((c) => ({ ...c, ...contractState(c) })).filter((c) => inTab(c.tab)).map((c) => (
                        <tr key={c.id}>
                          <th scope="row">{c.partner ? <To to="/reseller-file">{digits(c.id)}</To> : <Num kind="contracts" record={c} />}</th>
                          <td>{c.partner ?? (isNew(c) || c.customerId === SAMPLE.customers ? <To to={linkTo('customers', c.customerId)}>{customerName(db, c.customerId)}</To> : customerName(db, c.customerId))}</td>
                          <td>{c.kind}</td>
                          <td>{c.qty ? digits(c.qty) : '—'}</td>
                          <td>{c.start}</td>
                          <td>{c.end}</td>
                          <td>{c.amount ? number(c.amount) : 'کمیسیونی'}</td>
                          <td><Chip tone={c.statusTone}>{c.status}</Chip></td>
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
