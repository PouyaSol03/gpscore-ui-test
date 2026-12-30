// The database: one JSON file, held in memory and rewritten atomically after every change.
import fs from 'node:fs'
import path from 'node:path'
import { seed } from './seed.js'

export class UserError extends Error {}

export function openDb(file) {
  let data
  let stamp

  const mtime = () => (fs.existsSync(file) ? fs.statSync(file).mtimeMs : undefined)

  function write(next) {
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(`${file}.tmp`, JSON.stringify(next, null, 2))
    fs.renameSync(`${file}.tmp`, file)
    data = next
    stamp = mtime()
  }

  // Also picks up edits made to the file by hand.
  function read() {
    const current = mtime()
    if (current === undefined) write({ rev: Date.now(), ...structuredClone(seed) })
    else if (current !== stamp) {
      const saved = JSON.parse(fs.readFileSync(file, 'utf8'))
      data = { ...structuredClone(seed), ...saved, rev: Math.max(saved.rev ?? 0, data?.rev ?? 0) + 1 }
      stamp = current
    }
    return data
  }

  return {
    read,
    /** Runs `change` on a copy. If it throws, nothing is saved. */
    transact(change) {
      const next = structuredClone(read())
      const result = change(next)
      next.rev++
      write(next)
      return result
    },
    reset: () => write({ ...structuredClone(seed), rev: read().rev + 1 }),
  }
}
