import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { Chip, To } from '../components/cells.jsx'
import { customerName, linkTo, paymentState } from '../lib/records.js'
import { dayTime, number } from '../mock/format.js'
import { act, useData } from '../mock/store.js'
import { useState } from 'react'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { t: [4,0] },
  rows: { t: [2,1,0,0,3] },
}

export default function Payments() {
  const v = useFrameState(initial)
  const db = useData()
  const inTab = (tab) => v.t_w0 || !!v[`t_w${tab}`]
  const waiting = db.payments.find((p) => p.state === 'waiting')
  const [settled, setSettled] = useState()
  const shown = db.payments.find((p) => p.id === settled) ?? waiting
  const settle = async (accept) => { if (await act('settlePayment', { id: shown.id, accept }, accept ? undefined : 'واریز رد شد') && accept) setSettled(shown.id) }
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
                <div><h1>پرداخت‌ها</h1><p className="m">واریز بانکی و استرداد با تأیید مالی انجام می‌شود</p></div>
                <div className="f wr"><Link className="b" to="/refund">استرداد</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/invoices">فاکتورها</Link>
                <Link to="/payments" aria-current="page">پرداخت‌ها</Link>
                <Link to="/credit">اعتبار</Link>
                <Link to="/tax-settings">مالیات</Link>
                <Link to="/settle">کمیسیون و تسویه</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden' }}>
                    <div style={{ padding: '14px 20px' }}>
                      <div className="sgm" role="group">
                        <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                        <button onClick={v.t_1} aria-pressed={v.t_a1}>منتظر تأیید</button>
                        <button onClick={v.t_2} aria-pressed={v.t_a2}>نامشخص</button>
                        <button onClick={v.t_3} aria-pressed={v.t_a3}>استرداد</button>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '760px' }}>
                        <thead>
                          <tr>
                            <th scope="col">زمان</th>
                            <th scope="col">از</th>
                            <th scope="col">بابت</th>
                            <th scope="col">روش</th>
                            <th scope="col">مبلغ</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          {db.payments.map((x) => ({ ...x, ...paymentState(x) })).filter((x) => inTab(x.tab)).map((x) => {
                            const link = x.link || (x.invoiceId ? linkTo('invoices', x.invoiceId) : x.orderId && linkTo('orders', x.orderId))
                            return (
                              <tr key={x.id}>
                                <th scope="row">{x.when ?? dayTime(x.createdAt)}</th>
                                <td>{customerName(db, x.customerId)}</td>
                                <td>{link ? <To to={link}>{x.about}</To> : x.about}</td>
                                <td>{x.method}</td>
                                <td>{number(x.amount)}</td>
                                <td><Chip tone={x.statusTone}>{x.status}</Chip></td>
                              </tr>
                            )
                          })}
                    </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 340px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تأیید واریز</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>پرداخت‌کننده</dt>
                        <dd>{shown ? customerName(db, shown.customerId) : '—'}</dd>
                        <dt>مبلغ</dt>
                        <dd>{shown ? `${number(shown.amount)} تومان` : '—'}</dd>
                        <dt>شناسه</dt>
                        <dd><span className="id">{shown?.id === 'p2' ? '88231' : shown?.id ?? '—'}</span></dd>
                        <dt>رسید</dt>
                        <dd><button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="done">دیدن تصویر</button></dd>
                      </dl>
                      <div className="stk" style={{ marginTop: '16px' }}>
                        {shown?.state === 'waiting' && (
                          <><button className="b bp" onClick={() => settle(true)}>تأیید و ثبت</button><button className="b" style={{ color: 'var(--danger)' }} onClick={() => settle(false)}>رد با دلیل</button></>
                        )}
                        {!shown && <p className="m">واریزی منتظر تأیید نیست.</p>}
                        {shown?.state === 'accepted' && (
                          <p className="nt v">تأیید شد. سفارش باز شد.</p>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مانده مشتریان</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li"><span className="x1"><span>پخش مهرآوران</span></span>۲٬۰۹۸٬۸۰۰</div>
                        <div className="li">
                          <span className="x1"><span>اجاره خودرو پارسیان</span></span>
                          <span className="g x">۱٬۱۰۰٬۰۰۰</span>
                        </div>
                        <div className="li"><span className="x1"><span>علیرضا صادقی</span></span><span className="g x">۵۲۸٬۰۰۰</span></div>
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
