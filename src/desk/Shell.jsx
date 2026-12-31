import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { CaretDown, MagnifyingGlass } from '@phosphor-icons/react'
import logo from '../assets/exir-logo.png'
import PageStyle from '../lib/PageStyle.jsx'
import { find, linkTo } from '../lib/records.js'
import { useRole } from '../lib/role.jsx'
import { digits, plateText } from '../mock/format.js'
import { openMenu } from '../mock/feedback.js'
import { useData } from '../mock/store.js'
import { normalize } from '../mock/text.js'
import { open, openAlerts, subject, useTrackers } from './data.js'
import css from './desk.css?inline'
import Plate from './Plate.jsx'

const DESKS = [
  ['/new/day', 'روز کاری'], ['/new/map', 'نقشه'], ['/new/alert', 'هشدار'], ['/new/vehicle', 'ناوگان'],
  ['/new/devices', 'تجهیزات'], ['/new/installs', 'نصب'], ['/new/sales', 'فروش'], ['/new/renewals', 'تمدید و مالی'],
]
// pages that only exist in the current design
const MORE = { مشتریان: '/customers', رانندگان: '/drivers', 'سیم‌کارت‌ها': '/sims', فاکتورها: '/invoices', پرداخت‌ها: '/payments', تیکت‌ها: '/tickets', 'محدوده‌های جغرافیایی': '/geofences', فرمان‌ها: '/commands', 'همه صفحه‌ها': '/screens' }

function Find() {
  const db = useData()
  const trackers = useTrackers()
  const navigate = useNavigate()
  const input = useRef(null)
  const [query, setQuery] = useState('')
  const [chosen, choose] = useState(0)
  useEffect(() => {
    const key = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.code === 'KeyK') { e.preventDefault(); input.current.focus(); input.current.select() }
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [])
  const found = useMemo(() => {
    const q = normalize(query)
    if (!q) return []
    const has = (...words) => normalize(words.join(' ')).includes(q)
    const plates = new Set(trackers.map((t) => t.plate))
    return [
      ...DESKS.filter(([, name]) => has(name)).map(([to, name]) => ({ to, name, kind: 'صفحه' })),
      ...db.customers.filter((c) => has(c.name)).slice(0, 4).map((c) => ({ to: linkTo('customers', c.id), name: c.name, kind: 'مشتری' })),
      ...db.vehicles.filter((v) => !plates.has(v.plate) && has(v.plate, plateText(v.plate), v.name)).slice(0, 3).map((v) => ({ to: `/new/vehicle?id=${v.id}`, name: v.name, plate: v.plate, kind: 'خودرو' })),
      ...trackers.filter((t) => has(t.id, t.plate ?? '', t.plate ? plateText(t.plate) : '')).slice(0, 6).map((t) => ({ to: `/new/vehicle?id=${t.id}`, name: digits(t.name), plate: t.plate, kind: 'دستگاه' })),
    ].slice(0, 9)
  }, [query, db, trackers])
  const go = (item) => { if (!item) return; setQuery(''); input.current.blur(); navigate(item.to) }
  const key = (e) => {
    if (e.key === 'Enter') go(found[chosen])
    else if (e.key === 'Escape') setQuery('')
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); choose((chosen + (e.key === 'ArrowDown' ? 1 : -1) + found.length) % (found.length || 1)) }
  }
  return (
    <div className="find">
      <MagnifyingGlass size={16} aria-hidden="true" />
      <input ref={input} type="text" aria-label="پلاک، دستگاه یا مشتری" placeholder="پلاک، دستگاه یا مشتری" value={query} onKeyDown={key} onChange={(e) => { setQuery(e.target.value); choose(0) }} />
      <span className="key">Ctrl K</span>
      {query.trim() && (
        <div className="found">
          {found.map((item, i) => <button type="button" key={item.to} className={i === chosen ? 'on' : undefined} onClick={() => go(item)}><span className="row">{item.plate && <Plate serial={item.plate} width={84} />}{item.name}</span><span className="m">{item.kind}</span></button>)}
          {!found.length && <p className="none">چیزی پیدا نشد</p>}
        </div>
      )}
    </div>
  )
}

/**
 * Work areas and open records around every page of the new design.
 * desk: lights a work area whose own page is not the open one.
 * The page is exactly as tall as the window; only long lists scroll, inside their own pane.
 */
export default function Shell({ desk, title, sub, commands, side, tape, children }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const db = useData()
  const trackers = useTrackers()
  const user = useRole()
  const waiting = openAlerts(db)
  const vehicle = subject(db, trackers, open.vehicle ?? '5100214')
  const alert = find(db.alerts, open.alert) ?? waiting[0]
  const tabs = [
    ['/new/day', 'روز کاری'], ['/new/map', 'نقشه زنده'], alert && ['/new/alert', 'هشدار', alert.plate], ['/new/vehicle', 'پرونده', vehicle.plate], ['/new/replay', 'بازپخش', vehicle.plate],
    ['/new/devices', 'دستگاه‌ها'], ['/new/installs', 'تقویم نصب'], ['/new/sales', 'خط فروش'], ['/new/renewals', 'تمدید'],
  ].filter(Boolean)
  const current = (path, here) => (path === here ? { className: 'on', 'aria-current': 'page' } : {})
  return (
    <div className="app" dir="rtl">
      <PageStyle css={css} />
      <header className="bar">
        <Link to="/screens-new" aria-label="همه صفحه‌های طرح تازه" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img src={logo} alt="" style={{ height: 24, width: 67, display: 'block', filter: 'brightness(0) invert(1)' }} />
          <span className="brand ltr nw" style={{ color: '#fff', fontWeight: 600, fontSize: 12 }}>GPS-CORE</span>
        </Link>
        <nav className="ws" aria-label="میزهای کار">
          {DESKS.map(([path, name]) => (
            <Link key={path} to={path} {...current(path, desk ?? pathname)}>
              {name}
              {path === '/new/alert' && waiting.length > 0 && <span style={{ color: '#FF9C94', fontWeight: 600 }}>{digits(waiting.length)}</span>}
            </Link>
          ))}
          <button type="button" onClick={(e) => openMenu(e.currentTarget, Object.keys(MORE), '', (name) => navigate(MORE[name]))}>بیشتر <CaretDown size={12} aria-hidden="true" /></button>
        </nav>
        <Find />
        <div className="who row nw" style={{ gap: 8, color: '#fff' }}><span>{user.name}</span><span className="job" style={{ color: '#B4BABD' }}>{user.at}</span></div>
      </header>
      <nav className="tabs" aria-label="پرونده‌های باز">
        {tabs.map(([path, name, plate]) => (
          <Link key={path} to={path} {...current(path, pathname)}>{plate && <Plate serial={plate} width={86} />}{name}</Link>
        ))}
      </nav>
      <div className="cmd"><h1>{title}</h1><span className="sub">{sub}</span>{commands}<span style={{ flex: 1 }} />{side}</div>
      <main className="body">{children}</main>
      {tape}
    </div>
  )
}
