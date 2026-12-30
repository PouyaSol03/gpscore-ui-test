// Live views of quotes, orders, contracts, invoices and install jobs: the chain a sale goes through.
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Chip, Num, To } from '../components/cells.jsx'
import { contractState, customerName, find, freeVehicles, invoiceState, isNew, linkTo, orderState, quoteState } from '../lib/records.js'
import { date, dayTime, digits, number, plateText } from '../mock/format.js'
import { act, run, useData } from '../mock/store.js'
import { Card, Columns, Facts, FormButton, Lines, List, RemoveButton, Shell } from './parts.jsx'

export const INSTALLERS = ['رضا مرادی', 'کیان فرهادی', 'مهسا نوری']
const Customer = ({ id }) => <To to={linkTo('customers', id)}>{customerName(useData(), id)}</To>

export function QuoteRecord({ record: q }) {
  const db = useData()
  const navigate = useNavigate()
  const state = quoteState(q)
  const order = db.orders.find((o) => o.quoteId === q.id)
  const contract = db.contracts.find((c) => c.quoteId === q.id)
  const makeOrder = async () => {
    const made = await act('addOrder', { quoteId: q.id })
    if (made) navigate(linkTo('orders', made.id))
  }
  return (
    <Shell
      active="crm" current="/quotes" title={`پیش‌فاکتور ${digits(q.id)}`} sub={`${customerName(db, q.customerId)}، اعتبار تا ${q.validTo ?? date(q.validUntil)}`}
      actions={<>{isNew(q) && !order && !contract && <RemoveButton kind="quotes" record={q} name={`پیش‌فاکتور ${digits(q.id)}`} />}<button className="b" data-mock="print">چاپ</button></>}
    >
      <Columns
        main={<Card title="اقلام" flush><Lines doc={q} /></Card>}
        aside={<>
          <Card title="خلاصه"><Facts rows={[['مشتری', <Customer id={q.customerId} />], ['خودرو', digits(q.qty)], ['کارشناس', q.owner], ['وضعیت', <Chip tone={state.statusTone}>{state.status}</Chip>]]} /></Card>
          {isNew(q) && (
            <Card title="تأیید مشتری">
              <div className="stk">
                {!q.approved && <button className="b bp" onClick={() => act('approveQuote', { id: q.id })}>ثبت تأیید مشتری</button>}
                {q.approved && <p className="nt v">{`تأیید شد، ${dayTime(q.approvedAt)}`}</p>}
                {q.approved && (order ? <Link className="b bp" to={linkTo('orders', order.id)}>دیدن سفارش</Link> : <button className="b bp" onClick={makeOrder}>ساخت سفارش</button>)}
                {q.approved && (contract ? <Link className="b" to={linkTo('contracts', contract.id)}>دیدن قرارداد</Link> : <Link className="b" to={`/new-contract?quote=${q.id}`}>ساخت قرارداد</Link>)}
              </div>
            </Card>
          )}
        </>}
      />
    </Shell>
  )
}

export function OrderRecord({ record: o }) {
  const db = useData()
  const state = orderState(db, o)
  const payment = db.payments.find((p) => p.orderId === o.id)
  const devices = db.devices.filter((d) => d.orderId === o.id)
  const installs = db.installs.filter((i) => i.orderId === o.id)
  const waiting = devices.filter((d) => !d.vehicleId).length
  const live = isNew(o)
  return (
    <Shell
      active="crm" current="/orders" title={`سفارش ${digits(o.id)}`} sub={`${customerName(db, o.customerId)}، ${digits(o.qty)} دستگاه ${o.model ?? ''}`}
      actions={live && !o.paid && <RemoveButton kind="orders" record={o} name={`سفارش ${digits(o.id)}`} />}
    >
      <Columns
        main={<>
          {live && (
            <Card title="پرداخت">
              {payment?.state === 'waiting' && (
                <div className="sb wr">
                  <span>{`واریز بانکی ${number(payment.amount)} تومان`}</span>
                  <button className="b bp" onClick={() => act('settlePayment', { id: payment.id, accept: true })}>تأیید پرداخت</button>
                </div>
              )}
              {payment?.state === 'rejected' && <p className="nt x">واریز رد شد.</p>}
              {o.paid && <p className="nt v">{o.model ? 'پرداخت تأیید شد. تخصیص کالا باز است.' : 'پرداخت تأیید شد.'}</p>}
            </Card>
          )}
          {o.model !== '' && <Card
            title="تخصیص از انبار" flush
            action={live && o.paid && devices.length < o.qty && <button className="b" onClick={() => act('allocateOrder', { id: o.id }, 'دستگاه‌های آزاد رزرو شد')}>رزرو دستگاه آزاد</button>}
          >
            <List of={devices} empty={o.paid ? 'هنوز دستگاهی رزرو نشده است.' : 'پس از تأیید پرداخت باز می‌شود.'} head={['دستگاه', 'IMEI', 'مدل', 'وضعیت']} row={(d) => (
              <tr key={d.id}><th scope="row"><To to={linkTo('devices', d.id)}>{d.name}</To></th><td><span className="id">{d.imei}</span></td><td>{d.model}</td><td><Chip tone={d.vehicleId ? 'v' : 'u'}>{d.vehicleId ? 'نصب شد' : 'رزرو شد'}</Chip></td></tr>
            )} />
          </Card>}
          {o.model !== '' && <Card
            title="نصب" flush
            action={waiting > 0 && !installs.some((i) => !i.done) && (
              <FormButton label="زمان‌بندی نصب" title="زمان‌بندی نصب" submit="ثبت نوبت" onSubmit={(values) => run('scheduleInstall', { orderId: o.id, ...values })}
                fields={[{ name: 'installer', label: 'نصاب', options: INSTALLERS.map((x) => [x, x]) }, { name: 'day', label: 'روز', value: date(Date.now() + 864e5) }, { name: 'time', label: 'ساعت', value: '۰۹:۰۰' }]} />
            )}
          >
            <List of={installs} empty="نوبت نصب ندارد." head={['مأموریت', 'نصاب', 'زمان', 'وضعیت']} row={(i) => (
              <tr key={i.id}><th scope="row"><Num kind="installs" record={i} /></th><td>{i.installer}</td><td>{`${i.day}، ${i.time}`}</td><td><Chip tone={i.done ? 'v' : 'u'}>{i.done ? 'انجام شد' : 'زمان‌بندی شد'}</Chip></td></tr>
            )} />
          </Card>}
        </>}
        aside={
          <Card title="خلاصه سفارش">
            <Facts rows={[['مشتری', <Customer id={o.customerId} />], ['مبلغ', `${number(o.amount)} تومان`], ['وضعیت', <Chip tone={state.statusTone}>{state.status}</Chip>], ['قول تحویل', state.promise], ['پیش‌فاکتور', o.quoteId && <To to={linkTo('quotes', o.quoteId)}>{digits(o.quoteId)}</To>], ['فاکتور', o.invoiceId && <To to={linkTo('invoices', o.invoiceId)}>{digits(o.invoiceId)}</To>]]} />
          </Card>
        }
      />
    </Shell>
  )
}

export function ContractRecord({ record: c }) {
  const db = useData()
  const state = contractState(c)
  return (
    <Shell
      active="crm" current="/contracts" title={`قرارداد ${digits(c.id)}`} sub={`${c.partner ?? customerName(db, c.customerId)}، ${c.kind}`}
      actions={isNew(c) && !c.signed && <RemoveButton kind="contracts" record={c} name={`قرارداد ${digits(c.id)}`} />}
    >
      <Columns
        main={<Card title="شرایط"><Facts rows={c.terms ?? [['نوع', c.kind]]} /></Card>}
        aside={<>
          <Card title="خلاصه"><Facts rows={[['مشتری', c.customerId && <Customer id={c.customerId} />], ['خودرو', digits(c.qty)], ['مبلغ سالانه', `${number(c.amount)} تومان`], ['شروع', state.start], ['پایان', state.end], ['وضعیت', <Chip tone={state.statusTone}>{state.status}</Chip>], ['پیش‌فاکتور', c.quoteId && <To to={linkTo('quotes', c.quoteId)}>{digits(c.quoteId)}</To>]]} /></Card>
          {isNew(c) && !c.signed && (
            <Card title="امضا">
              <FormButton label="ثبت امضا" className="b bp" title="ثبت امضا" submit="ثبت" fields={[{ name: 'code', label: 'کد مشتری', ltr: true }]}
                onSubmit={({ code }) => { if (!code.trim()) throw new Error('کد مشتری را بنویسید'); return run('signContract', { id: c.id }) }} />
            </Card>
          )}
        </>}
      />
    </Shell>
  )
}

export function InvoiceRecord({ record: i }) {
  const db = useData()
  const state = invoiceState(i)
  const payment = db.payments.find((p) => p.invoiceId === i.id)
  return (
    <Shell
      active="fin" current="/invoices" title={`فاکتور ${digits(i.id)}`} sub={`تاریخ ${i.day ?? date(i.createdAt)}، همه مبلغ‌ها به تومان`}
      actions={<button className="b" data-mock="print">چاپ</button>}
    >
      <Columns
        main={<Card title={i.title} flush><Lines doc={i} /></Card>}
        aside={
          <Card title="پرداخت">
            <Facts rows={[['مشتری', <Customer id={i.customerId} />], ['وضعیت', <Chip tone={state.statusTone}>{state.status}</Chip>], ['مهلت', !i.paid && i.dueAt && date(i.dueAt)], ['سفارش', i.orderId && <To to={linkTo('orders', i.orderId)}>{digits(i.orderId)}</To>], ['یادداشت', i.note]]} />
            {!i.paid && (payment?.state === 'waiting'
              ? <p className="nt o" style={{ marginTop: '14px' }}>واریز ثبت شد و <Link to="/payments">منتظر تأیید مالی</Link> است.</p>
              : <button className="b bp" style={{ width: '100%', marginTop: '14px' }} onClick={() => act('payInvoice', { id: i.id }, 'واریز ثبت شد')}>ثبت واریز</button>)}
          </Card>
        }
      />
    </Shell>
  )
}

export function InstallRecord({ record: i }) {
  const db = useData()
  const devices = db.devices.filter((d) => d.orderId === i.orderId && (i.done || !d.vehicleId))
  const vehicles = freeVehicles(db).filter((v) => v.customerId === i.customerId)
  const [chosen, setChosen] = useState({})
  const vehicleFor = (d, n) => chosen[d.id] ?? vehicles[n]?.id ?? ''
  const finish = () => act('finishInstall', { id: i.id, pairs: devices.map((d, n) => ({ deviceId: d.id, vehicleId: vehicleFor(d, n) })).filter((p) => p.vehicleId) }, 'نصب ثبت و اشتراک فعال شد')
  return (
    <Shell active="install" current="/installs" title={`مأموریت ${digits(i.id)}`} sub={`${customerName(db, i.customerId)}، ${i.day}، ${i.time}`}>
      <Columns
        main={
          <Card title="دستگاه و خودرو" flush>
            <List of={devices} empty="دستگاهی رزرو نشده است." head={['دستگاه', 'خودرو']} row={(d, n) => (
              <tr key={d.id}>
                <th scope="row"><To to={linkTo('devices', d.id)}>{d.name}</To></th>
                <td>{i.done
                  ? (find(db.vehicles, d.vehicleId) ? plateText(find(db.vehicles, d.vehicleId).plate) : '—')
                  : <select className="pick" aria-label={`خودروی ${d.name}`} value={vehicleFor(d, n)} onChange={(e) => setChosen({ ...chosen, [d.id]: e.target.value })}><option value="">انتخاب نشده</option>{vehicles.map((v) => <option key={v.id} value={v.id}>{`${plateText(v.plate)}، ${v.name}`}</option>)}</select>}
                </td>
              </tr>
            )} />
          </Card>
        }
        aside={<>
          <Card title="مأموریت"><Facts rows={[['نصاب', i.installer], ['سفارش', <To to={linkTo('orders', i.orderId)}>{digits(i.orderId)}</To>], ['مشتری', <Customer id={i.customerId} />], ['نشانی', find(db.customers, i.customerId)?.address]]} /></Card>
          <Card title="تحویل">
            {i.done
              ? <p className="nt v">{`${digits(i.installed)} دستگاه نصب و فعال شد`}</p>
              : <div className="stk">
                {vehicles.length === 0 && <p className="nt o">این مشتری خودروی بدون دستگاه ندارد.</p>}
                <Link className="b" to={`/new-vehicle?customer=${i.customerId}`}>ثبت خودرو برای مشتری</Link>
                <button className="b bp" onClick={finish}>پایان نصب و فعال‌سازی</button>
              </div>}
          </Card>
        </>}
      />
    </Shell>
  )
}
