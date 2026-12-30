import { Link } from 'react-router-dom'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

const initial = {
  fields: { f0: "0912 000 3341", f1: "" },
}

export default function InstLogin() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ flex: 1 }}><h1 style={{ fontSize: '19px' }}>ورود نصاب</h1></div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'hidden', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '16px' }}>
            <section className="c" style={{ padding: '16px' }}>
              <div className="stk" style={{ gap: '14px' }}>
                <label className="fd">
                  <span>شماره موبایل</span>
                  <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f0} onChange={v.f0_s} />
                </label>
                <label className="fd">
                  <span>رمز</span>
                  <input type="password" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f1} onChange={v.f1_s} />
                </label>
              </div>
            </section>
            <p className="nt">خودرو و نشانی مشتری فقط در ساعت مأموریت شما دیده می‌شود.</p>
          </div>
        </main>
        <div style={{ flex: 'none', padding: '12px 20px 20px', background: 'var(--surface)', borderTop: '1px solid var(--line)', display: 'flex', gap: '8px' }}>
          <Link className="b bp" to="/inst-jobs" style={{ flex: 1, height: '52px' }}>ورود</Link>
        </div>
      </div>
    </>
  )
}
