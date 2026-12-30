import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Plate from '../components/Plate.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

const initial = {
  toggles: { q: 0, z: 0 },
}

export default function InstTest() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link aria-label="بازگشت" to="/installer" style={{ width: '44px', height: '44px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface)', display: 'grid', placeItems: 'center', color: 'var(--ink)' }}>
            <Icon name="next" />
          </Link>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '19px' }}>تست دستگاه</h1>
            <p className="m s">پژو ۲۰۷، نصب ۲۲۱۳</p>
          </div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'hidden', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <section className="c" style={{ padding: '16px' }}>
            <div className="sb" style={{ marginBottom: '12px' }}>
              <Plate serial="IR44-415c86" width={150} style={{ flex: 'none' }} />
              <span className="id">352092847…</span>
            </div>
            <div>
              <div className="li">
                <span className="x1">
                  <span>ارتباط با سرور</span>
                  <span className="m s" style={{ display: 'block' }}>۶ ثانیه پیش</span>
                </span>
                <span className="g v">سالم</span>
              </div>
              <div className="li">
                <span className="x1"><span>ماهواره</span><span className="m s" style={{ display: 'block' }}>۱۱ ماهواره</span></span>
                <span className="g v">سالم</span>
              </div>
              <div className="li">
                <span className="x1"><span>برق خودرو</span><span className="m s" style={{ display: 'block' }}>۱۲٫۶ ولت</span></span>
                <span className="g v">سالم</span>
              </div>
            </div>
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <h2 style={{ marginBottom: '4px' }}>ورودی‌ها</h2>
            <p className="m s" style={{ marginBottom: '8px' }}>سوییچ را باز و بسته کنید و دکمه را فشار دهید</p>
            {v.q_off && (
              <button className="b" onClick={v.q_do} style={{ width: '100%' }}>شروع آزمون ورودی</button>
            )}
            {v.q_on && (
              <div>
                  <div className="li"><span className="x1"><span>سوییچ</span></span><span className="g v">دیده شد</span></div>
                  <div className="li"><span className="x1"><span>دکمه اضطراری</span></span><span className="g v">دیده شد</span></div>
                </div>
            )}
          </section>
          {v.z_off && (
            <div className="nt x">
                <p style={{ marginBottom: '10px' }}>این سریال روی خودروی دیگری فعال است. تحویل تا جداشدن آن بسته است.</p>
                <button className="b" onClick={v.z_do} style={{ width: '100%' }}>درخواست جداکردن</button>
              </div>
          )}
          {v.z_on && (
            <p className="nt v">پشتیبانی دستگاه را جدا کرد. تحویل باز شد.</p>
          )}
        </main>
        <div style={{ flex: 'none', padding: '12px 20px 20px', background: 'var(--surface)', borderTop: '1px solid var(--line)', display: 'flex', gap: '8px' }}>
          {v.z_on && (
            <Link className="b bp" to="/inst-sign" style={{ flex: 1 }}>رفتن به تحویل</Link>
          )}
          {v.z_off && (
            <button className="b bp" disabled={true} style={{ flex: 1 }}>ابتدا تعارض را رفع کنید</button>
          )}
        </div>
      </div>
    </>
  )
}
