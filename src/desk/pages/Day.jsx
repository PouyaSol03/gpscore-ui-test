import { DownloadSimple } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import { customerName, freeDevices, invoiceState, listed, ticketDue, ticketFrom } from '../../lib/records.js'
import { stateOf, useVehicles } from '../../map/live.js'
import { date, digits, number, time } from '../../mock/format.js'
import { useData } from '../../mock/store.js'
import { across, dayLabel, hourOf, latin, millions, queue, renewals, today, useActivity, useNow } from '../data.js'
import Plate from '../Plate.jsx'
import Shell from '../Shell.jsx'
import { Btn, curve, path, saveCsv } from '../ui.jsx'

const H = 280
const SIDE = 132
const TONE = { r: '#B3261E', a: '#8A5300' }

const Lane = ({ title, sub, fill, children }) => (
  <section style={{ display: 'flex', ...(fill ? { flex: '1 1 0', minHeight: 96, overflow: 'hidden' } : { flex: 'none', height: 'var(--lane)' }), borderBottom: '1px solid #D9DCDB' }}>
    <div style={{ width: SIDE, flex: 'none', padding: 'calc(var(--gap) / 2) 20px', borderInlineEnd: '1px solid #D9DCDB' }}><h2 className="b">{title}</h2><div className="m" style={{ fontSize: 12, lineHeight: '18px' }}>{sub}</div></div>
    <div style={{ position: 'relative', flex: 1, minWidth: 0 }}>{children}</div>
  </section>
)
/** Finds each name a free place: one of three lines, before its moment for the earlier ones and after it for the later. */
function placed(list) {
  const taken = []
  return list.map((e, i) => {
    const hour = hourOf(e.t)
    const width = (e.text.length * 6.5 + 28) / 30 // in hours, on the narrowest desktop
    const early = i < list.length / 2 - 0.5
    const spots = [early, !early].flatMap((flip) => [0, 1, 2].map((row) => ({ flip, row, from: flip ? hour - width : hour - 0.17, to: flip ? hour + 0.17 : hour + width })))
    const free = spots.find((s) => s.from >= 0 && s.to <= 24 && !taken.some((t) => t.row === s.row && t.from < s.to && s.from < t.to))
    if (free) taken.push(free)
    return { ...e, hour, ...(free ?? { row: 0, flip: false, bare: true }) }
  })
}
const Events = ({ list, empty }) => (list.length ? placed(list).map((e) => {
  const { hour, flip } = e
  return (
    <Link key={e.key} to={e.to} title={`${time(e.t)}، ${e.text}`} style={{ position: 'absolute', top: 3 + e.row * 20, right: `calc(${across(hour)} - 5px)`, display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 6, fontSize: 12, whiteSpace: 'nowrap', transform: flip ? 'translateX(calc(100% - 10px))' : undefined, color: e.color }}>
      {flip && !e.bare && <span className={e.color ? 'b' : undefined}>{e.text}</span>}
      <span style={{ width: 10, height: 10, flex: 'none', borderRadius: e.color ? 5 : 2, background: e.color ?? '#1B1D1F' }} />
      {!flip && !e.bare && <span className={e.color ? 'b' : undefined}>{e.text}</span>}
    </Link>
  )
}) : <p className="m" style={{ padding: '14px 12px', fontSize: 12 }}>{empty}</p>)
const Bar = ({ name, value, max, first }) => (
  <div className="row" style={{ height: 22 }}><span className="nw" style={{ width: 108, overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</span><span style={{ flex: 1, height: 8, background: '#ECEEED' }}><span style={{ display: 'block', height: 8, width: `${(value / max) * 100}%`, background: first ? '#1F5FD0' : '#8B9397' }} /></span><span className="b" style={{ width: 32, textAlign: 'end' }}>{digits(value)}</span></div>
)

export default function Day() {
  const db = useData()
  const now = useNow()
  const { list } = useVehicles()
  const activity = useActivity()
  const items = queue(db, now)
  const moving = list.filter((v) => stateOf(v) === 'moving').length
  const online = list.filter((v) => v.state === 'online').length
  // both days share one scale
  const both = activity && [...activity.today, ...activity.yesterday]
  const lines = both && curve(both, activity.step, H, 24)
  const line = lines?.slice(0, activity.today.length)
  const before = lines?.slice(activity.today.length).map((p, i) => [2400 - (i / 48) * 2400, p[1]])
  const sameTime = activity?.yesterday[activity.today.length - 1]
  const diff = sameTime === undefined ? 0 : activity.today.at(-1) - sameTime
  const alerts = db.alerts.filter((a) => today(a.at, now)).sort((a, b) => a.at - b.at).map((a) => ({ key: a.id, t: a.at, text: a.title, to: `/new/alert?id=${a.id}`, color: !a.closed && a.level === 'بحرانی' ? TONE.r : undefined }))
  const installs = db.installs.filter((i) => i.day === dayLabel(now))
  const sales = [
    ...db.quotes.map((q) => ({ key: `q${q.id}`, t: q.createdAt, text: `پیش‌فاکتور ${customerName(db, q.customerId)}`, to: `/new/sales?id=q:${q.id}` })),
    ...db.orders.map((o) => ({ key: `o${o.id}`, t: o.createdAt, text: `سفارش ${customerName(db, o.customerId)}`, to: `/new/sales?id=o:${o.id}` })),
    ...db.invoices.map((i) => ({ key: `i${i.id}`, t: i.createdAt, text: `فاکتور ${customerName(db, i.customerId)}`, to: `/invoice?id=${i.id}` })),
  ].filter((e) => e.t && today(e.t, now)).sort((a, b) => a.t - b.t)
  const soon = renewals(db, now).filter((r) => r.days <= 7)
  const money = { paid: 0, open: 0, late: 0 }
  for (const i of db.invoices) money[i.paid ? 'paid' : invoiceState(i).tab === 3 ? 'late' : 'open'] += i.amount
  const total = money.paid + money.open + money.late || 1
  const resellers = [...db.resellers].sort((a, b) => b.vehicles - a.vehicles)
  const tickets = listed(db.tickets).filter((t) => !t.closed)
  const nowRight = `calc(${SIDE}px + (100% - ${SIDE}px) * ${hourOf(now) / 24})`

  return (
    <Shell
      title={`${new Date(now).toLocaleDateString('fa-IR', { weekday: 'long' })} ${date(now)}`} sub={`${number(list.length)} ردیاب، ${number(online)} آنلاین`}
      side={<Btn icon={DownloadSimple} kind="o" onClick={() => saveCsv('نوبت رسیدگی', ['کار', 'مهلت', 'جزئیات', 'پلاک'], items.map((i) => [i.title, `${i.big} ${i.unit}`, i.sub, i.plate]))}>خروجی اکسل</Btn>}
    >
      <aside className="pane side" style={{ width: 316 }}>
        <div className="hd"><h2>نوبت رسیدگی</h2><span className="m">{digits(items.length)} مورد</span></div>
        <ol className="over">
          {items.map((i) => (
            <li key={i.key} style={{ display: 'flex', gap: 12, padding: 'calc(var(--gap) - 6px) 20px', borderBottom: '1px solid #E1E4E3', background: i.hot ? '#FBEDEB' : undefined }}>
              <div style={{ width: 64, flex: 'none' }}><div className={i.tone} style={{ fontSize: 20, lineHeight: '24px', fontWeight: 600 }}>{i.big}</div><div className="m" style={{ fontSize: 12, lineHeight: '16px' }}>{i.unit}</div></div>
              <div className="grow"><div className="sb"><span className="b nw" style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{i.title}</span><Link to={i.to} className="l b nw">{i.act}</Link></div><div className="m" style={{ marginTop: 4, display: 'flex', alignItems: 'center', gap: 8 }}>{i.plate && <Plate serial={i.plate} width={84} />}<span className="nw" title={i.sub} style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{i.sub}</span></div></div>
            </li>
          ))}
          {!items.length && <li className="none">همه کارها رسیدگی شده است.</li>}
        </ol>
      </aside>
      <div className="pane grow">
        <div className="fill"><div style={{ position: 'relative', height: '100%', minHeight: 330 }}>
          <span style={{ position: 'absolute', right: nowRight, left: 0, top: 0, bottom: 0, background: '#F3F4F3' }} />
          <span style={{ position: 'absolute', right: nowRight, top: 0, bottom: 0, width: 2, background: '#1B1D1F' }} />
          <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', height: 32, flex: 'none', borderBottom: '1px solid #CDD1D0' }}>
              <div style={{ width: SIDE, flex: 'none', borderInlineEnd: '1px solid #D9DCDB' }} />
              <div style={{ position: 'relative', flex: 1 }}>
                {Array.from({ length: 12 }, (_, i) => i * 2).filter((h) => h < hourOf(now) - 1.3 || h > hourOf(now) + 1.6).map((h) => <span key={h} className="ltr m" style={{ position: 'absolute', right: across(h), top: 7, fontSize: 12, lineHeight: '18px', marginRight: 6 }}>{digits(String(h).padStart(2, '0'))}</span>)}
                <span style={{ position: 'absolute', right: hourOf(now) > 22 ? undefined : across(hourOf(now)), left: hourOf(now) > 22 ? 0 : undefined, top: 4, background: '#1B1D1F', color: '#fff', fontWeight: 600, fontSize: 12, lineHeight: '24px', padding: '0 8px', borderRadius: '2px 0 0 2px' }}>{time(now)}</span>
              </div>
            </div>
            <Lane title="در حرکت" fill sub={<><span style={{ display: 'block', fontSize: 26, lineHeight: '36px', fontWeight: 600, color: '#1B1D1F' }}>{number(moving)}</span>از {number(online)} خودروی آنلاین{sameTime !== undefined && <><br />{diff ? `${digits(Math.abs(diff))} ${diff > 0 ? 'بیشتر' : 'کمتر'} از دیروز` : 'برابر با دیروز'}<br />همین ساعت</>}</>}>
              {line && (
                <svg viewBox={`0 0 2400 ${H}`} preserveAspectRatio="none" role="img" aria-label="خودروهای در حرکت امروز در برابر دیروز" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                  <path d={`${path(line)}L${line.at(-1)[0]} ${H}L2400 ${H}Z`} fill="#DCE6F8" />
                  <path d={path(before)} fill="none" stroke="#8B9397" strokeWidth="1.5" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
                  <path d={path(line)} fill="none" stroke="#1F5FD0" strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                </svg>
              )}
              {both && <><span className="m" style={{ position: 'absolute', left: 12, top: 8, fontSize: 12 }}>خط‌چین دیروز، بین {digits(Math.min(...both))} و {digits(Math.max(...both))} خودرو</span></>}
            </Lane>
            <Lane title="هشدار" sub={`${digits(db.alerts.filter((a) => !a.closed).length)} هشدار باز`}><Events list={alerts} empty="امروز هشداری ثبت نشده است" /></Lane>
            <Lane title="نصب" sub={`${digits(installs.length)} مأموریت امروز`}>
              {installs.map((i) => {
                const hour = Number(latin(i.time).split(':')[0]) + (Number(latin(i.time).split(':')[1]) || 0) / 60 || 9
                return <Link key={i.id} to={`/new/installs?id=${i.id}`} style={{ position: 'absolute', right: across(hour), width: across(3), minWidth: 116, top: 6, bottom: 6, padding: '4px 10px', overflow: 'hidden', whiteSpace: 'nowrap', borderRadius: 3, fontSize: 12, background: i.done ? '#E6E9E8' : hour <= hourOf(now) ? '#1B1D1F' : '#DCE6F8', color: i.done ? '#474D50' : hour <= hourOf(now) ? '#fff' : '#163F88' }}><span className="b" style={{ display: 'block' }}>{customerName(db, i.customerId)}</span>{i.installer.split(' ')[0]}، {i.done ? 'انجام شد' : i.time}</Link>
              })}
              {!installs.length && <p className="m" style={{ padding: '14px 12px', fontSize: 12 }}>برای امروز نوبتی ثبت نشده است. <Link className="l b" to="/new/installs">باز کردن تقویم</Link></p>}
            </Lane>
            <Lane title="فروش و مالی" sub={`${digits(soon.reduce((n, r) => n + r.count, 0))} اشتراک تا ۷ روز`}><Events list={sales} empty="امروز سند تازه‌ای ثبت نشده است" /></Lane>
          </div>
        </div></div>
        <div className="stack" style={{ flex: 'none', display: 'flex', background: '#fff' }}>
          <section className="grow" style={{ padding: 'var(--gap) 20px', flex: 1.1 }}>
            <h2 className="b">وصول فاکتورها</h2>
            <div style={{ marginTop: 4 }}><span style={{ fontSize: 'calc(var(--big) * .6)', lineHeight: 1.2, fontWeight: 600 }}>{millions(money.paid)}</span> میلیون تومان</div>
            <div style={{ display: 'flex', height: 12, background: '#ECEEED', margin: '10px 0 8px' }}><div style={{ width: `${(money.paid / total) * 100}%`, background: '#1F5FD0' }} /><div style={{ width: `${(money.open / total) * 100}%`, background: '#8FB1EC' }} /><div style={{ width: `${(money.late / total) * 100}%`, background: '#B3261E' }} /></div>
            <div className="sb m" style={{ flexWrap: 'wrap', gap: 4 }}><span>{digits(Math.round((money.paid / total) * 100))}٪ از {digits(db.invoices.length)} فاکتور</span><span>باز {millions(money.open)}، <span className="r">گذشته {millions(money.late)}</span></span></div>
          </section>
          <section className="grow" style={{ padding: 'var(--gap) 20px', borderInlineStart: '1px solid #E1E4E3' }}>
            <div className="sb"><h2 className="b">خودروهای نمایندگان</h2><Link className="l b" to="/resellers">همه</Link></div>
            <div style={{ marginTop: 4 }}>{resellers.slice(0, 5).map((r, i) => <Bar key={r.id} name={r.name.replace('نمایندگی ', '')} value={r.vehicles ?? 0} max={resellers[0].vehicles || 1} first={!i} />)}</div>
          </section>
          <section className="grow" style={{ padding: 'var(--gap) 20px', borderInlineStart: '1px solid #E1E4E3' }}>
            <div className="sb"><h2 className="b">تیکت‌های باز</h2><span className="m">{digits(freeDevices(db).length)} دستگاه آزاد در انبار</span></div>
            <ul style={{ marginTop: 2 }}>{tickets.slice(0, 4).map((t) => <li key={t.id}><Link to={`/ticket?id=${t.id}`} className="sb" style={{ minHeight: 27, borderBottom: '1px solid #E6E9E8', color: 'inherit' }}><span className="nw" style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.subject}<span className="m">، {ticketFrom(db, t)}</span></span><span className={`nw ${ticketDue(t).late ? 'r b' : 'm'}`}>{ticketDue(t).text}</span></Link></li>)}{!tickets.length && <li className="m">تیکت بازی نیست.</li>}</ul>
          </section>
        </div>
      </div>
    </Shell>
  )
}
