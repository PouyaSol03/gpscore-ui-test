// Small parts the new pages share.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import FormDialog from '../components/FormDialog.jsx'
import { digits, time } from '../mock/format.js'
import { download, toast } from '../mock/feedback.js'
import { across, hourOf } from './data.js'

/** kind: '' plain, 'o' outlined, 'p' primary */
export function Btn({ icon: Shape, kind = '', to, children, className = '', ...rest }) {
  const props = { className: `btn ${kind} ${className}`.trim(), ...rest }
  const inside = <>{Shape && <Shape size={17} aria-hidden="true" />}{children}</>
  return to ? <Link to={to} {...props}>{inside}</Link> : <button type="button" {...props}>{inside}</button>
}

/** A button that opens a small form. onSubmit(values) may throw a message. */
export function FormBtn({ form, ...button }) {
  const [shown, show] = useState(false)
  return (
    <>
      <Btn {...button} onClick={() => show(true)} />
      {shown && <FormDialog {...form} onClose={() => show(false)} />}
    </>
  )
}

export function CallBtn({ mobile, icon: Shape, children }) {
  if (/^0\d{10}$/.test(mobile ?? '')) return <a className="btn" href={`tel:${mobile}`}><Shape size={17} aria-hidden="true" />{children}</a>
  return <Btn icon={Shape} onClick={() => toast(mobile ? `شماره کامل ثبت نشده است: ${digits(mobile)}` : 'شماره‌ای برای تماس ثبت نشده است')}>{children}</Btn>
}

export const Kv = ({ rows }) => (
  <dl className="kv">{rows.filter(([, v]) => v !== undefined && v !== '' && v !== false).map(([k, v]) => <div className="sb" key={k}><dt className="m nw">{k}</dt><dd>{v}</dd></div>)}</dl>
)

export const Signal = ({ value }) => (
  <span role="img" aria-label={`سیگنال ${digits(value ?? 0)} از ۴`} style={{ display: 'inline-flex', direction: 'ltr', alignItems: 'flex-end', gap: 2, height: 12 }}>
    {[1, 2, 3, 4].map((i) => <span key={i} style={{ width: 3, height: i * 3, background: i <= value ? '#1B1D1F' : '#CDD1D0' }} />)}
  </span>
)

const place = (style) => ({ position: 'absolute', ...style })
const HATCH = (c) => `repeating-linear-gradient(135deg,${c} 0 1px,transparent 1px 5px)`

/** One day of one tracker, right to left: grey while it reported, blue while it drove. */
export function DayStrip({ day, now, height = 18 }) {
  if (!day) return <span style={{ display: 'block', height, background: HATCH('#C9CECD') }} />
  const start = day.from ?? now - hourOf(now) * 36e5
  const right = (t) => across(Math.max(0, Math.min(24, (t - start) / 36e5)))
  return (
    <span role="img" aria-label={`${digits(day.moves.length)} حرکت، ${digits(day.km)} کیلومتر`} style={{ display: 'block', position: 'relative', height, background: day.until > start ? undefined : HATCH('#C9CECD') }}>
      <span style={place({ right: 0, width: right(day.until), top: height / 3, bottom: height / 3, background: '#E1E4E3' })} />
      {day.moves.map(([a, b]) => <span key={a} style={place({ right: right(a), width: across((b - a) / 36e5), minWidth: 1, top: 0, bottom: 0, background: '#1F5FD0' })} />)}
    </span>
  )
}

/** x runs right to left, a day is 2400 wide */
export const curve = (values, step, height, top = 4) => {
  const low = Math.min(...values)
  const high = Math.max(...values)
  const k = (v) => (high > low ? 0.5 + 0.5 * ((v - low) / (high - low)) : 0.7)
  return values.map((v, i) => [2400 - ((i * step) / DAY_MS) * 2400, top + (height - top) * (1 - k(v))])
}
const DAY_MS = 864e5
export const path = (points) => points.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('')

/**
 * The dark strip at the bottom: today, right to left.
 * activity from useActivity(); segs [[from, to, colour, height]] and events [[time, colour, text]] in ms.
 */
export function Tape({ now, cap, value, activity, segs = [], events = [] }) {
  const line = activity && curve(activity.today, activity.step, 100)
  const start = now - hourOf(now) * 36e5
  const at = (t) => across(Math.max(0, Math.min(24, (t - start) / 36e5)))
  return (
    <footer className="tape" aria-label="نوار امروز">
      <div className="cap"><div className="nw">{cap}</div><div className="nw" style={{ color: '#fff', fontWeight: 600, fontSize: 14 }}>{value}</div></div>
      <div className="strip">
        <span style={{ right: at(now), left: 0, top: 10, bottom: 24, background: 'repeating-linear-gradient(135deg,#2A2E32 0 1px,transparent 1px 7px)' }} />
        {line?.length > 1 && (
          <svg viewBox="0 0 2400 100" preserveAspectRatio="none" aria-hidden="true" style={{ inset: '10px 0 auto 0', width: '100%', height: 'calc(100% - 34px)' }}>
            <path d={`${path(line)}L${line.at(-1)[0]} 100L2400 100Z`} fill="#3D4449" />
            <path d={path(line)} fill="none" stroke="#AEB6BA" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </svg>
        )}
        {segs.map(([a, b, color, height = 30]) => <span key={`${a}${color}`} style={{ right: at(a), width: across((b - a) / 36e5), minWidth: 2, bottom: 24, height, background: color }} />)}
        <span style={{ right: 0, left: 0, bottom: 23, height: 1, background: '#565D62' }} />
        {events.map(([t, color, text]) => (
          <span key={`${t}${text}`} title={text ? `${time(t)}، ${text}` : undefined} style={{ right: at(t), top: 6, bottom: 24, width: 2, background: color }} />
        ))}
        <span style={{ right: at(now), top: 0, bottom: 22, width: 2, background: '#fff' }} />
        <span className="ltr" style={{ right: hourOf(now) > 21 ? `calc(${at(now)} - 48px)` : `calc(${at(now)} + 8px)`, top: 4, background: '#fff', color: '#1E2124', fontSize: 11, fontWeight: 600, lineHeight: '18px', padding: '0 6px', borderRadius: 2 }}>{time(now)}</span>
        {Array.from({ length: 13 }, (_, i) => (
          <span key={i} className="ltr" style={{ ...(i === 12 ? { left: 0 } : { right: across(i * 2), transform: i ? 'translateX(50%)' : undefined }), bottom: 4, fontSize: 11, lineHeight: '16px', color: '#9AA1A5' }}>{digits(String(i * 2).padStart(2, '0'))}</span>
        ))}
      </div>
    </footer>
  )
}

/** rows of plain values; opens in Excel with Persian text intact */
export function saveCsv(name, head, rows) {
  const cell = (x) => `"${String(x ?? '').replace(/"/g, '""').replace(/^[=+@-]/, "'$&")}"`
  download(`${name}.csv`, `\ufeff${[head, ...rows].map((r) => r.map(cell).join(',')).join('\r\n')}`, 'text/csv;charset=utf-8')
  toast('فایل خروجی دانلود شد')
}
