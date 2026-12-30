// Vehicle symbols, drawn the same way on the map, in lists and in the legend.
const ARROW = '<circle r="16" fill="var(--surface)"/><circle r="13.5" fill="var(--primary)"/><path d="M0-8 6 6 0 3-6 6z" fill="var(--surface)"/>'
const MARKS = {
  moving: ARROW,
  stopped: '<circle r="14" fill="var(--surface)"/><rect x="-7" y="-7" width="14" height="14" rx="3" fill="var(--ink)"/>',
  unknown: '<circle r="14" fill="var(--surface)"/><circle r="7" fill="var(--surface)" stroke="var(--amber)" stroke-width="4"/>',
  offline: '<circle r="14" fill="var(--surface)"/><path d="M-5-5 5 5M5-5-5 5" stroke="var(--red)" stroke-width="4" stroke-linecap="round"/>',
}
export const markSvg = (state) => MARKS[state]
export const STATE_TEXT = { moving: 'در حرکت', stopped: 'متوقف', unknown: 'نامشخص', offline: 'آفلاین' }

export function Mark({ state, heading = 0, size = 32 }) {
  return (
    <svg viewBox="-17 -17 34 34" width={size} height={size} aria-hidden="true" style={{ flex: 'none' }}>
      <g transform={state === 'moving' ? `rotate(${heading})` : undefined} dangerouslySetInnerHTML={{ __html: MARKS[state] }} />
    </svg>
  )
}
