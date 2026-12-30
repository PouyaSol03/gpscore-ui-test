// Search ignores spaces, half-spaces, letter variants and digit script, so «۱۲ع۳۴۵» matches a plate.
export const normalize = (s) => s
  .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
  .replace(/ي/g, 'ی').replace(/ك/g, 'ک')
  .replace(/[\s\u200c\u200f\u200e]/g, '')
  .toLowerCase()

// Visible text plus the accessible names of images such as plates.
export function readable(el) {
  const labels = [...el.querySelectorAll('[role=img][aria-label]')].map((n) => n.getAttribute('aria-label'))
  return [el.textContent, ...labels].join(' ')
}
