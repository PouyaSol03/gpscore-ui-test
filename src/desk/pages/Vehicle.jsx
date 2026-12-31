import { ArrowsLeftRight, MapPin, PencilSimple, Play, Plus, SteeringWheel, UserSwitch } from '@phosphor-icons/react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import FormDialog from '../../components/FormDialog.jsx'
import { ago } from '../../lib/ago.js'
import { freeDevices, listed } from '../../lib/records.js'
import { stateOf, useDetail, useVehicles } from '../../map/live.js'
import { STATE_TEXT } from '../../map/marks.jsx'
import { day, digits } from '../../mock/format.js'
import { act, run, useData } from '../../mock/store.js'
import { across, DAY, dayLabel, latin, subject, useNow, useOpen, useWeek, vehicleDays } from '../data.js'
import Mark from '../Mark.jsx'
import Plate from '../Plate.jsx'
import Shell from '../Shell.jsx'
import { Btn, DayStrip, FormBtn, Kv, Signal, Tape } from '../ui.jsx'

const weekday = (t) => new Date(t).toLocaleDateString('fa-IR', { weekday: 'long' })

export default function Vehicle() {
  const db = useData()
  const now = useNow()
  const { list, ready } = useVehicles()
  const [id] = useOpen('vehicle', '5100214')
  const { tracker: t, vehicle: v, driver, plate, name, owner, driverName } = subject(db, list, id)
  const detail = useDetail(t?.id)
  const week = useWeek(t?.id)
  const [swap, setSwap] = useState(false)
  const kind = t && stateOf(t)
  const left = v && vehicleDays(v, now)
  const alerts = db.alerts.filter((a) => a.plate === plate || a.deviceId === t?.id).sort((a, b) => b.at - a.at)
  const tickets = listed(db.tickets).filter((x) => x.plate && x.plate === plate && !x.closed)
  const sim = t && db.sims.find((s) => s.deviceId === t.id || s.imei === t.imei)
  const free = freeDevices(db)
  const reminders = [...(v?.reminders ?? [])].sort((a, b) => a.at - b.at)
  const save = (patch, done) => act('edit', { kind: 'vehicles', id: v.id, patch }, done)
  const due = [
    ...(left === undefined ? [] : [{ key: 'sub', title: 'اشتراک', left, note: v.subscriptionEnd ? `تا ${dayLabel(v.subscriptionEnd)}` : 'اشتراک سالانه', share: left / 365 }]),
    ...reminders.map((r) => ({ key: r.id, title: r.title, left: Math.ceil((r.at - now) / DAY), note: dayLabel(r.at), share: (r.at - now) / Math.max(DAY, r.at - r.from), id: r.id })),
  ]
  if (!t && !v) return <Shell title="پرونده خودرو" sub=""><p className="pane grow none">{ready ? 'این خودرو پیدا نشد. از جست‌وجوی بالا پلاک یا شماره دستگاه را بنویسید.' : 'در حال خواندن'}</p></Shell>
  const customers = listed(db.customers).map((c) => [c.id, c.name])

  return (
    <Shell
      title="پرونده خودرو" sub={owner}
      commands={<>
        {t && <Btn icon={Play} to={`/new/replay?id=${t.id}`}>بازپخش مسیر</Btn>}
        {t && <Btn icon={MapPin} to={`/new/map?id=${t.id}`}>روی نقشه</Btn>}
        {v && <>
          <Btn icon={ArrowsLeftRight} onClick={() => setSwap(true)}>تعویض دستگاه</Btn>
          <FormBtn icon={SteeringWheel} form={{ title: 'تعیین راننده', submit: 'ثبت', fields: [{ name: 'driverId', label: 'راننده', value: driver?.id, options: db.drivers.map((d) => [d.id, d.name]) }], onSubmit: ({ driverId }) => run('assignDriver', { driverId, vehicleId: v.id }) }}>راننده</FormBtn>
          <FormBtn icon={PencilSimple} form={{ title: 'ویرایش خودرو', submit: 'ذخیره', fields: [{ name: 'name', label: 'مدل', value: v.name }, { name: 'year', label: 'سال ساخت', value: v.year }, { name: 'group', label: 'گروه', value: v.group }], onSubmit: (patch) => { if (!patch.name.trim()) throw new Error('مدل خودرو را بنویسید'); return run('edit', { kind: 'vehicles', id: v.id, patch }) } }}>ویرایش</FormBtn>
          <FormBtn icon={UserSwitch} form={{ title: 'انتقال مالکیت', submit: 'انتقال', fields: [{ name: 'customerId', label: 'مالک تازه', value: v.customerId, options: customers }], onSubmit: ({ customerId }) => { if (customerId === v.customerId) throw new Error('مالک تازه را انتخاب کنید'); return run('edit', { kind: 'vehicles', id: v.id, patch: { customerId } }) } }}>انتقال مالکیت</FormBtn>
        </>}
      </>}
      side={v ? <Btn kind="p" to={`/new/renewals?pick=${v.id}`}>تمدید اشتراک</Btn>
        : t.stored && t.plate && <FormBtn kind="p" form={{ title: 'ساخت پرونده خودرو', submit: 'ساخت', fields: [{ name: 'name', label: 'مدل خودرو' }, { name: 'year', label: 'سال ساخت' }, { name: 'customerId', label: 'مالک', options: customers }], onSubmit: (r) => run('addVehicle', { ...r, plate: t.plate, group: '', deviceId: t.id }) }}>ساخت پرونده</FormBtn>}
      tape={<Tape now={now} cap="حرکت امروز" value={detail ? `${digits(detail.todayKm)} کیلومتر` : 'بدون ردیاب'} segs={(week?.[0]?.moves ?? []).map(([a, b]) => [a, b, '#6BA0FF', 26])} events={alerts.filter((a) => a.at > now - DAY && dayLabel(a.at) === dayLabel(now)).map((a) => [a.at, '#FF8A80', a.title])} />}
    >
      {swap && (free.length
        ? <FormDialog title="تعویض دستگاه" submit="تعویض" onClose={() => setSwap(false)} fields={[{ name: 'deviceId', label: 'دستگاه آزاد', options: free.map((d) => [d.id, `${digits(d.name)}${d.model ? `، ${d.model}` : ''}`]) }]} onSubmit={({ deviceId }) => run('swapDevice', { vehicleId: v.id, deviceId })} />
        : <FormDialog title="دستگاه آزاد در انبار نیست" submit="باشه" onClose={() => setSwap(false)} fields={[]} onSubmit={() => {}} />)}
      <aside className="pane side" style={{ width: 308 }}>
        <div style={{ padding: 'var(--gap) 20px', borderBottom: '1px solid #CDD1D0' }}>
          <Plate serial={plate} width={268} />
          <div style={{ fontSize: 20, lineHeight: '28px', fontWeight: 600, marginTop: 8 }}><bdi>{name}</bdi>{v?.year && `، ${v.year}`}</div>
          <div className="row" style={{ gap: 8, marginTop: 4 }}>{t ? <><Mark state={kind} />{STATE_TEXT[kind]}، {kind === 'moving' && <span className="ltr nw">{digits(t.speed)} km/h</span>} {t.place}</> : 'ردیاب فعالی روی این خودرو نیست'}</div>
        </div>
        <Kv rows={[['مالک', v ? <Link className="l" to={`/customer?id=${v.customerId}`}>{owner}</Link> : owner], ['راننده', driverName], ['گروه', v?.group || t?.group], ['پروژه', t?.project]]} />
        {t && <><div className="hd" style={{ borderTop: '1px solid #CDD1D0' }}><h2>دستگاه نصب‌شده</h2></div>
          <Kv rows={[['شماره', <span className="ltr">{t.name}</span>], ['مدل', <span className="ltr">{t.model || v?.deviceModel || '—'}</span>], ['IMEI', <span className="ltr">{t.imei}</span>], ['سیم‌کارت', sim ? <>{sim.operator} <span className="ltr">{digits(sim.number)}</span></> : 'ثبت نشده']]} /></>}
      </aside>
      <div className="pane grow edge">
        <section style={{ borderBottom: '1px solid #CDD1D0' }}>
          <div className="hd"><h2>هفت روز گذشته</h2><span className="m">آبی حرکت، خاکستری توقف</span></div>
          <div className="scroll"><div style={{ padding: '0 20px 4px' }}>
            {week?.map((d, i) => (
              <Link key={d.from} to={`/new/replay?id=${t.id}&day=${i}`} style={{ display: 'flex', height: 'var(--line)', alignItems: 'center', borderTop: i ? '1px solid #E6E9E8' : 0, color: 'inherit' }}>
                <span style={{ width: 132, flex: 'none' }} className="nw">{i === 0 ? <span className="b">امروز</span> : weekday(d.from + DAY / 2)}<span className="m">، {day(d.from + DAY / 2)}</span></span>
                <span style={{ flex: 1 }}><DayStrip day={d} now={now} height={20} /></span>
                <span className="nw" style={{ width: 96, flex: 'none', textAlign: 'end' }}><span className="b">{digits(d.km)}</span> <span className="m">کیلومتر</span></span>
              </Link>
            ))}
            {t && !week && <p className="none">در حال خواندن</p>}
            {!t && <p className="none">بدون ردیاب، حرکتی ثبت نمی‌شود.</p>}
            {week?.length > 0 && <div style={{ position: 'relative', height: 16, marginInline: '132px 96px' }}>{[0, 6, 12, 18].map((h) => <span key={h} className="m" style={{ position: 'absolute', right: across(h), fontSize: 11, lineHeight: '16px' }}>{digits(String(h).padStart(2, '0'))}</span>)}</div>}
          </div></div>
        </section>
        {t && <section>
          <div className="hd"><h2>داده‌های دستگاه</h2><span className="m">آخرین پیام {ago(t.seenAt, now)}</span></div>
          <table><thead><tr>{['داده', 'آخرین مقدار', 'وضعیت'].map((h) => <th scope="col" key={h}>{h}</th>)}</tr></thead><tbody>
            {[['حرکت', kind === 'moving' ? <span className="ltr">{digits(t.speed)} km/h</span> : STATE_TEXT[kind], ''], ['مکان', t.place || '—', ''], ['باتری دستگاه', `${digits(t.battery)}٪`, t.battery < 20 && 'ضعیف'], ['شبکه', <Signal value={t.signal} />, t.signal < 2 && 'ضعیف'], ['ماهواره', digits(detail?.satellites ?? '—'), detail?.satellites != null && detail.satellites < 4 && 'بدون موقعیت دقیق']].map(([a, b, bad]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{bad ? <span className="a b">{bad}</span> : 'سالم'}</td></tr>)}
          </tbody></table>
        </section>}
      </div>
      <aside className="pane end" style={{ width: 272 }}>
        <div className="hd"><h2>موعدها</h2>{v && <FormBtn icon={Plus} style={{ marginInlineEnd: -10 }} form={{
          title: 'یادآوری تازه', submit: 'ثبت', fields: [{ name: 'title', label: 'عنوان، مثل تعویض روغن' }, { name: 'days', label: 'چند روز دیگر', ltr: true }],
          onSubmit: ({ title, days }) => {
            const n = Number(latin(days))
            if (!title.trim()) throw new Error('عنوان را بنویسید')
            if (!Number.isInteger(n) || n < 1 || n > 3650) throw new Error('شمار روز را درست بنویسید')
            return run('edit', { kind: 'vehicles', id: v.id, patch: { reminders: [...reminders, { id: Date.now().toString(36), title: title.trim(), from: Date.now(), at: Date.now() + n * DAY }] } })
          },
        }}>یادآوری</FormBtn>}</div>
        <ul>
          {due.map((d) => {
            const tone = d.left <= 0 ? 'r' : d.left <= 14 ? 'a' : ''
            return (
              <li key={d.key} style={{ padding: 'var(--gap) 20px', borderBottom: '1px solid #E1E4E3' }}>
                <div className="sb"><span className="b">{d.title}</span><span className={`${tone} b nw`}>{d.left <= 0 ? 'گذشته' : `${digits(d.left)} روز`}</span></div>
                <div className="sb m">{d.note}{d.id && <button type="button" className="l" style={{ border: 0, background: 'none', cursor: 'pointer', padding: 0 }} onClick={() => save({ reminders: reminders.filter((r) => r.id !== d.id) }, 'یادآوری بسته شد')}>انجام شد</button>}</div>
                <div style={{ height: 6, background: '#ECEEED', marginTop: 8 }}><div style={{ height: 6, width: `${Math.max(0, Math.min(1, d.share)) * 100}%`, background: { r: '#B3261E', a: '#A86400' }[tone] ?? '#8B9397' }} /></div>
              </li>
            )
          })}
          {!due.length && <li className="none">موعدی ثبت نشده است.</li>}
        </ul>
        <div className="hd"><h2>هشدار و تیکت</h2></div>
        <ul>
          {alerts.slice(0, 5).map((a) => <li key={a.id}><Link to={`/new/alert?id=${a.id}`} style={{ display: 'block', padding: '10px 20px', borderBottom: '1px solid #E6E9E8' }}><span className={a.closed ? 'm' : 'b'} style={{ display: 'block' }}>{a.title}</span><span className="m">{a.closed ? 'بسته شد' : 'باز'}، {ago(a.at, now)}</span></Link></li>)}
          {tickets.map((x) => <li key={x.id}><Link to={`/ticket?id=${x.id}`} style={{ display: 'block', padding: '10px 20px', borderBottom: '1px solid #E6E9E8' }}><span className="b" style={{ display: 'block' }}>{x.subject}</span><span className="m">تیکت {digits(x.id)}، {x.owner}</span></Link></li>)}
          {!alerts.length && !tickets.length && <li className="none">برای این خودرو چیزی باز نیست.</li>}
        </ul>
      </aside>
    </Shell>
  )
}
