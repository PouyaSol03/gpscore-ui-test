// Behaviour for controls that the artboard draws but does not wire up.
// A button declares what it does with data-mock="<action>"; one listener serves every page.
import { dismissMenu, download, openMenu, toast } from './feedback.js'
import { normalize, readable } from './text.js'
import { toggleTheme } from './theme.js'

const label = (button) => (button.textContent.trim() || button.getAttribute('aria-label') || '').replace(/\s+/g, ' ')
const areaOf = (el) => el.closest('section') ?? el.closest('main') ?? document.querySelector('#root')
const pageArea = () => document.querySelector('main') ?? document.querySelector('#root')

// ---- hiding rows (search, menu filter and removal can overlap)
const reasons = new WeakMap()
function hide(row, reason, on) {
  const set = reasons.get(row) ?? new Set()
  if (on) set.add(reason)
  else set.delete(reason)
  reasons.set(row, set)
  row.toggleAttribute('data-mock-hidden', set.size > 0)
}
const rowsIn = (area) => [...area.querySelectorAll('tbody tr, button.lr, li, .li, details')]

// ---- menus
const MENUS = {
  'همه پروژه‌ها': { options: ['همه پروژه‌ها', 'راه‌داری شمال', 'پخش مرکزی', 'تاکسی شهری', 'خودروهای اداری'] },
  'همه انبارها': { column: 'محل' },
  'همه مدل‌ها': { column: 'مدل' },
  'گروه: همه': { column: 'گروه', format: (x) => `گروه: ${x}` },
  'دی ۱۴۰۵': { options: ['دی ۱۴۰۵', 'آذر ۱۴۰۵', 'آبان ۱۴۰۵', 'مهر ۱۴۰۵'] },
  'انتخاب تاریخ': { options: ['۶ دی', '۵ دی', '۴ دی', '۳ دی', '۲ دی'] },
  'زمان دیگر': { options: ['امروز ۱۶ تا ۱۸', 'فردا ۹ تا ۱۱', 'فردا ۱۴ تا ۱۶'] },
}
const menuState = new WeakMap()

function columnValues(area, name) {
  const table = area.querySelector('table')
  const index = [...(table?.querySelectorAll('thead th') ?? [])].findIndex((th) => th.textContent.trim() === name)
  if (index < 0) return { index, values: [] }
  const cell = (row) => row.cells[index]?.firstChild?.textContent.trim() ?? ''
  return { index, cell, values: [...new Set([...table.tBodies[0].rows].map(cell).filter(Boolean))] }
}

function menu(button) {
  const all = menuState.get(button)?.all ?? label(button)
  const config = MENUS[all]
  const area = config.column ? areaOf(button) : pageArea()
  const column = config.column && columnValues(area, config.column)
  const options = column ? [all, ...column.values.map((x) => config.format?.(x) ?? x)] : config.options
  openMenu(button, options, menuState.get(button)?.value ?? all, (value) => {
    menuState.set(button, { all, value })
    const text = [...button.childNodes].find((n) => n.nodeType === Node.TEXT_NODE)
    text.nodeValue = value
    if (column) {
      for (const row of area.querySelectorAll('tbody tr')) {
        const own = config.format?.(column.cell(row)) ?? column.cell(row)
        hide(row, `menu:${all}`, value !== all && own !== value)
      }
    } else if (all === 'همه پروژه‌ها') {
      const rows = rowsIn(area)
      const match = rows.filter((row) => readable(row).includes(value))
      rows.forEach((row) => hide(row, 'project', value !== all && match.length > 0 && !match.includes(row)))
      if (value !== all) toast(`پروژه: ${value}`)
    } else toast(value)
  })
}

// ---- export
function tableToCsv(table) {
  const cellText = (cell) => {
    const copy = cell.cloneNode(true)
    copy.querySelectorAll('[role=img][aria-label]').forEach((n) => n.replaceWith(n.getAttribute('aria-label')))
    copy.querySelectorAll('span').forEach((n) => n.before(' '))
    return copy.textContent.replace(/\s+/g, ' ').trim()
  }
  const quote = (cell) => `"${cellText(cell).replace(/"/g, '""')}"`
  return [...table.rows]
    .filter((row) => row.offsetParent !== null)
    .map((row) => [...row.cells].map(quote).join(','))
    .join('\r\n')
}

function exportTable(button) {
  const table = areaOf(button).querySelector('table') ?? pageArea().querySelector('table')
  if (!table) return toast('خروجی آماده شد')
  download(`${document.title.split(' | ')[0]}.csv`, `\ufeff${tableToCsv(table)}`, 'text/csv;charset=utf-8')
  toast('فایل خروجی دانلود شد')
}

// ---- segmented buttons drawn as static
const pressed = (button) => [...button.parentElement.querySelectorAll('button')].forEach((b) => b.setAttribute('aria-pressed', String(b === button)))

function moveStyle(button, apply) {
  const buttons = [...button.parentElement.querySelectorAll('button')]
  const from = buttons.find((b) => b.getAttribute('aria-pressed') === 'true') ?? buttons[0]
  if (from === button) return
  if (apply) apply(from, button)
  else [from.style.cssText, button.style.cssText] = [button.style.cssText, from.style.cssText]
  pressed(button)
}

const SEVERITY = { بحرانی: /برق|اضطراری|سرقت|تصادف|جمر/, مهم: /ارتباط|سرعت|محدوده|مسیر|سوخت|باتری/ }

const actions = {
  theme: toggleTheme,
  menu,
  export: exportTable,
  print: () => window.print(),
  async copy(button) {
    const near = button.closest('.stk')?.querySelector('pre') ?? button.parentElement.querySelector('.id, pre, input')
    const text = near?.value ?? near?.textContent ?? ''
    try {
      await navigator.clipboard.writeText(text)
      toast('کپی شد')
    } catch {
      toast('مرورگر اجازه کپی نداد')
    }
  },
  remove(button) {
    const row = button.closest('tr, li, .li')
    if (!row) return toast('انجام شد')
    hide(row, 'removed', true)
    toast(`${label(button)}: انجام شد`, { label: 'برگرداندن', run: () => hide(row, 'removed', false) })
  },
  upload(button) {
    const input = Object.assign(document.createElement('input'), { type: 'file' })
    if (/عکس|تصویر/.test(label(button))) input.accept = 'image/*'
    input.onchange = () => input.files[0] && toast(`«${input.files[0].name}» اضافه شد`)
    input.click()
  },
  page(button) {
    moveStyle(button)
    toast('داده نمونه فقط یک صفحه دارد')
  },
  segment(button) {
    moveStyle(button)
    const rule = SEVERITY[label(button).split(' ')[0]]
    for (const row of areaOf(button).querySelectorAll('ul > li')) hide(row, 'segment', !!rule && !rule.test(row.textContent))
  },
  bucket(button) {
    moveStyle(button, (from, to) => {
      const title = (b) => b.querySelector('span')
      ;[from.style.cssText, to.style.cssText] = [to.style.cssText, from.style.cssText]
      ;[title(from).style.cssText, title(to).style.cssText] = [title(to).style.cssText, title(from).style.cssText]
    })
  },
  send(button) {
    const area = areaOf(button)
    const field = area.querySelector('textarea')
    const text = field.value.trim()
    if (!text) return field.focus()
    const bubbles = [...area.querySelectorAll('div')].filter((d) => d.style.maxWidth === '78%')
    const bubble = bubbles.findLast((d) => d.style.alignSelf === 'flex-end').cloneNode(true)
    bubble.querySelector('p').textContent = text
    bubble.querySelector('.m').textContent = new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
    bubbles.at(-1).parentElement.append(bubble)
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set.call(field, '')
    field.dispatchEvent(new Event('input', { bubbles: true }))
  },
  pause(button) {
    const text = [...button.childNodes].findLast((n) => n.nodeType === Node.TEXT_NODE)
    text.nodeValue = text.nodeValue.includes('توقف') ? 'ادامه به‌روزرسانی' : 'توقف به‌روزرسانی'
  },
  refresh: () => toast('به‌روز شد'),
  more: () => toast('داده نمونه همین‌جا تمام می‌شود'),
  done(button) {
    toast(`${label(button)}: انجام شد`)
    if (!button.closest('tr')) return
    button.style.minWidth = `${button.offsetWidth}px`
    button.textContent = 'انجام شد'
    button.disabled = true
  },
}

// ---- search boxes and one-digit code inputs
function search(input) {
  const query = normalize(input.value)
  const everywhere = input.getAttribute('aria-label').includes('همه دستگاه‌ها')
  const area = everywhere ? pageArea() : areaOf(input)
  let rows = rowsIn(area)
  if (!rows.length) rows = rowsIn(pageArea())
  rows.forEach((row) => hide(row, 'search', !!query && !normalize(readable(row)).includes(query)))
}

function onInput(e) {
  const input = e.target
  const name = input.getAttribute?.('aria-label') ?? ''
  if (name.startsWith('جست‌وجو') && !input.closest('.screens')) search(input)
  if (name.startsWith('رقم') && input.value) input.nextElementSibling?.focus()
}

export function installMockActions() {
  document.addEventListener('click', (e) => {
    const button = e.target.closest?.('[data-mock]')
    if (button) actions[button.dataset.mock]?.(button)
  })
  document.addEventListener('input', onInput)
  document.addEventListener('keydown', (e) => {
    const name = e.target.getAttribute?.('aria-label') ?? ''
    if (e.key === 'Backspace' && name.startsWith('رقم') && !e.target.value) e.target.previousElementSibling?.focus()
  })
  window.addEventListener('popstate', dismissMenu)
}
