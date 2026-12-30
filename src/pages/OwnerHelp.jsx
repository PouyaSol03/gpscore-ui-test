import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

export default function OwnerHelp() {
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link aria-label="بازگشت" to="/owner-ticket" style={{ width: '44px', height: '44px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface)', display: 'grid', placeItems: 'center', color: 'var(--ink)' }}>
            <Icon name="next" />
          </Link>
          <div style={{ flex: 1 }}><h1 style={{ fontSize: '19px' }}>راهنما</h1></div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'hidden', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <label style={{ flex: 'none', height: '48px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '0 14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Icon name="search" />
            <input style={{ flex: 1, minWidth: '0', border: '0', outline: '0', background: 'none', font: 'inherit', color: 'var(--ink)' }} aria-label="جست‌وجو" placeholder="مشکل خود را بنویسید" />
          </label>
          <section className="c" style={{ padding: '16px' }}>
            <h2 style={{ marginBottom: '4px' }}>پرسش‌های پرتکرار</h2>
            <details style={{ borderTop: '1px solid var(--line-soft)', padding: '12px 0' }} open>
              <summary style={{ cursor: 'pointer', fontWeight: 500 }}>موقعیت چرا قدیمی است؟</summary>
              <p className="m s" style={{ marginTop: '6px' }}>
                در پارکینگ زیرزمین، ماهواره دیده نمی‌شود. با بیرون آمدن خودرو درست می‌شود.
              </p>
            </details>
            <details style={{ borderTop: '1px solid var(--line-soft)', padding: '12px 0' }}>
              <summary style={{ cursor: 'pointer', fontWeight: 500 }}>اشتراک تمام شود چه می‌شود؟</summary>
              <p className="m s" style={{ marginTop: '6px' }}>نقشه زنده بسته می‌شود. تا ۹ روز داده نگه می‌داریم.</p>
            </details>
            <details style={{ borderTop: '1px solid var(--line-soft)', padding: '12px 0' }}>
              <summary style={{ cursor: 'pointer', fontWeight: 500 }}>خودرو را فروختم، چه کنم؟</summary>
              <p className="m s" style={{ marginTop: '6px' }}>
                دستگاه را جدا یا به مالک تازه منتقل کنید. تاریخچه شما به او نمی‌رسد.
              </p>
            </details>
            <details style={{ borderTop: '1px solid var(--line-soft)', padding: '12px 0' }}>
              <summary style={{ cursor: 'pointer', fontWeight: 500 }}>دستگاه باتری ماشین را خالی می‌کند؟</summary>
              <p className="m s" style={{ marginTop: '6px' }}>خیر. در حالت خواب، مصرف آن بسیار کم است.</p>
            </details>
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <div>
              <Link className="li" to="/owner-ticket"><span className="x1"><span>ثبت مشکل تازه</span></span>پاسخ تا ۲ ساعت</Link>
              <div className="li"><span className="x1"><span>تماس تلفنی</span></span>۸ تا ۲۰</div>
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
          <Link to="/owner-alerts" style={{ flex: 1, height: '52px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px', fontSize: '13px', textDecoration: 'none', color: 'var(--muted)', fontWeight: 400 }}>
            <Icon name="bell" size={22} />
            هشدارها
          </Link>
          <Link to="/owner-ticket" aria-current="page" style={{ flex: 1, height: '52px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px', fontSize: '13px', textDecoration: 'none', color: 'var(--primary-strong)', fontWeight: 600 }}>
            <Icon name="chat" size={22} weight="fill" />
            پشتیبانی
          </Link>
        </nav>
      </div>
    </>
  )
}
