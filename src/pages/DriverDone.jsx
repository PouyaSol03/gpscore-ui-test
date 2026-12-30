import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

const initial = {
  fields: { f0: "پیام نوروزی" },
  checks: { c0: true, c1: true, c2: false },
}

export default function DriverDone() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link aria-label="بازگشت" to="/driver" style={{ width: '44px', height: '44px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface)', display: 'grid', placeItems: 'center', color: 'var(--ink)' }}>
            <Icon name="next" />
          </Link>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '19px' }}>تحویل در مقصد</h1>
            <p className="m s">پخش همت، ایستگاه ۲ از ۳</p>
          </div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'hidden', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <section className="c" style={{ padding: '16px' }}>
            <div className="stk">
              <label className="ckl">
                <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                <span>۲۴ کارتن تحویل شد</span>
              </label>
              <label className="ckl"><input type="checkbox" checked={v.c1} onChange={v.c1_t} /><span>رسید امضا شد</span></label>
              <label className="ckl"><input type="checkbox" checked={v.c2} onChange={v.c2_t} /><span>مرجوعی دارد</span></label>
            </div>
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <label className="fd">
              <span>نام تحویل‌گیرنده</span>
              <input type="text" placeholder="" value={v.f0} onChange={v.f0_s} />
            </label>
            <button className="b" style={{ width: '100%', marginTop: '14px' }} data-mock="upload">عکس رسید</button>
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <h2 style={{ marginBottom: '8px' }}>رانندگی امروز من</h2>
            <dl className="kv">
              <dt>مسافت</dt>
              <dd>۱۰۲ کیلومتر</dd>
              <dt>سرعت غیرمجاز</dt>
              <dd>۰</dd>
              <dt>ترمز شدید</dt>
              <dd>۱</dd>
            </dl>
          </section>
        </main>
        <div style={{ flex: 'none', padding: '12px 20px 20px', background: 'var(--surface)', borderTop: '1px solid var(--line)', display: 'flex', gap: '8px' }}>
          <Link className="b bp" to="/driver" style={{ flex: 1 }}>ثبت و ایستگاه بعد</Link>
        </div>
      </div>
    </>
  )
}
