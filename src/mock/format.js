export const digits = (n) => String(n).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])
export const number = (n) => n.toLocaleString('fa-IR')
export const date = (ms) => new Date(ms).toLocaleDateString('fa-IR', { day: 'numeric', month: 'long', year: 'numeric' })
/** ۸ دی */
export const day = (ms) => new Date(ms).toLocaleDateString('fa-IR', { day: 'numeric', month: 'long' })
export const time = (ms, seconds) =>
  new Date(ms).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit', second: seconds ? '2-digit' : undefined, hour12: false })
export const dayTime = (ms) =>
  `${new Date(ms).toDateString() === new Date().toDateString() ? 'امروز' : date(ms)} ${time(ms)}`

/** 09171233308 -> ۰۹۱۷···۳۳۰۸, as the lists show phone numbers */
export const maskPhone = (phone) => digits(phone.length === 11 ? `${phone.slice(0, 4)}···${phone.slice(-4)}` : phone)

/** IR77-345A12 -> «۱۲ ع ۳۴۵ ایران ۷۷» */
const LETTERS = { A: 'ع', T: 'ت', f: 'الف', b: 'ب', j: 'ج', d: 'د', s: 'س', c: 'ص', t: 'ط', q: 'ق', l: 'ل', m: 'م', n: 'ن', v: 'و', h: 'هـ', y: 'ی' }
export const plateText = (plate) => {
  const [, city, three, letter, two] = /^IR(\d{2})-(\d{3})(\w)(\d{2})/.exec(plate)
  return digits(`${two} ${LETTERS[letter] ?? letter} ${three} ایران ${city}`)
}
