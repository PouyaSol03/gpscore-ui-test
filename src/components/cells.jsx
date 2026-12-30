import { Link } from 'react-router-dom'
import { isNew, linkTo, SAMPLE } from '../lib/records.js'
import { digits } from '../mock/format.js'
import Plate from './Plate.jsx'

const INK = { color: 'var(--ink)' }

/** Status label. tone: v ok, o attention, x problem, u info, '' neutral */
export const Chip = ({ tone = '', children }) => <span className={`g ${tone}`}>{children}</span>
/** A chip only when there is a tone, otherwise plain text. */
export const Maybe = ({ tone, children }) => (tone ? <Chip tone={tone}>{children}</Chip> : children)
export const Sub = ({ children }) => <span className="m s" style={{ display: 'block' }}>{children}</span>
export const Ltr = ({ children }) => <bdi dir="ltr">{children}</bdi>
export const To = ({ to, children }) => <Link className="k" style={INK} to={to}>{children}</Link>
export const PlateCell = ({ plate, width = 130, none = '—' }) => (plate ? <Plate serial={plate} width={width} style={{ flex: 'none' }} /> : none)

/** Document number. The artboard leaves most sample numbers unlinked; `always` links those too. */
export function Num({ kind, record, always }) {
  const text = digits(record.id)
  return always || isNew(record) || SAMPLE[kind] === record.id ? <To to={linkTo(kind, record.id)}>{text}</To> : text
}

const DOT = { viewBox: '0 0 16 16', width: '10', height: '10', 'aria-hidden': true, style: { flex: 'none' } }
const STATES = {
  online: ['v', 'آنلاین', <circle cx="8" cy="8" r="5.500" fill="var(--success)" />],
  unknown: ['o', 'نامشخص', <circle cx="8" cy="8" r="4.500" fill="var(--surface)" stroke="var(--warning)" strokeWidth="2.500" />],
  offline: ['x', 'آفلاین', <path d="M4 4l8 8M12 4l-8 8" stroke="var(--danger)" strokeWidth="2.500" strokeLinecap="round" />],
}
export function DeviceState({ state = 'online' }) {
  const [tone, text, shape] = STATES[state]
  return <Chip tone={tone}><svg {...DOT}>{shape}</svg>{text}</Chip>
}

export function Battery({ value }) {
  const width = 0.16 * value
  return (
    <span className="f s" style={{ gap: '5px' }} role="img" aria-label={`باتری ${digits(value)} درصد`}>
      <svg viewBox="0 0 24 12" width="24" height="12" aria-hidden="true">
        <rect x="3" y=".75" width="20" height="10.500" rx="2.500" fill="none" stroke="var(--faint)" strokeWidth="1.500" />
        <rect x="0" y="4" width="2" height="4" rx="1" fill="var(--faint)" />
        <rect x={(21 - width).toFixed(1)} y="3" width={width.toFixed(1)} height="6" rx="1" fill={value < 20 ? 'var(--red)' : 'var(--success)'} />
      </svg>
      {`${digits(value)}٪`}
    </span>
  )
}

export function Signal({ value }) {
  const color = ['var(--red)', 'var(--red)', 'var(--amber)', 'var(--success)', 'var(--success)'][value]
  return (
    <span className="f s" style={{ gap: '5px' }} role="img" aria-label={`GSM: ${digits(value)} از ۴`}>
      <svg viewBox="0 0 17 12" width="17" height="12" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => <rect key={i} x={i * 4.5} y={9 - i * 3} width="3" height={3 + i * 3} rx="1" fill={i < value ? color : 'var(--border-strong)'} />)}
      </svg>
      <span className="m">GSM</span>
    </span>
  )
}

export const customerOptions = (db) => db.customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)
