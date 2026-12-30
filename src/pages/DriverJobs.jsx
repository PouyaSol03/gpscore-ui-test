import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import { act, useData } from '../mock/store.js'
import { Chip } from '../components/cells.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

export default function DriverJobs() {
  const missions = useData().missions.filter((m) => m.driverId === 'd1')
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '19px' }}>مأموریت‌های من</h1>
            <p className="m s">رضا مرادی، دوشنبه ۷ دی</p>
          </div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'auto', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <section className="c" style={{ padding: '16px' }}>
            <span className="m s">خودروی امروز</span>
            <div className="sb" style={{ marginTop: '8px' }}>
              <Plate serial="IR77-345A12" width={150} style={{ flex: 'none' }} />
              <span>ایسوزو NPR</span>
            </div>
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <h2 style={{ marginBottom: '4px' }}>امروز</h2>
            <div>
              {missions.map((m) => (
                <div className="li" key={m.id}>
                  <span className="x1"><span>{m.title}</span><span className="m s" style={{ display: 'block' }}>{`${m.start}، ${m.stops}`}</span></span>
                  {m.done ? <Chip tone="v">تحویل شد</Chip> : <button className="b" onClick={() => act('edit', { kind: 'missions', id: m.id, patch: { done: true } })}>تحویل شد</button>}
                </div>
              ))}
              
              <div className="li">
                <span className="x1">
                  <span>فروشگاه جمهوری</span>
                  <span className="m s" style={{ display: 'block' }}>۰۷:۰۰، ۱۸ کارتن</span>
                </span>
                <span className="g v">تحویل شد</span>
              </div>
              <Link className="li" to="/driver-check">
                <span className="x1">
                  <span>پخش همت</span>
                  <span className="m s" style={{ display: 'block' }}>۰۸:۲۰، ۲۴ کارتن</span>
                </span>
                <span className="g u">بعدی</span>
              </Link>
              <div className="li">
                <span className="x1">
                  <span>انبار ستاری</span>
                  <span className="m s" style={{ display: 'block' }}>۱۰:۰۰، بارگیری</span>
                </span>
                <span className="g ">مانده</span>
              </div>
            </div>
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <h2 style={{ marginBottom: '10px' }}>رانندگی من، دی</h2>
            <dl className="kv">
              <dt>امتیاز</dt>
              <dd>۸۸ از ۱۰۰</dd>
              <dt>سرعت غیرمجاز</dt>
              <dd>۶</dd>
              <dt>فردا</dt>
              <dd>انبار کرج، ۰۶:۳۰</dd>
            </dl>
          </section>
        </main>
        <div style={{ flex: 'none', padding: '12px 20px 20px', background: 'var(--surface)', borderTop: '1px solid var(--line)', display: 'flex', gap: '8px' }}>
          <Link className="b bp" to="/driver-check" style={{ flex: 1, height: '56px' }}>شروع مأموریت بعدی</Link>
        </div>
      </div>
    </>
  )
}
