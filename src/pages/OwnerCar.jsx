import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Plate from '../components/Plate.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

export default function OwnerCar() {
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link aria-label="بازگشت" to="/owner-home" style={{ width: '44px', height: '44px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface)', display: 'grid', placeItems: 'center', color: 'var(--ink)' }}>
            <Icon name="next" />
          </Link>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '19px' }}>پژو پارس</h1>
            <p className="m s">وضعیت خودرو و دستگاه</p>
          </div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'hidden', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <section className="c" style={{ padding: '16px' }}>
            <div className="sb">
              <Plate serial="IR11-719b24" width={170} style={{ flex: 'none' }} />
              <span className="g v">آنلاین</span>
            </div>
            <div style={{ height: '12px' }} />
            <dl className="kv">
              <dt>سال و رنگ</dt>
              <dd>۱۳۹۷، نقره‌ای</dd>
              <dt>راننده</dt>
              <dd>نگار شریفی</dd>
              <dt>کیلومتر</dt>
              <dd>۱۲۱٬۴۸۰</dd>
            </dl>
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <h2 style={{ marginBottom: '10px' }}>دستگاه</h2>
            <dl className="kv">
              <dt>آخرین پیام</dt>
              <dd>۸ ثانیه پیش</dd>
              <dt>ماهواره</dt>
              <dd><span className="g x">۰، آنتن مشکل دارد</span></dd>
              <dt>برق خودرو</dt>
              <dd>۱۲٫۶ ولت</dd>
              <dt>گارانتی</dt>
              <dd>تا ۱۲ دی ۱۴۰۵</dd>
            </dl>
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <div>
              <Link className="li" to="/owner-renew">
                <span className="x1"><span>اشتراک</span><span className="m s" style={{ display: 'block' }}>تا ۱۲ دی</span></span>
                تمدید
              </Link>
              <Link className="li" to="/owner-fence">
                <span className="x1">
                  <span>محدوده و هشدار</span>
                  <span className="m s" style={{ display: 'block' }}>خانه، حرکت شبانه</span>
                </span>
                تنظیم
              </Link>
              <Link className="li" to="/owner-trips"><span className="x1"><span>سفرها</span></span>امروز ۳</Link>
              <Link className="li" to="/owner-share"><span className="x1"><span>دسترسی خانواده</span></span>۳ نفر</Link>
            </div>
          </section>
        </main>
        <nav aria-label="منوی اپ" style={{ flex: 'none', display: 'flex', background: 'var(--surface)', borderTop: '1px solid var(--line)', padding: '6px 8px 14px' }}>
          <Link to="/owner-home" aria-current="page" style={{ flex: 1, height: '52px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px', fontSize: '13px', textDecoration: 'none', color: 'var(--primary-strong)', fontWeight: 600 }}>
            <Icon name="house" size={22} weight="fill" />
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
          <Link to="/owner-ticket" style={{ flex: 1, height: '52px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px', fontSize: '13px', textDecoration: 'none', color: 'var(--muted)', fontWeight: 400 }}>
            <Icon name="chat" size={22} />
            پشتیبانی
          </Link>
        </nav>
      </div>
    </>
  )
}
