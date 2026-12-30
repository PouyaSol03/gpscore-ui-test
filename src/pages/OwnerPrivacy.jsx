import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

const initial = {
  toggles: { d: 0, x: 0 },
  checks: { c0: true, c1: false },
}

export default function OwnerPrivacy() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link aria-label="بازگشت" to="/owner-home" style={{ width: '44px', height: '44px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface)', display: 'grid', placeItems: 'center', color: 'var(--ink)' }}>
            <Icon name="next" />
          </Link>
          <div style={{ flex: 1 }}><h1 style={{ fontSize: '19px' }}>حریم خصوصی</h1><p className="m s">نگار شریفی</p></div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'hidden', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <section className="c" style={{ padding: '16px' }}>
            <h2 style={{ marginBottom: '4px' }}>چه کسی موقعیت را می‌بیند</h2>
            <div>
              <Link className="li" to="/owner-share">
                <span className="x1">
                  <span>کاوه شریفی</span>
                  <span className="m s" style={{ display: 'block' }}>پژو پارس، تا ۱۰ دی</span>
                </span>
                <span className="g v">دعوت شما</span>
              </Link>
              <div className="li">
                <span className="x1">
                  <span>پشتیبانی اکسیر ارتباط</span>
                  <span className="m s" style={{ display: 'block' }}>فقط هنگام تیکت باز</span>
                </span>
                <span className="g o">تا بسته شدن ۲۲۱۴</span>
              </div>
              <div className="li">
                <span className="x1"><span>نمایندگی فروش</span></span>
                <span className="g ">دسترسی ندارد</span>
              </div>
            </div>
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <div className="stk">
              <label className="ckl">
                <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                <span>پشتیبانی فقط با اجازه من ببیند</span>
              </label>
              <label className="ckl">
                <input type="checkbox" checked={v.c1} onChange={v.c1_t} />
                <span>مکان خانه در گزارش‌ها پنهان باشد</span>
              </label>
            </div>
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <h2 style={{ marginBottom: '10px' }}>داده‌های من</h2>
            <div className="stk">
              {v.d_off && (
                <button className="b" onClick={v.d_do} style={{ width: '100%' }}>دریافت نسخه داده‌ها</button>
              )}
              {v.d_on && (
                <p className="nt v">تا ۲۴ ساعت آینده لینک پیامک می‌شود</p>
              )}
              {v.x_off && (
                <button className="b" style={{ color: 'var(--danger)' }} onClick={v.x_do}>درخواست حذف تاریخچه</button>
              )}
              {v.x_on && (
                <div className="nt x">
                    <p style={{ marginBottom: '10px' }}>۶ ماه مسیر پاک می‌شود و برنمی‌گردد. فاکتورها می‌ماند.</p>
                    <div className="f">
                      <button className="b" data-mock="done">ثبت درخواست</button>
                      <button className="b" onClick={v.x_un}>انصراف</button>
                    </div>
                  </div>
              )}
            </div>
          </section>
        </main>
      </div>
    </>
  )
}
