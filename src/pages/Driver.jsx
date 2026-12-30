import { Component } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Plate from '../components/Plate.jsx'
import exirDrivers from '../assets/exirdrivers.svg'
import { Live, VehicleMap } from '../map/parts.jsx'
import { digits, number } from '../mock/format.js'
import { useMapData } from '../map/live.js'
import { routeShapes } from '../map/shapes.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-driver.css?inline'

function RouteAhead(props) {
  const { paths, places } = useMapData()
  const ends = places.filter((p) => p.id === 'p1' || p.id === 'p3')
  return <VehicleMap {...props} shapes={paths.hemmat ? routeShapes(paths.hemmat.points, 0, ends).slice(1) : []} />
}

export default class Driver extends Component {
  state = { s: 0 }

  renderVals() { const s = this.state.s; return { s0: s === 0, s1: s > 0, cta: ['رسیدم', 'ثبت تحویل با امضا', 'تحویل ثبت شد'][s], go: () => this.setState({ s: (s + 1) % 3 }) }; }

  render() {
    const v = this.renderVals()
    return (
      <>
        <PageStyle css={css} />
        <div className="r " dir="rtl" style={{ width: '390px', height: '844px', position: 'relative', overflow: 'hidden' }}>
          <RouteAhead id="5100214" zoom={14} names={false} controls="none" wheel style={{ position: 'absolute', top: '0', left: '0', width: '100%', height: '412px' }} />
          <header style={{ position: 'absolute', top: '16px', insetInline: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div className="c" style={{ padding: '0 4px', height: '56px', display: 'flex', alignItems: 'center' }}>
              <img src={exirDrivers} alt="ExirDrivers" style={{ height: '54px', width: 'auto', display: 'block' }} />
            </div>
            <Link to="/driver-sos" className="b" style={{ height: '52px', background: 'var(--danger)', borderColor: 'var(--danger)', color: '#FFF' }}>
              <Icon name="warning" />
              اضطراری
            </Link>
          </header>
          <section style={{ position: 'absolute', top: '384px', bottom: '0', insetInline: '0', background: 'var(--surface)', borderRadius: '20px 20px 0 0', boxShadow: '0 -8px 24px rgba(27,34,64,.1)', padding: '20px 20px 28px', display: 'flex', flexDirection: 'column' }}>
            <div className="sb">
              <Live id="5100214">
                {(car, more) => (
                  <>
                    <div><p className="m s">مقصد بعدی</p><h1>{more?.next ?? 'پخش همت'}</h1></div>
                    <div style={{ textAlign: 'end' }}>
                      <span className="k" style={{ fontSize: '22px' }}>{digits(more?.minutes ?? '—')} دقیقه</span>
                      <span className="m s" style={{ display: 'block' }}>{number(more?.km ?? '—')} کیلومتر</span>
                    </div>
                  </>
                )}
              </Live>
            </div>
            <div className="f" style={{ margin: '12px 0' }}>
              <span className="g u">GPS فعال</span>
              <span className="g">سرعت مجاز ۸۰</span>
            </div>
            <ol style={{ listStyle: 'none' }}>
              <li style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                <span style={{ width: '28px', height: '28px', borderRadius: '14px', display: 'grid', placeItems: 'center', fontWeight: 600, flex: 'none', background: 'var(--neutral-soft)', color: 'var(--ink-2)' }}>
                  <Icon name="check" size={16} />
                </span>
                <span style={{ flex: 1, color: 'var(--muted)' }}>فروشگاه جمهوری</span>
                <span className="m s">۰۷:۰۰</span>
              </li>
              <li style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                <span style={{ width: '28px', height: '28px', borderRadius: '14px', display: 'grid', placeItems: 'center', fontWeight: 600, flex: 'none', background: 'var(--primary)', color: '#FFF' }}>
                  ۲
                </span>
                <span style={{ flex: 1, fontWeight: 600 }}>پخش همت</span>
                <span className="m s">۰۸:۲۰</span>
              </li>
              <li style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                <span style={{ width: '28px', height: '28px', borderRadius: '14px', display: 'grid', placeItems: 'center', fontWeight: 600, flex: 'none', background: 'var(--neutral-soft)', color: 'var(--ink-2)' }}>
                  ۳
                </span>
                <span style={{ flex: 1 }}>انبار ستاری</span>
                <span className="m s">۱۰:۰۰</span>
              </li>
            </ol>
            <div className="f" style={{ marginTop: 'auto' }}>
              {v.s0 && (
                <button className="b bp" style={{ flex: 2, height: '56px' }} onClick={v.go}>{v.cta}</button>
              )}
              {v.s1 && (
                <Link className="b bp" to="/driver-done" style={{ flex: 2, height: '56px' }}>ثبت تحویل با امضا</Link>
              )}
              <Link to="/driver-fault" className="b" style={{ flex: 1, height: '56px' }}>خرابی</Link>
            </div>
            <div className="sb m s" style={{ marginTop: '12px' }}>
              <span>خودروی شما</span>
              <Plate serial="IR77-345A12" width={150} style={{ flex: 'none' }} />
            </div>
          </section>
        </div>
      </>
    )
  }
}
