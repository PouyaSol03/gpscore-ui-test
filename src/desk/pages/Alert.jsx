import { useEffect, useState } from 'react'
import { ArrowBendUpLeft, Check, MapPin, NotePencil, Phone, Play, SlidersHorizontal, TerminalWindow, X as Cross } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import { ago } from '../../lib/ago.js'
import { customerName, find } from '../../lib/records.js'
import { useRole } from '../../lib/role.jsx'
import { useVehicles } from '../../map/live.js'
import { useTrack } from '../../map/parts.jsx'
import { digits, time } from '../../mock/format.js'
import { act, run, useData } from '../../mock/store.js'
import { dayLabel, left, openAlerts, subject, useNow, useOpen } from '../data.js'
import Plate from '../Plate.jsx'
import Shell from '../Shell.jsx'
import { Btn, CallBtn, FormBtn, Tape } from '../ui.jsx'

const MIN = 60e3
const FILTERS = [['open', 'باز'], ['بحرانی', 'بحرانی'], ['مهم', 'مهم'], ['closed', 'بسته']]
const STAFF = ['سمیرا کاظمی', 'مهسا نوری', 'رضا مرادی', 'نازنین راد', 'فرزاد مالکی']
const REASONS = [['بررسی شد، مشکلی نیست', 'با هماهنگی مالک'], ['خرابی دستگاه یا سیم‌کشی', 'تیکت نصب برای مالک ساخته می‌شود', true], ['دست‌کاری', 'پیگیری با مالک']]

function Countdown({ alert }) {
  const now = useNow(1000)
  if (alert.closed) return <div style={{ background: '#1C6B46', color: '#fff', padding: '16px 20px' }}><div style={{ fontSize: 20, lineHeight: '28px', fontWeight: 600 }}>بسته شد</div>{alert.reason}</div>
  const ms = alert.dueAt - now
  const all = alert.dueAt - alert.at
  const s = Math.max(0, Math.floor(ms / 1000))
  const [n, unit] = left(ms)
  return (
    <div style={{ background: ms < 0 || alert.level === 'بحرانی' ? '#B3261E' : '#1B1D1F', color: '#fff', padding: 'var(--gap) 20px' }}>
      <div className="row" style={{ alignItems: 'baseline', gap: 10 }}>
        {ms > 0 && s < 3600
          ? <><span className="ltr" style={{ fontSize: 'calc(var(--big) - 10px)', lineHeight: 1.2, fontWeight: 600 }}>{digits(`${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`)}</span><span>تا پایان مهلت</span></>
          : <><span style={{ fontSize: 'calc(var(--big) - 10px)', lineHeight: 1.2, fontWeight: 600 }}>{n}</span><span>{ms < 0 ? `${unit} از مهلت` : `${unit} تا پایان مهلت`}</span></>}
      </div>
      <div style={{ height: 4, background: '#FFFFFF55', marginTop: 12 }}><div style={{ width: `${Math.min(100, (1 - ms / all) * 100)}%`, height: 4, background: '#fff' }} /></div>
    </div>
  )
}

const Lane = ({ name, value, tone = '', share, children }) => (
  <div style={{ display: 'flex', flex: `${share} 1 0`, minHeight: 44, overflow: 'hidden', borderBottom: '1px solid #E1E4E3' }}>
    <div style={{ width: 148, flex: 'none', padding: '4px 20px', borderInlineEnd: '1px solid #D9DCDB' }}><div className="m">{name}</div><div className={`b ${tone}`} style={{ fontSize: 16, lineHeight: '24px' }}>{value}</div></div>
    <div style={{ position: 'relative', flex: 1, minWidth: 0, overflow: 'hidden' }}>{children}</div>
  </div>
)

export default function Alert() {
  const db = useData()
  const now = useNow()
  const me = useRole().name
  const { list } = useVehicles()
  const waiting = openAlerts(db)
  const [id, setId] = useOpen('alert', waiting[0]?.id ?? db.alerts[0]?.id)
  const [filter, setFilter] = useState('open')
  const [why, setWhy] = useState(0)
  const [opened] = useState(Date.now)
  const alert = find(db.alerts, id) ?? waiting[0] ?? db.alerts[0]
  useEffect(() => setWhy(0), [id])

  const from = (alert?.at ?? 0) - 20 * MIN
  const until = Math.max(from + 25 * MIN, Math.min((alert?.at ?? 0) + 25 * MIN, Math.max(opened, alert?.at ?? 0)))
  const { track } = useTrack(alert?.deviceId ?? '-', from, until)
  if (!alert) return <Shell title="هشدار" sub=""><p className="pane grow none">هشداری ثبت نشده است.</p></Shell>

  const s = subject(db, list, alert.deviceId ?? db.vehicles.find((v) => v.plate === alert.plate)?.id)
  const owner = alert.customerId ? customerName(db, alert.customerId) : s.owner
  const shown = (filter === 'closed' ? db.alerts.filter((a) => a.closed).sort((a, b) => b.closedAt - a.closedAt) : waiting.filter((a) => filter === 'open' || a.level === filter))
  const count = (key) => (key === 'closed' ? db.alerts.length - waiting.length : key === 'open' ? waiting.length : waiting.filter((a) => a.level === key).length)
  const right = (t) => `${Math.max(0, Math.min(100, ((t - from) / (until - from)) * 100)).toFixed(2)}%`
  const x = (t) => 1000 - ((t - from) / (until - from)) * 1000
  const wave = (points, top, fill) => {
    const inside = points.map(([t, v]) => [Math.max(from, Math.min(until, t)), v])
    if (!inside.length) return null
    const d = inside.map(([t, v], i) => `${i ? 'L' : 'M'}${x(t).toFixed(1)} ${(96 - (v / top) * 84).toFixed(1)}`).join('')
    return (
      <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        {fill && <path d={`${d}L${x(inside.at(-1)[0])} 100L${x(inside[0][0])} 100Z`} fill={fill} />}
        <path d={d} fill="none" stroke="#1B1D1F" strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
    )
  }
  const reading = (name) => alert.readings?.[name]?.map(([m, v]) => [alert.at + m * MIN, v])
  const [voltage, battery] = [reading('voltage'), reading('battery')]
  const points = track?.points ?? []
  const speedThen = points.findLast((p) => p[0] <= alert.at)?.[3]
  const lastPoint = points.at(-1)
  const talks = s.tracker?.state === 'online'
  const visit = db.installs.some((i) => !i.done && i.customerId === alert.customerId && i.day === dayLabel(alert.at))
  const signs = [
    voltage && [true, 'ولتاژ ناگهانی صفر شد، نه تدریجی'],
    speedThen !== undefined && [speedThen === 0, speedThen ? `خودرو با سرعت ${digits(speedThen)} در حرکت بود` : 'خودرو ایستاده بود'],
    s.tracker && [talks, talks ? 'دستگاه هنوز پیام می‌دهد' : `آخرین پیام دستگاه ${ago(s.tracker.seenAt, now)} رسیده است`],
    alert.customerId && [visit, visit ? 'برای همان روز نوبت نصب ثبت شده است' : 'نصب یا سرویسی برای آن روز ثبت نشده'],
  ].filter(Boolean)

  return (
    <Shell
      title={alert.title} sub={`${owner}${s.driver ? `، راننده ${s.driverName}` : ''}`}
      commands={<>
        <CallBtn icon={Phone} mobile={s.driver?.mobile}>تماس با راننده</CallBtn>
        {s.tracker && <><Btn icon={MapPin} to={`/new/map?id=${s.tracker.id}`}>روی نقشه</Btn><Btn icon={Play} to={`/new/replay?id=${s.tracker.id}`}>بازپخش</Btn></>}
        <Btn icon={TerminalWindow} to="/commands">فرستادن فرمان</Btn>
        <Btn icon={SlidersHorizontal} to="/alert-rules">قانون‌های هشدار</Btn>
      </>}
      side={alert.closed ? <Btn kind="o" onClick={() => act('reopenAlert', { id: alert.id, by: me }, 'هشدار دوباره باز شد')}>باز کردن دوباره</Btn> : <>
        <FormBtn icon={ArrowBendUpLeft} kind="o" form={{ title: 'ارجاع هشدار', submit: 'ارجاع', fields: [{ name: 'to', label: 'به', options: STAFF.filter((x) => x !== alert.owner).map((x) => [x, x]) }, { name: 'message', label: 'یادداشت' }], onSubmit: (v) => run('referAlert', { id: alert.id, by: me, ...v }) }}>ارجاع</FormBtn>
        <Btn kind="p" disabled={alert.owner === me} onClick={() => act('takeAlert', { id: alert.id, by: me }, 'رسیدگی به نام شما ثبت شد')}>{alert.owner === me ? 'در دست شما' : 'رسیدگی با من'}</Btn>
      </>}
      tape={<Tape now={now} cap="هشدارهای باز" value={`${digits(waiting.length)}، ${digits(count('بحرانی'))} بحرانی`} events={db.alerts.filter((a) => dayLabel(a.at) === dayLabel(now)).map((a) => [a.at, a.closed ? '#6F777B' : a.level === 'بحرانی' ? '#FF8A80' : '#FFCA0B', a.title])} />}
    >
      <aside className="pane side" style={{ width: 308 }}>
        <div className="seg" role="group" aria-label="فیلتر">{FILTERS.map(([key, name]) => <button type="button" key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>{name} <span className="m">{digits(count(key))}</span></button>)}</div>
        <ul className="over">
          {shown.map((a) => (
            <li key={a.id}>
              <button type="button" className={a.id === alert.id ? 'sel' : undefined} aria-current={a.id === alert.id || undefined} onClick={() => setId(a.id)} style={{ display: 'block', width: '100%', padding: 'var(--gap) 20px', border: 0, borderBottom: '1px solid #E1E4E3', background: 'none', textAlign: 'start', cursor: 'pointer' }}>
                <span className="sb"><span className="b">{a.title}</span><span className="m nw" style={{ fontSize: 12 }}>{ago(a.at, now)}</span></span>
                <span className="sb" style={{ marginTop: 8 }}><Plate serial={a.plate} width={96} /><span className={`nw ${a.closed || a.owner ? 'm' : 'r b'}`}>{a.closed ? 'بسته شد' : a.owner || 'بدون رسیدگی'}</span></span>
              </button>
            </li>
          ))}
          {!shown.length && <li className="none">چیزی در این دسته نیست.</li>}
        </ul>
      </aside>
      <div className="pane grow">
        <div className="fill" style={{ flexGrow: 3 }}><div style={{ position: 'relative', height: '100%', minHeight: 230, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', height: 32, flex: 'none', borderBottom: '1px solid #CDD1D0' }}>
            <div style={{ width: 148, flex: 'none', borderInlineEnd: '1px solid #D9DCDB' }} />
            <div style={{ position: 'relative', flex: 1 }}>{[from, from + 10 * MIN, from + 30 * MIN].filter((t) => t < until - 4 * MIN).map((t) => <span key={t} className="m" style={{ position: 'absolute', right: right(t), top: 7, marginInlineStart: 8, fontSize: 12, lineHeight: '18px' }}>{time(t)}</span>)}</div>
          </div>
          {voltage && <Lane name="ولتاژ ورودی" value={<span className="ltr">{digits(voltage.at(-1)[1])} V</span>} tone="r" share={148}>{wave(voltage, 28)}</Lane>}
          {battery && <Lane name="باتری داخلی" value={`${digits(battery.at(-1)[1])}٪`} tone={battery.at(-1)[1] < 20 ? 'r' : ''} share={92}>{wave(battery, 110, '#ECEEED')}</Lane>}
          <Lane name="سرعت" value={lastPoint ? <span className="ltr">{digits(lastPoint[3])} km/h</span> : '—'} share={voltage || battery ? 92 : 180}>{points.length > 1 ? wave(points.map((p) => [p[0], p[3]]), Math.max(80, ...points.map((p) => p[3])), '#ECEEED') : <p className="none">{s.tracker ? 'در این بازه حرکتی گزارش نشده است.' : 'این خودرو ردیابی ندارد که سرعت گزارش کند.'}</p>}</Lane>
          <Lane name="مکان" value="" share={50}><p style={{ padding: '12px 20px' }} className="nw">{lastPoint?.[4] || s.tracker?.place || 'بدون موقعیت'}</p></Lane>
          <div style={{ position: 'absolute', top: 0, bottom: 0, insetInlineStart: 148, insetInlineEnd: 0, pointerEvents: 'none' }}>
            <span style={{ position: 'absolute', right: right(alert.at), left: 0, top: 0, bottom: 0, background: '#B3261E14', borderRight: '2px solid #B3261E' }} />
            <span className="nw" style={{ position: 'absolute', right: right(alert.at), top: 4, background: '#B3261E', color: '#fff', fontWeight: 600, fontSize: 12, lineHeight: '24px', padding: '0 8px', borderRadius: '2px 0 0 2px' }}>{time(alert.at)}، هشدار</span>
          </div>
        </div></div>
        <div className="hd"><h2>آنچه تا اینجا انجام شده</h2>{!alert.closed && <FormBtn icon={NotePencil} style={{ marginInlineEnd: -10 }} form={{ title: 'یادداشت تازه', submit: 'ثبت', fields: [{ name: 'message', label: 'یادداشت' }], onSubmit: (v) => run('noteAlert', { id: alert.id, by: me, ...v }) }}>یادداشت</FormBtn>}</div>
        <ol className="over" style={{ flexGrow: 2 }}>{[...alert.log].sort((a, b) => b.at - a.at).map((x, i) => <li key={`${x.at}${i}`} className="row" style={{ minHeight: 'var(--row)', padding: '3px 20px', borderBottom: '1px solid #E6E9E8' }}><span className="m nw" style={{ width: 96 }}>{dayLabel(x.at) === dayLabel(now) ? time(x.at) : ago(x.at, now)}</span><span className="grow">{x.text}</span><span className="m">{x.by}</span></li>)}</ol>
      </div>
      <aside className="pane end" style={{ width: 300 }}>
        <Countdown alert={alert} />
        <section style={{ padding: 'var(--gap) 20px', borderBottom: '1px solid #E1E4E3' }}>
          <h2 className="b" style={{ fontSize: 14, marginBottom: 8 }}>نشانه‌ها</h2>
          <ul>{signs.map(([ok, text]) => <li key={text} className="row" style={{ alignItems: 'flex-start', gap: 10, padding: '3px 0' }}>{ok ? <Check size={17} weight="bold" color="#1C6B46" aria-hidden="true" style={{ flex: 'none', marginTop: 2 }} /> : <Cross size={17} weight="bold" color="#B3261E" aria-hidden="true" style={{ flex: 'none', marginTop: 2 }} />}<span>{text}</span></li>)}</ul>
        </section>
        {alert.closed
          ? alert.ticketId && <section style={{ padding: '16px 20px' }}><Link className="l b" to={`/ticket?id=${alert.ticketId}`}>باز کردن تیکت {digits(alert.ticketId)}</Link></section>
          : (
            <section style={{ padding: 'var(--gap) 20px' }}>
              <h2 className="b" style={{ fontSize: 14, marginBottom: 4 }}>بستن هشدار</h2>
              {REASONS.map(([name, sub, ticket], i) => (
                <label key={name} className="row" style={{ alignItems: 'flex-start', gap: 10, padding: 'calc(var(--gap) / 2) 0', cursor: 'pointer' }}>
                  <input type="radio" name="why" checked={why === i} onChange={() => setWhy(i)} style={{ accentColor: '#1F5FD0', width: 16, height: 16, margin: '2px 0 0' }} />
                  <span>{name}<span className="m" style={{ display: 'block', fontSize: 12, lineHeight: '18px' }}>{ticket && !alert.customerId ? 'مالکی ثبت نیست، تیکتی ساخته نمی‌شود' : sub}</span></span>
                </label>
              ))}
              <Btn kind="o" style={{ width: '100%', marginTop: 8 }} onClick={() => act('closeAlert', { id: alert.id, by: me, reason: REASONS[why][0], ticket: !!REASONS[why][2] }, 'هشدار بسته شد')}>بستن با این دلیل</Btn>
            </section>
          )}
      </aside>
    </Shell>
  )
}
