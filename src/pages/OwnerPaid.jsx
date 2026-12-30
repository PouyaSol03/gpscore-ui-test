import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

export default function OwnerPaid() {
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ flex: 1 }}><h1 style={{ fontSize: '19px' }}>تمدید شد</h1></div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'hidden', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ textAlign: 'center', padding: '48px 0 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
            <span className="g v" style={{ width: '72px', height: '72px', borderRadius: '36px', justifyContent: 'center', padding: '0' }}>
              <Icon name="check" size={32} />
            </span>
            <h2 style={{ fontSize: '20px' }}>اشتراک تا ۱۲ دی ۱۴۰۶ فعال است</h2>
            <p className="m">۶ روز باقی‌مانده به دوره تازه اضافه شد</p>
          </div>
          <section className="c" style={{ padding: '16px' }}>
            <dl className="kv">
              <dt>خودرو</dt>
              <dd>۲۴ ب ۷۱۹ ایران ۱۱</dd>
              <dt>مبلغ</dt>
              <dd>۷۲۶٬۰۰۰ تومان</dd>
              <dt>کد پیگیری</dt>
              <dd><span className="id">771204502</span></dd>
              <dt>زمان</dt>
              <dd>۷ دی ۱۴۰۵، ۱۵:۵۱</dd>
            </dl>
          </section>
        </main>
        <div style={{ flex: 'none', padding: '12px 20px 20px', background: 'var(--surface)', borderTop: '1px solid var(--line)', display: 'flex', gap: '8px' }}>
          <Link className="b" to="/owner-bills" style={{ flex: 1 }}>فاکتور</Link>
          <Link className="b bp" to="/owner-home" style={{ flex: 1 }}>خودروهای من</Link>
        </div>
      </div>
    </>
  )
}
