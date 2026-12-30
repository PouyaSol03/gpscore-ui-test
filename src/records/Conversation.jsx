import { useState } from 'react'
import { ticketFrom } from '../lib/records.js'
import { dayTime } from '../mock/format.js'
import { act, useData } from '../mock/store.js'

/** Messages saved on a ticket. `me` is the side reading it: 'staff' or 'customer'. `from` skips the ones a page draws itself. */
export function Messages({ ticket, me = 'staff', from = 0 }) {
  const db = useData()
  return ticket.messages.slice(from).map((m, i) => {
    const own = !!m.staff === (me === 'staff')
    return (
      <div key={i} style={{ maxWidth: '78%', alignSelf: own ? 'flex-end' : 'flex-start', background: own ? 'var(--primary-soft)' : 'var(--canvas)', borderRadius: '14px', padding: '10px 14px' }}>
        <span className="sb"><span className="k s">{m.staff ? m.from : me === 'customer' ? 'شما' : ticketFrom(db, ticket)}</span><span className="m s">{m.time ?? dayTime(m.at)}</span></span>
        <p style={{ whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>{m.text}</p>
      </div>
    )
  })
}

export function useReply(ticket, staff) {
  const [text, setText] = useState('')
  const send = async () => {
    const sent = await act('replyTicket', { id: ticket.id, body: text, staff })
    if (sent) setText('')
    return sent
  }
  return { text, setText, send }
}
