// The app's copy of the server database (data/db.json).
// Reads come from memory, writes go through run(), and other people's changes arrive by polling.
import { useSyncExternalStore } from 'react'
import { toast } from './feedback.js'

const OLD_KEY = 'gps-core-data'
const POLL_MS = 1000

let data
let rev
const listeners = new Set()

function apply(reply) {
  if (!reply.data || (rev !== undefined && reply.rev < rev)) return
  data = reply.data
  rev = reply.rev
  listeners.forEach((notify) => notify())
}

async function request(url, options) {
  let response
  try {
    response = await fetch(url, options)
  } catch {
    throw new Error('ارتباط با سرور داده برقرار نیست')
  }
  const reply = await response.json().catch(() => ({ error: 'پاسخ سرور داده خوانده نشد' }))
  if (!response.ok) throw new Error(reply.error)
  apply(reply)
  return reply
}

/** Runs a server action and returns its result. Throws an Error with a Persian message if it is refused. */
export async function run(action, args) {
  const reply = await request('/api/run', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action, args }) })
  return reply.result ?? true
}

/** Like run(), but shows the outcome as a toast and returns undefined when refused. */
export async function act(action, args, done) {
  try {
    const result = await run(action, args)
    if (done) toast(done)
    return result
  } catch (error) {
    toast(error.message)
  }
}

export async function removeWithUndo(kind, id, name) {
  const record = await act('remove', { kind, id })
  if (record) toast(`«${name}» حذف شد`, { label: 'برگرداندن', run: () => act('restore', { kind, record }) })
  return !!record
}

async function importOldRecords() {
  try {
    const saved = JSON.parse(localStorage.getItem(OLD_KEY))
    if (saved) await run('importLocal', saved)
    localStorage.removeItem(OLD_KEY)
  } catch { /* unreadable, or the server refused: keep it and try again next time */ }
}

export async function load() {
  await request('/api/data')
  await importOldRecords()
  const poll = () => (document.hidden ? undefined : request(`/api/data?rev=${rev}`).catch(() => {}))
  const loop = async () => {
    await poll()
    setTimeout(loop, POLL_MS)
  }
  setTimeout(loop, POLL_MS)
  document.addEventListener('visibilitychange', poll)
}

const subscribe = (notify) => {
  listeners.add(notify)
  return () => listeners.delete(notify)
}

/** The whole database; the component re-renders when anything in it changes. */
export const useData = () => useSyncExternalStore(subscribe, () => data)
export const getData = () => data
