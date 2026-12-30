import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { t: [5,0] },
  rows: { t: [1,2,3,4,2,2] },
}

export default function Audit() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="settings" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>حسابرسی</h1><p className="m">رویدادها فقط خواندنی‌اند و پاک نمی‌شوند</p></div>
                <div className="f wr"><Link className="b" to="/data-requests">درخواست داده</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/settings">سرویس‌ها</Link>
                <Link to="/users">کاربران</Link>
                <Link to="/roles">نقش و دسترسی</Link>
                <Link to="/templates">قالب پیام</Link>
                <Link to="/api-keys">کلید API</Link>
                <Link to="/branches">شعبه‌ها</Link>
                <Link to="/warranty">گارانتی</Link>
                <Link to="/audit" aria-current="page">حسابرسی</Link>
              </nav>
              <section className="c" style={{ overflow: 'hidden' }}>
                <div className="sb wr" style={{ padding: '14px 20px' }}>
                  <div className="sgm" role="group">
                    <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                    <button onClick={v.t_1} aria-pressed={v.t_a1}>دسترسی</button>
                    <button onClick={v.t_2} aria-pressed={v.t_a2}>دستگاه</button>
                    <button onClick={v.t_3} aria-pressed={v.t_a3}>مالی</button>
                    <button onClick={v.t_4} aria-pressed={v.t_a4}>خروجی</button>
                  </div>
                  <button className="b" style={{ height: '36px' }} data-mock="export">خروجی</button>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="t" style={{ minWidth: '940px' }}>
                    <thead>
                      <tr>
                        <th scope="col">زمان</th>
                        <th scope="col">کاربر</th>
                        <th scope="col">کار</th>
                        <th scope="col">مورد</th>
                        <th scope="col">پیش از</th>
                        <th scope="col">پس از</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ display: v.t_r0 }}>
                        <th scope="row">امروز ۱۵:۴۴</th>
                        <td>سمیرا کاظمی</td>
                        <td>لغو دسترسی</td>
                        <td>جواد کریمی</td>
                        <td>مشاهده‌گر</td>
                        <td>بسته</td>
                      </tr>
                      <tr style={{ display: v.t_r1 }}>
                        <th scope="row">امروز ۱۴:۲۰</th>
                        <td>سمیرا کاظمی</td>
                        <td>جداکردن دستگاه</td>
                        <td><span className="id">352093081431528</span></td>
                        <td>نصب‌شده</td>
                        <td>آزاد</td>
                      </tr>
                      <tr style={{ display: v.t_r2 }}>
                        <th scope="row">امروز ۱۲:۰۲</th>
                        <td>فرزاد مالکی</td>
                        <td>تأیید واریز</td>
                        <td><Link className="k" style={{ color: 'var(--ink)' }} to="/invoice">فاکتور ۲۲۶۰</Link></td>
                        <td>منتظر تأیید</td>
                        <td>پرداخت‌شده</td>
                      </tr>
                      <tr style={{ display: v.t_r3 }}>
                        <th scope="row">امروز ۱۰:۱۵</th>
                        <td>مدیر ناوگان مهرآوران</td>
                        <td>خروجی تاریخچه</td>
                        <td><Plate serial="IR77-345A12" width={130} style={{ flex: 'none' }} /></td>
                        <td>—</td>
                        <td>۷ روز، اکسل</td>
                      </tr>
                      <tr style={{ display: v.t_r4 }}>
                        <th scope="row">دیروز ۱۶:۴۱</th>
                        <td>رضا مرادی</td>
                        <td>تغییر پلاک</td>
                        <td>ایسوزو NPR</td>
                        <td>۲۳ ع ۶۱۸ ایران ۱۱</td>
                        <td>۱۲ ع ۳۴۵ ایران ۷۷</td>
                      </tr>
                      <tr style={{ display: v.t_r5 }}>
                        <th scope="row">دیروز ۱۱:۰۸</th>
                        <td>سمیرا کاظمی</td>
                        <td>فرمان قطع خروجی</td>
                        <td>۵۱۰۰۲۶۷</td>
                        <td>درخواست شد</td>
                        <td>رد شد، خودرو در حرکت</td>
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
