import { normalize } from './text.js'

export function imeiProblem(value, devices) {
  const imei = normalize(value)
  if (!/^\d{15}$/.test(imei)) return 'باید ۱۵ رقم باشد'
  return devices.some((d) => d.imei === imei) ? 'تکراری است، قبلاً ثبت شده' : ''
}

/** Form defaults: the artboard's sample values, moved on to the next free ones. */
export function nextDevice({ devices, sims }) {
  const free = (first, taken) => {
    let n = first
    while (taken(String(n))) n++
    return String(n)
  }
  const sim = free(9350001190, (n) => sims.some((s) => s.number === `0${n}`))
  return {
    f0: free(359000001204012, (n) => imeiProblem(n, devices)),
    f1: `0${sim.slice(0, 3)} ${sim.slice(3, 6)} ${sim.slice(6)}`,
    f2: free(5100326, (n) => devices.some((d) => normalize(d.name) === n)),
  }
}

export const PROTOCOLS = { A210: 'gt06', FMC130: 'Teltonika Codec ۸', GT06N: 'gt06' }
