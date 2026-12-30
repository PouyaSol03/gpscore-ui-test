import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { Chip, Maybe, Num } from '../components/cells.jsx'
import { customerName, quoteState } from '../lib/records.js'
import { day, digits, number } from '../mock/format.js'
import { useData } from '../mock/store.js'
import NewQuoteButton from '../components/NewQuoteButton.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  tabs: { t: [4,0] },
  rows: { t: [2,1,1,1,3] },
}

export default function Quotes() {
  const v = useFrameState(initial)
  const db = useData()
  const inTab = (tab) => v.t_w0 || !!v[`t_w${tab}`]
  const open = db.quotes.filter((q) => quoteState(q).tab === 1)
  const added = open.filter((q) => q.createdAt)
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
                <div><h1>پیش‌فاکتورها</h1><p className="m">{`${digits(db.totals.quotes + open.length)} پیش‌فاکتور باز، ${number(Math.round(760 + added.reduce((sum, q) => sum + q.amount, 0) / 1e6))} میلیون تومان`}</p></div>
                <div className="f wr"><NewQuoteButton /></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/leads">قیف فروش</Link>
                <Link to="/customers">مشتریان</Link>
                <Link to="/quotes" aria-current="page">پیش‌فاکتورها</Link>
                <Link to="/orders">سفارش‌ها</Link>
                <Link to="/contracts">قراردادها</Link>
                <Link to="/campaigns">کمپین‌ها</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">منتظر پاسخ</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۸
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">تأیید در دی</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۴
                  </span>
                  <span className="m s">۵۲٪</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">پایان اعتبار تا ۳ روز</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۲
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">میانگین تا تأیید</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۴٫۲
                  </span>
                  <span className="m s">روز</span>
                </div>
              </section>
              <section className="c" style={{ overflow: 'hidden' }}>
                <div className="sb wr" style={{ padding: '14px 20px' }}>
                  <div className="sgm" role="group">
                    <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                    <button onClick={v.t_1} aria-pressed={v.t_a1}>باز</button>
                    <button onClick={v.t_2} aria-pressed={v.t_a2}>تأیید شد</button>
                    <button onClick={v.t_3} aria-pressed={v.t_a3}>منقضی</button>
                  </div>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="t" style={{ minWidth: '980px' }}>
                    <thead>
                      <tr>
                        <th scope="col">شماره</th>
                        <th scope="col">مشتری</th>
                        <th scope="col">خودرو</th>
                        <th scope="col">مبلغ، تومان</th>
                        <th scope="col">فرستاده‌شده</th>
                        <th scope="col">اعتبار تا</th>
                        <th scope="col">مسئول</th>
                        <th scope="col">وضعیت</th>
                      </tr>
                    </thead>
                    <tbody>
                      {db.quotes.map((q) => ({ ...q, ...quoteState(q) })).filter((q) => inTab(q.tab)).map((q) => (
                        <tr key={q.id}>
                          <th scope="row"><Num kind="quotes" record={q} /></th>
                          <td>{customerName(db, q.customerId)}</td>
                          <td>{digits(q.qty)}</td>
                          <td>{number(q.amount)}</td>
                          <td>{q.sent ?? day(q.createdAt)}</td>
                          <td><Maybe tone={q.validTone}>{q.validTo ?? day(q.validUntil)}</Maybe></td>
                          <td>{q.owner}</td>
                          <td><Chip tone={q.statusTone}>{q.status}</Chip></td>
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
