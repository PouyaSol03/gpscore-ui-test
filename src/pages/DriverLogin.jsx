import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

const initial = {
  fields: { f0: "4471", f1: "" },
  checks: { c0: true },
}

export default function DriverLogin() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ flex: 1 }}><h1 style={{ fontSize: '19px' }}>ورود راننده</h1></div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'hidden', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '16px' }}>
            <section className="c" style={{ padding: '16px' }}>
              <div className="stk" style={{ gap: '14px' }}>
                <label className="fd">
                  <span>کد راننده</span>
                  <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f0} onChange={v.f0_s} />
                </label>
                <label className="fd">
                  <span>رمز ۴ رقمی</span>
                  <input type="password" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f1} onChange={v.f1_s} />
                </label>
              </div>
            </section>
            <section className="c" style={{ padding: '16px' }}>
              <span className="m s">خودروی امروز</span>
              <div className="sb" style={{ marginTop: '8px' }}>
                <Plate serial="IR77-345A12" width={160} style={{ flex: 'none' }} />
                <span>ایسوزو NPR</span>
              </div>
              <div style={{ marginTop: '14px' }}>
                <label className="ckl">
                  <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                  <span>پشت فرمان همین خودرو هستم</span>
                </label>
              </div>
            </section>
            <p className="m s" style={{ textAlign: 'center' }}>موقعیت فقط در زمان مأموریت ثبت می‌شود.</p>
          </div>
        </main>
        <div style={{ flex: 'none', padding: '12px 20px 20px', background: 'var(--surface)', borderTop: '1px solid var(--line)', display: 'flex', gap: '8px' }}>
          <Link className="b bp" to="/driver-jobs" style={{ flex: 1, height: '56px' }}>شروع کار</Link>
        </div>
      </div>
    </>
  )
}
