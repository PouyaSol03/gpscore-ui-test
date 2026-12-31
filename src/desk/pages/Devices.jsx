import { useCallback, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowsLeftRight, CaretLeft, CaretRight, DownloadSimple, Plus, Upload, X } from '@phosphor-icons/react'
import { ago } from '../../lib/ago.js'
import { stateOf, useVehicles } from '../../map/live.js'
import { STATE_TEXT } from '../../map/marks.jsx'
import { imeiProblem, nextDevice } from '../../mock/devices.js'
import { toast } from '../../mock/feedback.js'
import { digits, number, plateText } from '../../mock/format.js'
import { run, useData } from '../../mock/store.js'
import { normalize } from '../../mock/text.js'
import { openAlerts, today, useActivity, useDays, useNow } from '../data.js'
import Mark from '../Mark.jsx'
import Plate from '../Plate.jsx'
import Shell from '../Shell.jsx'
import { Btn, DayStrip, FormBtn, saveCsv, Signal, Tape } from '../ui.jsx'

const HOUR = 36e5
const VIEWS = [
  ['online', 'آنلاین', (v) => v.state === 'online'], ['unknown', 'نامشخص', (v) => v.state === 'unknown'], ['offline', 'آفلاین', (v) => v.state === 'offline'],
  ['battery', 'باتری زیر ۲۰٪', (v) => v.battery < 20], ['silent', 'بی‌پیام بیش از یک ساعت', (v, now) => !v.seenAt || now - v.seenAt > HOUR], ['noplate', 'بدون پلاک', (v) => !v.plate], ['stored', 'ثبت‌شده در سامانه', (v) => v.stored],
]

const Leaf = ({ name, count, depth = 0, on, onClick }) => (
  <li><button type="button" className="sb" aria-pressed={on} onClick={onClick} style={{ width: '100%', height: 'calc(var(--row) - 2px)', border: 0, cursor: 'pointer', textAlign: 'start', paddingInline: `${20 + depth * 20}px 20px`, background: on ? '#E4ECFA' : 'none', fontWeight: on ? 600 : undefined }}><span>{name}</span><span className="m" style={{ fontWeight: 400 }}>{number(count)}</span></button></li>
)

export default function Devices() {
  const db = useData()
  const now = useNow()
  const go = useNavigate()
  const { list, ready } = useVehicles()
  const activity = useActivity()
  const [project, setProject] = useState('')
  const [view, setView] = useState('')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(0)
  const [picked, setPicked] = useState([])
  // as many rows as the window has room for, so the table never scrolls
  const [size, setSize] = useState(14)
  const measure = useCallback((box) => {
    if (!box) return
    const fit = () => {
      const row = parseFloat(getComputedStyle(box).getPropertyValue('--line')) || 40
      setSize(Math.max(3, Math.min(60, Math.floor((box.clientHeight - 36) / row))))
    }
    const watch = new ResizeObserver(fit)
    watch.observe(box)
    window.addEventListener('resize', fit)
    fit()
    return () => { watch.disconnect(); window.removeEventListener('resize', fit) }
  }, [])
  const change = (set) => (value) => { set(value); setPage(0) }
  const inProject = useMemo(() => list.filter((v) => !project || v.project === project), [list, project])
  const rows = useMemo(() => {
    const test = VIEWS.find(([key]) => key === view)?.[2]
    const q = normalize(query)
    return inProject.filter((v) => (!test || test(v, now)) && (!q || normalize(`${v.name} ${v.imei} ${v.place ?? ''} ${v.plate ?? ''} ${v.plate ? plateText(v.plate) : ''}`).includes(q)))
  }, [inProject, view, query, now])
  const pages = Math.max(1, Math.ceil(rows.length / size))
  const at = Math.min(page, pages - 1)
  const shown = rows.slice(at * size, (at + 1) * size)
  const days = useDays(shown.map((v) => v.id))
  const projects = [...new Set(list.map((v) => v.project).filter(Boolean))]
  const projectNames = [...new Set([...projects, ...db.projects.map((p) => p.name)])]
  const toggle = (id) => setPicked(picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id])
  const next = nextDevice(db)

  return (
    <Shell
      title="دستگاه‌ها" sub={`${number(list.length)} دستگاه در ${digits(projects.length)} پروژه`}
      commands={<>
        <input className="inp" style={{ width: 240 }} aria-label="شماره، IMEI، پلاک یا مکان" placeholder="شماره، IMEI، پلاک یا مکان" value={query} onChange={(e) => change(setQuery)(e.target.value)} />
        <Btn icon={Upload} to="/device-import">ورود گروهی</Btn>
        <Btn icon={DownloadSimple} onClick={() => saveCsv('دستگاه‌ها', ['دستگاه', 'IMEI', 'پلاک', 'پروژه', 'وضعیت', 'مکان', 'سرعت', 'باتری', 'سیگنال', 'آخرین پیام'], rows.map((v) => [v.name, v.imei, v.plate ? plateText(v.plate) : '', v.project, STATE_TEXT[stateOf(v)], v.place, v.speed, v.battery, v.signal, ago(v.seenAt, now)]))}>خروجی اکسل</Btn>
      </>}
      side={<FormBtn icon={Plus} kind="p" form={{
        title: 'دستگاه جدید', submit: 'ثبت دستگاه',
        fields: [{ name: 'imei', label: 'IMEI', value: next.f0, ltr: true }, { name: 'sim', label: 'شماره سیم‌کارت', value: next.f1, ltr: true }, { name: 'name', label: 'نام دستگاه', value: next.f2, ltr: true }, { name: 'model', label: 'مدل', options: ['FMC130', 'A210', 'GT06N'].map((m) => [m, m]) }, { name: 'project', label: 'پروژه', options: projectNames.map((p) => [p, p]) }],
        onSubmit: async (values) => {
          const problem = imeiProblem(values.imei, db.devices)
          if (problem) throw new Error(`IMEI ${problem}`)
          const device = await run('addDevice', values)
          toast(`دستگاه ${digits(device.name)} ثبت شد`, { label: 'باز کردن پرونده', run: () => go(`/new/vehicle?id=${device.id}`) })
          setProject(''); setView('stored'); setPage(0)
        },
      }}>دستگاه جدید</FormBtn>}
      tape={<Tape now={now} cap="در حرکت اکنون" value={`${number(list.filter((v) => stateOf(v) === 'moving').length)} دستگاه`} activity={activity} events={openAlerts(db).filter((a) => today(a.at, now)).map((a) => [a.at, '#FFCA0B', a.title])} />}
    >
      <aside className="pane side" style={{ width: 240 }}>
        <div className="hd"><h2>پروژه</h2></div>
        <ul style={{ padding: '4px 0' }}><Leaf name="همه" count={list.length} on={!project} onClick={() => change(setProject)('')} />{projects.map((p) => <Leaf key={p} depth={1} name={p} count={list.filter((v) => v.project === p).length} on={project === p} onClick={() => change(setProject)(p)} />)}</ul>
        <div className="hd" style={{ borderTop: '1px solid #E1E4E3' }}><h2>وضعیت و نما</h2></div>
        <ul style={{ padding: '4px 0' }}>{VIEWS.map(([key, name, test]) => <Leaf key={key} name={name} count={inProject.filter((v) => test(v, now)).length} on={view === key} onClick={() => change(setView)(view === key ? '' : key)} />)}</ul>
      </aside>
      <div className="pane grow edge">
        {picked.length > 0 && (
          <div className="row" style={{ height: 44, flex: 'none', padding: '0 20px', background: '#1B1D1F', color: '#fff', gap: 4 }}>
            <span className="b" style={{ marginInlineEnd: 16 }}>{digits(picked.length)} دستگاه انتخاب شد</span>
            <FormBtn icon={ArrowsLeftRight} className="dk" form={{ title: 'انتقال به پروژه', submit: 'انتقال', fields: [{ name: 'project', label: 'پروژه تازه', options: projectNames.map((p) => [p, p]) }], onSubmit: async (patch) => { for (const id of picked) await run('edit', { kind: 'devices', id, patch }); toast(`${digits(picked.length)} دستگاه به «${patch.project}» رفت`); setPicked([]) } }}>انتقال پروژه</FormBtn>
            <span style={{ flex: 1 }} /><Btn icon={X} className="dk" aria-label="لغو انتخاب" onClick={() => setPicked([])} />
          </div>
        )}
        <div className="scroll fill" ref={measure} style={{ overflowY: 'hidden' }}><table>
          <thead><tr>{[['انتخاب', 4], ['دستگاه', 8], ['پلاک', 11], ['پروژه', 12], ['حرکت و مکان', 18], ['سرعت', 6], ['۲۴ ساعت امروز، از راست', 18], ['باتری', 7], ['سیگنال', 6], ['آخرین پیام', 10]].map(([t, w], i) => <th scope="col" key={t} style={{ width: `${w}%` }}>{i ? t : <span style={{ position: 'absolute', clipPath: 'inset(50%)' }}>{t}</span>}</th>)}</tr></thead>
          <tbody>{shown.map((v) => (
            <tr key={v.id} className={picked.includes(v.id) ? 'on' : undefined}>
              <td>{v.stored && <input type="checkbox" className="pick0" aria-label={`انتخاب ${v.name}`} checked={picked.includes(v.id)} onChange={() => toggle(v.id)} />}</td>
              <th scope="row"><Link to={`/new/vehicle?id=${v.id}`} className="ltr">{v.name}</Link></th>
              <td><Plate serial={v.plate} width={92} /></td>
              <td>{v.project}</td>
              <td style={{ maxWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis' }}><Link to={`/new/map?id=${v.id}`} className="row" style={{ gap: 8 }}><Mark state={stateOf(v)} size={14} />{v.place || 'بدون موقعیت'}</Link></td>
              <td><span className={v.speed ? 'b' : 'm'}>{digits(v.speed)}</span></td>
              <td><Link to={`/new/replay?id=${v.id}`} aria-label={`بازپخش امروز ${v.name}`}><DayStrip day={days?.[v.id]} now={now} /></Link></td>
              <td><span className={v.battery < 20 ? 'r b' : undefined}>{digits(v.battery)}٪</span></td>
              <td><Signal value={v.signal} /></td>
              <td><span className={v.state === 'offline' ? 'r' : v.state === 'unknown' ? 'a' : 'm'}>{ago(v.seenAt, now)}</span></td>
            </tr>
          ))}</tbody>
        </table></div>
        {ready && !shown.length && <p className="none">دستگاهی با این شرط پیدا نشد.</p>}
        <div className="sb" style={{ height: 44, borderTop: '1px solid #E1E4E3', padding: '0 20px' }}>
          <span className="m">{rows.length ? `${number(at * size + 1)} تا ${number(at * size + shown.length)} از ${number(rows.length)}` : ''}</span>
          <span className="row" style={{ gap: 4 }}><Btn icon={CaretRight} disabled={!at} onClick={() => setPage(at - 1)}>قبلی</Btn><Btn disabled={at >= pages - 1} onClick={() => setPage(at + 1)}>بعدی <CaretLeft size={16} aria-hidden="true" /></Btn></span>
        </div>
      </div>
    </Shell>
  )
}
