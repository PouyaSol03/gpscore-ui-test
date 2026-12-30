import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

const initial = {
  checks: { c0: true, c1: true, c2: false, c3: true },
}

export default function OwnerAlerts() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link aria-label="بازگشت" to="/owner-home" style={{ width: '44px', height: '44px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface)', display: 'grid', placeItems: 'center', color: 'var(--ink)' }}>
            <Icon name="next" />
          </Link>
          <div style={{ flex: 1 }}><h1 style={{ fontSize: '19px' }}>هشدارها</h1><p className="m s">پژو پارس</p></div>
          <Link className="b" to="/owner-fence" style={{ height: '44px' }}>محدوده‌ها</Link>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'hidden', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <section className="c" style={{ padding: '16px' }}>
            <div>
              <div className="li">
                <span className="x1">
                  <span>خروج از محدوده خانه</span>
                  <span className="m s" style={{ display: 'block' }}>امروز ۰۷:۰۵</span>
                </span>
              </div>
              <div className="li">
                <span className="x1">
                  <span>باتری خودرو ضعیف بود</span>
                  <span className="m s" style={{ display: 'block' }}>دیروز ۲۲:۱۰، ۱۱٫۴ ولت</span>
                </span>
                <span className="g o">مهم</span>
              </div>
              <div className="li">
                <span className="x1">
                  <span>خودرو جابه‌جا شد، سوییچ خاموش</span>
                  <span className="m s" style={{ display: 'block' }}>۳ دی، ۰۲:۱۴</span>
                </span>
                <span className="g x">بحرانی</span>
              </div>
            </div>
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <h2 style={{ marginBottom: '8px' }}>چه چیزی خبر بدهیم</h2>
            <div className="stk">
              <label className="ckl"><input type="checkbox" checked={v.c0} onChange={v.c0_t} /><span>قطع برق دستگاه</span></label>
              <label className="ckl">
                <input type="checkbox" checked={v.c1} onChange={v.c1_t} />
                <span>خروج از محدوده خانه<span className="m s" style={{ display: 'block' }}>شعاع ۳۰۰ متر</span></span>
              </label>
              <label className="ckl"><input type="checkbox" checked={v.c2} onChange={v.c2_t} /><span>سرعت بیش از ۱۲۰</span></label>
              <label className="ckl">
                <input type="checkbox" checked={v.c3} onChange={v.c3_t} />
                <span>حرکت بین ۲۴ تا ۵</span>
              </label>
            </div>
          </section>
        </main>
        <nav aria-label="منوی اپ" style={{ flex: 'none', display: 'flex', background: 'var(--surface)', borderTop: '1px solid var(--line)', padding: '6px 8px 14px' }}>
          <Link to="/owner-home" style={{ flex: 1, height: '52px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px', fontSize: '13px', textDecoration: 'none', color: 'var(--muted)', fontWeight: 400 }}>
            <Icon name="house" size={22} />
            خودروها
          </Link>
          <Link to="/owner-live" style={{ flex: 1, height: '52px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px', fontSize: '13px', textDecoration: 'none', color: 'var(--muted)', fontWeight: 400 }}>
            <Icon name="pin" size={22} />
            نقشه
          </Link>
          <Link to="/owner-alerts" aria-current="page" style={{ flex: 1, height: '52px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px', fontSize: '13px', textDecoration: 'none', color: 'var(--primary-strong)', fontWeight: 600 }}>
            <Icon name="bell" size={22} weight="fill" />
            هشدارها
          </Link>
          <Link to="/owner-ticket" style={{ flex: 1, height: '52px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px', fontSize: '13px', textDecoration: 'none', color: 'var(--muted)', fontWeight: 400 }}>
            <Icon name="chat" size={22} />
            پشتیبانی
          </Link>
        </nav>
      </div>
    </>
  )
}
