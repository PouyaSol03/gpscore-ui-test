import { Link } from 'react-router-dom'
import { deskRoutes } from './routes.js'

export default function DeskScreens() {
  return (
    <main className="screens">
      <h1>طرح تازه، صفحه‌های دسکتاپ</h1>
      <section>
        <h2>۹ صفحه اصلی</h2>
        <div>{deskRoutes.map((r) => <Link key={r.path} to={r.path}>{r.title}</Link>)}</div>
      </section>
      <section>
        <h2>طرح فعلی</h2>
        <div><Link to="/screens">همه صفحه‌ها</Link></div>
      </section>
    </main>
  )
}
