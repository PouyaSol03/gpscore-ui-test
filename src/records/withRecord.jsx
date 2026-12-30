import { Navigate, useSearchParams } from 'react-router-dom'
import { SAMPLE } from '../lib/records.js'
import { useData } from '../mock/store.js'

const LISTS = { installs: '/installs' }

/** `/customer` shows the artboard page and its sample record; `/customer?id=...` shows any other record. */
export default function withRecord(Frame, Record, kind) {
  return function RecordOrFrame() {
    const id = useSearchParams()[0].get('id')
    const record = useData()[kind].find((r) => r.id === id)
    if (!id || id === SAMPLE[kind]) return <Frame />
    return record ? <Record key={id} record={record} /> : <Navigate to={LISTS[kind] ?? `/${kind}`} replace />
  }
}
