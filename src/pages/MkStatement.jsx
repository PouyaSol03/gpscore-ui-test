import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarMarketer from '../components/TopbarMarketer.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-mk-home.css?inline'

export default function MkStatement() {
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="comm" panel="marketer" /></div>
          <div className="col">
            <TopbarMarketer />
            <main className="body">
              <header className="sb wr">
                <div><h1>صورت‌حساب پورسانت</h1><p className="m">قرارداد ۱۴۰۵، پرداخت در پنجم هر ماه</p></div>
                <div className="f wr"><Link className="b bp" to="/mk-settle">درخواست تسویه</Link></div>
              </header>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">دی، تا امروز</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۵٬۷۴۰٬۰۰۰
                  </span>
                  <span className="m s">تومان</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">آذر، پرداخت‌شده</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۶٬۳۱۰٬۰۰۰
                  </span>
                  <span className="m s">۵ دی</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">قابل برداشت</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۶٬۳۱۰٬۰۰۰
                  </span>
                  <span className="m s">آذر و اصلاحات</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">برگشت‌خورده</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    <bdi dir="ltr">−۱۲۰٬۰۰۰</bdi>
                  </span>
                  <span className="m s">یک دستگاه مرجوعی</span>
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>ریز پورسانت دی</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '680px' }}>
                        <thead>
                          <tr>
                            <th scope="col">مشتری</th>
                            <th scope="col">رویداد</th>
                            <th scope="col">پایه</th>
                            <th scope="col">نرخ</th>
                            <th scope="col">پورسانت</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">ترابری البرز</th>
                            <td>فروش ۱۲ دستگاه</td>
                            <td>—</td>
                            <td>۱۲۰٬۰۰۰ تومان</td>
                            <td>۱٬۴۴۰٬۰۰۰</td>
                            <td><span className="g v">قطعی</span></td>
                          </tr>
                          <tr>
                            <th scope="row">اجاره پارسیان و دو مشتری دیگر</th>
                            <td>اولین اشتراک</td>
                            <td>۲۸٬۰۰۰٬۰۰۰</td>
                            <td>۱۰٪</td>
                            <td>۲٬۸۰۰٬۰۰۰</td>
                            <td><span className="g o">پس از پرداخت مشتری</span></td>
                          </tr>
                          <tr>
                            <th scope="row">مشتریان قبلی</th>
                            <td>تمدید</td>
                            <td>۵۰٬۰۰۰٬۰۰۰</td>
                            <td>۳٪</td>
                            <td>۱٬۵۰۰٬۰۰۰</td>
                            <td><span className="g v">قطعی</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="sb" style={{ padding: '14px 20px', borderTop: '1.5px solid var(--ink)' }}>
                      <span className="k">جمع دی</span>
                      <span className="k" style={{ fontSize: '20px' }}>{"۵٬۷۴۰٬۰۰۰ "}<span className="m s">تومان</span></span>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>شش ماه گذشته، میلیون تومان</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div role="img" aria-label="پورسانت شش ماه، دی ۵٫۷ میلیون تومان تا امروز" style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '172px' }}>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۳٫۹</span>
                          <div style={{ height: '74px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">مرداد</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۴٫۴</span>
                          <div style={{ height: '84px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">شهریور</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۵٫۱</span>
                          <div style={{ height: '97px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">مهر</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۴٫۸</span>
                          <div style={{ height: '91px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">آبان</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۶٫۳</span>
                          <div style={{ height: '120px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">آذر</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s k">۵٫۷</span>
                          <div style={{ height: '109px', borderRadius: '4px 4px 0 0', background: 'var(--primary)', marginTop: '4px' }} />
                          <span className="m s">دی</span>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>فرمول شما</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t">
                        <thead><tr><th scope="col">رویداد</th><th scope="col">نرخ</th></tr></thead>
                        <tbody>
                          <tr><th scope="row">فروش هر دستگاه</th><td>۱۲۰٬۰۰۰ تومان</td></tr>
                          <tr><th scope="row">اولین اشتراک</th><td>۱۰٪</td></tr>
                          <tr><th scope="row">تمدید تا ۲ سال</th><td>۳٪</td></tr>
                          <tr><th scope="row">از دستگاه ۲۱ در ماه</th><td>۱٫۵ برابر</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>اگر مشتری لغو کند</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="m">پورسانت اشتراک به نسبت ماه‌های مانده برمی‌گردد. برگشت با دلیل در همین صفحه دیده می‌شود.</p>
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
