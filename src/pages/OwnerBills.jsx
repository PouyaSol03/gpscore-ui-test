import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

export default function OwnerBills() {
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link aria-label="بازگشت" to="/owner-home" style={{ width: '44px', height: '44px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface)', display: 'grid', placeItems: 'center', color: 'var(--ink)' }}>
            <Icon name="next" />
          </Link>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '19px' }}>پرداخت‌ها و فاکتورها</h1>
            <p className="m s">پژو پارس</p>
          </div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'hidden', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <section className="c" style={{ padding: '16px' }}>
            <span className="m">بدهی</span>
            <span style={{ display: 'block', fontSize: '26px', fontWeight: 600 }}>
              {"۰ "}
              <span className="m s">تومان</span>
            </span>
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <div>
              <div className="li">
                <span className="x1">
                  <span>اشتراک سالانه</span>
                  <span className="m s" style={{ display: 'block' }}>۱۲ دی ۱۴۰۴</span>
                </span>
                ۴۸۰٬۰۰۰
              </div>
              <div className="li">
                <span className="x1">
                  <span>بسته سیم‌کارت</span>
                  <span className="m s" style={{ display: 'block' }}>۱۲ دی ۱۴۰۴</span>
                </span>
                ۱۸۰٬۰۰۰
              </div>
              <div className="li">
                <span className="x1">
                  <span>نصب دستگاه</span>
                  <span className="m s" style={{ display: 'block' }}>۱۲ تیر ۱۴۰۴</span>
                </span>
                ۴۵۰٬۰۰۰
              </div>
            </div>
          </section>
          <p className="m s">با لمس هر ردیف، فاکتور PDF باز می‌شود.</p>
        </main>
        <div style={{ flex: 'none', padding: '12px 20px 20px', background: 'var(--surface)', borderTop: '1px solid var(--line)', display: 'flex', gap: '8px' }}>
          <Link className="b bp" to="/owner-renew" style={{ flex: 1 }}>تمدید اشتراک</Link>
        </div>
      </div>
    </>
  )
}
