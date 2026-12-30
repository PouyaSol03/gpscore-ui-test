import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { Chip, Maybe, Num } from '../components/cells.jsx'
import { customerName, orderState } from '../lib/records.js'
import { digits } from '../mock/format.js'
import { useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  tabs: { t: [5,0] },
  rows: { t: [2,3,1,3,4] },
}

export default function Orders() {
  const v = useFrameState(initial)
  const db = useData()
  const inTab = (tab) => v.t_w0 || !!v[`t_w${tab}`]
  const orders = db.orders.map((o) => ({ ...o, ...orderState(db, o) }))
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
                <div><h1>سفارش‌ها</h1><p className="m">{`${digits(db.totals.orders + orders.filter((o) => o.tab !== 4).length)} سفارش در جریان`}</p></div>
                <div className="f wr"><Link className="b" to="/quotes">پیش‌فاکتورها</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/leads">قیف فروش</Link>
                <Link to="/customers">مشتریان</Link>
                <Link to="/quotes">پیش‌فاکتورها</Link>
                <Link to="/orders" aria-current="page">سفارش‌ها</Link>
                <Link to="/contracts">قراردادها</Link>
                <Link to="/campaigns">کمپین‌ها</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">منتظر پرداخت</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۲
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">تخصیص کالا</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۳
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">در حال نصب</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۳
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">دیرتر از قول</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۱
                  </span>
                  <span className="m s" />
                </div>
              </section>
              <section className="c" style={{ overflow: 'hidden' }}>
                <div className="sb wr" style={{ padding: '14px 20px' }}>
                  <div className="sgm" role="group">
                    <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                    <button onClick={v.t_1} aria-pressed={v.t_a1}>پرداخت</button>
                    <button onClick={v.t_2} aria-pressed={v.t_a2}>تخصیص</button>
                    <button onClick={v.t_3} aria-pressed={v.t_a3}>نصب</button>
                    <button onClick={v.t_4} aria-pressed={v.t_a4}>تحویل شد</button>
                  </div>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="t" style={{ minWidth: '1000px' }}>
                    <thead>
                      <tr>
                        <th scope="col">شماره</th>
                        <th scope="col">مشتری</th>
                        <th scope="col">خودرو</th>
                        <th scope="col">پرداخت</th>
                        <th scope="col">کالا</th>
                        <th scope="col">نصب</th>
                        <th scope="col">قول تحویل</th>
                        <th scope="col">وضعیت</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.filter((o) => inTab(o.tab)).map((o) => (
                        <tr key={o.id}>
                          <th scope="row"><Num kind="orders" record={o} /></th>
                          <td>{customerName(db, o.customerId)}</td>
                          <td>{digits(o.qty)}</td>
                          <td><Chip tone={o.payTone}>{o.payLabel}</Chip></td>
                          <td><Maybe tone={o.goodsTone}>{o.goodsLabel}</Maybe></td>
                          <td>{o.installLabel}</td>
                          <td><Maybe tone={o.promiseTone}>{o.promise}</Maybe></td>
                          <td><Chip tone={o.statusTone}>{o.status}</Chip></td>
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
