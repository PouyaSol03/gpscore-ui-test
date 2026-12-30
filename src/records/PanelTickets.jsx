// The live parts of the organisation's and the reseller's support pages.
import { useState } from 'react'
import { PlateCell, Chip } from '../components/cells.jsx'
import { isNew, lastReply } from '../lib/records.js'
import { dayTime, digits } from '../mock/format.js'
import { toast } from '../mock/feedback.js'
import { act, useData } from '../mock/store.js'
import { Messages, useReply } from './Conversation.jsx'

const DRAWN = 2 // messages of the sample ticket that the page draws itself

/** owner: { customerId } or { resellerId }; sampleId: the ticket whose conversation the artboard draws */
export function usePanelTickets(owner, sampleId) {
  const [key, id] = Object.entries(owner)[0]
  const tickets = useData().tickets.filter((t) => t[key] === id)
  const [selected, setSelected] = useState(sampleId)
  const [sent, setSent] = useState(false)
  const [created, setCreated] = useState()
  const sample = tickets.find((t) => t.id === sampleId)
  const ticket = tickets.find((t) => t.id === selected) ?? sample
  const reply = useReply(ticket, false)
  const added = tickets.filter(isNew)
  const isSample = ticket.id === sampleId
  return {
    added, sample, isSample, created, reply,
    open: added.filter((t) => !t.closed).length + (sample.closed ? 0 : 1),
    sent,
    async send() { if (await reply.send()) setSent(true) },
    async create(source, topic, body) {
      if (!body.trim()) return toast('شرح درخواست را بنویسید')
      const made = await act('addTicket', { source, topic, body, ...owner, unit: topic === 'مالی' ? 'مالی' : 'فنی' })
      if (made) setCreated(made)
      return made
    },
    rows: (shown) => added.filter(shown).map((t) => {
      const last = lastReply(t)
      return (
        <tr key={t.id}>
          <th scope="row"><button className="k" onClick={() => { setSelected(t.id); setSent(false) }} style={{ padding: 0, border: 0, background: 'none', color: 'var(--ink)', font: 'inherit', cursor: 'pointer' }}>{digits(t.id)}</button></th>
          <td>{t.subject}</td>
          <td><PlateCell plate={t.plate} /></td>
          <td>{last ? dayTime(last.at) : '—'}</td>
          <td><Chip tone={t.closed ? '' : 'o'}>{t.closed ? 'بسته' : 'باز'}</Chip></td>
        </tr>
      )
    }),
    title: isSample ? 'گفت‌وگوی باز' : `تیکت ${digits(ticket.id)}`,
    closed: ticket.closed,
    messages: <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}><Messages ticket={ticket} me="customer" from={isSample ? DRAWN : 0} /></div>,
    hasMessages: ticket.messages.length > (isSample ? DRAWN : 0),
  }
}
