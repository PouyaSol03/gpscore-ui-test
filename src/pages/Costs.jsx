import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

export default function Costs() {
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
                <div><h1>هزینه و سوخت</h1><p className="m">آذر ۱۴۰۵، ۶۴ خودرو</p></div>
                <div className="f wr">
                  <Link className="b" to="/violations">تخلف و رخداد</Link>
                  <button className="b" data-mock="export">خروجی اکسل</button>
                  <Link className="b bp" to="/service">ثبت هزینه</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/fleet-dash">نمای ناوگان</Link>
                <Link to="/vehicles">خودروها</Link>
                <Link to="/service">سرویس و مدارک</Link>
                <Link to="/costs" aria-current="page">هزینه و سوخت</Link>
                <Link to="/transfer">انتقال مالکیت</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">هزینه کل</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۴۱۲
                  </span>
                  <span className="m s">میلیون تومان</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">هر کیلومتر</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۲٬۹۴۰
                  </span>
                  <span className="m s">تومان</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">مصرف میانگین</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۸٫۴
                  </span>
                  <span className="m s">لیتر در ۱۰۰ کیلومتر</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">افت غیرعادی سوخت</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۲
                  </span>
                  <span className="m s">نیاز به بررسی</span>
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>هزینه ماهانه، میلیون تومان</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div role="img" aria-label="هزینه شش ماه، آذر ۴۱۲ میلیون تومان" style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '232px' }}>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۳۵۲</span>
                          <div style={{ height: '154px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">تیر</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۳۷۱</span>
                          <div style={{ height: '162px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">مرداد</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۳۹۸</span>
                          <div style={{ height: '174px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">شهریور</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۳۶۶</span>
                          <div style={{ height: '160px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">مهر</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۳۸۴</span>
                          <div style={{ height: '168px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">آبان</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s k">۴۱۲</span>
                          <div style={{ height: '180px', borderRadius: '4px 4px 0 0', background: 'var(--primary)', marginTop: '4px' }} />
                          <span className="m s">آذر</span>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>سوخت‌گیری و افت</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '640px' }}>
                        <thead>
                          <tr>
                            <th scope="col">خودرو</th>
                            <th scope="col">رویداد</th>
                            <th scope="col">مقدار</th>
                            <th scope="col">محل</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row"><Plate serial="IR77-345A12" width={130} style={{ flex: 'none' }} /></th>
                            <td>سوخت‌گیری</td>
                            <td><bdi dir="ltr">+۱۴۲</bdi>{" لیتر"}</td>
                            <td>جایگاه آزادگان</td>
                            <td><span className="g v">با رسید</span></td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR77-326A45" width={130} style={{ flex: 'none' }} /></th>
                            <td>افت ناگهانی</td>
                            <td><bdi dir="ltr">−۳۸</bdi>{" لیتر"}</td>
                            <td>پارکینگ کرج</td>
                            <td><span className="g o">در حال بررسی</span></td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR68-217A48" width={130} style={{ flex: 'none' }} /></th>
                            <td>افت ناگهانی</td>
                            <td><bdi dir="ltr">−۲۱</bdi>{" لیتر"}</td>
                            <td>همت غرب</td>
                            <td><span className="g o">احتمال خطای سنسور</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>سهم هر بخش</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div>
                          <div className="sb"><span>سوخت</span><span className="k">۲۳۶ میلیون</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '100%', background: 'var(--primary)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>تعمیر و قطعه</span><span className="k">۹۸ میلیون</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '42%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>لاستیک</span><span className="k">۴۴ میلیون</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '19%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>بیمه و عوارض</span><span className="k">۳۴ میلیون</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '14%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px 18px' }}>
                      <p className="nt">افت سوخت به معنی سرقت نیست. پیش از نتیجه‌گیری، کالیبراسیون سنسور را ببینید.</p>
                      <Link className="b" to="/sensor-calib" style={{ width: '100%', marginTop: '12px' }}>کالیبراسیون</Link>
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
