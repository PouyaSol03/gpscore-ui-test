import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { s: 0 },
  fields: { f0: "Codec ۸", f1: "5027", f2: "۱۰ تا ۳۰ ولت", f3: "۳", f4: "۲", f5: "۲", f6: "۱۷۰ mAh", f7: "4G و 2G", f8: "دارد", f9: "۳٬۲۰۰٬۰۰۰", f10: "۶۰", f11: "با سریال و IMEI", f12: "۱۸ ماه", f13: "پارس تراشه" },
}

export default function ModelSpec() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="stock" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>FMC130</h1><p className="m">Teltonika، ردیاب با سریال یکتا</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/inventory">موجودی</Link>
                <Link to="/products" aria-current="page">کالا</Link>
                <Link to="/stock-in">خرید و رسید</Link>
                <Link to="/stock-move">انتقال</Link>
                <Link to="/ret-customer">برگشت</Link>
                <Link to="/stock-count">انبارگردانی</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مشخصات فنی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>پروتکل</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="Codec ۸">Codec ۸</option>
                            <option value="Codec ۸ Extended">Codec ۸ Extended</option>
                            <option value="gt06">gt06</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>درگاه سرور</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f1} onChange={v.f1_s} />
                        </label>
                        <label className="fd">
                          <span>ولتاژ کار</span>
                          <input type="text" placeholder="" value={v.f2} onChange={v.f2_s} />
                        </label>
                        <label className="fd">
                          <span>ورودی دیجیتال</span>
                          <input type="text" placeholder="" value={v.f3} onChange={v.f3_s} />
                        </label>
                        <label className="fd"><span>خروجی</span><input type="text" placeholder="" value={v.f4} onChange={v.f4_s} /></label>
                        <label className="fd">
                          <span>ورودی آنالوگ</span>
                          <input type="text" placeholder="" value={v.f5} onChange={v.f5_s} />
                        </label>
                        <label className="fd">
                          <span>باتری داخلی</span>
                          <select value={v.f6} onChange={v.f6_s}>
                            <option value="۱۷۰ mAh">۱۷۰ mAh</option>
                            <option value="ندارد">ندارد</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>شبکه</span>
                          <select value={v.f7} onChange={v.f7_s}>
                            <option value="4G و 2G">4G و 2G</option>
                            <option value="فقط 2G">فقط 2G</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>بلوتوث</span>
                          <select value={v.f8} onChange={v.f8_s}><option value="دارد">دارد</option><option value="ندارد">ندارد</option></select>
                        </label>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>چه کاری می‌تواند بکند</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '560px' }}>
                        <thead><tr><th scope="col">قابلیت</th><th scope="col">پشتیبانی</th><th scope="col">توضیح</th></tr></thead>
                        <tbody>
                          <tr><th scope="row">قطع موتور</th><td><span className="g v">دارد</span></td><td>خروجی ۱، با رله ۲۴ ولت</td></tr>
                          <tr><th scope="row">خواندن CAN</th><td><span className="g v">دارد</span></td><td>کیلومترشمار و سوخت</td></tr>
                          <tr><th scope="row">سنسور سوخت خازنی</th><td><span className="g v">دارد</span></td><td>ورودی آنالوگ ۱</td></tr>
                          <tr><th scope="row">صدا</th><td><span className="g ">ندارد</span></td><td>—</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>انبار و قیمت</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <div className="g2">
                          <label className="fd">
                            <span>قیمت فروش</span>
                            <input type="text" placeholder="" value={v.f9} onChange={v.f9_s} />
                          </label>
                          <label className="fd">
                            <span>نقطه سفارش</span>
                            <input type="text" placeholder="" value={v.f10} onChange={v.f10_s} />
                          </label>
                        </div>
                        <label className="fd">
                          <span>رهگیری</span>
                          <select value={v.f11} onChange={v.f11_s}>
                            <option value="با سریال و IMEI">با سریال و IMEI</option>
                            <option value="تعدادی">تعدادی</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>گارانتی</span>
                          <select value={v.f12} onChange={v.f12_s}>
                            <option value="۱۸ ماه">۱۸ ماه</option>
                            <option value="۱۲ ماه">۱۲ ماه</option>
                            <option value="ندارد">ندارد</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>تأمین‌کننده اصلی</span>
                          <select value={v.f13} onChange={v.f13_s}>
                            <option value="پارس تراشه">پارس تراشه</option>
                            <option value="نوین ردیاب">نوین ردیاب</option>
                          </select>
                        </label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ذخیره کالا</button>
                        )}
                        {v.s_on && (
                          <div className="stk">
                              <p className="nt v">ذخیره شد. قیمت تازه فقط در پیش‌فاکتورهای بعدی می‌آید.</p>
                              <Link className="b" to="/products">برگشت به کالاها</Link>
                            </div>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>استفاده</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>نصب‌شده</dt>
                        <dd>۱٬۷۱۸</dd>
                        <dt>در انبار</dt>
                        <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/inventory">۸۶</Link></dd>
                        <dt>در تعمیر</dt>
                        <dd>۹</dd>
                        <dt>پیکربندی</dt>
                        <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/model-profile">نسخه ۴</Link></dd>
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
