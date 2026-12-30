import Sidebar from '../components/Sidebar.jsx'
import TopbarReseller from '../components/TopbarReseller.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-mk-home.css?inline'

const initial = {
  toggles: { s: 0 },
  fields: { f0: "نمایندگی اصفهان", f1: "031 0000 4410" },
}

export default function RsProfile() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="settings" panel="reseller" /></div>
          <div className="col">
            <TopbarReseller />
            <main className="body">
              <header className="sb wr">
                <div><h1>قرارداد و هدف</h1><p className="m">نمایندگی اصفهان، قرارداد تا ۳۰ خرداد ۱۴۰۶</p></div>
                <div className="f wr" />
              </header>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>هدف زمستان</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div>
                          <div className="sb"><span>فعال‌سازی</span><span className="k">۶۴ از ۹۰</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '90%', background: 'var(--primary)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>تمدید</span><span className="k">۷۱ از ۱۰۰</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '100%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>مشتری تازه</span><span className="k">۲۲ از ۳۸</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '82%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                      </div>
                      <p className="nt" style={{ marginTop: '16px' }}>با رسیدن به ۹۰ فعال‌سازی، سطح قیمت از ۲ به ۱ می‌رود.</p>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>اختیارهای شما</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1"><span>فروش FMC130 و GT06N</span></span>
                          <span className="g v">دارید</span>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>تغییر قیمت نهایی</span>
                            <span className="m s" style={{ display: 'block' }}>تا ۵٪</span>
                          </span>
                          <span className="g v">دارید</span>
                        </div>
                        <div className="li">
                          <span className="x1"><span>نصب با نصاب خودتان</span></span>
                          <span className="g v">دارید</span>
                        </div>
                        <div className="li">
                          <span className="x1"><span>فعال‌سازی پیش از پرداخت</span></span>
                          <span className="g ">ندارید</span>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>دیدن موقعیت خودروی مشتری</span>
                            <span className="m s" style={{ display: 'block' }}>با اجازه خود مشتری</span>
                          </span>
                          <span className="g ">ندارید</span>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>قرارداد</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>شماره</dt>
                        <dd><span className="id">1404-N07</span></dd>
                        <dt>منطقه</dt>
                        <dd>اصفهان، چهارمحال</dd>
                        <dt>سطح قیمت</dt>
                        <dd>۲</dd>
                        <dt>سقف اعتبار</dt>
                        <dd>۱۵۰٬۰۰۰٬۰۰۰ تومان</dd>
                      </dl>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>برند شما در پنل مشتری</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>نام نمایشی</span>
                          <input type="text" placeholder="" value={v.f0} onChange={v.f0_s} />
                        </label>
                        <label className="fd">
                          <span>تلفن پشتیبانی</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f1} onChange={v.f1_s} />
                        </label>
                        <div className="sb">
                          <span className="m">لوگو</span>
                          <button className="b" style={{ height: '36px' }} data-mock="upload">انتخاب فایل</button>
                        </div>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ذخیره</button>
                        )}
                        {v.s_on && (
                          <div className="stk"><p className="nt v">ذخیره شد</p></div>
                        )}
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
