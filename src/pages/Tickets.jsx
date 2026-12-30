import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { Chip, Maybe, Num, PlateCell } from '../components/cells.jsx'
import { isNew, lastReply, listed, ticketDue, ticketFrom, ticketState } from '../lib/records.js'
import { digits } from '../mock/format.js'
import { useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { t: [5,0] },
  rows: { t: [1,2,1,3,4] },
}

export default function Tickets() {
  const v = useFrameState(initial)
  const db = useData()
  const inTab = (tab) => v.t_w0 || !!v[`t_w${tab}`]
  const tickets = listed(db.tickets)
  const open = tickets.filter((t) => !t.closed)
  const unanswered = open.filter((t) => isNew(t) && !lastReply(t)).length
  const count = (tab) => tickets.filter((t) => t.tab === tab).length
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="tickets" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>تیکت‌ها</h1><p className="m">{`${digits(db.totals.tickets + open.length)} تیکت باز، میانگین حل ۹ ساعت`}</p></div>
                <div className="f wr">
                  <Link className="b" to="/knowledge">پایگاه دانش</Link>
                  <Link className="b" to="/call-log">سابقه تماس</Link>
                  <Link className="b bp" to="/new-ticket">تیکت تازه</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/tickets" aria-current="page">تیکت‌ها</Link>
                <Link to="/complaints">شکایت‌ها</Link>
                <Link to="/survey">رضایت</Link>
                <Link to="/outage">وضعیت سرویس</Link>
                <Link to="/help">راهنما</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">بی‌پاسخ</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    {digits(6 + unanswered)}
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">نزدیک به پایان مهلت</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۴
                  </span>
                  <span className="m s">کمتر از ۱ ساعت</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">در انتظار مشتری</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۹
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">رضایت</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۴٫۶
                  </span>
                  <span className="m s">از ۵، ۲۱۲ پاسخ</span>
                </div>
              </section>
              <section className="c" style={{ overflow: 'hidden' }}>
                <div style={{ padding: '14px 20px' }}>
                  <div className="sgm" role="group">
                    <button onClick={v.t_0} aria-pressed={v.t_a0}>{`همه ${digits(db.totals.tickets + tickets.length)}`}</button>
                    <button onClick={v.t_1} aria-pressed={v.t_a1}>{`قطع ارتباط ${digits(16 + count(1))}`}</button>
                    <button onClick={v.t_2} aria-pressed={v.t_a2}>{`پرداخت ${digits(8 + count(2))}`}</button>
                    <button onClick={v.t_3} aria-pressed={v.t_a3}>مالکیت ۵</button>
                    <button onClick={v.t_4} aria-pressed={v.t_a4}>{`نصب ${digits(14 + count(4))}`}</button>
                  </div>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="t" style={{ minWidth: '960px' }}>
                    <thead>
                      <tr>
                        <th scope="col">شماره</th>
                        <th scope="col">موضوع</th>
                        <th scope="col">مشتری</th>
                        <th scope="col">خودرو</th>
                        <th scope="col">مهلت پاسخ</th>
                        <th scope="col">مسئول</th>
                        <th scope="col">وضعیت</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tickets.filter((t) => inTab(t.tab)).map((t) => {
                        const due = ticketDue(t)
                        const state = ticketState(t)
                        return (
                          <tr key={t.id}>
                            <th scope="row"><Num kind="tickets" record={t} always /></th>
                            <td>{t.subject}</td>
                            <td>{ticketFrom(db, t)}</td>
                            <td><PlateCell plate={t.plate} /></td>
                            <td><Maybe tone={due.late && 'x'}>{due.text}</Maybe></td>
                            <td>{t.owner}</td>
                            <td><Chip tone={state.statusTone}>{state.status}</Chip></td>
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
