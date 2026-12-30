import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { t: [5,0] },
  rows: { t: [1,1,2,2,3,3,4,4] },
}

export default function Notices() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="me" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>اعلان‌ها</h1><p className="m">۹ اعلان خوانده‌نشده</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/profile">پروفایل من</Link>
                <Link to="/notices" aria-current="page">اعلان‌ها</Link>
              </nav>
              <section className="c" style={{ overflow: 'hidden' }}>
                <div className="sb wr" style={{ padding: '14px 20px' }}>
                  <div className="sgm" role="group">
                    <button onClick={v.t_0} aria-pressed={v.t_a0}>همه ۲۴</button>
                    <button onClick={v.t_1} aria-pressed={v.t_a1}>خودرو ۷</button>
                    <button onClick={v.t_2} aria-pressed={v.t_a2}>مالی ۵</button>
                    <button onClick={v.t_3} aria-pressed={v.t_a3}>تیکت ۸</button>
                    <button onClick={v.t_4} aria-pressed={v.t_a4}>عملیات ۴</button>
                  </div>
                  <button className="b" style={{ height: '36px' }} data-mock="done">همه را خواندم</button>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="t" style={{ minWidth: '900px' }}>
                    <thead>
                      <tr>
                        <th scope="col">اعلان</th>
                        <th scope="col">موضوع</th>
                        <th scope="col">زمان</th>
                        <th scope="col">وضعیت</th>
                        <th scope="col" />
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ display: v.t_r0 }}>
                        <th scope="row">برق اصلی دستگاه قطع شد<span className="m s" style={{ display: 'block' }}>ترابری البرز</span></th>
                        <td><Plate serial="IR68-931A57" width={130} style={{ flex: 'none' }} /></td>
                        <td>۲۲ دقیقه پیش</td>
                        <td><span className="g x">رسیدگی‌نشده</span></td>
                        <td><Link className="b" to="/alerts" style={{ height: '32px', padding: '0 12px' }}>بررسی</Link></td>
                      </tr>
                      <tr style={{ display: v.t_r1 }}>
                        <th scope="row">
                          دکمه اضطراری فشرده شد
                          <span className="m s" style={{ display: 'block' }}>تاکسی‌سرویس ونک</span>
                        </th>
                        <td><Plate serial="IR22-406T71" width={130} style={{ flex: 'none' }} /></td>
                        <td>۳ دقیقه پیش</td>
                        <td><span className="g o">در حال پیگیری</span></td>
                        <td><Link className="b" to="/alerts" style={{ height: '32px', padding: '0 12px' }}>بررسی</Link></td>
                      </tr>
                      <tr style={{ display: v.t_r2 }}>
                        <th scope="row">
                          پرداخت نامشخص درگاه
                          <span className="m s" style={{ display: 'block' }}>پیش‌فاکتور ۱۴۰۵-۳۳۹۱</span>
                        </th>
                        <td>پخش مهرآوران</td>
                        <td>۱۱ دقیقه پیش</td>
                        <td><span className="g o">منتظر تأیید</span></td>
                        <td><Link className="b" to="/pay-result" style={{ height: '32px', padding: '0 12px' }}>مشاهده</Link></td>
                      </tr>
                      <tr style={{ display: v.t_r3 }}>
                        <th scope="row">فاکتور سررسید گذشته<span className="m s" style={{ display: 'block' }}>۷ روز از سررسید</span></th>
                        <td>ترابری سپهر</td>
                        <td>امروز ۰۸:۰۰</td>
                        <td><span className="g x">بدهکار</span></td>
                        <td><Link className="b" to="/invoice" style={{ height: '32px', padding: '0 12px' }}>فاکتور</Link></td>
                      </tr>
                      <tr style={{ display: v.t_r4 }}>
                        <th scope="row">
                          تیکت ۲۲۱۴ به شما ارجاع شد
                          <span className="m s" style={{ display: 'block' }}>قطع ارتباط دستگاه</span>
                        </th>
                        <td>نگار شریفی</td>
                        <td>امروز ۰۹:۴۰</td>
                        <td><span className="g u">تازه</span></td>
                        <td><Link className="b" to="/ticket" style={{ height: '32px', padding: '0 12px' }}>باز کردن</Link></td>
                      </tr>
                      <tr style={{ display: v.t_r5 }}>
                        <th scope="row">
                          پاسخ مشتری در تیکت ۲۱۹۸
                          <span className="m s" style={{ display: 'block' }}>تغییر مالکیت خودرو</span>
                        </th>
                        <td>علیرضا صادقی</td>
                        <td>دیروز</td>
                        <td><span className="g ">خوانده‌شده</span></td>
                        <td><Link className="b" to="/ticket" style={{ height: '32px', padding: '0 12px' }}>باز کردن</Link></td>
                      </tr>
                      <tr style={{ display: v.t_r6 }}>
                        <th scope="row">
                          نصب ۲۲۱۳ تعارض سریال دارد
                          <span className="m s" style={{ display: 'block' }}>فعال‌سازی متوقف شد</span>
                        </th>
                        <td><Plate serial="IR44-415c86" width={130} style={{ flex: 'none' }} /></td>
                        <td>دیروز</td>
                        <td><span className="g x">نیاز به اقدام</span></td>
                        <td><Link className="b" to="/activate" style={{ height: '32px', padding: '0 12px' }}>رفع تعارض</Link></td>
                      </tr>
                      <tr style={{ display: v.t_r7 }}>
                        <th scope="row">
                          موجودی GT06N زیر نقطه سفارش
                          <span className="m s" style={{ display: 'block' }}>۱۴ دستگاه مانده</span>
                        </th>
                        <td>انبار مرکزی</td>
                        <td>۵ دی</td>
                        <td><span className="g o">کمبود</span></td>
                        <td><Link className="b" to="/stock-in" style={{ height: '32px', padding: '0 12px' }}>سفارش خرید</Link></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
