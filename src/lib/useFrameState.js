import { useState } from 'react'

const fa = (n) => String(n).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])

/**
 * Local state shared by most screens.
 *   tabs    { t: [count, active] }  -> t_0 (select), t_a0 (aria-pressed), t_w0 (is active)
 *   rows    { t: [1, 2, ...] }      -> t_r0 display value, filtered by tab `t`
 *   blocks  { s: [1, 2, ...] }      -> s_b0 same, for flex items
 *   toggles { s: 0 }                -> s_on, s_off, s_do, s_un
 *   fields  { f0: '' }              -> f0, f0_s (onChange)
 *   checks  { c0: true }            -> c0, c0_t (onChange); `q*` checks are counted in qn / qon / qoff
 */
export default function useFrameState({ tabs = {}, rows = {}, blocks = {}, toggles = {}, fields = {}, checks = {} }) {
  const [s, setState] = useState(() => ({
    ...Object.fromEntries(Object.entries(tabs).map(([k, [, active]]) => [k, active])),
    ...toggles,
    ...fields,
    ...checks,
  }))
  const set = (k, value) => () => setState((prev) => ({ ...prev, [k]: value }))
  const v = {}

  for (const [k, [count]] of Object.entries(tabs)) {
    for (let i = 0; i < count; i++) {
      v[`${k}_${i}`] = set(k, i)
      v[`${k}_a${i}`] = s[k] === i ? 'true' : 'false'
      v[`${k}_w${i}`] = s[k] === i
    }
  }
  const shown = (k, category) => s[k] === 0 || category === s[k]
  for (const k of Object.keys(rows)) rows[k].forEach((c, i) => { v[`${k}_r${i}`] = shown(k, c) ? 'table-row' : 'none' })
  for (const k of Object.keys(blocks)) blocks[k].forEach((c, i) => { v[`${k}_b${i}`] = shown(k, c) ? 'flex' : 'none' })
  for (const k of Object.keys(toggles)) {
    v[`${k}_on`] = !!s[k]
    v[`${k}_off`] = !s[k]
    v[`${k}_do`] = set(k, 1)
    v[`${k}_un`] = set(k, 0)
  }
  for (const k of Object.keys(fields)) {
    v[k] = s[k]
    v[`${k}_s`] = (e) => set(k, e.target.value)()
  }
  for (const k of Object.keys(checks)) {
    v[k] = s[k]
    v[`${k}_t`] = set(k, !s[k])
  }
  const picked = Object.keys(checks).filter((k) => k[0] === 'q' && s[k]).length
  v.qn = fa(picked)
  v.qon = picked > 0
  v.qoff = !picked
  return v
}
