import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { linkTo } from '../lib/records.js'
import { run, useData } from '../mock/store.js'
import FormDialog from './FormDialog.jsx'

/** Opens the "new quote" form. The customer is fixed when customerId or lead is given. */
export default function NewQuoteButton({ customerId, lead, children = 'پیش‌فاکتور تازه' }) {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const { customers } = useData()
  const create = async (values) => {
    const quote = await run('addQuote', { customerId, leadId: lead?.id, owner: lead?.owner, ...values })
    navigate(linkTo('quotes', quote.id))
  }
  return (
    <>
      <button className="b bp" onClick={() => setOpen(true)}>{children}</button>
      {open && (
        <FormDialog
          title="پیش‌فاکتور تازه" submit="ساخت پیش‌فاکتور" onSubmit={create} onClose={() => setOpen(false)}
          fields={[
            ...(customerId || lead ? [] : [{ name: 'customerId', label: 'مشتری', options: customers.map((c) => [c.id, c.name]) }]),
            { name: 'qty', label: 'تعداد خودرو', value: lead?.qty ?? '۱' },
            { name: 'model', label: 'مدل دستگاه', value: 'FMC130', options: ['FMC130', 'GT06N', 'A210'].map((m) => [m, m]) },
          ]}
        />
      )}
    </>
  )
}
