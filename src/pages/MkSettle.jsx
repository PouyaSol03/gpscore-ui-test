import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarMarketer from '../components/TopbarMarketer.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-mk-home.css?inline'

const initial = {
  toggles: { s: 0 },
  fields: { f0: "" },
}

export default function MkSettle() {
  const v = useFrameState(initial)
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
                <div><h1>درخواست تسویه</h1><p className="m">آذر ۱۴۰۵</p></div>
                <div className="f wr" />
              </header>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>چه چیزی تسویه می‌شود</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>پورسانت آذر</span>
                            <span className="m s" style={{ display: 'block' }}>تأیید شده در ۵ دی</span>
                          </span>
                          ۶٬۴۳۰٬۰۰۰
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>برگشت یک دستگاه مرجوعی</span>
                            <span className="m s" style={{ display: 'block' }}>GT06N، نگار شریفی</span>
                          </span>
                          <bdi dir="ltr">−۱۲۰٬۰۰۰</bdi>
                        </div>
                      </div>
                      <div style={{ marginTop: '8px' }}>
                        <dl className="kv">
                          <dt>مبلغ قابل پرداخت</dt>
                          <dd>۶٬۳۱۰٬۰۰۰</dd>
                          <dt>کسر مالیات تکلیفی ۱۰٪</dt>
                          <dd><bdi dir="ltr">−۶۳۱٬۰۰۰</bdi></dd>
                        </dl>
                        <div className="sb" style={{ borderTop: '1.5px solid var(--ink)', marginTop: '14px', paddingTop: '12px' }}>
                          <span className="k">واریز به شما</span>
                          <span>
                            <span style={{ fontSize: '22px', fontWeight: 600 }}>۵٬۶۷۹٬۰۰۰</span>
                            {' '}
                            <span className="m s">تومان</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>حساب مقصد</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk">
                        <dl className="kv">
                          <dt>نام صاحب حساب</dt>
                          <dd>آرمان ربیعی</dd>
                          <dt>شبا</dt>
                          <dd>پایان ۴۴۱۷</dd>
                          <dt>آخرین تغییر</dt>
                          <dd>۱۲ مهر ۱۴۰۵</dd>
                        </dl>
                        <p className="nt">شماره حساب فقط از پروفایل و با کد پیامکی عوض می‌شود.</p>
                        <Link className="b" to="/mk-profile">تغییر در پروفایل</Link>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>توضیح برای مالی</span>
                          <textarea placeholder="اختیاری" value={v.f0} onChange={v.f0_s} />
                        </label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>فرستادن درخواست</button>
                        )}
                        {v.s_on && (
                          <div className="stk">
                              <p className="nt v">درخواست ۱۴۰۵-۳۱۱ ثبت شد. پاسخ مالی تا ۹ دی می‌آید.</p>
                              <Link className="b" to="/mk-statement">برگشت به صورت‌حساب</Link>
                            </div>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>درخواست‌های قبلی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1"><span>۱۴۰۵-۲۸۸</span><span className="m s" style={{ display: 'block' }}>آبان</span></span>
                          <span className="g v">۴٬۸۱۰٬۰۰۰ واریز شد</span>
                        </div>
                        <div className="li">
                          <span className="x1"><span>۱۴۰۵-۲۶۱</span><span className="m s" style={{ display: 'block' }}>مهر</span></span>
                          <span className="g v">۵٬۰۹۰٬۰۰۰ واریز شد</span>
                        </div>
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
