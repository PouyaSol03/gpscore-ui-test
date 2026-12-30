import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarOrg from '../components/TopbarOrg.jsx'
import { Chip, PlateCell } from '../components/cells.jsx'
import { driverOf, isNew, vehicleState } from '../lib/records.js'
import { digits } from '../mock/format.js'
import { useData } from '../mock/store.js'
import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { stateOf, useVehicles } from '../map/live.js'
import { STATE_TEXT } from '../map/marks.jsx'
import MapView from '../map/MapView.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-mk-home.css?inline'

const NAMED = ['5100214', '5100221', '5100236', '5100267']
/** The company's twelve vehicles, live: the four in the table and eight more of its trucks. */
function useCompanyFleet() {
  const { list, ready } = useVehicles()
  return useMemo(() => (ready ? [...list.filter((x) => NAMED.includes(x.id)), ...list.filter((x) => !x.stored && x.company === 'ترابری سپهر' && x.type === 'کامیون' && x.state === 'online').slice(0, 8)] : []), [list, ready])
}

export default function OrgHome() {
  const navigate = useNavigate()
  const own = useCompanyFleet()
  const count = (state) => (own.length ? digits(own.filter((x) => stateOf(x) === state).length) : '—')
  const now = (id) => {
    const x = own.find((y) => y.id === id)
    return x ? <><td><Chip tone={{ moving: 'u', offline: 'x' }[stateOf(x)]}>{STATE_TEXT[stateOf(x)]}</Chip></td><td>{x.place}</td></> : <><td>—</td><td>—</td></>
  }
  const db = useData()
  const added = db.vehicles.filter((x) => isNew(x) && x.customerId === 'sepehr')
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="home" panel="org" /></div>
          <div className="col">
            <TopbarOrg />
            <main className="body">
              <header className="sb wr">
                <div><h1>ناوگان ترابری سپهر</h1><p className="m">{`دوشنبه ۷ دی ۱۴۰۵، ${digits(12 + added.length)} خودرو`}</p></div>
                <div className="f wr"><Link className="b" to="/reports">گزارش‌ها</Link></div>
              </header>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">در حرکت</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    {count('moving')}
                  </span>
                  <span className="m s">از ۱۲</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">متوقف</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    {count('stopped')}
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">آفلاین</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    {count('offline')}
                  </span>
                  <span className="m s"></span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">هشدار باز</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۲
                  </span>
                  <span className="m s" />
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden', flex: 'none' }}>
                    <MapView vehicles={own} onSelect={(id) => navigate(`/device?id=${id}`)} fit={own.map((x) => [x.lat, x.lng])} wheel={false} label="خودروهای ترابری سپهر روی نقشه" style={{ height: '330px' }} />
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch">
                      <h2>خودروها</h2>
                      <Link className="b" to="/vehicles" style={{ height: '32px', padding: '0 12px' }}>همه خودروها</Link>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '640px' }}>
                        <thead>
                          <tr>
                            <th scope="col">پلاک</th>
                            <th scope="col">راننده</th>
                            <th scope="col">وضعیت</th>
                            <th scope="col">مکان</th>
                            <th scope="col">امروز</th>
                          </tr>
                        </thead>
                        <tbody>
                          {added.map((x) => {
                            const s = vehicleState(db, x)
                            return <tr key={x.id}><th scope="row"><PlateCell plate={x.plate} /></th><td>{driverOf(db, x)}</td><td><Chip tone={s.statusTone}>{s.status}</Chip></td><td>—</td><td>—</td></tr>
                          })}
                          <tr>
                            <th scope="row"><Plate serial="IR77-345A12" width={130} style={{ flex: 'none' }} /></th>
                            <td>مهدی سلیمی</td>
                            {now('5100214')}
                            <td>۱۴۲ کیلومتر</td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR11-618A23" width={130} style={{ flex: 'none' }} /></th>
                            <td>یونس کرمی</td>
                            {now('5100221')}
                            <td>۹۸ کیلومتر</td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR11-719b24" width={130} style={{ flex: 'none' }} /></th>
                            <td>بدون راننده</td>
                            {now('5100236')}
                            <td>۳۱ کیلومتر</td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR10-283f14" width={130} style={{ flex: 'none' }} /></th>
                            <td>رامین داوری</td>
                            {now('5100267')}
                            <td>۱۲ کیلومتر</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>نیاز به کار</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <Link className="li" to="/alerts">
                          <span className="x1">
                            <span>سرعت ۱۱۸ در محدوده ۹۵</span>
                            <span className="m s" style={{ display: 'block' }}>یونس کرمی، ۸ دقیقه پیش</span>
                          </span>
                          <span className="g x">هشدار</span>
                        </Link>
                        <Link className="li" to="/offline-report">
                          <span className="x1">
                            <span>یک خودرو آفلاین</span>
                            <span className="m s" style={{ display: 'block' }}>از ۰۹:۴۰، برق قطع</span>
                          </span>
                          <span className="g o">بررسی</span>
                        </Link>
                        <Link className="li" to="/service">
                          <span className="x1">
                            <span>تعویض روغن</span>
                            <span className="m s" style={{ display: 'block' }}>۲ خودرو تا یک هفته</span>
                          </span>
                          <span className="g o">سررسید</span>
                        </Link>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>هزینه آذر، میلیون تومان</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div>
                          <div className="sb"><span>سوخت</span><span className="k">۶۱</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '100%', background: 'var(--primary)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>تعمیر</span><span className="k">۱۸</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '30%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>عوارض</span><span className="k">۶</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '10%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch">
                      <h2>قرارداد شما</h2>
                      <Link className="b" to="/org-tickets" style={{ height: '32px', padding: '0 12px' }}>تیکت تازه</Link>
                    </div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>شماره</dt>
                        <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/contract">۱۴۰۵-۱۱۸</Link></dd>
                        <dt>اشتراک</dt>
                        <dd>۱۲ خودرو، تا ۷ دی ۱۴۰۶</dd>
                        <dt>پشتیبان</dt>
                        <dd>سمیرا کاظمی</dd>
                      </dl>
                    </div>
                  </section>
                </aside>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
