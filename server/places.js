// The artboard's sample areas, places and routes, at real addresses. New ones are stored in the database.
import fs from 'node:fs'

const roads = JSON.parse(fs.readFileSync(new URL('./roads.json', import.meta.url), 'utf8'))

export const FENCES = [
  { id: 'f1', name: 'کارگاه پردیسان', project: 'راه‌داری شمال', shape: 'چندضلعی', color: 'primary', points: [[35.7462, 51.3425], [35.7470, 51.3590], [35.7385, 51.3625], [35.7300, 51.3545], [35.7325, 51.3420]] },
  { id: 'f2', name: 'محدوده آزادی', project: 'پخش مرکزی', shape: 'دایره', color: 'success', radius: 600, points: [[35.6997, 51.3380]] },
  { id: 'f3', name: 'مسیر بعثت', project: 'تاکسی شهری', shape: 'مسیر', color: 'warning', width: 150, points: roads.loops.besat[0].pts.map(([lat, lng]) => [lat, lng]) },
]

const at = (name) => roads.places[name]
export const PLACES = [
  { id: 'p1', name: 'انبار ستاری', type: 'انبار', radius: '۱۵۰ متر', visits: '۱۸', route: 'ستاری تا پخش همت', at: at('انبار ستاری') },
  { id: 'p2', name: 'انبار کرج', type: 'انبار', radius: '۲۰۰ متر', visits: '۱۱', route: 'کرج تا رسالت', at: at('انبار کرج') },
  { id: 'p3', name: 'پخش همت', type: 'مشتری', radius: '۸۰ متر', visits: '۶', route: 'ستاری تا پخش همت', at: at('پخش همت') },
  { id: 'p4', name: 'فروشگاه رسالت', type: 'مشتری', radius: '۶۰ متر', visits: '۴', route: 'کرج تا رسالت', at: at('فروشگاه رسالت') },
  { id: 'p5', name: 'تعمیرگاه بعثت', type: 'تعمیرگاه', radius: '۶۰ متر', visits: '۱', route: 'آزادگان تا بعثت', at: at('تعمیرگاه بعثت') },
  { id: 'p6', name: 'پارکینگ آزادگان', type: 'پارکینگ', radius: '۱۲۰ متر', visits: '۹', route: 'آزادگان تا بعثت', at: at('پارکینگ آزادگان') },
]

export const ROUTES = [
  { id: 'r1', name: 'ستاری تا پخش همت', path: 'hemmat', corridor: 200, ends: ['p1', 'p3'] },
  { id: 'r2', name: 'کرج تا رسالت', path: 'resalat', corridor: 300, ends: ['p2', 'p4'] },
  { id: 'r3', name: 'آزادگان تا بعثت', path: 'besat', corridor: 150, ends: ['p6', 'p5'] },
]
