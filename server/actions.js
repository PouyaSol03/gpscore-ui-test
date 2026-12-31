// Everything the app can change. Each action gets a copy of the database; if it throws, nothing is saved.
import { UserError } from './db.js'

const HOUR = 3600e3
const DAY = 24 * HOUR
const YEAR = 365 * DAY
export const PRICES = { A210: 2400000, FMC130: 3200000, GT06N: 1480000, install: 450000, subscription: 480000, sim: 180000 }
const DEADLINES = { 'بحرانی، خودرو در خطر': 2, مهم: 4, عادی: 24 }
const STAFF = { فنی: 'سمیرا کاظمی', مالی: 'فرزاد مالکی', فروش: 'آرمان ربیعی' }
// Tab of the ticket list each subject belongs to; the others show under «همه» only.
const TICKET_TAB = { 'موقعیت به‌روز نمی‌شود': 1, 'دستگاه روشن نمی‌شود': 1, دستگاه: 1, 'پرداخت و تمدید': 2, مالی: 2, نصب: 4 }

const KINDS = ['customers', 'vehicles', 'drivers', 'devices', 'sims', 'leads', 'quotes', 'orders', 'contracts', 'invoices', 'payments', 'installs', 'tickets', 'resellers', 'suppliers', 'campaigns', 'rules', 'repairs', 'purchases', 'stockRequests', 'groups', 'projects', 'geofences', 'routes', 'places', 'accounts', 'missions', 'alerts']

const fail = (message) => { throw new UserError(message) }
const latin = (value) => String(value ?? '')
  .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
  .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
  .replace(/[\s\u200c\u200e\u200f]/g, '')
const text = (value) => String(value ?? '').trim()
const year = () => new Intl.DateTimeFormat('en-u-ca-persian', { year: 'numeric' }).formatToParts(new Date()).find((p) => p.type === 'year' || p.type === 'relatedYear').value

const table = (db, kind) => (KINDS.includes(kind) ? db[kind] : fail(`جدول ناشناخته: ${kind}`))
const get = (db, kind, id) => table(db, kind).find((r) => r.id === id) ?? fail('این رکورد دیگر وجود ندارد')
const required = (value, message) => text(value) || fail(message)

function insert(db, kind, record) {
  const row = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), createdAt: Date.now(), ...record }
  table(db, kind).unshift(row)
  return row
}

// 1405-3402 -> 1405-3403
function nextNumber(db, kind) {
  const last = Math.max(0, ...db[kind].map((r) => Number(String(r.id).split('-')[1]) || 0))
  return `${year()}-${last + 1}`
}

function count(value, message = 'تعداد باید عددی بین ۱ تا ۱۰۰۰ باشد') {
  const n = Number(latin(value))
  return Number.isInteger(n) && n >= 1 && n <= 1000 ? n : fail(message)
}

const MODELS = ['A210', 'FMC130', 'GT06N']

// Without a model the quote covers only the subscription and SIM package.
function quoteTotals(qty, model) {
  if (model && !MODELS.includes(model)) fail('مدل دستگاه را انتخاب کنید')
  const lines = [
    ...(model ? [
      { title: `دستگاه ${model}`, qty, price: PRICES[model], discount: qty >= 10 ? qty * PRICES[model] * 0.05 : 0 },
      { title: 'نصب در محل مشتری', qty, price: PRICES.install, discount: 0 },
    ] : []),
    { title: 'اشتراک سالانه نرم‌افزار', qty, price: PRICES.subscription, discount: 0 },
    { title: 'بسته سیم‌کارت سالانه', qty, price: PRICES.sim, discount: 0 },
  ]
  const net = lines.reduce((sum, l) => sum + l.qty * l.price - l.discount, 0)
  return { lines, net, vat: Math.round(net * 0.1), amount: net + Math.round(net * 0.1) }
}

const point = (p) => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite) && Math.abs(p[0]) <= 90 && Math.abs(p[1]) <= 180
const points = (list, least, message) => (Array.isArray(list) && list.length >= least && list.length <= 5000 && list.every(point)) || fail(message)
const freeName = (db, kind, r, self) => {
  required(r.name, 'نام را بنویسید')
  if (db[kind].some((x) => x.name === text(r.name) && x.id !== self)) fail('این نام قبلاً ثبت شده است')
}

const checks = {
  geofences(db, r, self) {
    freeName(db, 'geofences', r, self)
    points(r.points, { دایره: 1, چندضلعی: 3, مسیر: 2 }[r.shape] ?? fail('نوع محدوده نامعتبر است'), 'شکل روی نقشه کامل نیست')
  },
  routes(db, r, self) {
    freeName(db, 'routes', r, self)
    points(r.path, 2, 'مسیر روی نقشه ساخته نشده است')
  },
  places(db, r, self) {
    freeName(db, 'places', r, self)
    points([r.at], 1, 'جای نقطه را روی نقشه بزنید')
  },
  customers(db, r, self) {
    required(r.name, r.type === 'شرکت' ? 'نام شرکت را بنویسید' : 'نام و نام خانوادگی را بنویسید')
    r.mobile = latin(r.mobile)
    if (!/^09\d{9}$/.test(r.mobile)) fail('موبایل باید ۱۱ رقم باشد و با ۰۹ شروع شود')
    const same = db.customers.find((c) => c.mobile === r.mobile && c.id !== self)
    if (same) fail(`این موبایل قبلاً برای «${same.name}» ثبت شده است`)
  },
  devices(db, r, self) {
    r.imei = latin(r.imei)
    if (!/^\d{15}$/.test(r.imei)) fail('IMEI باید ۱۵ رقم باشد')
    if (db.devices.some((d) => d.imei === r.imei && d.id !== self)) fail('IMEI تکراری است، قبلاً ثبت شده')
    required(r.name, 'نام دستگاه را بنویسید')
    if (r.vehicleId) freeVehicle(db, r.vehicleId, self)
  },
  vehicles(db, r, self) {
    if (!/^IR\d{2}-\d{3}[A-Za-z]\d{2}$/.test(r.plate)) fail('پلاک کامل نیست')
    if (db.vehicles.some((v) => v.plate === r.plate && v.id !== self)) fail('این پلاک روی خودروی دیگری فعال است')
    required(r.name, 'مدل خودرو را بنویسید')
    get(db, 'customers', r.customerId)
  },
  sims(db, r, self) {
    r.number = latin(r.number)
    if (!/^09\d{9}$/.test(r.number)) fail('شماره سیم‌کارت باید ۱۱ رقم باشد')
    if (db.sims.some((s) => s.number === r.number && s.id !== self)) fail('این شماره تکراری است')
    if (r.iccid !== undefined && !/^\d{16,20}$/.test(r.iccid = latin(r.iccid))) fail('ICCID باید ۱۶ تا ۲۰ رقم باشد')
    if (r.deviceId && db.sims.some((s) => s.deviceId === r.deviceId && s.id !== self)) fail('این دستگاه سیم‌کارت دارد')
  },
  drivers(db, r) { required(r.name, 'نام راننده را بنویسید'); if (!/^09\d{9}$/.test(r.mobile = latin(r.mobile))) fail('موبایل باید ۱۱ رقم باشد و با ۰۹ شروع شود') },
  repairs(db, r) { if (!/^\d{15}$/.test(r.imei = latin(r.imei))) fail('IMEI باید ۱۵ رقم باشد') },
  leads(db, r) { required(r.name, 'نام یا شرکت را بنویسید'); r.qty = count(r.qty) },
}

function freeVehicle(db, vehicleId, self) {
  get(db, 'vehicles', vehicleId)
  if (db.devices.some((d) => d.vehicleId === vehicleId && d.id !== self)) fail('این خودرو دستگاه فعال دارد')
}

// What stops a record from being deleted.
const uses = {
  customers: [['vehicles', 'خودرو'], ['quotes', 'پیش‌فاکتور'], ['orders', 'سفارش'], ['contracts', 'قرارداد'], ['invoices', 'فاکتور'], ['payments', 'پرداخت'], ['tickets', 'تیکت']],
}
const digits = (n) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])

function addInvoice(db, { customerId, title, lines, vat, amount, paid, orderId, dueDays = 7 }) {
  return insert(db, 'invoices', {
    id: nextNumber(db, 'invoices'), customerId, title, lines, vat, amount, orderId, paid: !!paid,
    dueAt: Date.now() + dueDays * DAY,
  })
}

// A paid renewal adds a year to what is left.
function extend(db, quote) {
  const yearFrom = (end) => Math.max(Date.now(), end || 0) + YEAR
  for (const v of db.vehicles.filter((x) => quote.renew.includes(x.id))) {
    v.subscriptionEnd = yearFrom(v.subscriptionEnd ?? Date.now() + (Number(latin(v.subscription).match(/^\d+/)?.[0]) || 0) * DAY)
    v.subscription = `${digits(Math.ceil((v.subscriptionEnd - Date.now()) / DAY))} روز`
    v.subscriptionTone = ''
  }
  const customer = get(db, 'customers', quote.customerId)
  if (!quote.renew.length) {
    customer.renewal = new Date(yearFrom(Date.now() + (Number(latin(customer.renewal).match(/^(\d+)روز/)?.[1]) || 0) * DAY)).toLocaleDateString('fa-IR', { day: 'numeric', month: 'long', year: 'numeric' })
    customer.renewalTone = ''
  }
  quote.renewed = true
}

const openAlert = (db, id) => {
  const row = get(db, 'alerts', id)
  return row.closed ? fail('این هشدار بسته شده است') : row
}
const note = (row, by, message) => row.log.unshift({ at: Date.now(), text: message, by })

export const actions = {
  add(db, { kind, record }) {
    if (['quotes', 'orders', 'invoices', 'payments', 'installs', 'tickets', 'contracts', 'alerts'].includes(kind)) fail('این رکورد عملیات جداگانه دارد')
    table(db, kind)
    const { id, createdAt, ...fields } = record ?? {}
    checks[kind]?.(db, fields)
    if (!checks[kind] && 'name' in fields) {
      required(fields.name, 'نام را بنویسید')
      if (table(db, kind).some((r) => r.name === text(fields.name))) fail('این نام قبلاً ثبت شده است')
    }
    if (kind === 'purchases') return insert(db, kind, { ...fields, id: `${year()}-0${65 + db.purchases.length}` })
    if (kind === 'stockRequests') return insert(db, kind, { ...fields, id: `${year()}-${512 + db.stockRequests.length}`, sent: false })
    if (kind === 'repairs') return insert(db, kind, { ...fields, id: `T${207 + db.repairs.length}`, done: false })
    return insert(db, kind, fields)
  },

  edit(db, { kind, id, patch }) {
    const row = get(db, kind, id)
    const { id: _, createdAt, ...fields } = patch
    const next = { ...row, ...fields }
    if (['geofences', 'routes', 'places'].includes(kind) || Object.keys(fields).some((k) => ['name', 'mobile', 'imei', 'plate', 'number'].includes(k) && fields[k] !== row[k])) checks[kind]?.(db, next, id)
    return Object.assign(row, next)
  },

  remove(db, { kind, id }) {
    const row = get(db, kind, id)
    for (const [other, label] of uses[kind] ?? []) {
      const n = db[other].filter((r) => r.customerId === id).length
      if (n) fail(`«${row.name}» ${digits(n)} ${label} دارد و پاک نمی‌شود`)
    }
    if (kind === 'invoices' || kind === 'payments') fail('سند مالی پاک نمی‌شود')
    if (kind === 'orders' && row.paid) fail('سفارش پرداخت‌شده پاک نمی‌شود')
    if (kind === 'vehicles') {
      for (const other of ['devices', 'drivers']) db[other].forEach((r) => { if (r.vehicleId === id) r.vehicleId = '' })
    }
    if (kind === 'devices') {
      if (row.orderId) fail('این دستگاه به یک سفارش تخصیص یافته است')
      db.sims.forEach((s) => { if (s.deviceId === id) Object.assign(s, { deviceId: '', status: 'آماده', statusTone: '' }) })
    }
    if (kind === 'quotes' && [...db.orders, ...db.contracts].some((r) => r.quoteId === id)) fail('این پیش‌فاکتور سفارش یا قرارداد دارد')
    if (kind === 'orders') db.payments = db.payments.filter((p) => p.orderId !== id)
    db[kind] = db[kind].filter((r) => r.id !== id)
    return row
  },

  restore(db, { kind, record }) {
    if (table(db, kind).some((r) => r.id === record.id)) fail('این رکورد وجود دارد')
    if (kind === 'devices' && record.sim) db.sims.forEach((s) => { if (s.number === record.sim && !s.deviceId) Object.assign(s, { deviceId: record.id, status: 'فعال', statusTone: 'v' }) })
    db[kind].unshift(record)
    db[kind].sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0))
  },

  // One vehicle has one driver and one device.
  assignDriver(db, { driverId, vehicleId }) {
    const driver = get(db, 'drivers', driverId)
    delete get(db, 'vehicles', vehicleId).driverLabel
    db.drivers.forEach((d) => { if (d.vehicleId === vehicleId) d.vehicleId = '' })
    driver.vehicleId = vehicleId
  },

  attachDevice(db, { deviceId, vehicleId }) {
    const device = get(db, 'devices', deviceId)
    if (vehicleId) {
      freeVehicle(db, vehicleId, deviceId)
      delete get(db, 'vehicles', vehicleId).deviceModel
    }
    device.vehicleId = vehicleId
    delete device.listed
    device.plate = ''
  },

  // Takes the current tracker off a vehicle and puts a free one on it.
  swapDevice(db, { vehicleId, deviceId }) {
    const { plate } = get(db, 'vehicles', vehicleId)
    const next = get(db, 'devices', deviceId)
    if (next.vehicleId || next.plate || next.orderId) fail('این دستگاه آزاد نیست')
    db.devices.forEach((d) => { if (d.vehicleId === vehicleId || d.plate === plate) Object.assign(d, { vehicleId: '', plate: '' }) })
    actions.attachDevice(db, { deviceId, vehicleId })
  },

  // The SIM number typed on the device form is taken from stock, or added to it.
  addDevice(db, { sim, ...record }) {
    const number = latin(sim)
    if (!/^09\d{9}$/.test(number)) fail('شماره سیم‌کارت باید ۱۱ رقم باشد')
    const known = db.sims.find((s) => s.number === number)
    if (known?.deviceId) fail('این سیم‌کارت روی دستگاه دیگری است')
    const device = actions.add(db, { kind: 'devices', record: { state: 'online', speed: 0, place: 'انبار مرکزی', battery: 100, signal: 4, ...record, sim: number } })
    const active = { deviceId: device.id, status: 'فعال', statusTone: 'v' }
    if (known) Object.assign(known, active)
    else insert(db, 'sims', { number, operator: number.startsWith('091') ? 'همراه اول' : 'ایرانسل', plan: '۱۲ ماهه', usage: '۰', owner: 'شرکت', ...active })
    return device
  },

  addProject(db, { from, ...record }) {
    const project = actions.add(db, { kind: 'projects', record })
    if (from) db.devices.forEach((d) => { if (d.project === from) d.project = project.name })
    return project
  },

  addVehicle(db, { deviceId, ...record }) {
    const vehicle = actions.add(db, { kind: 'vehicles', record })
    if (deviceId) {
      if (get(db, 'devices', deviceId).vehicleId) fail('این دستگاه روی خودروی دیگری فعال است')
      actions.attachDevice(db, { deviceId, vehicleId: vehicle.id })
    }
    return vehicle
  },

  // ---- lead -> quote -> order -> payment -> allocation -> install
  leadToCustomer(db, { id }) {
    const lead = get(db, 'leads', id)
    let customer = db.customers.find((c) => c.id === lead.customerId || c.name === lead.name)
    if (!customer) {
      customer = actions.add(db, { kind: 'customers', record: { type: 'شرکت', name: lead.name, mobile: lead.mobile, contact: lead.contact, city: lead.city || 'تهران', reseller: 'تهران مرکز' } })
    }
    lead.customerId = customer.id
    return customer
  },

  // renew: ids of the vehicles whose subscription this quote extends once it is paid; an empty list renews the customer's whole fleet.
  addQuote(db, { customerId, leadId, qty, model, owner, renew }) {
    if (renew) {
      if (!Array.isArray(renew) || renew.some((id) => get(db, 'vehicles', id).customerId !== customerId)) fail('این خودروها مال یک مشتری نیستند')
      const busy = (q) => q.renew && q.customerId === customerId && !q.renewed && (q.approved || q.validUntil > Date.now()) && (!renew.length || !q.renew.length || q.renew.some((id) => renew.includes(id)))
      if (db.quotes.some(busy)) fail('برای تمدید این خودروها پیش‌فاکتور باز هست')
      if (renew.length) qty = renew.length
    }
    if (leadId) customerId = actions.leadToCustomer(db, { id: leadId }).id
    get(db, 'customers', customerId)
    qty = count(qty)
    const quote = insert(db, 'quotes', { id: nextNumber(db, 'quotes'), customerId, leadId, qty, model, renew, owner: owner || 'آرمان ربیعی', ...quoteTotals(qty, model), validUntil: Date.now() + 9 * DAY, approved: false })
    if (leadId) Object.assign(get(db, 'leads', leadId), { stage: 'پیش‌فاکتور', stageTone: 'o', tab: 3, next: 'تأیید پیش‌فاکتور', nextTone: '' })
    return quote
  },

  approveQuote(db, { id }) {
    const quote = get(db, 'quotes', id)
    if (!quote.lines || quote.approved) fail('این پیش‌فاکتور قابل تأیید نیست')
    quote.approved = true
    quote.approvedAt = Date.now()
  },

  addOrder(db, { quoteId }) {
    const quote = get(db, 'quotes', quoteId)
    if (!quote.approved) fail('ابتدا مشتری باید پیش‌فاکتور را تأیید کند')
    const existing = db.orders.find((o) => o.quoteId === quoteId)
    if (existing) return existing
    const order = insert(db, 'orders', { id: nextNumber(db, 'orders'), quoteId, customerId: quote.customerId, qty: quote.qty, model: quote.model, amount: quote.amount, owner: quote.owner, paid: false, stage: 'payment', promiseAt: Date.now() + 5 * DAY })
    insert(db, 'payments', { orderId: order.id, customerId: order.customerId, about: `سفارش ${digits(order.id)}`, method: 'واریز بانکی', amount: order.amount, state: 'waiting' })
    return order
  },

  settlePayment(db, { id, accept }) {
    const payment = get(db, 'payments', id)
    if (payment.state !== 'waiting') fail('این پرداخت در انتظار تأیید نیست')
    payment.state = accept ? 'accepted' : 'rejected'
    if (payment.invoiceId && accept) get(db, 'invoices', payment.invoiceId).paid = true
    if (!payment.orderId) return payment
    const order = get(db, 'orders', payment.orderId)
    if (!accept) return payment
    order.paid = true
    order.stage = order.model ? 'allocate' : 'done'
    const quote = get(db, 'quotes', order.quoteId)
    order.invoiceId = addInvoice(db, { customerId: order.customerId, title: order.model ? `${digits(order.qty)} دستگاه، نصب و اشتراک` : `اشتراک ${digits(order.qty)} خودرو`, lines: quote.lines, vat: quote.vat, amount: quote.amount, paid: true, orderId: order.id }).id
    payment.invoiceId = order.invoiceId
    if (quote.renew) extend(db, quote)
    return payment
  },

  // Reserves free devices of the ordered model.
  allocateOrder(db, { id, model }) {
    const order = get(db, 'orders', id)
    if (!order.model && MODELS.includes(model)) order.model = model
    if (!order.model) fail('مدل دستگاه را انتخاب کنید')
    if (!order.paid || order.stage === 'done') fail('پیش از تأیید پرداخت، دستگاهی تخصیص نمی‌یابد')
    const missing = order.qty - db.devices.filter((d) => d.orderId === id).length
    const free = db.devices.filter((d) => !d.vehicleId && !d.plate && !d.orderId && d.model === order.model).slice(0, missing)
    if (missing > 0 && !free.length) fail(`دستگاه ${order.model} آزاد نیست. ابتدا دستگاه بدون خودرو ثبت کنید`)
    free.forEach((d) => { d.orderId = id; delete d.listed })
    return free.length
  },

  scheduleInstall(db, { orderId, installer, day, time }) {
    const order = get(db, 'orders', orderId)
    if (!order.paid) fail('پیش از تأیید پرداخت، نصب زمان‌بندی نمی‌شود')
    if (!db.devices.some((d) => d.orderId === orderId)) fail('هنوز دستگاهی به این سفارش تخصیص نیافته است')
    const open = db.installs.find((i) => i.orderId === orderId && !i.done)
    const fields = { installer: required(installer, 'نصاب را انتخاب کنید'), day: required(day, 'روز نصب را بنویسید'), time: required(time, 'ساعت نصب را بنویسید') }
    order.stage = 'install'
    if (open) return Object.assign(open, fields)
    return insert(db, 'installs', { id: String(Math.max(2218, ...db.installs.map((i) => Number(i.id))) + 1), orderId, customerId: order.customerId, ...fields, done: false })
  },

  // pairs: [{ deviceId, vehicleId }]
  finishInstall(db, { id, pairs }) {
    const install = get(db, 'installs', id)
    if (install.done) fail('این مأموریت تمام شده است')
    if (!pairs?.length) fail('دست‌کم برای یک دستگاه خودرو انتخاب کنید')
    if (new Set(pairs.map((p) => p.vehicleId)).size < pairs.length) fail('یک خودرو برای دو دستگاه انتخاب شده است')
    const order = get(db, 'orders', install.orderId)
    for (const { deviceId, vehicleId } of pairs) {
      const device = get(db, 'devices', deviceId)
      if (device.orderId !== order.id || device.vehicleId) fail('این دستگاه برای این سفارش رزرو نشده است')
      if (get(db, 'vehicles', vehicleId).customerId !== order.customerId) fail('این خودرو مال مشتری دیگری است')
      actions.attachDevice(db, { deviceId, vehicleId })
      get(db, 'vehicles', vehicleId).subscriptionEnd = Date.now() + YEAR
    }
    install.done = true
    install.installed = pairs.length
    order.installed = (order.installed ?? 0) + pairs.length
    order.stage = order.installed >= order.qty ? 'done' : 'allocate'
    return install
  },

  addContract(db, { customerId, quoteId, kind, qty, amount, months, terms }) {
    get(db, 'customers', customerId)
    return insert(db, 'contracts', { id: nextNumber(db, 'contracts'), customerId, quoteId, kind, qty, amount, months, terms, signed: false })
  },

  signContract(db, { id }) {
    const contract = get(db, 'contracts', id)
    if (contract.signed !== false) fail('این قرارداد قبلاً امضا شده است')
    contract.signed = true
    contract.signedAt = Date.now()
  },

  addInvoice(db, { customerId, title, lines, dueDays, note }) {
    get(db, 'customers', customerId)
    const clean = lines.map((l) => ({ title: required(l.title, 'شرح قلم را بنویسید'), qty: count(l.qty), price: Math.max(0, Number(l.price) || 0), discount: 0 }))
    if (!clean.length) fail('فاکتور قلم ندارد')
    const net = clean.reduce((sum, l) => sum + l.qty * l.price, 0)
    const vat = Math.round(net * 0.1)
    return Object.assign(addInvoice(db, { customerId, title: title || clean[0].title, lines: clean, vat, amount: net + vat, dueDays }), { note })
  },

  payInvoice(db, { id }) {
    const invoice = get(db, 'invoices', id)
    if (invoice.paid !== false) fail('این فاکتور قابل پرداخت نیست')
    if (db.payments.some((p) => p.invoiceId === id && p.state === 'waiting')) fail('پرداخت این فاکتور منتظر تأیید مالی است')
    return insert(db, 'payments', { invoiceId: id, customerId: invoice.customerId, about: `فاکتور ${digits(id)}`, method: 'واریز بانکی', amount: invoice.amount, state: 'waiting' })
  },

  // ---- alerts
  takeAlert(db, { id, by }) {
    const row = openAlert(db, id)
    row.owner = required(by, 'نام مسئول را بنویسید')
    note(row, row.owner, `${row.owner} رسیدگی را برداشت`)
  },

  referAlert(db, { id, to, by, message }) {
    const row = openAlert(db, id)
    row.owner = required(to, 'مسئول تازه را انتخاب کنید')
    note(row, text(by), `ارجاع به ${row.owner}${text(message) ? `: ${text(message)}` : ''}`)
  },

  noteAlert(db, { id, by, message }) {
    note(openAlert(db, id), text(by), required(message, 'متن یادداشت را بنویسید'))
  },

  // With `ticket`, a technical ticket for the owner's vehicle is opened as well.
  closeAlert(db, { id, by, reason, ticket }) {
    const row = openAlert(db, id)
    Object.assign(row, { closed: true, closedAt: Date.now(), reason: required(reason, 'دلیل بستن را انتخاب کنید'), owner: row.owner || text(by) })
    if (ticket && row.customerId) {
      row.ticketId = actions.addTicket(db, { source: 'company', topic: 'نصب', customerId: row.customerId, plate: row.plate, body: `${row.title}. ${reason}`, unit: 'فنی' }).id
    }
    note(row, text(by), `هشدار بسته شد: ${reason}${row.ticketId ? `، تیکت ${digits(row.ticketId)} ساخته شد` : ''}`)
    return row
  },

  reopenAlert(db, { id, by }) {
    const row = get(db, 'alerts', id)
    if (!row.closed) fail('این هشدار باز است')
    Object.assign(row, { closed: false, reason: '' })
    note(row, text(by), 'هشدار دوباره باز شد')
  },

  // ---- tickets
  addTicket(db, { source, topic, body, customerId, resellerId, plate, severity, unit, owner }) {
    if (source === 'reseller') get(db, 'resellers', resellerId)
    else get(db, 'customers', customerId)
    body = text(body)
    const used = new Set([2229, 2230, ...db.tickets.map((t) => Number(t.id))])
    let n = source === 'company' ? 2215 : 2231
    while (used.has(n)) n++
    unit = STAFF[unit] ? unit : topic === 'مالی' ? 'مالی' : 'فنی'
    return insert(db, 'tickets', {
      id: String(n), source, topic, customerId, resellerId, plate, unit, owner: owner || STAFF[unit],
      tab: TICKET_TAB[topic] ?? 0,
      subject: source === 'company' ? topic : body.split('\n')[0].slice(0, 60) || topic,
      dueAt: Date.now() + (DEADLINES[severity] ?? 4) * HOUR,
      closed: false,
      messages: body ? [{ from: 'customer', text: body, at: Date.now() }] : [],
    })
  },

  replyTicket(db, { id, body, staff }) {
    const ticket = get(db, 'tickets', id)
    if (ticket.closed) fail('این تیکت بسته است')
    delete ticket.listed
    ticket.messages.push({ from: staff ? ticket.owner : 'customer', staff: !!staff, text: required(body, 'متن پاسخ را بنویسید'), at: Date.now() })
  },

  // Moves records saved by the earlier browser-only version into the database, once.
  importLocal(db, { customers = [], devices = [], tickets = [] }) {
    let n = 0
    const take = (kind, record) => {
      if (db[kind].some((r) => r.id === record.id)) return
      if (kind === 'devices' && db.devices.some((d) => d.imei === record.imei)) return
      if (kind === 'customers' && db.customers.some((c) => c.mobile === record.mobile)) return
      db[kind].unshift(record)
      n++
    }
    customers.toReversed().forEach((c) => take('customers', c))
    devices.toReversed().forEach((d) => take('devices', { state: 'online', speed: 0, battery: 100, signal: 4, ...d }))
    tickets.toReversed().forEach((t) => {
      const { customer, ...ticket } = t
      const owner = t.source === 'reseller' ? { resellerId: 'r1' } : { customerId: t.customerId ?? (t.source === 'org' ? 'sepehr' : db.customers.find((c) => c.name === customer)?.id) }
      take('tickets', { ...ticket, ...owner, messages: t.messages.map((m) => (m.staff ? m : { ...m, from: 'customer' })) })
    })
    return n
  },
}
