import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

const initial = {
  toggles: { u: 0, d: 0 },
  fields: { f0: "۱" },
}

export default function InstParts() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link aria-label="بازگشت" to="/inst-jobs" style={{ width: '44px', height: '44px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface)', display: 'grid', placeItems: 'center', color: 'var(--ink)' }}>
            <Icon name="next" />
          </Link>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '19px' }}>کالای همراه من</h1>
            <p className="m s">رضا مرادی، ۷ دی</p>
          </div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'hidden', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <section className="c" style={{ padding: '16px' }}>
            <div>
              <div className="li">
                <span className="x1">
                  <span>FMC130</span>
                  <span className="m s" style={{ display: 'block' }}>۲ نو، ۱ برگشتی</span>
                </span>
                ۳
              </div>
              <div className="li"><span className="x1"><span>GT06N</span></span>۲</div>
              <div className="li"><span className="x1"><span>سیم‌کارت</span></span>۵</div>
              <div className="li">
                <span className="x1">
                  <span>رله ۲۴ ولت</span>
                  <span className="m s" style={{ display: 'block' }}>۱۸ متر سیم نصب</span>
                </span>
                ۶
              </div>
            </div>
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <h2 style={{ marginBottom: '10px' }}>مصرف در نصب ۲۲۱۳</h2>
            <div className="g2">
              <label className="fd">
                <span>رله ۲۴ ولت</span>
                <input type="text" placeholder="" value={v.f0} onChange={v.f0_s} />
              </label>
            </div>
            <div style={{ marginTop: '12px' }}>
              {v.u_off && (
                <button className="b" onClick={v.u_do} style={{ width: '100%' }}>ثبت مصرف</button>
              )}
              {v.u_on && (
                <p className="nt v">از موجودی شما کم شد</p>
              )}
            </div>
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <div className="stk" style={{ gap: '14px' }}>
              <p><span className="k">حواله ۲۲۳۱</span>، ۴ دستگاه FMC130</p>
              {v.d_off && (
                <button className="b" onClick={v.d_do} style={{ width: '100%' }}>تأیید دریافت</button>
              )}
              {v.d_on && (
                <p className="nt v">به کالای همراه شما اضافه شد</p>
              )}
            </div>
          </section>
        </main>
        <div style={{ flex: 'none', padding: '12px 20px 20px', background: 'var(--surface)', borderTop: '1px solid var(--line)', display: 'flex', gap: '8px' }}>
          <Link className="b" to="/inst-jobs" style={{ flex: 1, height: '52px' }}>درخواست کالا</Link>
        </div>
      </div>
    </>
  )
}
