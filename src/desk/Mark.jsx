// Vehicle state by shape as well as colour: moving, stopped, unknown, offline.
const SHAPES = {
  moving: <><circle cx="8" cy="8" r="8" fill="#1F5FD0" /><path d="M4 8l7-3.6-1.6 3.6L11 11.6z" fill="#fff" /></>,
  stopped: <rect x="2.5" y="2.5" width="11" height="11" rx="1.5" fill="#1B1D1F" />,
  unknown: <circle cx="8" cy="8" r="5.5" fill="#fff" stroke="#A86400" strokeWidth="2.5" />,
  offline: <path d="M3.5 3.5l9 9m0-9l-9 9" stroke="#B3261E" strokeWidth="2.5" strokeLinecap="round" />,
}

export default function Mark({ state, size = 16 }) {
  return <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" style={{ flex: 'none', display: 'block' }}>{SHAPES[state]}</svg>
}
