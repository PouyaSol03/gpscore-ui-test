import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { DownloadSimple, Plus, SortAscending, Users } from '@phosphor-icons/react'
import { find, quoteState } from '../../lib/records.js'
import { openMenu } from '../../mock/feedback.js'
import { date, digits, number } from '../../mock/format.js'
import { act, run, useData } from '../../mock/store.js'
import { deals, latin, millions, STAGES, today, useNow } from '../data.js'
import Shell from '../Shell.jsx'
import { Btn, FormBtn, Kv, saveCsv, Tape } from '../ui.jsx'
import { ReserveBtn } from './Installs.jsx'

const ALL = 'همه مسئولان'
const SORTS = ['نزدیک‌ترین به تحویل', 'بیشترین مبلغ', 'عقب افتاده‌ها اول']
const REASONS = ['قیمت بالاتر از رقیب', 'مدل دستگاه موجود نبود', 'پاسخ دیر', 'سایر']
const MODELS = ['FMC130', 'A210', 'GT06N'].map((m) => [m, m])
const GRID = 'repeating-linear-gradient(to left,transparent 0 calc(16.6667% - 1px),#E1E4E3 calc(16.6667% - 1px) 16.6667%)'
const SHADES = [['#1B1D1F', '#fff'], ['#5F676A', '#fff'], ['#9AA2A5', '#1B1D1F'], ['#CDD1D0', '#1B1D1F']]

function Next({ deal, choose }) {
  const db = useData()
  const { kind, record: r } = deal
  if (kind === 'lead') {
    const known = r.mobile || find(db.customers, r.customerId) || db.customers.some((c) => c.name === r.name)
    return <>
      <FormBtn kind="p" form={{
        title: 'ساخت پیش‌فاکتور', submit: 'ساخت', fields: [...(known ? [] : [{ name: 'mobile', label: 'موبایل مشتری', ltr: true }]), { name: 'qty', label: 'تعداد خودرو', value: digits(r.qty) }, { name: 'model', label: 'مدل دستگاه', options: MODELS }],
        onSubmit: async ({ mobile, qty, model }) => {
          if (!known) {
            if (!/^09\d{9}$/.test(latin(mobile).replace(/\s/g, ''))) throw new Error('موبایل باید ۱۱ رقم باشد و با ۰۹ شروع شود')
            await run('edit', { kind: 'leads', id: r.id, patch: { mobile: latin(mobile).replace(/\s/g, '') } })
          }
          const quote = await run('addQuote', { leadId: r.id, qty, model, owner: r.owner })
          choose(`q:${quote.id}`)
        },
      }}>ساخت پیش‌فاکتور</FormBtn>
      <FormBtn kind="o" form={{ title: 'ثبت تماس', submit: 'ثبت', fields: [{ name: 'note', label: 'نتیجه تماس' }, { name: 'next', label: 'قدم بعدی', value: r.next }], onSubmit: ({ note, next }) => { if (!note.trim()) throw new Error('نتیجه تماس را بنویسید'); return run('edit', { kind: 'leads', id: r.id, patch: { log: [{ note, at: Date.now() }, ...(r.log ?? [])], next: next || r.next, nextTone: '', ...(r.stage === 'تازه' && { stage: 'بررسی نیاز', stageTone: '', tab: 2 }) } }) } }}>ثبت تماس</FormBtn>
      <FormBtn kind="" form={{ title: 'ثبت شکست', submit: 'ثبت', fields: [{ name: 'lostReason', label: 'دلیل', options: REASONS.map((x) => [x, x]) }], onSubmit: ({ lostReason }) => run('edit', { kind: 'leads', id: r.id, patch: { lost: true, lostReason, lostAt: Date.now(), stage: 'از دست رفت', stageTone: 'x', tab: 0 } }) }}>از دست رفت</FormBtn>
    </>
  }
  if (kind === 'quote') {
    if (!r.lines) return <FormBtn kind="p" form={{ title: 'پیش‌فاکتور با قیمت امروز', submit: 'ساخت', fields: [{ name: 'model', label: 'مدل دستگاه', options: MODELS }], onSubmit: async ({ model }) => { const q = await run('addQuote', { customerId: r.customerId, qty: r.qty, model, owner: r.owner }); choose(`q:${q.id}`) } }}>به‌روز کردن پیش‌فاکتور</FormBtn>
    if (!r.approved) return <Btn kind="p" onClick={() => act('approveQuote', { id: r.id }, 'تأیید مشتری ثبت شد')}>مشتری تأیید کرد</Btn>
    return <Btn kind="p" onClick={async () => { const o = await act('addOrder', { quoteId: r.id }, 'سفارش ثبت شد'); if (o) choose(`o:${o.id}`) }}>ثبت سفارش</Btn>
  }
  if (r.stage === 'payment') {
    const payment = db.payments.find((p) => p.orderId === r.id && p.state === 'waiting')
    if (!payment) return <p className="a">واریزی برای این سفارش در سامانه ثبت نشده است.</p>
    return <><Btn kind="p" onClick={() => act('settlePayment', { id: payment.id, accept: true }, 'پرداخت تأیید شد')}>تأیید پرداخت</Btn><Btn kind="o" onClick={() => act('settlePayment', { id: payment.id, accept: false }, 'واریز رد شد')}>رد واریز</Btn></>
  }
  if (r.stage === 'done') return <p className="g b">این سفارش تحویل شده است.</p>
  return <>{r.stage === 'allocate' && deal.reserved < r.qty && <ReserveBtn order={r} kind={deal.reserved ? 'o' : 'p'} />}<Btn kind={deal.reserved || r.stage === 'install' ? 'p' : 'o'} to="/new/installs">رفتن به تقویم نصب</Btn></>
}

export default function Sales() {
  const db = useData()
  const now = useNow()
  const [params, setParams] = useSearchParams()
  const [owner, setOwner] = useState(ALL)
  const [sort, setSort] = useState(SORTS[0])
  const all = deals(db)
  const active = all.filter((d) => d.at < 5)
  const owned = all.filter((d) => owner === ALL || d.owner === owner)
  const rows = sort === SORTS[1] ? owned.toSorted((a, b) => b.amount - a.amount) : sort === SORTS[2] ? owned.toSorted((a, b) => b.late - a.late) : owned
  const deal = all.find((d) => d.key === params.get('id')) ?? rows.find((d) => d.at < 5) ?? rows[0]
  const choose = (key) => setParams({ id: key }, { replace: true })
  const lost = REASONS.map((name) => [name, db.leads.filter((l) => l.lost && (l.lostReason ?? 'سایر') === name).length]).filter(([, n]) => n)
  const money = STAGES.slice(0, 5).map((name, i) => [name, active.filter((d) => Math.floor(d.at) === i).reduce((n, d) => n + d.amount, 0)]).filter(([, n]) => n)
  const sold = db.orders.filter((o) => o.createdAt && today(o.createdAt, now) && o.paid).reduce((n, o) => n + o.amount, 0)
  const owners = [ALL, ...new Set(all.map((d) => d.owner).filter(Boolean))]

  const r = deal?.record
  const quote = deal && (deal.kind === 'quote' ? r : deal.kind === 'order' ? find(db.quotes, r.quoteId) : undefined)
  const customer = deal && (find(db.customers, deal.customerId) ?? db.customers.find((c) => c.name === deal.name))
  const step = deal ? Math.floor(deal.at) : 0
  const steps = deal && [
    ['سرنخ', deal.kind === 'lead' ? r.source : ''], ['بررسی نیاز', deal.kind === 'lead' ? r.log?.[0] && date(r.log[0].at) : ''],
    [quote ? `پیش‌فاکتور ${digits(quote.id)}` : 'پیش‌فاکتور', quote ? quote.sent ?? (quote.createdAt && date(quote.createdAt)) : ''],
    [deal.kind === 'order' && r.paid ? 'پرداخت شد' : 'پرداخت و کالا', deal.kind === 'order' && !quote?.renew ? `${digits(deal.reserved)} رزرو` : ''],
    ['نصب', deal.kind === 'order' && !quote?.renew ? `${digits(deal.installed)} از ${digits(r.qty)}` : ''], ['فعال‌سازی و تحویل', ''],
  ]
  const share = (list, unit) => (
    <div style={{ display: 'flex', gap: 2, marginTop: 6 }}>{list.map(([name, n], i) => <div key={name} title={`${name}، ${unit(n)}`} style={{ flex: `${n} 1 0`, minWidth: 64 }}><div className="nw" style={{ height: 'calc(var(--row) - 4px)', background: SHADES[i % 4][0], color: SHADES[i % 4][1], fontWeight: 600, fontSize: 15, lineHeight: 'calc(var(--row) - 4px)', padding: '0 12px', overflow: 'hidden' }}>{unit(n)}</div><div className="nw" style={{ padding: '4px 0', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</div></div>)}</div>
  )

  return (
    <Shell
      title="خط فروش" sub={`${digits(active.length)} فرصت باز، ${millions(active.reduce((n, d) => n + d.amount, 0))} میلیون تومان`}
      commands={<>
        <Btn icon={Users} onClick={(e) => openMenu(e.currentTarget, owners, owner, setOwner)}>{owner}</Btn>
        <Btn icon={SortAscending} onClick={(e) => openMenu(e.currentTarget, SORTS, sort, setSort)}>{sort}</Btn>
        <Btn icon={DownloadSimple} onClick={() => saveCsv('خط فروش', ['مشتری', 'تعداد', 'مرحله', 'وضعیت', 'مبلغ (تومان)', 'مسئول'], rows.map((d) => [d.name, d.qty, STAGES[Math.floor(d.at)], d.text, d.amount, d.owner]))}>خروجی اکسل</Btn>
      </>}
      side={<FormBtn icon={Plus} kind="p" form={{
        title: 'ثبت سرنخ', submit: 'ثبت', fields: [{ name: 'name', label: 'نام یا شرکت' }, { name: 'contact', label: 'مسئول تماس' }, { name: 'mobile', label: 'موبایل', ltr: true }, { name: 'qty', label: 'تعداد خودرو', value: '۱' }, { name: 'city', label: 'شهر', value: 'تهران' }, { name: 'source', label: 'آشنایی', options: ['تماس تلفنی', 'سایت', 'معرفی', 'نمایشگاه'].map((x) => [x, x]) }],
        onSubmit: async (values) => {
          const mobile = latin(values.mobile).replace(/\s/g, '')
          if (!/^09\d{9}$/.test(mobile)) throw new Error('موبایل باید ۱۱ رقم باشد و با ۰۹ شروع شود')
          const lead = await run('add', { kind: 'leads', record: { ...values, mobile, kind: 'خودرو', owner: 'آرمان ربیعی', stage: 'تازه', stageTone: 'u', tab: 1, next: 'تماس اول', nextTone: '', amount: Number(latin(values.qty)) * 660000 } })
          choose(`l:${lead.id}`)
        },
      }}>ثبت سرنخ</FormBtn>}
      tape={<Tape now={now} cap="فروش پرداخت‌شده امروز" value={sold ? `${millions(sold)} میلیون تومان` : 'هنوز ثبت نشده'} events={[...db.leads, ...db.quotes, ...db.orders].filter((x) => x.createdAt && today(x.createdAt, now)).map((x) => [x.createdAt, '#6BA0FF', x.name ?? digits(x.id)])} />}
    >
      <div className="pane grow">
        <div className="fill" style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', height: 48, flex: 'none', borderBottom: '1px solid #CDD1D0', background: '#F3F4F3' }}>
            <div className="m" style={{ width: 212, flex: 'none', padding: '14px 20px', borderInlineEnd: '1px solid #D9DCDB' }}>فرصت</div>
            <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(6,minmax(0,1fr))' }}>{STAGES.map((name, i) => <div key={name} className="nw" style={{ padding: '4px 10px', borderInlineEnd: '1px solid #E1E4E3' }}><div className="b">{name}</div><div className="m" style={{ fontSize: 12, lineHeight: '18px' }}>{digits(all.filter((d) => Math.floor(d.at) === i).length)}</div></div>)}</div>
            <div className="m" style={{ width: 88, flex: 'none', padding: '4px 12px', lineHeight: '18px', borderInlineStart: '1px solid #D9DCDB', fontSize: 12 }}>میلیون<br />تومان</div><div className="m" style={{ width: 100, flex: 'none', padding: '14px 8px' }}>مسئول</div>
          </div>
          <ol className="over" style={{ display: 'flex', flexDirection: 'column' }}>{rows.map((d) => {
            const sel = d.key === deal?.key
            const p = `${((d.at / 6) * 100).toFixed(2)}%`
            const color = d.late ? '#B3261E' : '#1B1D1F'
            const abs = (style) => ({ position: 'absolute', ...style })
            return (
              <li key={d.key} style={{ flex: '1 0 32px', maxHeight: 50, display: 'flex' }}><button type="button" aria-current={sel || undefined} onClick={() => choose(d.key)} style={{ display: 'flex', width: '100%', padding: 0, alignItems: 'stretch', border: 0, borderBottom: '1px solid #E1E4E3', background: sel ? '#E4ECFA' : 'none', textAlign: 'start', cursor: 'pointer' }}>
                <span className="sb nw" style={{ width: 212, flex: 'none', padding: '0 20px', borderInlineEnd: '1px solid #D9DCDB' }}><span className="b" style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{d.name}</span><span className="m" style={{ fontSize: 12 }}>{digits(d.qty)} خودرو</span></span>
                <span style={{ position: 'relative', flex: 1, background: GRID }}>
                  <span style={abs({ right: 0, left: 0, bottom: 9, height: 2, background: '#D9DCDB' })} /><span style={abs({ right: 0, width: p, bottom: 7, height: 6, background: sel ? '#1F5FD0' : '#8B9397' })} />
                  <span style={abs({ right: p, bottom: 2, width: 16, height: 16, marginRight: -8, borderRadius: 8, border: `4px solid ${sel ? '#1F5FD0' : color}`, background: '#fff' })} />
                  <span className="nw" style={abs({ ...(d.at > 4.6 ? { right: p, transform: 'translateX(calc(100% + 14px))' } : { right: `calc(${p} + 14px)` }), top: 'calc(50% - 17px)', lineHeight: '18px', fontSize: 12, color, fontWeight: d.late ? 600 : undefined })}>{d.text}</span>
                </span>
                <span className="b nw" style={{ width: 88, flex: 'none', display: 'flex', alignItems: 'center', padding: '0 12px', borderInlineStart: '1px solid #D9DCDB' }}>{millions(d.amount)}</span>
                <span className={`nw ${d.owner ? 'm' : 'r'}`} style={{ width: 100, flex: 'none', alignSelf: 'center', padding: '0 8px', overflow: 'hidden', textOverflow: 'ellipsis' }}>{d.owner || 'بدون مسئول'}</span>
              </button></li>
            )
          })}{!rows.length && <li className="none">فرصتی در این فهرست نیست.</li>}</ol>
        </div>
        <div className="stack" style={{ flex: 'none', display: 'flex', borderTop: '1px solid #CDD1D0' }}>
          <section className="grow" style={{ padding: 'var(--gap) 20px 4px', flex: 1.6 }}><h2 className="b" style={{ fontSize: 14 }}>پول در هر مرحله، میلیون تومان</h2>{share(money, millions)}</section>
          <section className="grow" style={{ padding: 'var(--gap) 20px 4px', borderInlineStart: '1px solid #E1E4E3' }}><h2 className="b" style={{ fontSize: 14 }}>چرا فروش از دست رفت</h2>{lost.length ? share(lost, digits) : <p className="m" style={{ marginTop: 12 }}>هنوز شکستی ثبت نشده است.</p>}</section>
        </div>
      </div>
      <aside className="pane end" style={{ width: 308 }}>
        {deal ? <>
          <div style={{ padding: 'var(--gap) 20px', borderBottom: '1px solid #CDD1D0' }}>
            <h2 style={{ fontSize: 20, lineHeight: '28px', fontWeight: 600 }}>{deal.name}</h2>
            <div className="m">{{ lead: `سرنخ از ${r.source ?? ''}`, quote: `پیش‌فاکتور ${digits(r.id)}`, order: `سفارش ${digits(r.id)}` }[deal.kind]}، {digits(deal.qty)} خودرو</div>
            <div style={{ marginTop: 4 }}><span style={{ fontSize: 28, lineHeight: '36px', fontWeight: 600 }}>{number(deal.amount)}</span> <span className="m">تومان</span></div>
            <div className={`b ${deal.late ? 'r' : r.paid ? 'g' : ''}`}>{deal.late ? 'دیر شده، ' : ''}{deal.text}</div>
          </div>
          <ol style={{ padding: '6px 20px', borderBottom: '1px solid #E1E4E3' }}>{steps.map(([name, note], i) => {
            const [past, here] = [i < step || deal.at > 5, i === step && deal.at < 5]
            return <li key={i} className="row" style={{ height: 'var(--row)', position: 'relative' }}>{i < 5 && <span style={{ position: 'absolute', right: 7, top: 'calc(50% + 8px)', height: 'calc(100% - 16px)', width: 2, background: past ? '#1F5FD0' : '#D9DCDB' }} />}<span style={{ width: 16, height: 16, borderRadius: 8, flex: 'none', ...(past ? { background: '#1F5FD0' } : { border: here ? '4px solid #1F5FD0' : '2px solid #B9BFBE', background: '#fff' }) }} /><span className={`grow nw ${here ? 'b' : past ? '' : 'm'}`}>{name}</span><span className="m nw">{note}</span></li>
          })}</ol>
          <div style={{ padding: 'var(--gap) 20px', borderBottom: '1px solid #E1E4E3' }}><div className="b" style={{ marginBottom: 10 }}>قدم بعد</div><div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}><Next key={deal.key} deal={deal} choose={choose} /></div></div>
          <Kv rows={[['مشتری', customer && <Link className="l" to={`/customer?id=${customer.id}`}>{customer.name}</Link>], ['مسئول تماس', r.contact ?? customer?.contact], ['شهر', r.city || customer?.city], ['کارشناس', deal.owner], ['قدم بعدی', deal.kind === 'lead' && r.next], ['اعتبار', deal.kind === 'quote' && (r.validTo ?? (r.validUntil && date(r.validUntil)))], ['وضعیت', deal.kind === 'quote' && quoteState(r).status], ['تمدید اشتراک', quote?.renew && `${digits(quote.qty)} خودرو`]]} />
        </> : <p className="none">فرصتی انتخاب نشده است.</p>}
      </aside>
    </Shell>
  )
}
