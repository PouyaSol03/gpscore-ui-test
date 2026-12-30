import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

export default function FleetDash() {
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="vehicle" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>نمای ناوگان</h1><p className="m">پخش مهرآوران، ۶۴ خودرو، امروز تا ۱۵:۴۰</p></div>
                <div className="f wr">
                  <Link className="b" to="/reports">گزارش‌ها</Link>
                  <Link className="b bp" to="/main">نقشه زنده</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/fleet-dash" aria-current="page">نمای ناوگان</Link>
                <Link to="/vehicles">خودروها</Link>
                <Link to="/service">سرویس و مدارک</Link>
                <Link to="/costs">هزینه و سوخت</Link>
                <Link to="/transfer">انتقال مالکیت</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">در حرکت</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۳۸
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">ایستاده، موتور روشن</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۴
                  </span>
                  <span className="m s">بیش از ۱۰ دقیقه</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">خاموش</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۹
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">بدون ارتباط</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۳
                  </span>
                  <span className="m s">بیش از ۲۴ ساعت</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">پیمایش امروز</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۴٬۹۱۲
                  </span>
                  <span className="m s">کیلومتر</span>
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پیمایش روزانه، کیلومتر</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div role="img" aria-label="پیمایش هفت روز گذشته، امروز ۴۹۱۲ کیلومتر" style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '232px' }}>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۵۱۲۰</span>
                          <div style={{ height: '164px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">سه‌شنبه</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۵۴۸۰</span>
                          <div style={{ height: '176px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">چهارشنبه</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۵۳۱۰</span>
                          <div style={{ height: '170px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">پنجشنبه</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۴۹۸۰</span>
                          <div style={{ height: '160px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">جمعه</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۵۶۲۰</span>
                          <div style={{ height: '180px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">شنبه</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۲۱۱۰</span>
                          <div style={{ height: '68px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">یکشنبه</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s k">۴۹۱۲</span>
                          <div style={{ height: '157px', borderRadius: '4px 4px 0 0', background: 'var(--primary)', marginTop: '4px' }} />
                          <span className="m s">امروز</span>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>نیاز به رسیدگی</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '600px' }}>
                        <thead><tr><th scope="col">خودرو</th><th scope="col">موضوع</th><th scope="col">از</th><th scope="col" /></tr></thead>
                        <tbody>
                          <tr>
                            <th scope="row"><Plate serial="IR68-217A48" width={130} style={{ flex: 'none' }} /></th>
                            <td>سرعت ۱۲۴ در محدوده ۹۵</td>
                            <td>۶ دقیقه پیش</td>
                            <td><Link className="b" to="/alerts" style={{ height: '32px', padding: '0 12px' }}>بررسی</Link></td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR55-862j35" width={130} style={{ flex: 'none' }} /></th>
                            <td>خروج از محدوده انبار</td>
                            <td>۳۱ دقیقه پیش</td>
                            <td><Link className="b" to="/alerts" style={{ height: '32px', padding: '0 12px' }}>بررسی</Link></td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR77-326A45" width={130} style={{ flex: 'none' }} /></th>
                            <td>سرویس روغن ۴۲۰ کیلومتر گذشته</td>
                            <td>دیروز</td>
                            <td><Link className="b" to="/service" style={{ height: '32px', padding: '0 12px' }}>ثبت سرویس</Link></td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR77-807A12" width={130} style={{ flex: 'none' }} /></th>
                            <td>بیمه تا ۱۵ روز دیگر</td>
                            <td>امروز</td>
                            <td><Link className="b" to="/service" style={{ height: '32px', padding: '0 12px' }}>مدارک</Link></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>رانندگان با بیشترین رویداد</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div>
                          <div className="sb"><span>سعید قاسمی</span><span className="k">۹ رویداد</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '100%', background: 'var(--primary)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>پیمان اکبری</span><span className="k">۶ رویداد</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '67%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>رضا مرادی</span><span className="k">۲ رویداد</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '22%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مأموریت‌های امروز</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <Link className="li" to="/missions">
                          <span className="x1"><span>تکمیل‌شده</span></span>
                          <span className="g v">۲۱</span>
                        </Link>
                        <Link className="li" to="/missions">
                          <span className="x1"><span>در مسیر</span></span>
                          <span className="g u">۱۴</span>
                        </Link>
                        <Link className="li" to="/missions">
                          <span className="x1"><span>دیرکرد</span></span>
                          <span className="g x">۳</span>
                        </Link>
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
