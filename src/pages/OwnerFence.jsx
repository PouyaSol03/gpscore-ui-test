import { Link } from 'react-router-dom'
import useFrameState from '../lib/useFrameState.js'
import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import MapView from '../map/MapView.jsx'
import { digits } from '../mock/format.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

const initial = {
  toggles: { s: 0 },
  fields: { f0: "خانه" },
  checks: { c0: false, c1: true, c2: false, c3: true },
}

export default function OwnerFence() {
  const v = useFrameState(initial)
  const [at, setAt] = useState([35.7352, 51.3040])
  const [radius, setRadius] = useState(300)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link aria-label="بازگشت" to="/owner-car" style={{ width: '44px', height: '44px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface)', display: 'grid', placeItems: 'center', color: 'var(--ink)' }}>
            <Icon name="next" />
          </Link>
          <div style={{ flex: 1 }}><h1 style={{ fontSize: '19px' }}>محدوده و هشدار</h1><p className="m s">پژو پارس</p></div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'hidden', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <section className="c" style={{ overflow: 'hidden', flex: 'none' }}>
            <MapView
              controls="none" label="محدوده خانه روی نقشه" style={{ height: '216px' }} fit={[[at[0] - radius / 80000, at[1]], [at[0] + radius / 80000, at[1]]]} fitKey={radius} onClick={setAt}
              shapes={[{ key: 'zone', type: 'circle', at, radius }, { key: 'middle', type: 'dot', at, onDrag: setAt }]}
            />
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <div className="stk" style={{ gap: '14px' }}>
              <label className="fd">
                <span>نام محدوده</span>
                <input type="text" placeholder="" value={v.f0} onChange={v.f0_s} />
              </label>
              <div>
                <div className="sb"><span>شعاع</span><span className="k">{digits(radius)} متر</span></div>
                <input type="range" min="100" max="1000" step="50" value={radius} onChange={(e) => setRadius(+e.target.value)} aria-label="شعاع محدوده" style={{ width: '100%', accentColor: 'var(--primary)' }} />
              </div>
              <label className="ckl"><input type="checkbox" checked={v.c0} onChange={v.c0_t} /><span>ورود</span></label>
              <label className="ckl"><input type="checkbox" checked={v.c1} onChange={v.c1_t} /><span>خروج</span></label>
            </div>
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <div className="stk" style={{ gap: '14px' }}>
              <h2>هشدارهای دیگر</h2>
              <label className="ckl"><input type="checkbox" checked={v.c2} onChange={v.c2_t} /><span>سرعت بیش از ۱۲۰</span></label>
              <label className="ckl">
                <input type="checkbox" checked={v.c3} onChange={v.c3_t} />
                <span>حرکت بین ۲۴ تا ۵</span>
              </label>
            </div>
          </section>
        </main>
        <div style={{ flex: 'none', padding: '12px 20px 20px', background: 'var(--surface)', borderTop: '1px solid var(--line)', display: 'flex', gap: '8px' }}>
          {v.s_off && (
            <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ذخیره</button>
          )}
          {v.s_on && (
            <div className="stk"><p className="nt v">ذخیره شد</p></div>
          )}
        </div>
      </div>
    </>
  )
}
