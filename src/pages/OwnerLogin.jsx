import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

const initial = {
  toggles: { o: 0 },
  fields: { f0: "" },
}

export default function OwnerLogin() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ flex: 1 }}><h1 style={{ fontSize: '19px' }}>ورود</h1></div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'hidden', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <Plate serial="IR11-719b24" width={220} style={{ flex: 'none' }} />
            </div>
            <p className="m" style={{ textAlign: 'center' }}>خودروی شما روی نقشه، همین حالا</p>
            {v.o_off && (
              <section className="c" style={{ padding: '16px' }}>
                  <div className="stk" style={{ gap: '14px' }}>
                    <label className="fd">
                      <span>شماره موبایل</span>
                      <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="09xxxxxxxxx" value={v.f0} onChange={v.f0_s} />
                    </label>
                    <button className="b bp" onClick={v.o_do} style={{ width: '100%', height: '52px' }}>فرستادن کد</button>
                  </div>
                </section>
            )}
            {v.o_on && (
              <section className="c" style={{ padding: '16px' }}>
                  <div className="stk" style={{ gap: '14px' }}>
                    <p className="m">{"کد ۵ رقمی به "}<bdi dir="ltr">۰۹۱۲···۸۸۴۶</bdi>{" پیامک شد."}</p>
                    <div dir="ltr" style={{ display: 'flex', gap: '8px' }}>
                      <input aria-label="رقم ۱" inputMode="numeric" maxLength="1" style={{ flex: 1, minWidth: '0', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '10px', textAlign: 'center', fontSize: '20px', background: 'var(--surface)' }} />
                      <input aria-label="رقم ۲" inputMode="numeric" maxLength="1" style={{ flex: 1, minWidth: '0', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '10px', textAlign: 'center', fontSize: '20px', background: 'var(--surface)' }} />
                      <input aria-label="رقم ۳" inputMode="numeric" maxLength="1" style={{ flex: 1, minWidth: '0', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '10px', textAlign: 'center', fontSize: '20px', background: 'var(--surface)' }} />
                      <input aria-label="رقم ۴" inputMode="numeric" maxLength="1" style={{ flex: 1, minWidth: '0', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '10px', textAlign: 'center', fontSize: '20px', background: 'var(--surface)' }} />
                      <input aria-label="رقم ۵" inputMode="numeric" maxLength="1" style={{ flex: 1, minWidth: '0', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '10px', textAlign: 'center', fontSize: '20px', background: 'var(--surface)' }} />
                    </div>
                    <Link className="b bp" to="/owner-home" style={{ width: '100%', height: '52px' }}>ورود</Link>
                    <button className="b" onClick={v.o_un}>تغییر شماره</button>
                  </div>
                </section>
            )}
            <p className="m s" style={{ textAlign: 'center' }}>با همان شماره‌ای وارد شوید که خودرو به نام آن ثبت شده است.</p>
          </div>
        </main>
      </div>
    </>
  )
}
