// The map service. This is the only place that knows which one is used.
//
// Today: OpenStreetMap. Free, no key; the credit below must stay visible. Its public tile server is meant for light use,
// so move to your own service before many customers use this: https://operations.osmfoundation.org/policies/tiles/
//
// Another service with ordinary tile addresses: set VITE_TILE_URL and VITE_TILE_CREDIT in a .env file, or edit `tiles`.
// A service with its own SDK (Neshan and others): most are built on Leaflet and give you a map object of the same kind.
// Load the SDK and return its map and base layer from createBase(); nothing else in the app has to change.
import L from 'leaflet'

const env = import.meta.env
export const tiles = {
  url: env.VITE_TILE_URL ?? 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  credit: env.VITE_TILE_CREDIT ?? '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>',
  maxZoom: 19,
}
export const HOME = { center: [35.715, 51.365], zoom: 12 }

export function createBase(element, options) {
  const map = L.map(element, options)
  const base = L.tileLayer(tiles.url, { maxZoom: tiles.maxZoom, className: 'lm-tiles' }).addTo(map)
  L.control.attribution({ position: 'bottomleft', prefix: false }).addAttribution(tiles.credit).addTo(map)
  return { map, base }
}
