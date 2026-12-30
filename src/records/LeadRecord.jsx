import { Chip, Num, To } from '../components/cells.jsx'
import NewQuoteButton from '../components/NewQuoteButton.jsx'
import { find, isNew, linkTo } from '../lib/records.js'
import { date, digits } from '../mock/format.js'
import { act, run, useData } from '../mock/store.js'
import { Card, Columns, Facts, FormButton, List, RemoveButton, Shell } from './parts.jsx'

export default function LeadRecord({ record: l }) {
  const db = useData()
  const customer = find(db.customers, l.customerId)
  const quotes = db.quotes.filter((q) => q.leadId === l.id)
  const log = l.log ?? []
  return (
    <Shell
      active="crm" current="/leads" title={l.name} sub={`سرنخ از ${l.source}${isNew(l) ? `، ثبت ${date(l.createdAt)}` : ''}`}
      actions={<>
        {isNew(l) && !quotes.length && <RemoveButton kind="leads" record={l} />}
        {!l.lost && <button className="b" onClick={() => act('edit', { kind: 'leads', id: l.id, patch: { lost: true, stage: 'از دست رفت', stageTone: 'x', tab: 0 } })}>ثبت شکست</button>}
        {!l.lost && (l.mobile || customer) && <NewQuoteButton lead={l}>ساخت پیش‌فاکتور</NewQuoteButton>}
      </>}
    >
      <Columns
        main={<>
          <Card title="نیاز مشتری"><Facts rows={[['تعداد خودرو', digits(l.qty)], ['نوع', l.kind], ['زمان خرید', l.when], ['خواسته‌ها', l.needs?.join('، ')]]} /></Card>
          <Card
            title="فعالیت‌ها"
            action={<FormButton label="ثبت تماس" title="ثبت تماس" submit="ثبت" onSubmit={({ note, next }) => run('edit', { kind: 'leads', id: l.id, patch: { log: [{ note, at: Date.now() }, ...log], next: next || l.next, nextTone: '' } })}
              fields={[{ name: 'note', label: 'نتیجه تماس' }, { name: 'next', label: 'قدم بعدی', value: l.next }]} />}
          >
            {log.length === 0 && <p className="m">هنوز تماسی ثبت نشده است.</p>}
            {log.map((x) => <div className="li" key={x.at}><span className="x1">{x.note}</span>{date(x.at)}</div>)}
          </Card>
          <Card title="پیش‌فاکتورها" flush>
            <List of={quotes} empty="پیش‌فاکتوری ندارد." head={['شماره', 'خودرو']} row={(q) => <tr key={q.id}><th scope="row"><Num kind="quotes" record={q} /></th><td>{digits(q.qty)}</td></tr>} />
          </Card>
        </>}
        aside={
          <Card title="مسئول تماس">
            <Facts rows={[['نام', l.contact], ['موبایل', l.mobile && <bdi dir="ltr">{digits(l.mobile)}</bdi>], ['شهر', l.city], ['مرحله', <Chip tone={l.stageTone}>{l.stage}</Chip>], ['قدم بعدی', l.next], ['کارشناس', l.owner], ['مشتری', customer && <To to={linkTo('customers', customer.id)}>{customer.name}</To>]]} />
          </Card>
        }
      />
    </Shell>
  )
}
