import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

const initial = {
  tabs: { k: [3,0] },
  toggles: { s: 0 },
}

export default function DriverSOS() {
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
            <h1 style={{ fontSize: '19px' }}>اعلام اضطراری</h1>
            <p className="m s">مرکز کنترل موقعیت شما را می‌بیند</p>
          </div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'hidden', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <section className="c" style={{ padding: '16px' }}>
            <div className="stk" style={{ gap: '14px' }}>
              <h2>چه شده؟</h2>
              <div className="sgm" role="group">
                <button onClick={v.k_0} aria-pressed={v.k_a0}>تصادف</button>
                <button onClick={v.k_1} aria-pressed={v.k_a1}>سرقت</button>
                <button onClick={v.k_2} aria-pressed={v.k_a2}>حال بد</button>
              </div>
              {v.k_w0 && (
                <p className="m">اگر کسی آسیب دیده، اول با ۱۱۵ تماس بگیرید.</p>
              )}
              {v.k_w1 && (
                <p className="m">از خودرو فاصله بگیرید. مرکز با پلیس تماس می‌گیرد.</p>
              )}
              {v.k_w2 && (
                <p className="m">در جای امن بایستید و فلاشر را روشن کنید.</p>
              )}
            </div>
          </section>
          {v.s_off && (
            <button className="b" style={{ height: '120px', width: '100%', fontSize: '20px', fontWeight: 600, background: 'var(--danger)', borderColor: 'var(--danger)', color: '#FFF' }} onClick={v.s_do}>
                فرستادن کمک
              </button>
          )}
          {v.s_on && (
            <section className="c" style={{ padding: '16px' }}>
                <p className="nt v" style={{ marginBottom: '12px' }}>رسید. سمیرا کاظمی تا یک دقیقه دیگر زنگ می‌زند.</p>
                <dl className="kv">
                  <dt>موقعیت</dt>
                  <dd>بزرگراه همت، شرق</dd>
                  <dt>زمان</dt>
                  <dd>۰۸:۱۱</dd>
                  <dt>خودرو</dt>
                  <dd>ایسوزو NPR</dd>
                </dl>
                <button className="b" style={{ width: '100%', marginTop: '14px' }} onClick={v.s_un}>اشتباهی بود، لغو</button>
              </section>
          )}
          <section className="c" style={{ padding: '16px' }}>
            <div>
              <div className="li"><span className="x1"><span>اورژانس</span></span>۱۱۵</div>
              <div className="li"><span className="x1"><span>پلیس</span></span>۱۱۰</div>
              <div className="li"><span className="x1"><span>آتش‌نشانی</span></span>۱۲۵</div>
            </div>
          </section>
        </main>
      </div>
    </>
  )
}
