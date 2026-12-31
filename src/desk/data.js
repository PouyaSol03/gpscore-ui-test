// What the new pages work out from the database and the live positions.
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { customerName, driverOf, find, isNew, listed, orderState, plateOf, quoteState, ticketDue } from '../lib/records.js'
import { getActivity, getDays, midnight, useMapData } from '../map/live.js'
import { date, digits, number } from '../mock/format.js'
import { useData } from '../mock/store.js'

export const DAY = 864e5
export const SPEED_LIMIT = 90
export const latin = (s) => String(s ?? '').replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
export const hourOf = (t) => (t - midnight(t)) / 36e5
/** Distance from the right edge of a 24 hour strip. */
export const across = (hour) => `${((hour / 24) * 100).toFixed(2)}%`
export const today = (t, now) => midnight(t) === midnight(now)
export const millions = (n) => (n / 1e6).toLocaleString('fa-IR', { maximumFractionDigits: 1 })
export const openAlerts = (db) => db.alerts.filter((a) => !a.closed).sort((a, b) => a.dueAt - b.dueAt)

export function useNow(every = 15000) {
  const [now, set] = useState(Date.now)
  useEffect(() => {
    const timer = setInterval(() => set(Date.now()), every)
    return () => clearInterval(timer)
  }, [every])
  return now
}

function useLoaded(load, key, every) {
  const [state, set] = useState({})
  useEffect(() => {
    let gone = false
    const go = () => !document.hidden && load().then((value) => { if (!gone) set({ key, value }) }, () => {})
    go()
    const timer = every && setInterval(go, every)
    return () => { gone = true; clearInterval(timer) }
  }, [key, every]) // eslint-disable-line react-hooks/exhaustive-deps -- key stands for everything load() uses
  return state.key === key ? state.value : undefined
}
export const useActivity = () => useLoaded(getActivity, 'activity', 300e3)
/** Driving times of today for the given trackers: { id: { moves, until, km } } */
export const useDays = (ids) => useLoaded(() => (ids.length ? getDays(ids, Date.now()) : Promise.resolve({})), ids.join(), 60e3)
/** The last seven days of one tracker, today first. */
export const useWeek = (id) => useLoaded(async () => {
  const start = midnight()
  const starts = Array.from({ length: 7 }, (_, i) => start - i * DAY)
  const days = await Promise.all(starts.map((from) => getDays([id], from + 1)))
  return starts.map((from, i) => ({ from, ...days[i][id] })).filter((d) => d.moves)
}, id ?? '', 300e3)

// ---- open records: the vehicle and the alert last looked at stay open while moving between pages
export const open = {}
export function useOpen(kind, fallback) {
  const [params, setParams] = useSearchParams()
  const id = params.get('id') ?? open[kind] ?? fallback
  open[kind] = id
  return [id, (next) => setParams({ id: next }, { replace: true })]
}

/** Every tracker without its position. */
export function useTrackers() {
  const db = useData()
  const { fleet } = useMapData()
  return useMemo(() => [...listed(db.devices).map((d) => ({ ...d, plate: plateOf(db, d), stored: true })), ...fleet], [db, fleet])
}

/** Tracker, vehicle, owner and driver that belong together. id is of a tracker or of a vehicle. */
export function subject(db, trackers, id) {
  let tracker = trackers.find((t) => t.id === id)
  const vehicle = db.vehicles.find((v) => v.id === (tracker?.vehicleId || id)) ?? (tracker?.plate ? db.vehicles.find((v) => v.plate === tracker.plate) : undefined)
  if (!tracker && vehicle) tracker = trackers.find((t) => t.vehicleId === vehicle.id) ?? trackers.find((t) => t.plate === vehicle.plate)
  const driver = vehicle && db.drivers.find((d) => d.vehicleId === vehicle.id)
  return {
    tracker, vehicle, driver, plate: vehicle?.plate || tracker?.plate, name: vehicle?.name ?? tracker?.type ?? 'خودرو',
    owner: vehicle ? customerName(db, vehicle.customerId) : tracker?.company || 'بدون مالک ثبت‌شده',
    driverName: vehicle ? driverOf(db, vehicle) : 'بدون راننده',
  }
}

// ---- subscriptions
/** Days left, from the stored end or from the «۸۴ روز» the sample records carry. */
const daysLeft = (end, label, now) => {
  if (end) return Math.ceil((end - now) / DAY)
  const found = /^(\d+) روز/.exec(latin(label))
  return found ? Number(found[1]) : undefined
}
export const vehicleDays = (v, now) => daysLeft(v.subscriptionEnd, v.subscription, now)

/** One line for every vehicle, and one for each customer whose vehicles are not listed one by one. */
export function renewals(db, now) {
  const quoteFor = (customerId, id) => db.quotes.find((q) => q.renew && !q.renewed && q.customerId === customerId && (id ? q.renew.includes(id) : !q.renew.length))
  const vehicles = db.vehicles.map((v) => ({ key: v.id, vehicle: v, plate: v.plate, customerId: v.customerId, count: 1, days: vehicleDays(v, now), quote: quoteFor(v.customerId, v.id) }))
  const customers = db.customers.filter((c) => c.fleet && !db.vehicles.some((v) => v.customerId === c.id))
    .map((c) => ({ key: c.id, customerId: c.id, count: c.fleet, days: daysLeft(undefined, c.renewal, now), quote: quoteFor(c.id) }))
  return [...vehicles, ...customers].filter((r) => r.days !== undefined).map((r) => ({ ...r, customer: find(db.customers, r.customerId) })).sort((a, b) => a.days - b.days)
}

// ---- sales: every open deal once, at the furthest point it has reached
export const STAGES = ['سرنخ تازه', 'بررسی نیاز', 'پیش‌فاکتور', 'پرداخت و کالا', 'نصب', 'فعال‌سازی']
export function deals(db) {
  const orders = db.orders.map((o) => {
    const state = orderState(db, o)
    const [, some, all] = /(\d+) از (\d+)/.exec(latin(state.installLabel)) ?? []
    const installed = o.installed ?? (Number(some) || 0)
    const reserved = db.devices.filter((d) => d.orderId === o.id).length
    const stage = o.stage === 'allocate' && installed ? 'install' : o.stage // part of it is on the road already
    const at = { payment: 3.25, allocate: 3.7, install: 4.1 + 0.8 * (installed / (Number(all) || o.qty)), done: 5.6 }[stage]
    const text = {
      payment: 'منتظر تأیید پرداخت', allocate: reserved ? `${digits(reserved)} از ${digits(o.qty)} دستگاه رزرو شد` : 'پرداخت شد، منتظر دستگاه',
      install: `${digits(installed)} از ${digits(o.qty)} نصب شد`, done: 'تحویل شد',
    }[stage]
    return { key: `o:${o.id}`, kind: 'order', record: o, name: customerName(db, o.customerId), customerId: o.customerId, qty: o.qty, amount: o.amount, owner: o.owner, at, text, late: state.promiseTone === 'x' && o.stage !== 'done', installed, reserved }
  })
  const same = (a) => (b) => b.name === a.name && b.qty === a.qty
  const quotes = db.quotes.filter((q) => !db.orders.some((o) => o.quoteId === q.id)).map((q) => {
    const state = quoteState(q)
    return { key: `q:${q.id}`, kind: 'quote', record: q, name: customerName(db, q.customerId), customerId: q.customerId, qty: q.qty, amount: q.amount, owner: q.owner, at: state.tab === 2 ? 2.8 : 2.4, text: state.status, late: false, expired: state.tab === 3 }
  }).filter((q, i, all) => !q.expired && !orders.some(same(q)) && all.findIndex(same(q)) === i)
  const leads = db.leads.filter((l) => !l.lost).map((l) => ({
    key: `l:${l.id}`, kind: 'lead', record: l, name: l.name, customerId: l.customerId, qty: l.qty, amount: l.amount ?? 0, owner: l.owner,
    at: { تازه: 0.5, 'بررسی نیاز': 1.5, 'پیش‌فاکتور': 2.2 }[l.stage] ?? 1, text: l.next || 'بدون قدم بعدی', late: l.nextTone === 'x',
  })).filter((l) => !db.quotes.some((q) => q.leadId === l.record.id && quotes.some((x) => x.record === q)) && !db.orders.some((o) => find(db.quotes, o.quoteId)?.leadId === l.record.id) && ![...orders, ...quotes].some(same(l)))
  return [...orders, ...quotes, ...leads].sort((a, b) => b.at - a.at)
}

/** Paid orders with something left to install and no open appointment. */
export const toSchedule = (db) => db.orders.filter((o) => o.paid && ['allocate', 'install'].includes(o.stage) && !db.installs.some((i) => i.orderId === o.id && !i.done))

// ---- the queue on the day page
/** 8, دقیقه مانده */
export function left(ms) {
  const late = ms < 0
  const minutes = Math.max(1, Math.round(Math.abs(ms) / 60e3))
  const [n, unit] = minutes < 60 ? [minutes, 'دقیقه'] : minutes < 1440 ? [Math.round(minutes / 60), 'ساعت'] : [Math.round(minutes / 1440), 'روز']
  return [digits(n), `${unit} ${late ? 'گذشته' : 'مانده'}`]
}
export function queue(db, now) {
  const items = openAlerts(db).slice(0, 3).map((a) => {
    const [big, unit] = left(a.dueAt - now)
    return { key: a.id, big, unit, title: a.title, plate: a.plate, sub: a.owner ? `در دست ${a.owner}` : 'بدون رسیدگی', act: 'رسیدگی', to: `/new/alert?id=${a.id}`, tone: a.level === 'بحرانی' ? 'r' : a.dueAt < now ? 'a' : '', hot: a.level === 'بحرانی' && !a.owner }
  })
  const pays = db.payments.filter((p) => p.state === 'waiting')
  if (pays.length) items.push({ key: 'pay', big: digits(pays.length), unit: 'واریز', title: 'منتظر تأیید پرداخت', sub: `${number(pays.reduce((n, p) => n + p.amount, 0))} تومان`, act: 'پرداخت‌ها', to: '/payments' })
  for (const t of listed(db.tickets).filter((x) => !x.closed && (x.source === 'company' || isNew(x))).slice(0, 2)) {
    const due = ticketDue(t)
    const [big, ...unit] = due.text.split(' ')
    items.push({ key: `t${t.id}`, big, unit: unit.join(' ') ? `${unit.join(' ')} مانده` : 'مهلت', title: t.subject, plate: t.plate, sub: `در دست ${t.owner}`, act: 'تیکت', to: `/ticket?id=${t.id}`, tone: due.late ? 'a' : '' })
  }
  const soon = renewals(db, now).filter((r) => r.days <= 7)
  if (soon.length) items.push({ key: 'renew', big: digits(soon.reduce((n, r) => n + r.count, 0)), unit: 'تا ۷ روز', title: 'اشتراک رو به پایان', sub: `${digits(new Set(soon.map((r) => r.customerId)).size)} مشتری`, act: 'تمدیدها', to: '/new/renewals' })
  const waiting = toSchedule(db)
  if (waiting.length) items.push({ key: 'install', big: digits(waiting.length), unit: 'سفارش', title: 'منتظر نوبت نصب', sub: waiting.slice(0, 2).map((o) => customerName(db, o.customerId)).join('، '), act: 'زمان‌بندی', to: '/new/installs' })
  for (const l of db.leads.filter((x) => !x.lost && x.nextTone === 'x').slice(0, 2)) items.push({ key: l.id, big: digits(l.qty), unit: 'خودرو', title: 'پیگیری عقب افتاده', sub: `${l.name}، ${l.next}`, act: 'فرصت', to: `/new/sales?id=l:${l.id}`, tone: 'a' })
  return items
}

/** The label installs carry for a day. */
export const dayLabel = (t) => date(midnight(t) + DAY / 2)
