import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

const initial = {
  tabs: { g: [3,0] },
  toggles: { s: 0 },
  fields: { f0: "ترمز", f1: "صدای سایش از چرخ جلو" },
}

export default function DriverFault() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link aria-label="بازگشت" to="/driver" style={{ width: '44px', height: '44px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface)', display: 'grid', placeItems: 'center', color: 'var(--ink)' }}>
            <Icon name="next" />
          </Link>
          <div style={{ flex: 1 }}><h1 style={{ fontSize: '19px' }}>گزارش خرابی</h1><p className="m s">ایسوزو NPR</p></div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'hidden', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <section className="c" style={{ padding: '16px' }}>
            <label className="fd">
              <span>مشکل</span>
              <select value={v.f0} onChange={v.f0_s}>
                <option value="ترمز">ترمز</option>
                <option value="لاستیک">لاستیک</option>
                <option value="موتور">موتور</option>
                <option value="برق">برق</option>
              </select>
            </label>
            <div style={{ height: '14px' }} />
            <label className="fd"><span>توضیح</span><textarea placeholder="" value={v.f1} onChange={v.f1_s} /></label>
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <h2 style={{ marginBottom: '8px' }}>می‌توانید ادامه دهید؟</h2>
            <div className="sgm" role="group">
              <button onClick={v.g_0} aria-pressed={v.g_a0}>بله</button>
              <button onClick={v.g_1} aria-pressed={v.g_a1}>با احتیاط</button>
              <button onClick={v.g_2} aria-pressed={v.g_a2}>خیر</button>
            </div>
          </section>
          {v.s_off && (
            <></>
          )}
          {v.s_on && (
            <p className="nt v">برای مدیر ناوگان فرستاده شد. مأموریت متوقف نشد.</p>
          )}
        </main>
        <div style={{ flex: 'none', padding: '12px 20px 20px', background: 'var(--surface)', borderTop: '1px solid var(--line)', display: 'flex', gap: '8px' }}>
          <button className="b bp" onClick={v.s_do} style={{ flex: 1 }}>فرستادن گزارش</button>
        </div>
      </div>
    </>
  )
}
