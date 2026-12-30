import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import FormDialog from '../components/FormDialog.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import { number } from '../mock/format.js'
import { removeWithUndo } from '../mock/store.js'
import base from '../styles/base-1.css?inline'

const NAVS = {
  crm: [['/leads', 'قیف فروش'], ['/customers', 'مشتریان'], ['/quotes', 'پیش‌فاکتورها'], ['/orders', 'سفارش‌ها'], ['/contracts', 'قراردادها'], ['/campaigns', 'کمپین‌ها']],
  fin: [['/invoices', 'فاکتورها'], ['/payments', 'پرداخت‌ها'], ['/credit', 'اعتبار'], ['/tax-settings', 'مالیات'], ['/settle', 'کمیسیون و تسویه']],
  vehicle: [['/fleet-dash', 'نمای ناوگان'], ['/vehicles', 'خودروها'], ['/service', 'سرویس و مدارک'], ['/costs', 'هزینه و سوخت'], ['/transfer', 'انتقال مالکیت']],
  install: [['/installs', 'تقویم نصب'], ['/repairs', 'تعمیرات']],
  tickets: [['/tickets', 'تیکت‌ها'], ['/complaints', 'شکایت‌ها'], ['/survey', 'رضایت'], ['/outage', 'وضعیت سرویس'], ['/help', 'راهنما']],
}

export function Shell({ css = base, active, panel = 'company', topbar = <TopbarCompany />, current, title, sub, actions, children }) {
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active={active} panel={panel} /></div>
          <div className="col">
            {topbar}
            <main className="body">
              {title && <header className="sb wr"><div><h1>{title}</h1><p className="m">{sub}</p></div><div className="f wr">{actions}</div></header>}
              {current && (
                <nav className="sn" aria-label="صفحه‌های این بخش">
                  {NAVS[active].map(([to, label]) => <Link key={to} to={to} aria-current={to === current ? 'page' : undefined}>{label}</Link>)}
                </nav>
              )}
              {children}
            </main>
          </div>
        </div>
      </div>
    </>
  )
}

export const Columns = ({ main, aside }) => (
  <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
    <div className="stk" style={{ flex: '999 1 560px' }}>{main}</div>
    <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>{aside}</aside>
  </div>
)

export function Card({ title, action, children, flush }) {
  return (
    <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
      <div className="sb ch"><h2>{title}</h2>{action}</div>
      {flush ? children : <div style={{ padding: '4px 20px 18px' }}>{children}</div>}
    </section>
  )
}

export function Stat({ label, value, note }) {
  return (
    <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
      <span className="m">{label}</span>
      <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>{value}</span>
      <span className="m s">{note}</span>
    </div>
  )
}

export function Table({ head, children }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="t">
        <thead><tr>{head.map((h) => <th scope="col" key={h}>{h}</th>)}</tr></thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}

export const Empty = ({ children }) => <p className="m" style={{ padding: '12px 20px 24px' }}>{children}</p>
export const List = ({ of, empty, head, row }) => (of.length ? <Table head={head}>{of.map(row)}</Table> : <Empty>{empty}</Empty>)

/** rows: [[label, value]]; rows without a value are left out */
export const Facts = ({ rows }) => (
  <dl className="kv">{rows.filter(([, value]) => value).map(([k, value]) => [<dt key={k}>{k}</dt>, <dd key={`${k}:`}>{value}</dd>])}</dl>
)

export function Lines({ doc }) {
  const lines = doc.lines ?? [{ title: doc.title ?? 'دستگاه، نصب و اشتراک', qty: 1, price: doc.amount, discount: 0 }]
  const net = lines.reduce((sum, l) => sum + l.qty * l.price - l.discount, 0)
  return (
    <>
      <Table head={['شرح', 'تعداد', 'قیمت واحد', 'تخفیف', 'جمع، تومان']}>
        {lines.map((l) => (
          <tr key={l.title}><th scope="row">{l.title}</th><td>{number(l.qty)}</td><td>{number(l.price)}</td><td>{l.discount ? number(l.discount) : '—'}</td><td>{number(l.qty * l.price - l.discount)}</td></tr>
        ))}
      </Table>
      <div style={{ padding: '16px 20px 18px' }}>
        <Facts rows={[doc.lines && ['جمع اقلام', number(net)], doc.lines && ['مالیات ۱۰٪', number(doc.vat)], ['قابل پرداخت', `${number(doc.amount)} تومان`]].filter(Boolean)} />
      </div>
    </>
  )
}

export function RemoveButton({ kind, record, name = record.name, to = `/${kind}` }) {
  const navigate = useNavigate()
  const remove = async () => { if (await removeWithUndo(kind, record.id, name)) navigate(to) }
  return <button className="b" onClick={remove}>حذف</button>
}

export function FormButton({ label, className = 'b', style, ...dialog }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button className={className} style={style} onClick={() => setOpen(true)}>{label}</button>
      {open && <FormDialog {...dialog} onClose={() => setOpen(false)} />}
    </>
  )
}
