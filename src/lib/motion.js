// Motion for what changes after the user does something: new rows, opened parts, filtered lists, changed statuses.
// It watches the page instead of each component, so every page gets it. Changes that nobody asked for
// (live positions arriving every few seconds) stay still.
const still = matchMedia('(prefers-reduced-motion: reduce)')
const EASE = 'cubic-bezier(.22, 1, .36, 1)'
const AFTER = 1500 // how long after a click or key a change still counts as its result
const MOST = 14 // rows that get their own delay

let acted = -Infinity
let path = ''

const enter = (el, i) => el.animate(
  // table rows only fade: moving them would pull the table's borders apart
  el.tagName === 'TR' ? [{ opacity: 0 }, {}] : [{ opacity: 0, translate: '0 8px' }, {}],
  { duration: 260, delay: Math.min(i, MOST) * 22, easing: EASE, fill: 'backwards' },
)

const closeGap = (next, sign = 1) => {
  const height = next?.offsetHeight
  for (let el = next, i = 0; el && height && i < MOST; el = el.nextElementSibling, i++) {
    el.animate([{ translate: `0 ${sign * height}px` }, {}], { duration: 280, easing: EASE })
  }
}

function slidePill(button, before) {
  const from = before?.getBoundingClientRect()
  const to = button.getBoundingClientRect()
  if (!from?.width || !to.width) return
  button.animate(
    [{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scaleX(${from.width / to.width})` }, { transform: 'none' }],
    { duration: 280, easing: EASE, pseudoElement: '::before' },
  )
}

const quiet = (el) => !el?.isConnected || el.closest('.leaflet-container, .scene, svg, [data-still]')

function onChange(records) {
  // a page change has its own entrance in motion.css
  if (path !== location.pathname) { path = location.pathname; acted = -Infinity; return }
  if (still.matches || performance.now() - acted > AFTER) return

  const shown = new Set()
  const pills = new Map()
  const chips = new Set()
  for (const r of records) {
    if (r.type === 'characterData') {
      const chip = r.target.parentElement?.closest('.g')
      if (chip && !quiet(chip)) chips.add(chip)
    } else if (r.type === 'attributes') {
      const el = r.target
      if (r.attributeName === 'aria-pressed') {
        const group = el.closest('.sgm')
        if (!group || r.oldValue === el.getAttribute('aria-pressed')) continue
        const pair = pills.get(group) ?? {}
        pair[el.getAttribute('aria-pressed') === 'true' ? 'on' : 'off'] = el
        pills.set(group, pair)
      } else if (/display:\s*none/.test(r.oldValue ?? '') && el.style.display !== 'none') shown.add(el)
      else if (r.attributeName === 'data-mock-hidden' && r.oldValue !== null && !el.hasAttribute('data-mock-hidden')) shown.add(el)
    } else {
      const added = [...r.addedNodes].filter((n) => n.nodeType === 1)
      added.forEach((el) => shown.add(el))
      const [gone] = r.removedNodes
      if (!added.length && r.removedNodes.length === 1 && gone.matches?.('tr, li, .li, .lr, .c') && !quiet(r.target)) closeGap(r.nextSibling?.nodeType === 1 ? r.nextSibling : null)
    }
  }

  for (const { on, off } of pills.values()) if (on) slidePill(on, off)
  for (const chip of chips) chip.animate([{ scale: 0.88 }, { scale: 1.06, offset: 0.5 }, {}], { duration: 280, easing: 'ease-out' })
  let i = 0
  for (const el of shown) {
    // sections of <main> and popovers are animated by motion.css
    if (quiet(el) || el.matches('main > *, .pop, [role=alert], style')) continue
    let parent = el.parentElement
    while (parent && !shown.has(parent)) parent = parent.parentElement
    if (!parent) enter(el, i++)
  }
}

export function installMotion(root) {
  const mark = () => { acted = performance.now() }
  for (const type of ['click', 'change', 'keydown', 'submit']) document.addEventListener(type, mark, true)
  new MutationObserver(onChange).observe(root, {
    subtree: true, childList: true, characterData: true, attributes: true, attributeOldValue: true,
    attributeFilter: ['style', 'aria-pressed', 'data-mock-hidden'],
  })
}

/** Plays an element out, then removes it. */
export function leave(el, frames = [{}, { opacity: 0, translate: '0 6px' }]) {
  if (still.matches || !el.isConnected) return el.remove()
  el.style.pointerEvents = 'none'
  el.animate(frames, { duration: 150, easing: 'ease-in', fill: 'forwards' }).finished.then(() => el.remove(), () => el.remove())
}
