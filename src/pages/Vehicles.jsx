import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { Chip, Maybe, PlateCell, Sub } from '../components/cells.jsx'
import { deviceOf, driverOf, linkTo, vehicleState } from '../lib/records.js'
import { digits } from '../mock/format.js'
import { useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { t: [3,0] },
  rows: { t: [1,1,1,1,2,1] },
}

export default function Vehicles() {
  const v = useFrameState(initial)
  const db = useData()
  const vehicles = db.vehicles.map((x) => ({ ...x, ...vehicleState(db, x) }))
  const online = vehicles.filter((x) => x.online).length
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="vehicle" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>خودروها</h1><p className="m">پلاک را با رقم فارسی یا انگلیسی، با فاصله یا بی‌فاصله جست‌وجو کنید</p></div>
                <div className="f wr">
                  <button className="b" data-mock="export">خروجی اکسل</button>
                  <Link className="b" to="/drivers">تخصیص راننده</Link>
                  <Link className="b bp" to="/new-vehicle">خودروی تازه</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/fleet-dash">نمای ناوگان</Link>
                <Link to="/vehicles" aria-current="page">خودروها</Link>
                <Link to="/service">سرویس و مدارک</Link>
                <Link to="/costs">هزینه و سوخت</Link>
                <Link to="/transfer">انتقال مالکیت</Link>
              </nav>
              <section className="c" style={{ overflow: 'hidden' }}>
                <div className="sb wr" style={{ padding: '14px 20px' }}>
                  <div className="sgm" role="group">
                    <button onClick={v.t_0} aria-pressed={v.t_a0}>{`همه ${digits(db.totals.vehicles + vehicles.length)}`}</button>
                    <button onClick={v.t_1} aria-pressed={v.t_a1}>{`آنلاین ${digits(db.totals.vehiclesOnline + online)}`}</button>
                    <button onClick={v.t_2} aria-pressed={v.t_a2}>{`بدون ارتباط ${digits(db.totals.vehicles - db.totals.vehiclesOnline + vehicles.length - online)}`}</button>
                  </div>
                  <div className="f">
                    <input aria-label="جست‌وجوی پلاک" placeholder="۱۲ع۳۴۵ یا نام خودرو" style={{ height: '40px', width: '240px', border: '1px solid var(--border-strong)', borderRadius: '10px', padding: '0 12px' }} />
                    <button className="b" data-mock="menu">گروه: همه</button>
                  </div>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="t" style={{ minWidth: '1080px' }}>
                    <thead>
                      <tr>
                        <th scope="col">پلاک</th>
                        <th scope="col">خودرو</th>
                        <th scope="col">گروه</th>
                        <th scope="col">راننده</th>
                        <th scope="col">دستگاه</th>
                        <th scope="col">اشتراک</th>
                        <th scope="col">وضعیت</th>
                        <th scope="col" />
                      </tr>
                    </thead>
                    <tbody>
                      {vehicles.filter((x) => v.t_w0 || v.t_w1 === !!x.online).map((x) => (
                        <tr key={x.id}>
                          <th scope="row"><PlateCell plate={x.plate} /></th>
                          <td>{x.name}<Sub>{x.year}</Sub></td>
                          <td>{x.group}</td>
                          <td>{driverOf(db, x)}</td>
                          <td>{x.deviceModel ?? deviceOf(db, x)?.model ?? '—'}</td>
                          <td><Maybe tone={x.subscriptionTone}>{x.subscription}</Maybe></td>
                          <td><Chip tone={x.statusTone}>{x.status}</Chip></td>
                          <td><Link className="b" to={linkTo('vehicles', x.id)} style={{ height: '32px', padding: '0 12px' }}>پرونده</Link></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
