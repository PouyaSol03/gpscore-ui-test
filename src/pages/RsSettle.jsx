import Sidebar from '../components/Sidebar.jsx'
import TopbarReseller from '../components/TopbarReseller.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-mk-home.css?inline'

const initial = {
  tabs: { t: [4,0] },
  rows: { t: [1,2,1,3] },
  toggles: { s: 0 },
}

export default function RsSettle() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="comm" panel="reseller" /></div>
          <div className="col">
            <TopbarReseller />
            <main className="body">
              <header className="sb wr">
                <div><h1>کمیسیون و تسویه</h1><p className="m">دوره دی ۱۴۰۵، تسویه بعدی ۱۵ دی</p></div>
                <div className="f wr" />
              </header>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">قابل پرداخت</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۳۸٬۴۰۰٬۰۰۰
                  </span>
                  <span className="m s">۴۸ فعال‌سازی</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">در انتظار تأیید</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۴٬۸۸۰٬۰۰۰
                  </span>
                  <span className="m s">۳۱ تمدید</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">پرداخت‌شده، آذر</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۴۵٬۶۰۰٬۰۰۰
                  </span>
                  <span className="m s">تومان</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">برگشت‌خورده</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    <bdi dir="ltr">−۱٬۶۰۰٬۰۰۰</bdi>
                  </span>
                  <span className="m s">۲ مرجوعی</span>
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden' }}>
                    <div className="sb wr" style={{ padding: '14px 20px' }}>
                      <div className="sgm" role="group">
                        <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                        <button onClick={v.t_1} aria-pressed={v.t_a1}>قابل پرداخت</button>
                        <button onClick={v.t_2} aria-pressed={v.t_a2}>در انتظار</button>
                        <button onClick={v.t_3} aria-pressed={v.t_a3}>برگشت</button>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '760px' }}>
                        <thead>
                          <tr>
                            <th scope="col">تاریخ</th>
                            <th scope="col">مشتری</th>
                            <th scope="col">رویداد</th>
                            <th scope="col">مبنا</th>
                            <th scope="col">سهم</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ display: v.t_r0 }}>
                            <th scope="row">۷ دی</th>
                            <td>دارو پخش زاینده</td>
                            <td>فروش ۳ دستگاه</td>
                            <td>۹٬۶۰۰٬۰۰۰</td>
                            <td>۱٬۱۵۲٬۰۰۰</td>
                            <td><span className="g v">قابل پرداخت</span></td>
                          </tr>
                          <tr style={{ display: v.t_r1 }}>
                            <th scope="row">۶ دی</th>
                            <td>کاشی نقش جهان</td>
                            <td>تمدید</td>
                            <td>۴۸۰٬۰۰۰</td>
                            <td>۴۸٬۰۰۰</td>
                            <td><span className="g o">در انتظار تأیید</span></td>
                          </tr>
                          <tr style={{ display: v.t_r2 }}>
                            <th scope="row">۴ دی</th>
                            <td>سپیده رهنما</td>
                            <td>اولین اشتراک</td>
                            <td>۴۸۰٬۰۰۰</td>
                            <td>۹۶٬۰۰۰</td>
                            <td><span className="g v">قابل پرداخت</span></td>
                          </tr>
                          <tr style={{ display: v.t_r3 }}>
                            <th scope="row">۲ دی</th>
                            <td>مهدی اسدی</td>
                            <td>مرجوعی GT06N</td>
                            <td><bdi dir="ltr">−۱٬۸۵۰٬۰۰۰</bdi></td>
                            <td><bdi dir="ltr">−۲۲۲٬۰۰۰</bdi></td>
                            <td><span className="g x">برگشت‌خورده</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>شش ماه گذشته، میلیون تومان</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div role="img" aria-label="کمیسیون نمایندگی، دی ۳۸٫۴ میلیون تومان تا امروز" style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '172px' }}>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۳۱٫۲</span>
                          <div style={{ height: '82px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">مرداد</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۳۴٫۰</span>
                          <div style={{ height: '89px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">شهریور</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۳۸٫۸</span>
                          <div style={{ height: '102px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">مهر</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۴۱٫۱</span>
                          <div style={{ height: '108px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">آبان</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۴۵٫۶</span>
                          <div style={{ height: '120px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">آذر</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s k">۳۸٫۴</span>
                          <div style={{ height: '101px', borderRadius: '4px 4px 0 0', background: 'var(--primary)', marginTop: '4px' }} />
                          <span className="m s">دی</span>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>درخواست تسویه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <dl className="kv">
                          <dt>قابل پرداخت</dt>
                          <dd>۳۸٬۴۰۰٬۰۰۰</dd>
                          <dt>برگشت‌خورده</dt>
                          <dd><bdi dir="ltr">−۱٬۶۰۰٬۰۰۰</bdi></dd>
                        </dl>
                        <div className="sb" style={{ borderTop: '1.5px solid var(--ink)', marginTop: '14px', paddingTop: '12px' }}>
                          <span className="k">واریز به شما</span>
                          <span>
                            <span style={{ fontSize: '22px', fontWeight: 600 }}>۳۶٬۸۰۰٬۰۰۰</span>
                            {' '}
                            <span className="m s">تومان</span>
                          </span>
                        </div>
                        <dl className="kv"><dt>حساب</dt><dd>پایان ۶۶۲۰</dd><dt>پس از تأیید</dt><dd>۲ روز کاری</dd></dl>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>فرستادن درخواست</button>
                        )}
                        {v.s_on && (
                          <div className="stk"><p className="nt v">درخواست ثبت شد. نتیجه در همین صفحه می‌آید.</p></div>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>سهم شما</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>فروش دستگاه</dt>
                        <dd>۱۲٪</dd>
                        <dt>اولین اشتراک</dt>
                        <dd>۲۰٪</dd>
                        <dt>تمدید</dt>
                        <dd>۱۰٪، تا ۳ سال</dd>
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
