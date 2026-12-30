import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { b: 0 },
  fields: { f0: "۶" },
  checks: { c0: true, c1: false, c2: true, c3: false, c4: false, c5: true },
}

export default function ResellerFile() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="resellers" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>نمایندگی اصفهان</h1><p className="m">حامد رستگار، قرارداد تا ۳۰ خرداد ۱۴۰۶</p></div>
                <div className="f wr">
                  <Link className="b" to="/reseller">دیدن پنل نماینده</Link>
                  <Link className="b bp" to="/reseller-file">ذخیره</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/resellers" aria-current="page">نمایندگان</Link>
                <Link to="/marketers">بازاریابان</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>اختیارها</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g2">
                        <label className="ckl">
                          <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                          <span>فروش FMC130 و GT06N</span>
                        </label>
                        <label className="ckl"><input type="checkbox" checked={v.c1} onChange={v.c1_t} /><span>فروش A210</span></label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c2} onChange={v.c2_t} />
                          <span>تغییر قیمت نهایی تا ۵٪</span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c3} onChange={v.c3_t} />
                          <span>فعال‌سازی پیش از پرداخت</span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c4} onChange={v.c4_t} />
                          <span>
                            دیدن موقعیت خودروی مشتری
                            <span className="m s" style={{ display: 'block' }}>پیش‌فرض بسته، فقط با اجازه مشتری</span>
                          </span>
                        </label>
                        <label className="ckl">
                          <input type="checkbox" checked={v.c5} onChange={v.c5_t} />
                          <span>ثبت نصب با نصاب خودش</span>
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تقسیم درآمد</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t">
                        <thead><tr><th scope="col">مورد</th><th scope="col">سهم نماینده</th><th scope="col">توضیح</th></tr></thead>
                        <tbody>
                          <tr><th scope="row">فروش دستگاه</th><td>۱۲٪</td><td>از قیمت نهایی</td></tr>
                          <tr><th scope="row">اولین اشتراک</th><td>۲۰٪</td><td>یک بار</td></tr>
                          <tr><th scope="row">تمدید</th><td>۱۰٪</td><td>تا ۳ سال پس از فروش</td></tr>
                          <tr><th scope="row">اگر نماینده عوض شود</th><td>۵٪</td><td>۶ ماه، سپس صفر</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>اعتبار و موجودی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>سقف اعتبار</dt>
                        <dd>۱۵۰٬۰۰۰٬۰۰۰ تومان</dd>
                        <dt>مصرف‌شده</dt>
                        <dd>۶۲٬۰۰۰٬۰۰۰</dd>
                        <dt>کالای امانی</dt>
                        <dd>۱۸ دستگاه</dd>
                        <dt>سطح قیمت</dt>
                        <dd>B</dd>
                      </dl>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>برگشت کالای امانی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd"><span>تعداد</span><input type="text" placeholder="" value={v.f0} onChange={v.f0_s} /></label>
                        {v.b_off && (
                          <button className="b bp" onClick={v.b_do} style={{ width: '100%', height: '44px' }}>ثبت برگشت</button>
                        )}
                        {v.b_on && (
                          <p className="nt v">موجودی ۶ دستگاه و اعتبار ۱۹٬۲۰۰٬۰۰۰ تومان، هر دو اصلاح شد</p>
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
