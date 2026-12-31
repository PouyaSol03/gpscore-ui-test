import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { DownloadSimple } from '@phosphor-icons/react'
import logo from '../../assets/exir-logo.png'
import { quoteState } from '../../lib/records.js'
import { toast } from '../../mock/feedback.js'
import { date, day, digits, number, plateText } from '../../mock/format.js'
import { act, useData } from '../../mock/store.js'
import { DAY, millions, renewals, today, useNow } from '../data.js'
import Plate from '../Plate.jsx'
import Shell from '../Shell.jsx'
import { Btn, saveCsv, Tape } from '../ui.jsx'

// Same prices as PRICES in server/actions.js; the quote itself is worked out there.
const [SUBSCRIPTION, SIM] = [480000, 180000]
const total = (n) => Math.round(n * (SUBSCRIPTION + SIM) * 1.1)
const VIEWS = [[7, 'تا ۷ روز'], [14, 'تا ۱۴ روز'], [30, 'تا ۳۰ روز'], [Infinity, 'همه اشتراک‌ها']]

export default function Renewals() {
  const db = useData()
  const now = useNow()
  const go = useNavigate()
  const [params] = useSearchParams()
  const all = renewals(db, now)
  const asked = all.find((r) => r.key === params.get('pick'))
  const [until, setUntil] = useState(asked ? VIEWS.find(([n]) => asked.days <= n)[0] : 30)
  const [picked, setPicked] = useState(() => (asked && !asked.quote ? [asked.key] : []))
  const rows = all.filter((r) => r.days <= until)
  const chosen = all.filter((r) => picked.includes(r.key) && !r.quote)
  const customer = chosen[0]?.customer
  const n = chosen.reduce((sum, r) => sum + r.count, 0)
  const perDay = Array.from({ length: 30 }, (_, i) => all.filter((r) => Math.max(1, r.days) === i + 1).reduce((sum, r) => sum + r.count, 0))
  const most = Math.max(1, ...perDay)
  const upTo = (a, b) => perDay.slice(a, b).reduce((x, y) => x + y, 0)
  const status = (r) => (r.quote ? quoteState(r.quote).status : 'پیگیری نشده')
  const toggle = (r) => {
    if (picked.includes(r.key)) return setPicked(picked.filter((x) => x !== r.key))
    // one quote goes to one customer
    setPicked(customer && customer.id !== r.customerId ? [r.key] : [...picked, r.key])
  }
  const issue = async () => {
    const quote = await act('addQuote', { customerId: customer.id, qty: n, renew: chosen.filter((r) => r.vehicle).map((r) => r.vehicle.id), owner: 'سمیرا کاظمی' })
    if (!quote) return
    setPicked([])
    toast(`پیش‌فاکتور ${digits(quote.id)} صادر شد`, { label: 'باز کردن', run: () => go(`/new/sales?id=q:${quote.id}`) })
  }
  const end = (r) => new Date(Math.max(now, now + r.days * DAY) + 365 * DAY)
  const renewedToday = db.quotes.filter((q) => q.renewed && q.approvedAt && today(q.approvedAt, now))
  const line = (a, b) => <div className="sb" style={{ height: 32 }}><span>{a}</span><span>{b}</span></div>

  return (
    <Shell
      title="اشتراک و تمدید" sub={`${digits(upTo(0, 30))} خودرو تا ۳۰ روز آینده`}
      commands={VIEWS.map(([days, name]) => <Btn key={name} aria-pressed={until === days} className={until === days ? 'l b' : ''} onClick={() => setUntil(days)}>{name}</Btn>)}
      side={<Btn icon={DownloadSimple} kind="o" onClick={() => saveCsv('تمدید اشتراک', ['پلاک', 'مشتری', 'خودرو', 'روز مانده', 'وضعیت', 'نماینده'], rows.map((r) => [r.plate ? plateText(r.plate) : '', r.customer?.name, r.count, r.days, status(r), r.customer?.reseller]))}>خروجی اکسل</Btn>}
      tape={<Tape now={now} cap="تمدید امروز" value={renewedToday.length ? `${digits(renewedToday.reduce((x, q) => x + q.qty, 0))} خودرو` : 'هنوز ثبت نشده'} events={db.quotes.filter((q) => q.renew && q.createdAt && today(q.createdAt, now)).map((q) => [q.createdAt, '#6BA0FF', `پیش‌فاکتور ${digits(q.id)}`])} />}
    >
      <div className="pane grow edge">
        <section className="scroll" style={{ borderBottom: '1px solid #CDD1D0', flex: 'none' }}><div style={{ padding: '6px 20px 2px' }}>
          <div style={{ display: 'flex', gap: 16 }}>{[[0, 7, 'تا ۷ روز'], [7, 14, 'تا ۱۴ روز'], [14, 30, 'تا ۳۰ روز']].map(([a, b, t]) => <div key={t} className="nw" style={{ flex: b - a }}><span className="b" style={{ fontSize: 20, lineHeight: '28px' }}>{digits(upTo(a, b))}</span> <span className="m">{t}{upTo(a, b) > 0 && `، ${millions(total(upTo(a, b)))} میلیون تومان`}</span></div>)}</div>
          <div role="img" aria-label="شمار اشتراک‌هایی که هر روز تمام می‌شود" style={{ display: 'flex', gap: 3, height: 'calc(var(--lane) + 34px)', marginTop: 2 }}>{perDay.map((v, i) => (
            <div key={i} title={`${day(now + (i + 1) * DAY)}، ${digits(v)} خودرو`} style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '100%', marginInlineStart: i === 7 || i === 14 ? 16 : undefined }}>
              <div style={{ textAlign: 'center', fontSize: 11, lineHeight: '16px' }}>{v ? digits(v) : ''}</div><div style={{ height: v ? `max(4px, calc((var(--lane) - 6px) * ${v / most}))` : 2, background: !v ? '#E1E4E3' : i < 7 ? '#1F5FD0' : i < 14 ? '#8FB1EC' : '#9AA2A5' }} /><div className="m" style={{ textAlign: 'center', fontSize: 11, lineHeight: '20px' }}>{day(now + (i + 1) * DAY).split(' ')[0]}</div>
            </div>
          ))}</div>
        </div></section>
        <div className="hd"><h2>{VIEWS.find(([d]) => d === until)[1]}</h2><span className="m">{digits(rows.length)} ردیف، {digits(rows.reduce((x, r) => x + r.count, 0))} خودرو</span></div>
        <div className="scroll over"><table>
          <thead><tr>{[['انتخاب', 5], ['خودرو', 18], ['مشتری', 21], ['پایان اشتراک', 20], ['آخرین پیگیری', 21], ['نماینده', 15]].map(([t, w], i) => <th scope="col" key={t} style={{ width: `${w}%` }}>{i ? t : <span style={{ position: 'absolute', clipPath: 'inset(50%)' }}>{t}</span>}</th>)}</tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.key} className={picked.includes(r.key) && !r.quote ? 'on' : undefined}>
              <td><input type="checkbox" className="pick0" aria-label={`انتخاب ${r.customer?.name}`} disabled={!!r.quote} checked={picked.includes(r.key) && !r.quote} onChange={() => toggle(r)} /></td>
              <td>{r.vehicle ? <Link to={`/new/vehicle?id=${r.vehicle.id}`}><Plate serial={r.plate} width={100} /></Link> : `${digits(r.count)} خودرو، کل ناوگان`}</td>
              <th scope="row"><Link to={`/customer?id=${r.customerId}`}>{r.customer?.name}</Link></th>
              <td>{day(now + r.days * DAY)}، <span className={r.days <= 3 ? 'r b' : r.days <= 7 ? 'a b' : 'm'}>{r.days <= 0 ? 'تمام شده' : `${digits(r.days)} روز`}</span></td>
              <td>{r.quote ? <Link className="l" to={`/new/sales?id=${db.orders.some((o) => o.quoteId === r.quote.id) ? `o:${db.orders.find((o) => o.quoteId === r.quote.id).id}` : `q:${r.quote.id}`}`}>پیش‌فاکتور، {status(r)}</Link> : <span className={r.days <= 3 ? 'r b' : 'm'}>پیگیری نشده</span>}</td>
              <td className="m">{r.customer?.reseller}</td>
            </tr>
          ))}</tbody>
        </table>{!rows.length && <p className="none">در این بازه اشتراکی تمام نمی‌شود.</p>}</div>
      </div>
      <aside className="end" style={{ width: 372, background: '#DCDFDE', padding: 'var(--gap) 20px', overflowY: 'auto' }}>
        <article style={{ background: '#fff', padding: '20px 24px', boxShadow: '0 1px 2px #1B1D1F1F,0 6px 16px #1B1D1F14', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
          <div className="sb" style={{ alignItems: 'flex-start' }}><div><h2 style={{ fontSize: 18, lineHeight: '26px', fontWeight: 600 }}>پیش‌فاکتور تمدید</h2><div className="m">{customer ? `${customer.name}، ` : ''}{date(now)}</div></div><img src={logo} alt="اکسیر ارتباط" style={{ width: 84, height: 30 }} /></div>
          {chosen.length ? <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, margin: '16px 0' }}>{chosen.map((r) => <div key={r.key} className="sb">{r.vehicle ? <Plate serial={r.plate} width={112} /> : <span className="b">کل ناوگان</span>}<span className="m">{r.vehicle?.name ?? `${digits(r.count)} خودرو`}، تا {date(end(r).getTime())}</span></div>)}</div>
            <div style={{ borderTop: '1px solid #E1E4E3', paddingTop: 8 }}>{line(`اشتراک یک‌ساله، ${digits(n)} خودرو`, number(n * SUBSCRIPTION))}{line('بسته سیم‌کارت یک‌ساله', number(n * SIM))}{line('مالیات ارزش افزوده، ۱۰٪', number(total(n) - n * (SUBSCRIPTION + SIM)))}</div>
            <div className="sb" style={{ borderTop: '2px solid #1B1D1F', paddingTop: 12, marginTop: 8 }}><span className="b">قابل پرداخت</span><span><span style={{ fontSize: 26, lineHeight: '36px', fontWeight: 600 }}>{number(total(n))}</span> <span className="m">تومان</span></span></div>
          </> : <p className="m" style={{ marginTop: 24 }}>از فهرست، خودروهای یک مشتری را انتخاب کنید تا مبلغ تمدید همین‌جا حساب شود.</p>}
          <div style={{ flex: 1, minHeight: 12 }} />
          <p className="m" style={{ fontSize: 12, marginBottom: 12 }}>اشتراک پس از تأیید مشتری و پرداخت، یک سال از پایان فعلی تمدید می‌شود.</p>
          <Btn kind="p" style={{ height: 40 }} disabled={!chosen.length} onClick={issue}>صدور پیش‌فاکتور</Btn>
        </article>
      </aside>
    </Shell>
  )
}
