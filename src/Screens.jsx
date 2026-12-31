import { useState } from 'react'
import { Link } from 'react-router-dom'
import { routes } from './routes.js'
import { digits } from './mock/format.js'
import { act, useData } from './mock/store.js'
import { normalize } from './mock/text.js'

const sections = [...new Set(routes.map((r) => r.section))]

export default function Screens() {
  const [query, setQuery] = useState('')
  const q = normalize(query)
  const created = Object.values(useData()).filter(Array.isArray).flat().filter((r) => r.createdAt).length
  return (
    <main className="screens">
      <h1>همه صفحه‌ها</h1>
      <p><Link to="/screens-new">صفحه‌های طرح تازه</Link></p>
      <input aria-label="جست‌وجوی صفحه" placeholder="نام صفحه" value={query} onChange={(e) => setQuery(e.target.value)} />
      {created > 0 && (
        <p>
          {`${digits(created)} مورد به داده نمونه اضافه شده است. `}
          <button onClick={() => confirm('همه تغییرها پاک و داده نمونه برگردانده شود؟') && act('reset')}>برگرداندن داده نمونه</button>
        </p>
      )}
      {sections.map((section) => {
        const list = routes.filter((r) => r.section === section && normalize(r.title + r.path).includes(q))
        return list.length > 0 && (
          <section key={section}>
            <h2>{section}</h2>
            <div>{list.map((r) => <Link key={r.path} to={r.path}>{r.title}</Link>)}</div>
          </section>
        )
      })}
    </main>
  )
}
