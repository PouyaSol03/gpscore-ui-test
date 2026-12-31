// The compact number plate of the new design: readable from 72px wide, in tabs, rows and on the map.
import { digits } from '../mock/format.js'

const [WHITE, YELLOW, GREEN, BLUE] = [['#fff', '#000'], ['#ffca0b', '#000'], ['#005224', '#fff'], ['#0079c1', '#fff']]
const LETTERS = {
  f: ['الف', '#ee161f', '#fff'], b: ['ب', ...WHITE], j: ['ج', ...WHITE], d: ['د', ...WHITE], s: ['س', ...WHITE], c: ['ص', ...WHITE], t: ['ط', ...WHITE],
  q: ['ق', ...WHITE], l: ['ل', ...WHITE], m: ['م', ...WHITE], n: ['ن', ...WHITE], v: ['و', ...WHITE], h: ['هـ', ...WHITE], y: ['ی', ...WHITE], H: ['ژ', ...WHITE],
  G: ['گ', ...WHITE], T: ['ت', ...YELLOW], A: ['ع', ...YELLOW], K: ['ک', ...YELLOW], P: ['پ', ...GREEN], C: ['ث', ...GREEN], M: ['ش', '#cfa260', '#000'], Z: ['ز', ...BLUE], F: ['ف', ...BLUE],
}
const IRAN = '<svg viewBox="0 0 16.167 3.664" fill="currentColor" aria-hidden="true" class="ir"><path d="M-3223.412-2468.545h-.955v-3.664h.955Z" transform="translate(3239.58 2472.21)"/><path d="M-3223.412-2468.545h-.955v-3.664h.955Z" transform="translate(3231.002 2472.21)"/><path d="M-3223.412-2471.392h-.955v-.817h.955Z" transform="translate(3226.851 2473.437)"/><path d="M-3223.412-2471.392h-.955v-.817h.955Z" transform="translate(3237.623 2475.054)"/><path d="M-3223.412-2471.392h-.955v-.817h.955Z" transform="translate(3235.713 2475.057)"/><path d="M-3230.345-2468.2h-.955v-2.185h4.664v-.522h.955v1.477h-4.664Z" transform="translate(3239.892 2471.857)"/><path d="M-3232.92-2467.552h-5.924v-2.435h.955v1.48h4.014v-1.48h.955Z" transform="translate(3238.844 2471.213)"/></svg>'
const FLAG = '<svg viewBox="0 0 14 8" aria-hidden="true"><path fill="#FFF" d="M0 0h14v8H0z"/><path fill="#239F40" d="M0 0h14v2.67H0z"/><path fill="#DA0000" d="M0 5.33h14V8H0z"/></svg>'

// Only digits and letters from the pattern and the table above reach the markup.
function parts(serial) {
  const [, city, three, key, two] = /^IR(\d\d)-(\d{3})(\w)(\d\d)/.exec(serial ?? '') ?? []
  if (!LETTERS[key]) return
  const [letter, background, color] = LETTERS[key]
  return {
    background, color, label: `پلاک ${digits(two)} ${letter} ${digits(three)} ایران ${digits(city)}`,
    html: `<span class="ct">${IRAN}<span class="cy">${digits(city)}</span></span><span class="nm"><span>${digits(three)}</span><span${letter.length > 2 ? ' style="font-size:.72em"' : ''}>${letter}</span><span>${digits(two)}</span></span><span class="bl">${FLAG}</span>`,
  }
}

/** The same plate as text, for labels Leaflet draws. */
export function plateHtml(serial, width) {
  const p = parts(serial)
  return p && `<span class="ip" dir="rtl" style="width:${width}px;font-size:${(width / 19.2).toFixed(2)}px;background:${p.background};color:${p.color}">${p.html}</span>`
}

export default function Plate({ serial, width = 104 }) {
  const p = parts(serial)
  if (!p) return <span className="m nw">بدون پلاک</span>
  const large = width >= 130 && { borderWidth: 2, borderRadius: 7 }
  return <span className="ip" dir="rtl" role="img" aria-label={p.label} style={{ width, fontSize: `${(width / 19.2).toFixed(2)}px`, background: p.background, color: p.color, ...large }} dangerouslySetInnerHTML={{ __html: p.html }} />
}
