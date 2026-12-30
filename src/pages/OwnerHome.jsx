import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Plate from '../components/Plate.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

export default function OwnerHome() {
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ flex: 1 }}><h1 style={{ fontSize: '19px' }}>خودروهای من</h1><p className="m s">نگار شریفی</p></div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'hidden', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Link className="c" to="/owner-live" style={{ padding: '16px', color: 'var(--ink)', textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span className="sb">
              <Plate serial="IR11-719b24" width={150} style={{ flex: 'none' }} />
              <span className="g v">آنلاین</span>
            </span>
            <span className="sb"><span className="k">پژو پارس</span><span className="m s">پارک، خیابان آزادی</span></span>
          </Link>
          <Link className="c" to="/owner-live" style={{ padding: '16px', color: 'var(--ink)', textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span className="sb">
              <Plate serial="IR11-403d61" width={150} style={{ flex: 'none' }} />
              <span className="g o">قدیمی</span>
            </span>
            <span className="sb"><span className="k">پژو ۲۰۷</span><span className="m s">۲ ساعت پیش، لویزان</span></span>
          </Link>
          <Link className="nt o sb" to="/owner-renew" style={{ textDecoration: 'none' }}>
            <span>
              <span className="k">۶ روز تا پایان اشتراک پژو پارس</span>
              <span className="s" style={{ display: 'block' }}>تمدید سالانه ۴۸۰٬۰۰۰ تومان</span>
            </span>
            <Icon name="back" />
          </Link>
          <section className="c" style={{ padding: '16px' }}>
            <div>
              <Link className="li" to="/owner-trips">
                <span className="x1">
                  <span>سفرهای امروز</span>
                  <span className="m s" style={{ display: 'block' }}>۳ سفر، ۴۲ کیلومتر</span>
                </span>
              </Link>
              <Link className="li" to="/owner-car">
                <span className="x1">
                  <span>خودرو و دستگاه</span>
                  <span className="m s" style={{ display: 'block' }}>پژو پارس، ارتباط و گارانتی</span>
                </span>
              </Link>
              <Link className="li" to="/owner-share">
                <span className="x1">
                  <span>دسترسی خانواده</span>
                  <span className="m s" style={{ display: 'block' }}>۳ نفر</span>
                </span>
              </Link>
              <Link className="li" to="/owner-bills">
                <span className="x1">
                  <span>فاکتورها</span>
                  <span className="m s" style={{ display: 'block' }}>آخرین پرداخت ۱۲ دی ۱۴۰۴</span>
                </span>
              </Link>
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
