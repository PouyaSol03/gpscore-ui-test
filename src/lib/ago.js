import { digits } from '../mock/format.js'

/** همین الان، ۳ دقیقه پیش، ۲ روز پیش */
export function ago(ms, now = Date.now()) {
  if (!ms) return '—'
  const minutes = Math.floor((now - ms) / 60000)
  if (minutes < 1) return 'همین الان'
  if (minutes < 60) return `${digits(minutes)} دقیقه پیش`
  if (minutes < 1440) return `${digits(Math.floor(minutes / 60))} ساعت پیش`
  return `${digits(Math.floor(minutes / 1440))} روز پیش`
}
/** ۱ ساعت و ۲۰ دقیقه */
export function span(ms) {
  const minutes = Math.max(1, Math.round(ms / 60000))
  const [h, m] = [Math.floor(minutes / 60), minutes % 60]
  return [h && `${digits(h)} ساعت`, m && `${digits(m)} دقیقه`].filter(Boolean).join(' و ')
}
