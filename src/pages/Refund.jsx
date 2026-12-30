import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { s: 0 },
  fields: { f0: "انصراف پیش از مصرف", f1: "به همان کارت" },
}

export default function Refund() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="fin" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>استرداد وجه</h1><p className="m">مریم توکلی، لغو بسته پیامک</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/invoices">فاکتورها</Link>
                <Link to="/payments" aria-current="page">پرداخت‌ها</Link>
                <Link to="/credit">اعتبار</Link>
                <Link to="/tax-settings">مالیات</Link>
                <Link to="/settle">کمیسیون و تسویه</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پرداخت اصلی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>پرداخت</dt>
                        <dd>۴ دی ۱۴۰۵، کارت</dd>
                        <dt>مبلغ</dt>
                        <dd>۹۵٬۰۰۰ تومان</dd>
                        <dt>بابت</dt>
                        <dd>بسته ۵۰۰ پیامک</dd>
                        <dt>مصرف‌شده</dt>
                        <dd>۰ پیامک</dd>
                        <dt>پیگیری بانک</dt>
                        <dd><span className="id">004417820</span></dd>
                      </dl>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>محاسبه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>پرداخت‌شده</dt>
                        <dd>۹۵٬۰۰۰</dd>
                        <dt>سهم مصرف‌شده</dt>
                        <dd>۰</dd>
                        <dt>کارمزد درگاه، با شرکت</dt>
                        <dd>۰</dd>
                      </dl>
                      <div className="sb" style={{ borderTop: '1.5px solid var(--ink)', marginTop: '14px', paddingTop: '12px' }}>
                        <span className="k">قابل استرداد</span>
                        <span>
                          <span style={{ fontSize: '22px', fontWeight: 600 }}>۹۵٬۰۰۰</span>
                          {' '}
                          <span className="m s">تومان</span>
                        </span>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>ثبت استرداد</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>دلیل</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="انصراف پیش از مصرف">انصراف پیش از مصرف</option>
                            <option value="پرداخت تکراری">پرداخت تکراری</option>
                            <option value="خطای ما">خطای ما</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>روش</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="به همان کارت">به همان کارت</option>
                            <option value="اعتبار حساب مشتری">اعتبار حساب مشتری</option>
                            <option value="واریز به شبا">واریز به شبا</option>
                          </select>
                        </label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>فرستادن برای تأیید مالی</button>
                        )}
                        {v.s_on && (
                          <div className="stk">
                              <p className="nt v">ثبت شد. پس از تأیید مالی، بانک تا ۷۲ ساعت واریز می‌کند.</p>
                              <Link className="b" to="/payments">دیدن پرداخت‌ها</Link>
                            </div>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پس از تأیید</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li"><span className="x1"><span>سند اصلاحی صادر می‌شود</span></span></div>
                        <div className="li"><span className="x1"><span>بسته پیامک غیرفعال می‌شود</span></span></div>
                        <div className="li"><span className="x1"><span>به مشتری پیامک می‌رود</span></span></div>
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
