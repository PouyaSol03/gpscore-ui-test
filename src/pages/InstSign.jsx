import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

const initial = {
  checks: { c0: true, c1: true, c2: true },
}

export default function InstSign() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link aria-label="بازگشت" to="/inst-test" style={{ width: '44px', height: '44px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface)', display: 'grid', placeItems: 'center', color: 'var(--ink)' }}>
            <Icon name="next" />
          </Link>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '19px' }}>تحویل به مشتری</h1>
            <p className="m s">پژو ۲۰۷، رضا محمدی</p>
          </div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'hidden', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <section className="c" style={{ padding: '16px' }}>
            <div className="stk">
              <label className="ckl">
                <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                <span>کار با اپ آموزش داده شد</span>
              </label>
              <label className="ckl">
                <input type="checkbox" checked={v.c1} onChange={v.c1_t} />
                <span>محل دکمه اضطراری نشان داده شد</span>
              </label>
              <label className="ckl">
                <input type="checkbox" checked={v.c2} onChange={v.c2_t} />
                <span>
                  عکس نصب ثبت شد
                  <span className="m s" style={{ display: 'block' }}>فقط برای مدیر عملیات دیده می‌شود</span>
                </span>
              </label>
            </div>
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <h2>کد تحویل</h2>
            <p className="m s" style={{ marginBottom: '12px' }}>
              {"کد ۴ رقمی پیامک‌شده به "}
              <bdi dir="ltr">۰۹۱۲···۲۲۰۷</bdi>
            </p>
            <div dir="ltr" style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
              <input aria-label="رقم ۱" inputMode="numeric" maxLength="1" placeholder="·" style={{ width: '56px', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '12px', textAlign: 'center', fontSize: '22px' }} />
              <input aria-label="رقم ۲" inputMode="numeric" maxLength="1" placeholder="·" style={{ width: '56px', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '12px', textAlign: 'center', fontSize: '22px' }} />
              <input aria-label="رقم ۳" inputMode="numeric" maxLength="1" placeholder="·" style={{ width: '56px', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '12px', textAlign: 'center', fontSize: '22px' }} />
              <input aria-label="رقم ۴" inputMode="numeric" maxLength="1" placeholder="·" style={{ width: '56px', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '12px', textAlign: 'center', fontSize: '22px' }} />
            </div>
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <dl className="kv"><dt>شروع اشتراک</dt><dd>امروز</dd><dt>گارانتی</dt><dd>۱۸ ماه</dd></dl>
          </section>
        </main>
        <div style={{ flex: 'none', padding: '12px 20px 20px', background: 'var(--surface)', borderTop: '1px solid var(--line)', display: 'flex', gap: '8px' }}>
          <Link className="b bp" to="/inst-jobs" style={{ flex: 1 }}>ثبت تحویل</Link>
        </div>
      </div>
    </>
  )
}
