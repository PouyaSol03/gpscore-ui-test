import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

const initial = {
  checks: { c0: true, c1: true, c2: true, c3: false, c4: false },
}

export default function DriverCheck() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '19px' }}>پیش از حرکت</h1>
            <p className="m s">ایسوزو NPR، رضا مرادی</p>
          </div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'hidden', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <section className="c" style={{ padding: '16px' }}>
            <div className="sb">
              <Plate serial="IR77-345A12" width={150} style={{ flex: 'none' }} />
              <span className="g u">پخش همت</span>
            </div>
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <div className="stk">
              <label className="ckl"><input type="checkbox" checked={v.c0} onChange={v.c0_t} /><span>لاستیک‌ها و باد</span></label>
              <label className="ckl"><input type="checkbox" checked={v.c1} onChange={v.c1_t} /><span>روغن و آب</span></label>
              <label className="ckl"><input type="checkbox" checked={v.c2} onChange={v.c2_t} /><span>چراغ‌ها و ترمز</span></label>
              <label className="ckl"><input type="checkbox" checked={v.c3} onChange={v.c3_t} /><span>مدارک خودرو</span></label>
              <label className="ckl">
                <input type="checkbox" checked={v.c4} onChange={v.c4_t} />
                <span>بار مهار شده است</span>
              </label>
            </div>
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <dl className="kv"><dt>مقصد</dt><dd>پخش همت</dd><dt>ایستگاه</dt><dd>۳</dd><dt>پایان برنامه</dt><dd>۱۳:۳۰</dd></dl>
          </section>
        </main>
        <div style={{ flex: 'none', padding: '12px 20px 20px', background: 'var(--surface)', borderTop: '1px solid var(--line)', display: 'flex', gap: '8px' }}>
          <Link className="b bp" to="/driver" style={{ flex: 1 }}>شروع مأموریت</Link>
          <Link className="b" to="/driver-fault" style={{ flex: 'none' }}>خرابی</Link>
        </div>
      </div>
    </>
  )
}
