// How areas and places are drawn on every map.
export const onMap = (points) => Array.isArray(points) && points.length > 0 && points.every((p) => Math.abs(p?.[0]) <= 90 && Math.abs(p?.[1]) <= 180)

export const fenceShapes = (fences, active, onClick) => fences.flatMap((f) => {
  const color = f.color ?? 'primary'
  const common = { color, title: f.name, active: f.id === active, onClick: onClick && (() => onClick(f.id)) }
  if (f.shape === 'دایره') return [{ ...common, key: `f${f.id}`, type: 'circle', at: f.points[0], radius: +f.radius }]
  if (f.shape === 'مسیر') {
    return [
      { ...common, key: `f${f.id}w`, type: 'line', points: f.points, metres: +f.width, opacity: common.active ? 0.4 : 0.2 },
      { key: `f${f.id}`, type: 'line', color, points: f.points, width: 2.5 },
    ]
  }
  return [{ ...common, key: `f${f.id}`, type: 'area', points: f.points }]
})
/** Every point of an area, to fit the map to it. */
export const fenceBounds = (f) => {
  if (f.shape !== 'دایره') return f.points
  const [lat, lng] = f.points[0]
  const [a, b] = [f.radius / 111200, f.radius / 90400]
  return [[lat - a, lng - b], [lat + a, lng + b]]
}

const TONES = { مشتری: 'primary', تعمیرگاه: 'warning', پارکینگ: 'success' }
export const placeShapes = (places) => places.filter((p) => p.at).map((p) => ({ key: `p${p.id}`, type: 'dot', at: p.at, label: p.name, color: TONES[p.type] ?? 'ink' }))

/** A permitted route: the corridor, the line and its two ends. */
export const routeShapes = (points, metres, ends = []) => [
  { key: 'corridor', type: 'line', points, metres, opacity: 0.2 },
  { key: 'route', type: 'line', points },
  ...ends.map((e, i) => ({ key: `end${i}`, type: 'dot', at: e.at, label: e.name, color: 'ink' })),
]
