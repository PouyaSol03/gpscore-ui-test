import { Link } from 'react-router-dom'
import { Chip, Num, PlateCell, To } from '../components/cells.jsx'
import NewQuoteButton from '../components/NewQuoteButton.jsx'
import { contractState, customerSummary, deviceOf, driverOf, invoiceState, isNew, linkTo, orderState, quoteState, ticketState, vehicleState } from '../lib/records.js'
import useFrameState from '../lib/useFrameState.js'
import { date, day, digits, maskPhone, number } from '../mock/format.js'
import { run, useData } from '../mock/store.js'
import { Card, Columns, Facts, FormButton, List, RemoveButton, Shell, Stat } from './parts.jsx'

export default function CustomerRecord({ record: c }) {
  const v = useFrameState({ tabs: { t: [6, 0] } })
  const db = useData()
  const mine = (kind) => db[kind].filter((r) => r.customerId === c.id)
  const { vehicles, fleet, openTickets, renewal, debt } = customerSummary(db, c)
  const invoices = mine('invoices')
  const paid = invoices.filter((i) => i.paid).reduce((sum, i) => sum + i.amount, 0)
  const status = (s) => <Chip tone={s.statusTone}>{s.status}</Chip>
  const mobile = isNew(c) ? digits(c.mobile) : maskPhone(c.mobile ?? '')
  const consent = (label, on) => (
    <div className="li"><span className="x1"><span>{label}</span></span><Chip tone={on ? 'v' : ''}>{on ? 'پذیرفته' : 'بسته'}</Chip></div>
  )
  return (
    <Shell
      active="crm" current="/customers" title={c.name}
      sub={[c.type, c.city, isNew(c) && `مشتری از ${date(c.createdAt)}`].filter(Boolean).join('، ')}
      actions={<>
        {isNew(c) && <RemoveButton kind="customers" record={c} />}
        {isNew(c) && (
          <FormButton
            label="ویرایش" title="ویرایش مشتری" submit="ذخیره" onSubmit={(patch) => run('edit', { kind: 'customers', id: c.id, patch })}
            fields={[
              { name: 'name', label: 'نام', value: c.name }, { name: 'mobile', label: 'موبایل', value: c.mobile, ltr: true },
              { name: 'contact', label: 'مسئول تماس', value: c.contact }, { name: 'address', label: 'نشانی', value: c.address },
              { name: 'reseller', label: 'نماینده', value: c.reseller, options: ['تهران مرکز', ...db.resellers.map((r) => r.name)].map((x) => [x, x]) },
            ]}
          />
        )}
        <Link className="b" to={`/new-ticket?customer=${c.id}`}>ثبت تیکت</Link>
        <NewQuoteButton customerId={c.id} />
      </>}
    >
      <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
        <Stat label="خودرو" value={digits(fleet)} note={renewal !== '—' ? `نزدیک‌ترین تمدید: ${renewal}` : ''} />
        <Stat label="مانده حساب" value={debt} note="تومان" />
        <Stat label="پرداختی" value={number(paid)} note="تومان" />
        <Stat label="تیکت باز" value={digits(openTickets.length)} />
      </section>
      <Columns
        main={
          <section className="c" style={{ overflow: 'hidden' }}>
            <div className="sb wr" style={{ padding: '14px 20px' }}>
              <div className="sgm" role="group">
                {['خودروها', 'فروش', 'قراردادها', 'مالی', 'تیکت‌ها'].map((label, i) => <button key={label} onClick={v[`t_${i}`]} aria-pressed={v[`t_a${i}`]}>{label}</button>)}
              </div>
              <Link className="b" to={`/new-vehicle?customer=${c.id}`}>خودروی تازه</Link>
            </div>
            {v.t_w0 && (
              <List of={vehicles} empty="هنوز خودرویی برای این مشتری ثبت نشده است." head={['خودرو', 'مدل', 'دستگاه', 'راننده', 'وضعیت']} row={(x) => (
                <tr key={x.id}><th scope="row"><Link to={linkTo('vehicles', x.id)} style={{ textDecoration: 'none' }}><PlateCell plate={x.plate} /></Link></th><td>{x.name}</td><td>{x.deviceModel ?? deviceOf(db, x)?.name ?? '—'}</td><td>{driverOf(db, x)}</td><td>{status(vehicleState(db, x))}</td></tr>
              )} />
            )}
            {v.t_w1 && (
              <List of={[...mine('quotes').map((r) => ['quotes', r]), ...mine('orders').map((r) => ['orders', r])]} empty="پیش‌فاکتور یا سفارشی ندارد." head={['سند', 'خودرو', 'مبلغ، تومان', 'وضعیت']} row={([kind, r]) => (
                <tr key={r.id + kind}><th scope="row">{kind === 'quotes' ? 'پیش‌فاکتور ' : 'سفارش '}<Num kind={kind} record={r} always /></th><td>{digits(r.qty)}</td><td>{number(r.amount)}</td><td>{status(kind === 'quotes' ? quoteState(r) : orderState(db, r))}</td></tr>
              )} />
            )}
            {v.t_w2 && (
              <List of={mine('contracts')} empty="قراردادی ندارد." head={['قرارداد', 'شروع', 'پایان', 'وضعیت']} row={(r) => {
                const s = contractState(r)
                return <tr key={r.id}><th scope="row"><Num kind="contracts" record={r} always /></th><td>{s.start}</td><td>{s.end}</td><td>{status(s)}</td></tr>
              }} />
            )}
            {v.t_w3 && (
              <List of={invoices} empty="سند مالی ندارد." head={['فاکتور', 'تاریخ', 'مبلغ، تومان', 'وضعیت']} row={(r) => (
                <tr key={r.id}><th scope="row"><Num kind="invoices" record={r} always /></th><td>{r.day ?? day(r.createdAt)}</td><td>{number(r.amount)}</td><td>{status(invoiceState(r))}</td></tr>
              )} />
            )}
            {v.t_w4 && (
              <List of={mine('tickets')} empty="تیکتی ندارد." head={['شماره', 'موضوع', 'مسئول', 'وضعیت']} row={(r) => (
                <tr key={r.id}><th scope="row"><Num kind="tickets" record={r} always /></th><td>{r.subject}</td><td>{r.owner}</td><td>{status(ticketState(r))}</td></tr>
              )} />
            )}
          </section>
        }
        aside={<>
          <Card title="مسئولان">
            <div className="li"><span className="x1"><span>{c.contact || c.name}</span><span className="m s" style={{ display: 'block' }}><bdi dir="ltr">{mobile || '—'}</bdi></span></span><Chip>اصلی</Chip></div>
          </Card>
          <Card title="مشخصات">
            <Facts rows={[[c.type === 'شرکت' ? 'شناسه ملی' : 'کد ملی', c.nationalId], ['کد اقتصادی', c.economicCode], ['شماره ثبت', c.registration], ['استان و شهر', [c.province, c.city].filter(Boolean).join('، ')], ['کد پستی', c.postcode], ['نشانی', c.address], ['نماینده', c.reseller]]} />
          </Card>
          {isNew(c) && (
            <Card title="رضایت و دسترسی">
              {consent('پردازش داده مکانی', c.consent !== false)}
              {consent('پیامک خدماتی', c.serviceSms)}
              {consent('پیامک تبلیغاتی', c.promoSms)}
            </Card>
          )}
          {db.leads.filter((l) => l.customerId === c.id).map((l) => <Card key={l.id} title="سرنخ"><To to={linkTo('leads', l.id)}>{l.name}</To></Card>)}
        </>}
      />
    </Shell>
  )
}
