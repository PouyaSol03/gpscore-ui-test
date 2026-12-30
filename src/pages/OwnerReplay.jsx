import { Link } from 'react-router-dom'
import { useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { span } from '../lib/ago.js'
import MapView from '../map/MapView.jsx'
import { useOwnerDay } from '../map/ownerDay.js'
import { line, trailShape, usePlayback, useTrack } from '../map/parts.jsx'
import { digits, number, time } from '../mock/format.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

export default function OwnerReplay() {
  const [params] = useSearchParams()
  const { from: dayStart, today, track: whole } = useOwnerDay()
  const drive = whole?.parts.find((p) => p.type === 'move')
  const [from, to] = params.get('from') ? [Number(params.get('from')), Number(params.get('to'))] : [drive?.from ?? dayStart, drive?.to ?? dayStart + 864e5]
  const { track } = useTrack('5100236', from, to)
  const play = usePlayback(track, 0.3)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link aria-label="بازگشت" to="/owner-trips" style={{ width: '44px', height: '44px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface)', display: 'grid', placeItems: 'center', color: 'var(--ink)' }}>
            <Icon name="next" />
          </Link>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '19px' }}>بازپخش مسیر</h1>
            <p className="m s">{`پژو پارس، ${today ? 'امروز' : 'دیروز'}`}</p>
          </div>
        </header>
        <main style={{ flex: 1, minHeight: '0', overflow: 'auto', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <section className="c" style={{ overflow: 'hidden', flex: 'none' }}>
            <MapView
              controls="none" label="نقشه مسیر" style={{ height: '280px' }} names={false} glide={false} vehicles={play.car ? [{ ...play.car, id: 'car', name: 'پژو پارس' }] : []}
              fit={track ? line(track) : []} fitKey={`${from} ${to}`}
              shapes={track ? [...trailShape(track, { color: 'c-9cc0f5', width: 6 }), { key: 'done', type: 'line', points: play.done, width: 6 }] : []}
            />
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <div className="sb">
              <span><span className="k" style={{ fontSize: '24px' }}>{digits(play.car?.speed ?? 0)}</span>{' '}<span className="m">km/h</span></span>
              <span className="m">{play.car ? `${time(play.t)}، ${play.car.place}` : ''}</span>
            </div>
            <input type="range" min="0" max="1000" dir="rtl" value={Math.round(play.share * 1000)} onChange={(e) => play.seek(play.first + (e.target.value / 1000) * (play.last - play.first))} aria-label="زمان مسیر" style={{ width: '100%', accentColor: 'var(--primary)', margin: '14px 0 4px' }} />
            <div className="sb m s"><span>{play.first ? time(play.first) : ''}</span><span>{play.last ? time(play.last) : ''}</span></div>
            <div className="f" style={{ marginTop: '12px' }}>
              <button className="b bp" onClick={play.toggle} style={{ flex: 2, height: '48px' }}>{play.on ? 'توقف پخش' : 'پخش'}</button>
              <div className="sgm" role="group">
                {[1, 4, 8].map((n) => <button key={n} onClick={() => play.setRate(n)} aria-pressed={play.rate === n}>{digits(n)}×</button>)}
              </div>
            </div>
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <div>
              {(track?.parts ?? []).map((p) => (
                <button className="li" key={p.from} onClick={() => play.seek(p.from)} style={{ width: '100%', border: 0, background: 'none', textAlign: 'start', borderTop: '1px solid var(--line-soft)' }}>
                  <span className="x1">
                    <span>{p.type === 'stop' ? 'توقف' : 'حرکت'}</span>
                    <span className="m s" style={{ display: 'block' }}>{p.type === 'stop' ? `${p.place}، ${span(p.to - p.from)}` : `${number(p.km)} کیلومتر، ${span(p.to - p.from)}`}</span>
                  </span>
                  {time(p.from)}
                </button>
              ))}
            </div>
          </section>
        </main>
      </div>
    </>
  )
}
