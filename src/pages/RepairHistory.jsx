import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

export default function RepairHistory() {
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="install" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>سابقه تعمیر</h1><p className="m">دستگاه 359000001204274، GT06N</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/installs">تقویم نصب</Link>
                <Link to="/repairs" aria-current="page">تعمیرات</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">تعمیر</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۲
                  </span>
                  <span className="m s">در ۱۸ ماه</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">زمان بیرون از خودرو</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۶
                  </span>
                  <span className="m s">روز</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">هزینه</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۰
                  </span>
                  <span className="m s">تومان، گارانتی</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">قطعه عوض‌شده</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱
                  </span>
                  <span className="m s">آنتن</span>
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>از خرید تا امروز</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '640px' }}>
                        <thead>
                          <tr>
                            <th scope="col">تاریخ</th>
                            <th scope="col">کار</th>
                            <th scope="col">انجام‌دهنده</th>
                            <th scope="col">قطعه</th>
                            <th scope="col">نتیجه</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">۷ دی ۱۴۰۵</th>
                            <td>پذیرش دوم، موقعیت ثابت</td>
                            <td>سمیرا کاظمی</td>
                            <td>—</td>
                            <td><span className="g o">در تشخیص</span></td>
                          </tr>
                          <tr>
                            <th scope="row">۱۴ مهر ۱۴۰۵</th>
                            <td>تعویض آنتن</td>
                            <td>مهسا نوری</td>
                            <td>آنتن GPS</td>
                            <td><span className="g v">سالم</span></td>
                          </tr>
                          <tr>
                            <th scope="row">۱۲ مهر ۱۴۰۵</th>
                            <td>پذیرش اول، سیگنال ضعیف</td>
                            <td>امید حیدری</td>
                            <td>—</td>
                            <td><span className="g ">انجام شد</span></td>
                          </tr>
                          <tr>
                            <th scope="row">۱۲ دی ۱۴۰۳</th>
                            <td>نصب روی پژو پارس</td>
                            <td>رضا مرادی</td>
                            <td>—</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>دستگاه‌های پرتعمیر</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '560px' }}>
                        <thead>
                          <tr>
                            <th scope="col">دستگاه</th>
                            <th scope="col">مدل</th>
                            <th scope="col">تعمیر</th>
                            <th scope="col">آخرین مشکل</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr><th scope="row"><span className="id">359000001204274</span></th><td>GT06N</td><td>۲</td><td>آنتن</td></tr>
                          <tr><th scope="row"><span className="id">359000001198120</span></th><td>A210</td><td>۳</td><td>باتری</td></tr>
                          <tr>
                            <th scope="row"><span className="id">352093081427004</span></th>
                            <td>FMC130</td>
                            <td>۱</td>
                            <td>برق ورودی</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پیشنهاد</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="nt o" style={{ marginBottom: '14px' }}>
                        آنتن دو بار در سه ماه خراب شده است. تعویض دستگاه به‌صرفه‌تر از تعمیر سوم است.
                      </p>
                      <div className="stk">
                        <Link className="b bp" to="/device-swap" style={{ width: '100%', height: '44px' }}>تعویض دستگاه</Link>
                        <Link className="b" to="/scrap">اسقاط</Link>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>گارانتی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>پایان</dt>
                        <dd>۱۲ دی ۱۴۰۵</dd>
                        <dt>سازنده</dt>
                        <dd>نوین ردیاب</dd>
                        <dt>باقی‌مانده</dt>
                        <dd>۵ روز</dd>
                      </dl>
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
