import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import MapView from '../map/MapView.jsx'
import { line, trailShape, tripsOf } from '../map/parts.jsx'
import { useOwnerDay } from '../map/ownerDay.js'
import { number, time } from '../mock/format.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

export default function OwnerTrips() {
  const { track, from, today, last } = useOwnerDay()
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link aria-label="بازگشت" to="/owner-home" style={{ width: '44px', height: '44px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface)', display: 'grid', placeItems: 'center', color: 'var(--ink)' }}>
            <Icon name="next" />
          </Link>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '19px' }}>{today ? 'سفرهای امروز' : 'سفرهای دیروز'}</h1>
            <p className="m s">{`پژو پارس، ${number(track?.km ?? 0)} کیلومتر`}</p>
          </div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'hidden', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <section className="c" style={{ overflow: 'hidden', flex: 'none' }}>
            <MapView controls="none" label="نقشه مسیر" style={{ height: '220px' }} shapes={trailShape(track)} fit={track ? line(track) : []} fitKey={from} />
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <div>
              {tripsOf(track).map((t) => (
                <Link className="li" key={t.from} to={`/owner-replay?from=${t.from}&to=${t.to}`}>
                  <span className="x1">
                    <span>{t.running ? `از ${t.start}` : `${t.start} تا ${t.end}`}</span>
                    <span className="m s" style={{ display: 'block' }}>{`${time(t.from)} تا ${t.running ? 'اکنون' : time(t.to)}`}</span>
                  </span>
                  {number(t.km)} کیلومتر
                </Link>
              ))}
              {last?.type === 'stop' && (
                <div className="li">
                  <span className="x1"><span>توقف</span><span className="m s" style={{ display: 'block' }}>{last.place}</span></span>
                  از {time(last.from)}
                </div>
              )}
            </div>
          </section>
          <div className="f">
            <button className="b" style={{ flex: 1 }} data-mock="more">روز پیش</button>
            <button className="b" style={{ flex: 1 }} data-mock="menu">انتخاب تاریخ</button>
          </div>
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
