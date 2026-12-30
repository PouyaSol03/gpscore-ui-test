import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  fields: { f0: "پخش مهرآوران", f1: "FLEET-5", f2: "درگاه اینترنتی" },
}

export default function RenewBulk() {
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
                <div><h1>پیش‌فاکتور تمدید ۱۴۰۵-۳۳۹۱</h1><p className="m">پخش مهرآوران، ۳ خودرو، ۱۲ ماه</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/renewals" aria-current="page">اشتراک‌ها</Link>
                <Link to="/plans">طرح و قیمت</Link>
                <Link to="/expiry-policy">سیاست انقضا</Link>
              </nav>
              <nav className="stp" aria-label="مرحله‌ها">
                <Link className="dn" to="/renewals"><i>✓</i>انتخاب خودروها</Link>
                <Link className="cu" aria-current="step" to="/renew-bulk"><i>۲</i>پیش‌فاکتور تمدید</Link>
                <Link className="" to="/pay-result"><i>۳</i>پرداخت و نتیجه</Link>
                <Link className="" to="/invoice"><i>۴</i>فاکتور</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>خودروها</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '620px' }}>
                        <thead>
                          <tr>
                            <th scope="col">خودرو</th>
                            <th scope="col">پایان فعلی</th>
                            <th scope="col">پایان تازه</th>
                            <th scope="col">اشتراک</th>
                            <th scope="col">سیم‌کارت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row"><Plate serial="IR77-807A12" width={130} style={{ flex: 'none' }} /></th>
                            <td>۱۳ دی ۱۴۰۵</td>
                            <td>۱۳ دی ۱۴۰۶</td>
                            <td>۴۸۰٬۰۰۰</td>
                            <td>۱۸۰٬۰۰۰</td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR77-326A45" width={130} style={{ flex: 'none' }} /></th>
                            <td>۱۳ دی ۱۴۰۵</td>
                            <td>۱۳ دی ۱۴۰۶</td>
                            <td>۴۸۰٬۰۰۰</td>
                            <td>۱۸۰٬۰۰۰</td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR68-192A66" width={130} style={{ flex: 'none' }} /></th>
                            <td>۱۳ دی ۱۴۰۵</td>
                            <td>۱۳ دی ۱۴۰۶</td>
                            <td>۴۸۰٬۰۰۰</td>
                            <td>۱۸۰٬۰۰۰</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p className="m" style={{ padding: '12px 20px' }}>
                      تمدید زودهنگام است و به پایان دوره فعلی اضافه می‌شود. روزی از دست نمی‌رود.
                    </p>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پرداخت‌کننده</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>به نام</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="پخش مهرآوران">پخش مهرآوران</option>
                            <option value="نماینده تهران مرکز">نماینده تهران مرکز</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>کد تخفیف</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f1} onChange={v.f1_s} />
                        </label>
                        <label className="fd">
                          <span>روش</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="درگاه اینترنتی">درگاه اینترنتی</option>
                            <option value="واریز بانکی">واریز بانکی</option>
                            <option value="اعتبار حساب">اعتبار حساب</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>جمع</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>اشتراک نرم‌افزار</dt>
                        <dd>۱٬۴۴۰٬۰۰۰</dd>
                        <dt>بسته سیم‌کارت</dt>
                        <dd>۵۴۰٬۰۰۰</dd>
                        <dt>تخفیف ناوگان، ۵٪ اشتراک</dt>
                        <dd><bdi dir="ltr">−۷۲٬۰۰۰</bdi></dd>
                        <dt>مالیات ۱۰٪</dt>
                        <dd>۱۹۰٬۸۰۰</dd>
                      </dl>
                      <div className="sb" style={{ borderTop: '1.5px solid var(--ink)', marginTop: '14px', paddingTop: '12px' }}>
                        <span className="k">قابل پرداخت</span>
                        <span>
                          <span style={{ fontSize: '22px', fontWeight: 600 }}>۲٬۰۹۸٬۸۰۰</span>
                          {' '}
                          <span className="m s">تومان</span>
                        </span>
                      </div>
                      <div className="stk" style={{ marginTop: '16px' }}>
                        <Link className="b bp" to="/pay-result" style={{ width: '100%', height: '44px' }}>رفتن به پرداخت</Link>
                        <button className="b" data-mock="done">ارسال لینک به مشتری</button>
                      </div>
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
