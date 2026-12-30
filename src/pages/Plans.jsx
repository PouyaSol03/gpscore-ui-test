import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { p: 0 },
}

export default function Plans() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="renew" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>طرح و قیمت</h1><p className="m">نسخه قیمت دی ۱۴۰۵، قراردادهای قبلی با قیمت خودشان می‌مانند</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/renewals">اشتراک‌ها</Link>
                <Link to="/plans" aria-current="page">طرح و قیمت</Link>
                <Link to="/expiry-policy">سیاست انقضا</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch">
                      <h2>اشتراک نرم‌افزار</h2>
                      <button className="b" style={{ height: '36px' }} data-mock="done">نسخه قیمت تازه</button>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '680px' }}>
                        <thead>
                          <tr>
                            <th scope="col">طرح</th>
                            <th scope="col">۳ ماه</th>
                            <th scope="col">۶ ماه</th>
                            <th scope="col">۱۲ ماه</th>
                            <th scope="col">نگهداری داده</th>
                            <th scope="col">فعال</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">پایه<span className="m s" style={{ display: 'block' }}>موقعیت، هشدار، بازپخش</span></th>
                            <td>۱۵۰٬۰۰۰</td>
                            <td>۲۷۰٬۰۰۰</td>
                            <td>۴۸۰٬۰۰۰</td>
                            <td>۶ ماه</td>
                            <td>۳٬۱۰۴</td>
                          </tr>
                          <tr>
                            <th scope="row">ناوگان<span className="m s" style={{ display: 'block' }}>راننده، مأموریت، گزارش</span></th>
                            <td>۲۱۰٬۰۰۰</td>
                            <td>۳۹۰٬۰۰۰</td>
                            <td>۶۹۰٬۰۰۰</td>
                            <td>۱۲ ماه</td>
                            <td>۵۱۲</td>
                          </tr>
                          <tr>
                            <th scope="row">سازمانی<span className="m s" style={{ display: 'block' }}>API و نقش سفارشی</span></th>
                            <td>توافقی</td>
                            <td>توافقی</td>
                            <td>توافقی</td>
                            <td>۲۴ ماه</td>
                            <td>۱۳۲</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>افزونه‌ها، جدا از اشتراک</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '480px' }}>
                        <thead><tr><th scope="col">افزونه</th><th scope="col">قیمت سالانه</th><th scope="col">خریداران</th></tr></thead>
                        <tbody>
                          <tr><th scope="row">بسته سیم‌کارت</th><td>۱۸۰٬۰۰۰</td><td>۲٬۹۴۰</td></tr>
                          <tr><th scope="row">پیامک هشدار، ۵۰۰ عدد</th><td>۹۵٬۰۰۰</td><td>۴۱۸</td></tr>
                          <tr><th scope="row">گارانتی افزوده ۱۲ ماه</th><td>۳۲۰٬۰۰۰</td><td>۲۰۷</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>کد تخفیف</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>NOWRUZ-10</span>
                            <span className="m s" style={{ display: 'block' }}>۱۰٪ تمدید سالانه، تا ۲۹ اسفند</span>
                          </span>
                          <span className="g v">فعال</span>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>FLEET-5</span>
                            <span className="m s" style={{ display: 'block' }}>۵٪ برای بیش از ۱۰ خودرو</span>
                          </span>
                          <span className="g v">فعال</span>
                        </div>
                        <div className="li">
                          <span className="x1"><span>PAYIZ</span><span className="m s" style={{ display: 'block' }}>پایان ۳۰ آذر</span></span>
                          <span className="g ">بسته</span>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تغییر قیمت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="m" style={{ marginBottom: '12px' }}>قیمت تازه فقط روی پیش‌فاکتورهای بعد از انتشار اثر دارد.</p>
                      {v.p_off && (
                        <button className="b bp" onClick={v.p_do} style={{ width: '100%', height: '44px' }}>انتشار نسخه دی</button>
                      )}
                      {v.p_on && (
                        <p className="nt v">منتشر شد، از ۸ دی اعمال می‌شود</p>
                      )}
                    </div>
                  </section>
                </aside>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
