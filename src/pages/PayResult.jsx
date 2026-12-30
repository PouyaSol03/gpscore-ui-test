import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { r: [3,0] },
}

export default function PayResult() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="renew" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>نتیجه پرداخت</h1><p className="m">پیش‌فاکتور ۱۴۰۵-۳۳۹۱، ۲٬۰۹۸٬۸۰۰ تومان</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/renewals" aria-current="page">اشتراک‌ها</Link>
                <Link to="/plans">طرح و قیمت</Link>
                <Link to="/expiry-policy">سیاست انقضا</Link>
              </nav>
              <nav className="stp" aria-label="مرحله‌ها">
                <Link className="dn" to="/renewals"><i>✓</i>انتخاب خودروها</Link>
                <Link className="dn" to="/renew-bulk"><i>✓</i>پیش‌فاکتور تمدید</Link>
                <Link className="cu" aria-current="step" to="/pay-result"><i>۳</i>پرداخت و نتیجه</Link>
                <Link className="" to="/invoice"><i>۴</i>فاکتور</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c">
                    <div className="sb wr" style={{ padding: '14px 20px', borderBottom: '1px solid var(--line-soft)' }}>
                      <span className="m">سه حالت این صفحه</span>
                      <div className="sgm" role="group">
                        <button onClick={v.r_0} aria-pressed={v.r_a0}>نامشخص</button>
                        <button onClick={v.r_1} aria-pressed={v.r_a1}>موفق</button>
                        <button onClick={v.r_2} aria-pressed={v.r_a2}>ناموفق</button>
                      </div>
                    </div>
                    {v.r_w0 && (
                      <div style={{ textAlign: 'center', padding: '28px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                          <span className="g o" style={{ width: '64px', height: '64px', borderRadius: '32px', justifyContent: 'center', padding: '0' }}>
                            <Icon name="clock" size={28} />
                          </span>
                          <h2 style={{ fontSize: '20px' }}>بانک هنوز تأیید نکرده است</h2>
                          <p className="m" style={{ maxWidth: '440px' }}>
                            اگر مبلغ کم شده، دوباره پرداخت نکنید. هر دقیقه وضعیت را از درگاه می‌پرسیم و اشتراک فقط یک بار تمدید می‌شود.
                          </p>
                          <div className="f wr" style={{ justifyContent: 'center' }}>
                            <button className="b" data-mock="refresh">بررسی دوباره</button>
                            <Link className="b" to="/payments">ارجاع به مالی</Link>
                          </div>
                        </div>
                    )}
                    {v.r_w1 && (
                      <div style={{ textAlign: 'center', padding: '28px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                          <span className="g v" style={{ width: '64px', height: '64px', borderRadius: '32px', justifyContent: 'center', padding: '0' }}>
                            <Icon name="check" size={28} />
                          </span>
                          <h2 style={{ fontSize: '20px' }}>پرداخت شد و ۳ خودرو تمدید شدند</h2>
                          <p className="m" style={{ maxWidth: '440px' }}>
                            {"پایان تازه هر سه خودرو ۱۳ دی ۱۴۰۶ است. رسید برای "}
                            <bdi dir="ltr">۰۹۱۲···۵۵۱۰</bdi>
                            {" پیامک شد."}
                          </p>
                          <div className="f wr" style={{ justifyContent: 'center' }}>
                            <Link className="b bp" to="/invoice">دیدن فاکتور</Link>
                            <Link className="b" to="/renewals">برگشت به تمدیدها</Link>
                          </div>
                        </div>
                    )}
                    {v.r_w2 && (
                      <div style={{ textAlign: 'center', padding: '28px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                          <span className="g x" style={{ width: '64px', height: '64px', borderRadius: '32px', justifyContent: 'center', padding: '0' }}>
                            <Icon name="close" size={28} />
                          </span>
                          <h2 style={{ fontSize: '20px' }}>پرداخت انجام نشد</h2>
                          <p className="m" style={{ maxWidth: '440px' }}>
                            بانک تراکنش را رد کرد: موجودی کافی نیست. اشتراک‌ها تغییری نکردند.
                          </p>
                          <div className="f wr" style={{ justifyContent: 'center' }}>
                            <Link className="b bp" to="/renew-bulk">پرداخت دوباره</Link>
                            <button className="b" data-mock="done">واریز بانکی</button>
                          </div>
                        </div>
                    )}
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 340px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تراکنش</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>درگاه</dt>
                        <dd>زیبال</dd>
                        <dt>کد پیگیری</dt>
                        <dd><span className="id">771204418</span></dd>
                        <dt>زمان</dt>
                        <dd>امروز ۱۵:۲۹</dd>
                        <dt>مبلغ</dt>
                        <dd>۲٬۰۹۸٬۸۰۰ تومان</dd>
                      </dl>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>رویدادها</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li"><span className="x1"><span>انتقال به درگاه</span></span>۱۵:۲۸</div>
                        <div className="li"><span className="x1"><span>برگشت از درگاه بدون تأیید</span></span>۱۵:۲۹</div>
                        <div className="li"><span className="x1"><span>استعلام اول، بی‌پاسخ</span></span>۱۵:۳۰</div>
                        <div className="li"><span className="x1"><span>پیام تکراری تأیید نادیده گرفته می‌شود</span></span>—</div>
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
