// How records relate and what their status reads as. Values the artboard prints for its samples win over computed ones.
import { date, day, digits, number } from '../mock/format.js'

const PAGES = { customers: '/customer', vehicles: '/vehicle', devices: '/device', leads: '/lead', quotes: '/quote', orders: '/order', contracts: '/contract', invoices: '/invoice', tickets: '/ticket', installs: '/install-job' }
// The record each artboard detail page shows; it opens that page, all others open the live view.
export const SAMPLE = { customers: 'sepehr', vehicles: 'v1', devices: '5100214', leads: 'l1', quotes: '1405-3402', orders: '1405-812', contracts: '1405-118', invoices: '1405-2260', tickets: '2214' }

export const linkTo = (kind, id) => (SAMPLE[kind] === id ? PAGES[kind] : `${PAGES[kind]}?id=${encodeURIComponent(id)}`)
export const isNew = (r) => r.createdAt !== undefined
export const listed = (list) => list.filter((r) => r.listed !== false)
export const find = (list, id) => list.find((r) => r.id === id)

export const customerName = (db, id) => find(db.customers, id)?.name ?? '—'
export const ticketFrom = (db, t) => (t.resellerId ? find(db.resellers, t.resellerId)?.name : customerName(db, t.customerId)) ?? '—'
export const driverOf = (db, v) => db.drivers.find((d) => d.vehicleId === v.id)?.name || v.driverLabel || 'بدون راننده'
export const deviceOf = (db, v) => db.devices.find((d) => d.vehicleId === v.id)
export const plateOf = (db, d) => (d.vehicleId ? find(db.vehicles, d.vehicleId)?.plate : d.plate) || ''
export const freeVehicles = (db) => db.vehicles.filter((v) => !v.deviceModel && !deviceOf(db, v))
export const freeDevices = (db) => db.devices.filter((d) => !d.vehicleId && !d.plate && !d.orderId)

export const quoteState = (q) => {
  if (q.status) return q
  if (q.approved) return { status: 'تأیید شد', statusTone: 'v', tab: 2 }
  return q.validUntil < Date.now() ? { status: 'منقضی', statusTone: '', tab: 3 } : { status: 'منتظر تأیید', statusTone: 'o', tab: 1 }
}

const STAGES = { payment: ['پرداخت', 'o', 1], allocate: ['تخصیص', 'u', 2], install: ['نصب', 'u', 3], done: ['تحویل شد', 'v', 4] }
export function orderState(db, o) {
  if (o.status) return o
  const [status, statusTone, tab] = STAGES[o.stage]
  const reserved = db.devices.filter((d) => d.orderId === o.id).length
  const full = reserved >= o.qty
  return {
    status, statusTone, tab, reserved,
    payLabel: o.paid ? 'کامل' : 'منتظر تأیید', payTone: o.paid ? 'v' : 'o',
    goodsLabel: full ? 'کامل' : reserved ? `${digits(reserved)} از ${digits(o.qty)} رزرو` : '—', goodsTone: full ? 'v' : '',
    installLabel: o.installed ? `${digits(o.installed)} از ${digits(o.qty)}` : '—',
    promise: day(o.promiseAt), promiseTone: o.stage !== 'done' && o.promiseAt < Date.now() ? 'x' : '',
  }
}

export function contractState(c) {
  if (c.status) return c
  if (!c.signed) return { status: 'منتظر امضا', statusTone: 'o', tab: 2, start: '—', end: '—' }
  const end = new Date(c.signedAt)
  end.setMonth(end.getMonth() + c.months)
  const left = Math.ceil((end - Date.now()) / 864e5)
  return { start: date(c.signedAt), end: date(end.getTime()), ...(left > 30 ? { status: 'جاری', statusTone: 'v', tab: 1 } : { status: left > 0 ? `${digits(left)} روز مانده` : 'پایان‌یافته', statusTone: 'x', tab: 3 }) }
}

export function invoiceState(i) {
  if (i.paid) return { status: 'پرداخت‌شده', statusTone: 'v', tab: 1 }
  if (i.status) return i
  const late = Math.floor((Date.now() - i.dueAt) / 864e5)
  return late > 0 ? { status: `${digits(late)} روز گذشته`, statusTone: 'x', tab: 3 } : { status: 'باز', statusTone: 'o', tab: 2 }
}

export const paymentState = (p) => ({ waiting: { status: 'منتظر تأیید', statusTone: 'u', tab: 1 }, accepted: { status: 'تأیید شد', statusTone: 'v', tab: 0 }, rejected: { status: 'رد شد', statusTone: 'x', tab: 0 } })[p.state] ?? p

export function vehicleState(db, v) {
  if (v.status) return v
  const device = deviceOf(db, v)
  const left = v.subscriptionEnd && Math.ceil((v.subscriptionEnd - Date.now()) / 864e5)
  return {
    status: device ? 'آنلاین' : 'بدون دستگاه', statusTone: device ? 'v' : '', online: !!device,
    subscription: left ? `${digits(left)} روز` : 'ندارد', subscriptionTone: left && left < 30 ? 'o' : '',
  }
}

export function ticketDue(t) {
  if (t.closed) return { text: '—' }
  if (t.dueLabel) return { text: t.dueLabel, late: t.dueTone === 'x' }
  const left = t.dueAt - Date.now()
  if (left <= 0) return { text: 'گذشته', late: true }
  return left < 36e5 ? { text: `${digits(Math.ceil(left / 6e4))} دقیقه`, late: true } : { text: `${digits(Math.ceil(left / 36e5))} ساعت` }
}
export const ticketState = (t) => (t.closed ? { status: 'بسته', statusTone: '' } : t.status ? t : { status: 'باز', statusTone: 'u' })
export const lastReply = (t) => t.messages.findLast((m) => m.staff)

export function customerSummary(db, c) {
  const vehicles = db.vehicles.filter((v) => v.customerId === c.id)
  const added = vehicles.filter(isNew)
  const ends = added.map((v) => v.subscriptionEnd).filter(Boolean)
  const owed = db.invoices.filter((i) => i.customerId === c.id && isNew(i) && !i.paid).reduce((sum, i) => sum + i.amount, c.debt ?? 0)
  return {
    vehicles, fleet: (c.fleet ?? 0) + added.length,
    renewal: c.renewal ?? (ends.length ? date(Math.min(...ends)) : '—'), renewalTone: c.renewalTone,
    debt: owed ? `${number(owed)} بدهکار` : '۰',
    openTickets: db.tickets.filter((t) => t.customerId === c.id && !t.closed),
  }
}
