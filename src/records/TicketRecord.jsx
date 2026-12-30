import { PlateCell, To } from '../components/cells.jsx'
import { find, isNew, linkTo, ticketDue, ticketFrom } from '../lib/records.js'
import { dayTime, digits } from '../mock/format.js'
import { act, useData } from '../mock/store.js'
import { Messages, useReply } from './Conversation.jsx'
import { Card, Columns, Facts, RemoveButton, Shell } from './parts.jsx'

const UNITS = { فنی: ['سمیرا کاظمی', 'مهسا نوری', 'رضا مرادی'], مالی: ['فرزاد مالکی'], فروش: ['آرمان ربیعی', 'لیلا صابری'] }

export default function TicketRecord({ record: t }) {
  const db = useData()
  const reply = useReply(t, true)
  const customer = find(db.customers, t.customerId)
  const save = (patch) => act('edit', { kind: 'tickets', id: t.id, patch })
  const due = ticketDue(t)
  const state = t.closed ? 'بسته' : due.text === 'گذشته' ? 'مهلت پاسخ گذشته' : `${due.text} تا پایان مهلت`
  const owners = [...new Set([t.owner, ...(UNITS[t.unit] ?? [])])]
  return (
    <Shell
      active="tickets" current="/tickets" title={t.subject} sub={`تیکت ${digits(t.id)}، ${ticketFrom(db, t)}، ${state}`}
      actions={isNew(t) && <RemoveButton kind="tickets" record={t} name={`تیکت ${digits(t.id)}`} />}
    >
      <Columns
        main={
          <Card title="گفت‌وگو">
            {t.messages.length === 0 && <p className="m">پیامی نوشته نشده است.</p>}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}><Messages ticket={t} /></div>
            {!t.closed && (
              <div style={{ marginTop: '16px' }}>
                <label className="fd"><span>پاسخ</span><textarea placeholder="پاسخ به مشتری" value={reply.text} onChange={(e) => reply.setText(e.target.value)} /></label>
                <div className="sb" style={{ marginTop: '10px' }}><button className="b" data-mock="upload">پیوست</button><button className="b bp" onClick={reply.send}>فرستادن</button></div>
              </div>
            )}
          </Card>
        }
        aside={<>
          <Card title="مشتری و خودرو">
            <Facts rows={[['مشتری', customer ? <To to={linkTo('customers', customer.id)}>{customer.name}</To> : ticketFrom(db, t)], ['خودرو', <PlateCell plate={t.plate} />], ['ثبت', isNew(t) && dayTime(t.createdAt)]]} />
          </Card>
          <Card title="مسیر">
            <div className="stk" style={{ gap: '14px' }}>
              <label className="fd">
                <span>واحد</span>
                <select value={t.unit} disabled={t.closed} onChange={(e) => save({ unit: e.target.value, owner: UNITS[e.target.value][0] })}>{Object.keys(UNITS).map((x) => <option key={x}>{x}</option>)}</select>
              </label>
              <label className="fd">
                <span>مسئول</span>
                <select value={t.owner} disabled={t.closed} onChange={(e) => save({ owner: e.target.value })}>{owners.map((x) => <option key={x}>{x}</option>)}</select>
              </label>
              {t.closed
                ? <><p className="nt v">بسته شد. نظرسنجی برای مشتری رفت.</p><button className="b" onClick={() => save({ closed: false })}>باز کردن دوباره</button></>
                : <button className="b" onClick={() => save({ closed: true })}>بستن تیکت</button>}
            </div>
          </Card>
        </>}
      />
    </Shell>
  )
}
