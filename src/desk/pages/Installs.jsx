import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CaretLeft, CaretRight, Wrench } from '@phosphor-icons/react'
import { customerName, find, freeVehicles } from '../../lib/records.js'
import { midnight } from '../../map/live.js'
import { digits, plateText } from '../../mock/format.js'
import { act, run, useData } from '../../mock/store.js'
import { INSTALLERS } from '../../records/SalesRecords.jsx'
import { DAY, dayLabel, deals, latin, toSchedule, useNow } from '../data.js'
import Shell from '../Shell.jsx'
import { Btn, FormBtn, Tape } from '../ui.jsx'

const [OPEN, CLOSE, LENGTH] = [8, 18, 3] // working hours on the board, and how long a visit is drawn
const TIMES = Array.from({ length: 9 }, (_, i) => digits(`${String(8 + i).padStart(2, '0')}:00`))
const MODELS = ['FMC130', 'A210', 'GT06N'].map((m) => [m, m])
const hourOf = (time) => { const [h, m] = latin(time).split(':').map(Number); return Math.max(OPEN, Math.min(CLOSE - 1, (h || 9) + (m || 0) / 60)) }
const lines = (n) => `repeating-linear-gradient(to left,transparent 0 calc(${100 / n}% - 1px),#D9DCDB calc(${100 / n}% - 1px) ${100 / n}%)`
/** 0 is Saturday, 6 is Friday. t is a midnight in Tehran. */
const weekdayOf = (t) => (new Date(t + DAY / 2).getUTCDay() + 1) % 7
/** How many weeks away the week with this day label is. */
function weekOf(label) {
  const today = midnight()
  for (let n = -60; n <= 60; n++) if (dayLabel(today + n * DAY) === label) return Math.floor((n + weekdayOf(today)) / 7)
}

function Visit({ install: i, onClose, onMove }) {
  const db = useData()
  const [chosen, setChosen] = useState({})
  const devices = db.devices.filter((d) => d.orderId === i.orderId && (i.done || !d.vehicleId))
  const vehicles = freeVehicles(db).filter((v) => v.customerId === i.customerId)
  const vehicleFor = (d, n) => chosen[d.id] ?? vehicles[n]?.id ?? ''
  const finish = () => act('finishInstall', { id: i.id, pairs: devices.map((d, n) => ({ deviceId: d.id, vehicleId: vehicleFor(d, n) })).filter((p) => p.vehicleId) }, 'نصب ثبت و اشتراک فعال شد')
  return (
    <>
      <div className="hd"><h2>مأموریت {digits(i.id)}</h2><Btn style={{ marginInlineEnd: -10 }} onClick={onClose}>بستن</Btn></div>
      <div style={{ padding: '16px 20px', borderBottom: '1px solid #E1E4E3' }}><div style={{ fontSize: 20, lineHeight: '28px', fontWeight: 600 }}>{customerName(db, i.customerId)}</div><div className="m">{i.installer}، {i.day}، {i.time}</div><Link className="l b" to={`/new/sales?id=o:${i.orderId}`}>سفارش <span className="ltr">{digits(i.orderId)}</span></Link></div>
      {i.done ? <p className="none g">{digits(i.installed)} دستگاه نصب و فعال شد.</p> : (
        <div style={{ padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {devices.map((d, n) => (
            <label key={d.id}><span className="m" style={{ display: 'block' }}>دستگاه <span className="ltr">{digits(d.name)}</span></span>
              <select className="inp" value={vehicleFor(d, n)} onChange={(e) => setChosen({ ...chosen, [d.id]: e.target.value })}><option value="">بعداً نصب می‌شود</option>{vehicles.map((v) => <option key={v.id} value={v.id}>{plateText(v.plate)}، {v.name}</option>)}</select>
            </label>
          ))}
          {!vehicles.length && <p className="a">این مشتری خودروی بدون دستگاه ندارد. اول خودرو را ثبت کنید.</p>}
          <Btn kind="p" disabled={!vehicles.length || !devices.length} onClick={finish}>پایان نصب و فعال‌سازی</Btn>
          <Btn kind="o" to={`/new-vehicle?customer=${i.customerId}`}>ثبت خودرو برای مشتری</Btn>
          <ScheduleBtn orderId={i.orderId} install={i} onDone={onMove}>جابه‌جایی نوبت</ScheduleBtn>
        </div>
      )}
    </>
  )
}

function ScheduleBtn({ orderId, install, onDone, children, ...rest }) {
  const days = Array.from({ length: 14 }, (_, n) => midnight() + n * DAY).filter((t) => weekdayOf(t) < 6).map(dayLabel)
  if (install && !days.includes(install.day)) days.unshift(install.day)
  const names = days.map((d) => [d, d === dayLabel(Date.now()) ? `امروز، ${d}` : d])
  const times = install && !TIMES.includes(install.time) ? [install.time, ...TIMES] : TIMES
  return (
    <FormBtn kind="o" {...rest} form={{
      title: 'نوبت نصب', submit: 'ثبت نوبت', onSubmit: async (values) => onDone(await run('scheduleInstall', { orderId, ...values })),
      fields: [{ name: 'installer', label: 'نصاب', value: install?.installer, options: INSTALLERS.map((x) => [x, x]) }, { name: 'day', label: 'روز', value: install?.day ?? days[1], options: names }, { name: 'time', label: 'ساعت', value: install?.time ?? TIMES[1], options: times.map((x) => [x, x]) }],
    }}>{children}</FormBtn>
  )
}

export default function Installs() {
  const db = useData()
  const now = useNow()
  const [params, setParams] = useSearchParams()
  const chosen = find(db.installs, params.get('id'))
  const [week, setWeek] = useState(() => (chosen && weekOf(chosen.day)) ?? 0)
  const show = (install) => { setParams({ id: install.id }, { replace: true }); setWeek(weekOf(install.day) ?? 0) }
  const today = midnight(now)
  const saturday = today + (week * 7 - weekdayOf(today)) * DAY
  // Friday is only on the board when it is today or somebody works on it
  const friday = saturday + 6 * DAY
  const count = friday === today || db.installs.some((i) => i.day === dayLabel(friday)) ? 7 : 6
  const days = Array.from({ length: count }, (_, i) => saturday + i * DAY)
  const labels = days.map(dayLabel)
  const people = [...new Set([...INSTALLERS, ...db.installs.map((i) => i.installer)])]
  const inWeek = db.installs.filter((i) => labels.includes(i.day))
  const waiting = toSchedule(db)
  const running = deals(db).filter((d) => d.kind === 'order' && d.record.paid && d.record.stage !== 'done')
  const at = (d, h) => ((d + (h - OPEN) / (CLOSE - OPEN)) / count) * 100
  const nowHour = (now - today) / 36e5
  const nowDay = days.indexOf(today)
  const mine = db.installs.filter((i) => i.day === dayLabel(now))
  const name = (t) => new Date(t + DAY / 2).toLocaleDateString('fa-IR', { weekday: 'long' })
  const short = (t) => new Date(t + DAY / 2).toLocaleDateString('fa-IR', { day: 'numeric', month: 'long' })

  return (
    <Shell
      title="تقویم نصب" sub={`${short(days[0])} تا ${short(days.at(-1))}، ${digits(inWeek.length)} مأموریت`}
      commands={<><Btn icon={CaretRight} onClick={() => setWeek(week - 1)}>هفته قبل</Btn><Btn disabled={!week} onClick={() => setWeek(0)}>این هفته</Btn><Btn onClick={() => setWeek(week + 1)}>هفته بعد <CaretLeft size={16} aria-hidden="true" /></Btn><Btn icon={Wrench} to="/repairs">تعمیرات</Btn></>}
      tape={<Tape now={now} cap="نصب امروز" value={mine.length ? `${digits(mine.filter((i) => i.done).length)} از ${digits(mine.length)} مأموریت` : 'بدون مأموریت'} segs={mine.map((i) => { const h = hourOf(i.time); return [today + h * 36e5, today + (h + LENGTH) * 36e5, i.done ? '#6F777B' : '#6BA0FF', 30] })} />}
    >
      <div className="pane grow edge">
        <div className="fill" style={{ flexGrow: 3, maxHeight: 40 + people.length * 130 }}><div style={{ position: 'relative', height: '100%', minHeight: 40 + people.length * 64 }}>
          {nowDay >= 0 && <><span style={{ position: 'absolute', right: `calc(148px + (100% - 148px) * ${nowDay / count})`, width: `calc((100% - 148px) / ${count})`, top: 0, bottom: 0, background: '#F3F4F3' }} />{nowHour > OPEN && nowHour < CLOSE && <span style={{ position: 'absolute', right: `calc(148px + (100% - 148px) * ${at(nowDay, nowHour) / 100})`, top: 40, bottom: 0, width: 2, background: '#1F5FD0' }} />}</>}
          <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', height: 40, flex: 'none', borderBottom: '1px solid #CDD1D0' }}><div style={{ width: 148, flex: 'none', borderInlineEnd: '1px solid #D9DCDB' }} />{days.map((t, i) => <div key={t} className={`nw ${i === nowDay ? 'b' : 'm'}`} style={{ flex: 1, padding: '10px 12px' }}>{i === nowDay ? 'امروز، ' : ''}{name(t)} {digits(short(t).split(' ')[0])}</div>)}</div>
            {people.map((p) => {
              const own = inWeek.filter((i) => i.installer === p)
              return (
                <div key={p} style={{ display: 'flex', flex: '1 1 0', minHeight: 64, borderBottom: '1px solid #D9DCDB' }}>
                  <div style={{ width: 148, flex: 'none', padding: '8px 20px', borderInlineEnd: '1px solid #D9DCDB' }}><div className="b nw">{p}</div><div className="m">{own.length ? `${digits(own.length)} نوبت` : 'هفته آزاد'}</div></div>
                  <div style={{ position: 'relative', flex: 1, background: lines(count) }}>
                    {own.map((i) => {
                      const d = labels.indexOf(i.day)
                      const late = !i.done && days[d] < today
                      const look = i.done ? ['#E6E9E8', '#474D50'] : late ? ['#FBEDEB', '#8E241E'] : days[d] === today ? ['#1B1D1F', '#fff'] : ['#DCE6F8', '#163F88']
                      const n = db.devices.filter((x) => x.orderId === i.orderId && !x.vehicleId).length
                      return <button type="button" key={i.id} aria-pressed={chosen?.id === i.id} onClick={() => setParams({ id: i.id }, { replace: true })} style={{ position: 'absolute', right: `calc(${at(d, Math.min(hourOf(i.time), CLOSE - LENGTH * 1.6)).toFixed(2)}% + 1px)`, width: `calc(${((LENGTH * 1.6) / (count * 10)) * 100}% - 2px)`, top: 3, bottom: 3, border: 0, borderRadius: 3, padding: '2px 6px', overflow: 'hidden', fontSize: 12, lineHeight: '18px', textAlign: 'start', cursor: 'pointer', background: look[0], color: look[1], outline: chosen?.id === i.id ? '2px solid #1F5FD0' : undefined }}><span className="b" style={{ display: 'block' }}>{i.time}</span><span className="nw" style={{ display: 'block', fontWeight: 600 }}>{customerName(db, i.customerId)}</span><span className="nw" style={{ display: 'block' }}>{i.done ? 'انجام شد' : late ? 'انجام نشده' : `${digits(n)} دستگاه`}</span></button>
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div></div>
        <div className="hd"><h2>سفارش‌های در حال نصب</h2><span className="m">{digits(running.length)} سفارش پرداخت‌شده</span></div>
        <div className="scroll over" style={{ flexGrow: 2 }}><table><thead><tr>{['مشتری', 'سفارش', 'پیشرفت نصب', 'قول تحویل'].map((h, i) => <th scope="col" key={h} style={{ width: ['30%', '15%', '40%', '15%'][i] }}>{h}</th>)}</tr></thead><tbody>
          {running.map((d) => <tr key={d.key}><th scope="row"><Link to={`/new/sales?id=${d.key}`}>{d.name}</Link></th><td className="ltr">{digits(d.record.id)}</td><td><span className="row"><span style={{ flex: 1, height: 8, background: '#ECEEED' }}><span style={{ display: 'block', height: 8, width: `${(d.installed / d.qty) * 100}%`, background: '#1F5FD0' }} /></span><span style={{ width: 72 }}>{digits(d.installed)} از {digits(d.qty)}</span></span></td><td className={d.late ? 'r b' : 'm'}>{d.record.promise ?? short(midnight(d.record.promiseAt))}</td></tr>)}
        </tbody></table>{!running.length && <p className="none">سفارشی در این مرحله نیست.</p>}</div>
      </div>
      <aside className="pane end" style={{ width: 316 }}>
        {chosen ? <Visit key={chosen.id} install={chosen} onMove={show} onClose={() => setParams({}, { replace: true })} /> : <>
          <div className="hd"><h2>منتظر زمان‌بندی</h2><span className="m">{digits(waiting.length)} سفارش</span></div>
          <ul className="over">{waiting.map((o) => {
            const reserved = db.devices.filter((d) => d.orderId === o.id && !d.vehicleId).length
            return (
              <li key={o.id} style={{ padding: 'var(--gap) 20px', borderBottom: '1px solid #E1E4E3' }}>
                <div className="sb"><span className="b">{customerName(db, o.customerId)}</span><span className="m ltr">{digits(o.id)}</span></div>
                <div className="m" style={{ margin: '2px 0 10px' }}>{digits(o.qty)} خودرو، {find(db.customers, o.customerId)?.city}، {reserved ? `${digits(reserved)} دستگاه رزرو` : 'هنوز دستگاهی رزرو نشده'}</div>
                {reserved ? <ScheduleBtn orderId={o.id} kind="p" onDone={show}>تعیین نوبت</ScheduleBtn> : <ReserveBtn order={o} />}
              </li>
            )
          })}{!waiting.length && <li className="none">سفارشی منتظر نوبت نیست.</li>}</ul>
        </>}
      </aside>
    </Shell>
  )
}

/** Orders from the sample data have no device model, so it is asked for. */
export function ReserveBtn({ order, kind = 'o' }) {
  if (order.model) return <Btn kind={kind} onClick={() => act('allocateOrder', { id: order.id }, 'دستگاه‌های آزاد رزرو شد')}>رزرو دستگاه آزاد</Btn>
  return <FormBtn kind={kind} form={{ title: 'رزرو دستگاه از انبار', submit: 'رزرو', fields: [{ name: 'model', label: 'مدل دستگاه', options: MODELS }], onSubmit: ({ model }) => run('allocateOrder', { id: order.id, model }) }}>رزرو دستگاه آزاد</FormBtn>
}
