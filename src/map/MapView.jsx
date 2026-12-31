import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './map.css'
import { digits } from '../mock/format.js'
import { stateOf } from './live.js'
import MapButtons from './MapButtons.jsx'
import { markSvg, STATE_TEXT } from './marks.jsx'
import { createBase, HOME } from './provider.js'

const CELL = 72 // px; vehicles closer than this are drawn as one number
const ALONE = 15 // from this zoom on every vehicle is drawn
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const escape = (text) => String(text).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)

/**
 * The app's map.
 * vehicles  [{ id, name, lat, lng, heading, speed, state }]
 * selected  id of the vehicle that is never hidden in a number and is kept in view
 * shapes    [{ key, type, at | points, ... }]
 *           line {points, color, width, opacity, metres, dash}, area {points, color}, circle {at, radius, color},
 *           dot {at, color, label, text, onDrag}; any of them can have onClick, title and active
 * goFirst   also go to the vehicle that is chosen when the page opens
 * glide     move vehicles smoothly between two reports; off when the page itself animates them
 * tag       (vehicle) => HTML for its label, in place of the plain name
 * fit       points to show when the map opens, and again when fitKey changes
 */
export default function MapView({ vehicles, selected, onSelect, shapes = [], fit, fitKey = '', center, zoom, onClick, label, controls = 'full', fixed = false, wheel = true, corner = 'right', goFirst = false, names = true, glide = true, maxFit = 16, tag, children, style }) {
  const box = useRef(null)
  const state = useRef({})
  const [broken, setBroken] = useState(false)
  const props = useRef({})
  props.current = { vehicles, selected, onSelect, onClick, names, fit, goFirst, maxFit, tag }

  useEffect(() => {
    const { map, base } = createBase(box.current, {
      zoomControl: false, attributionControl: false, minZoom: 5, maxZoom: 19, zoomSnap: 0.5,
      ...(fixed ? { dragging: false, touchZoom: false, scrollWheelZoom: false, doubleClickZoom: false, boxZoom: false, keyboard: false } : { scrollWheelZoom: wheel }),
    })
    map.setView(center ?? HOME.center, zoom ?? HOME.zoom)
    const s = Object.assign(state.current, { map, marks: new Map(), numbers: new Map(), shapes: L.layerGroup().addTo(map), follow: true })
    let failed = 0
    base.on('tileerror', () => { if (++failed === 4) setBroken(true) })
    base.on('tileload', () => { failed = 0; setBroken(false) })
    map.on('click', (e) => props.current.onClick?.([+e.latlng.lat.toFixed(5), +e.latlng.lng.toFixed(5)]))
    map.on('dragstart', () => { s.follow = false })
    map.on('zoomstart', () => box.current?.classList.remove('lm-glide'))
    const far = () => box.current?.classList.toggle('lm-far', map.getZoom() < 14 && (props.current.vehicles?.length ?? 0) > 20)
    map.on('zoomend moveend', () => { far(); drawVehicles(s, props.current) })
    map.on('zoomend', () => {
      s.shapes.eachLayer((l) => l.options.metres && l.setStyle({ weight: pixels(map, l.options.metres) }))
      requestAnimationFrame(() => requestAnimationFrame(() => glide && box.current?.classList.add('lm-glide')))
    })
    if (glide) box.current.classList.add('lm-glide')
    const resized = new ResizeObserver(() => map.invalidateSize({ pan: false }))
    resized.observe(box.current)
    return () => {
      resized.disconnect()
      map.remove()
      state.current = {}
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps -- the map is made once; later changes go through the effects below

  // Runs on every render: shapes are few, and their handlers must be the current ones.
  useEffect(() => { drawShapes(state.current, shapes) })

  useEffect(() => {
    const s = state.current
    box.current.classList.toggle('lm-far', s.map.getZoom() < 14 && (vehicles?.length ?? 0) > 20)
    drawVehicles(s, props.current)
    const at = vehicles?.find((v) => v.id === selected)
    if (s.follow && s.seen === selected && at?.lat && !s.map.getBounds().pad(-0.1).contains([at.lat, at.lng])) s.map.panTo([at.lat, at.lng], { animate: !calm() })
  }, [vehicles, selected])

  // Go to a newly chosen vehicle. The one chosen when the page opens stays where the first view puts it.
  const here = !!vehicles?.find((v) => v.id === selected)?.lat
  useEffect(() => {
    const s = state.current
    if (!here) return
    const first = s.seen === undefined
    if (s.seen === selected) return
    s.seen = selected
    s.follow = true
    if (first && !props.current.goFirst) return
    const v = props.current.vehicles.find((x) => x.id === selected)
    s.map.flyTo([v.lat, v.lng], Math.max(s.map.getZoom(), 14), { duration: 0.8, animate: !calm() })
  }, [selected, here])

  const ready = !!fit?.length
  useEffect(() => { if (ready) showAll(state.current, props.current) }, [ready, fitKey])

  const zoomBy = (n) => state.current.map.setZoom(Math.round(state.current.map.getZoom()) + n)
  return (
    <div className="lm-box" style={style}>
      <div ref={box} className={`lm${onClick ? ' lm-draw' : ''}`} dir="ltr" role="group" aria-label={label} />
      {broken && <p className="lm-note" role="status">پس‌زمینه نقشه بارگذاری نشد. اینترنت را بررسی کنید؛ موقعیت‌ها همچنان به‌روز می‌شوند.</p>}
      {controls === 'full' && !fixed && <MapButtons corner={corner} onIn={() => zoomBy(1)} onOut={() => zoomBy(-1)} onAll={() => { state.current.follow = false; showAll(state.current, props.current) }} />}
      {children}
    </div>
  )
}

const pixels = (map, metres) => {
  const c = map.getCenter()
  const p = map.latLngToContainerPoint(c)
  return Math.max(3, metres / map.distance(c, map.containerPointToLatLng([p.x + 100, p.y])) * 100)
}

function showAll({ map }, { fit, vehicles, maxFit }) {
  const points = fit?.length ? fit : (vehicles ?? []).filter((v) => v.lat).map((v) => [v.lat, v.lng])
  if (points.length) map.fitBounds(L.latLngBounds(points), { padding: [36, 36], maxZoom: maxFit, animate: false })
}

// ---- shapes: the ones that did not change are left alone, so dragging a point does not interrupt itself
function drawShapes(s, shapes) {
  if (!s.map) return
  s.byKey ??= new Map()
  const keep = new Set()
  shapes.forEach((shape, order) => {
    keep.add(shape.key)
    const { onClick, onDrag, points, ...look } = shape
    const sign = JSON.stringify([look, order, !!onClick, !!onDrag])
    const old = s.byKey.get(shape.key)
    if (old?.sign === sign) {
      if (old.shape.points !== points) old.layer.setLatLngs(points)
      old.shape = shape
      return
    }
    if (old) s.shapes.removeLayer(old.layer)
    const entry = { sign, shape }
    entry.layer = makeShape(s.map, shape, entry)
    s.byKey.set(shape.key, entry)
    s.shapes.addLayer(entry.layer)
  })
  for (const [key, { layer }] of s.byKey) if (!keep.has(key)) { s.shapes.removeLayer(layer); s.byKey.delete(key) }
}

function makeShape(map, shape, entry) {
  const color = `var(--${shape.color ?? 'primary'})`
  const base = { color, opacity: shape.opacity ?? 1, weight: shape.width ?? 4, interactive: !!shape.onClick, bubblingMouseEvents: false }
  let layer
  if (shape.type === 'line') layer = L.polyline(shape.points, { ...base, dashArray: shape.dash, ...(shape.metres && { metres: shape.metres, weight: pixels(map, shape.metres) }) })
  else if (shape.type === 'area') layer = L.polygon(shape.points, { ...base, weight: 2.5, fillColor: color, fillOpacity: shape.active ? 0.26 : 0.12 })
  else if (shape.type === 'circle') layer = L.circle(shape.at, { ...base, radius: shape.radius, weight: 2.5, fillColor: color, fillOpacity: shape.active ? 0.26 : 0.12 })
  else {
    const html = `<i style="border-color:${color}">${shape.text ? escape(shape.text) : ''}</i>${shape.label ? `<b>${escape(shape.label)}</b>` : ''}`
    layer = L.marker(shape.at, { icon: L.divIcon({ className: `lm-dot${shape.text ? ' big' : ''}`, html, iconSize: [0, 0] }), interactive: !!(shape.onClick || shape.onDrag), draggable: !!shape.onDrag, bubblingMouseEvents: false, keyboard: !!shape.onClick, zIndexOffset: -200 })
    if (shape.onDrag) layer.on('drag', (e) => entry.shape.onDrag([+e.latlng.lat.toFixed(5), +e.latlng.lng.toFixed(5)], false))
  }
  if (shape.onClick) layer.on('click', () => entry.shape.onClick())
  if (shape.title) layer.bindTooltip(escape(shape.title), { sticky: true, className: 'lm-tip' })
  return layer
}

// ---- vehicles
function drawVehicles(s, { vehicles = [], selected, onSelect, names, tag }) {
  if (!s.map) return
  const { map, marks, numbers } = s
  const z = map.getZoom()
  const view = map.getBounds().pad(0.3)
  const cells = new Map()
  const alone = []
  for (const v of vehicles) {
    if (v.lat === undefined || !view.contains([v.lat, v.lng])) continue
    if (v.id === selected || z >= ALONE || vehicles.length < 30) { alone.push(v); continue }
    const p = map.project([v.lat, v.lng], z)
    const key = `${z}:${Math.floor(p.x / CELL)}:${Math.floor(p.y / CELL)}`
    if (!cells.has(key)) cells.set(key, [])
    cells.get(key).push(v)
  }
  for (const [key, group] of cells) if (group.length < 3) { alone.push(...group); cells.delete(key) }

  const shown = new Set(alone.map((v) => v.id))
  for (const [id, mark] of marks) if (!shown.has(id)) { mark.remove(); marks.delete(id) }
  for (const v of alone) {
    let mark = marks.get(v.id)
    const kind = stateOf(v)
    if (!mark) {
      const icon = L.divIcon({ className: 'lm-car', iconSize: [34, 34], html: `<span class="lm-ring"></span><svg viewBox="-17 -17 34 34" width="34" height="34"><g></g></svg>${names ? `<b>${tag ? tag(v) : escape(v.name)}</b>` : ''}` })
      mark = L.marker([v.lat, v.lng], { icon, interactive: !!onSelect, keyboard: !!onSelect, bubblingMouseEvents: false }).addTo(map)
      mark.on('click', () => s.pick?.(v.id))
      mark.turn = v.heading
      marks.set(v.id, mark)
    } else if (mark.lat !== v.lat || mark.lng !== v.lng) mark.setLatLng([v.lat, v.lng])
    mark.lat = v.lat
    mark.lng = v.lng
    const element = mark.getElement()
    const g = element.querySelector('g')
    if (mark.kind !== kind) {
      mark.kind = kind
      g.innerHTML = markSvg(kind)
      element.setAttribute('aria-label', `${v.name}، ${STATE_TEXT[kind]}`)
    }
    // Turn the short way round.
    mark.turn += ((((v.heading ?? 0) - mark.turn) % 360) + 540) % 360 - 180
    g.style.transform = kind === 'moving' ? `rotate(${mark.turn}deg)` : ''
    element.classList.toggle('on', v.id === selected)
    element.setAttribute('aria-pressed', String(v.id === selected))
    mark.setZIndexOffset(v.id === selected ? 1000 : kind === 'moving' ? 100 : 0)
  }
  s.pick = onSelect

  for (const [key, mark] of numbers) if (!cells.has(key)) { mark.remove(); numbers.delete(key) }
  for (const [key, group] of cells) {
    const at = [group.reduce((a, v) => a + v.lat, 0) / group.length, group.reduce((a, v) => a + v.lng, 0) / group.length]
    const size = group.length > 99 ? 48 : group.length > 19 ? 40 : 34
    let mark = numbers.get(key)
    if (mark?.count !== group.length) {
      mark?.remove()
      mark = L.marker(at, { icon: L.divIcon({ className: 'lm-number', iconSize: [size, size], html: digits(group.length) }), bubblingMouseEvents: false, zIndexOffset: 50 }).addTo(map)
      mark.count = group.length
      mark.getElement().setAttribute('aria-label', `${digits(group.length)} خودرو، بزرگ‌نمایی`)
      mark.on('click', () => {
        s.follow = false
        const bounds = L.latLngBounds(mark.group.map((v) => [v.lat, v.lng]))
        map.setView(bounds.getCenter(), Math.min(ALONE, Math.max(Math.floor(map.getBoundsZoom(bounds.pad(0.2))), Math.round(map.getZoom()) + 1)), { animate: !calm() })
      })
      numbers.set(key, mark)
    } else mark.setLatLng(at)
    mark.group = group
  }
}
