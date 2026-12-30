import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Plate from '../components/Plate.jsx'
import { ago } from '../lib/ago.js'
import { Live, VehicleMap } from '../map/parts.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

export default function OwnerLive() {
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link aria-label="بازگشت" to="/owner-home" style={{ width: '44px', height: '44px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface)', display: 'grid', placeItems: 'center', color: 'var(--ink)' }}>
            <Icon name="next" />
          </Link>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '19px' }}>پژو پارس</h1>
            <p className="m s"><Live id="5100236">{(d) => (d.speed ? `در حرکت، ${d.place}` : `پارک، ${d.place}`)}</Live></p>
          </div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'hidden', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <section className="c" style={{ overflow: 'hidden', flex: 'none' }}>
            <VehicleMap id="5100236" names={false} wheel style={{ height: '270px' }} />
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <div className="sb" style={{ marginBottom: '14px' }}>
              <Plate serial="IR11-719b24" width={150} style={{ flex: 'none' }} />
              <span className="g v">آنلاین</span>
            </div>
            <dl className="kv">
              <dt>آخرین پیام دستگاه</dt>
              <dd><Live id="5100236">{(d, more, now) => ago(d.seenAt, now)}</Live></dd>
              <dt>سوییچ</dt>
              <dd><Live id="5100236">{(d) => (d.speed ? 'روشن' : 'خاموش')}</Live></dd>
              <dt>برق خودرو</dt>
              <dd>۱۲٫۶ ولت</dd>
              <dt>باتری دستگاه</dt>
              <dd>۹۲٪</dd>
            </dl>
          </section>
          <div className="f">
            <Link className="b bp" to="/owner-trips" style={{ flex: 1 }}>سفرها</Link>
            <Link className="b" to="/owner-alerts" style={{ flex: 1 }}>هشدارها</Link>
          </div>
          <Link className="nt o sb" to="/owner-renew" style={{ textDecoration: 'none' }}>
            <span className="k">اشتراک، ۶ روز مانده</span>
            <span>تمدید</span>
          </Link>
        </main>
        <nav aria-label="منوی اپ" style={{ flex: 'none', display: 'flex', background: 'var(--surface)', borderTop: '1px solid var(--line)', padding: '6px 8px 14px' }}>
          <Link to="/owner-home" style={{ flex: 1, height: '52px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px', fontSize: '13px', textDecoration: 'none', color: 'var(--muted)', fontWeight: 400 }}>
            <Icon name="house" size={22} />
            خودروها
          </Link>
          <Link to="/owner-live" aria-current="page" style={{ flex: 1, height: '52px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px', fontSize: '13px', textDecoration: 'none', color: 'var(--primary-strong)', fontWeight: 600 }}>
            <Icon name="pin" size={22} weight="fill" />
            نقشه
          </Link>
          <Link to="/owner-alerts" style={{ flex: 1, height: '52px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px', fontSize: '13px', textDecoration: 'none', color: 'var(--muted)', fontWeight: 400 }}>
            <Icon name="bell" size={22} />
            هشدارها
          </Link>
          <Link to="/owner-ticket" style={{ flex: 1, height: '52px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px', fontSize: '13px', textDecoration: 'none', color: 'var(--muted)', fontWeight: 400 }}>
            <Icon name="chat" size={22} />
            پشتیبانی
          </Link>
        </nav>
      </div>
    </>
  )
}
