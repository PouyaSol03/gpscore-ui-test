import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarReseller from '../components/TopbarReseller.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-dashboard.css?inline'

export default function Reseller() {
  return (
    <>
      <PageStyle css={css} />
      <div className="r " dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="home" panel="reseller" /></div>
          <div className="col">
            <TopbarReseller />
            <main className="body">
              <header className="sb wr">
                <div><h1>نمایندگی اصفهان</h1><p className="m">سطح قیمت ۲، قرارداد تا ۳۰ خرداد ۱۴۰۶</p></div>
                <div className="f">
                  <Link to="/reseller-order" className="b">درخواست کالا</Link>
                  <Link to="/rs-activate" className="b bp">
                    <Icon name="plus" />
                    فعال‌سازی دستگاه
                  </Link>
                </div>
              </header>
              <div className="wr" style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
                <section style={{ flex: '2 1 340px', background: 'var(--ink-fill)', color: '#FFF', borderRadius: '14px', padding: '24px', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ color: 'var(--c-c3cae0)' }}>کمیسیون قابل پرداخت</div>
                  <div style={{ fontSize: '40px', fontWeight: 600, lineHeight: '1.5' }}>
                    {"۳۸٬۴۰۰٬۰۰۰ "}
                    <span style={{ fontSize: '14px', fontWeight: 400, color: 'var(--c-c3cae0)' }}>تومان</span>
                  </div>
                  <div style={{ color: 'var(--c-c3cae0)' }}>۴۸ فعال‌سازی تأییدشده، تسویه بعدی ۱۵ دی</div>
                  <Link to="/rs-settle" className="b" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>درخواست تسویه</Link>
                </section>
                <section className="c" style={{ flex: '3 1 460px', minWidth: '0', padding: '16px 0 4px', overflowX: 'auto' }}>
                  <h2 style={{ padding: '0 20px 4px' }}>صورت‌حساب کمیسیون، دی</h2>
                  <table className="t" style={{ minWidth: '440px' }}>
                    <thead>
                      <tr>
                        <th scope="col" style={{ width: '22%' }}>وضعیت</th>
                        <th scope="col" style={{ width: '40%' }}>بابت</th>
                        <th scope="col" style={{ width: '14%' }}>تعداد</th>
                        <th scope="col" style={{ width: '24%', textAlign: 'end', paddingInlineEnd: '20px' }}>مبلغ، تومان</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">قابل پرداخت</th>
                        <td className="m">فروش دستگاه و اشتراک اول</td>
                        <td>۴۸</td>
                        <td className="k" style={{ textAlign: 'end', paddingInlineEnd: '20px' }}><bdi dir="ltr">۳۸٬۴۰۰٬۰۰۰</bdi></td>
                      </tr>
                      <tr>
                        <th scope="row">در انتظار تأیید</th>
                        <td className="m">سهم تمدید</td>
                        <td>۳۱</td>
                        <td className="k" style={{ textAlign: 'end', paddingInlineEnd: '20px' }}><bdi dir="ltr">۱۴٬۸۸۰٬۰۰۰</bdi></td>
                      </tr>
                      <tr>
                        <th scope="row">پرداخت‌شده</th>
                        <td className="m">تسویه آذر</td>
                        <td>۵۷</td>
                        <td className="k" style={{ textAlign: 'end', paddingInlineEnd: '20px' }}><bdi dir="ltr">۴۵٬۶۰۰٬۰۰۰</bdi></td>
                      </tr>
                      <tr>
                        <th scope="row">برگشت‌خورده</th>
                        <td className="m">مرجوعی مشتری</td>
                        <td>۲</td>
                        <td className="k" style={{ textAlign: 'end', paddingInlineEnd: '20px' }}><bdi dir="ltr">−۱٬۶۰۰٬۰۰۰</bdi></td>
                      </tr>
                    </tbody>
                  </table>
                </section>
              </div>
              <div className="wr" style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
                <section className="c" style={{ flex: '3 1 340px', padding: '20px' }}>
                  <div className="sb"><h2>تمدیدهای پیش رو</h2><span className="m s">۲۳ مشتری تا ۳۰ روز</span></div>
                  <ul style={{ listStyle: 'none', marginTop: '8px' }}>
                    <li style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto 44px', gap: '12px', alignItems: 'center', padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <span>بهزاد کریمی<span className="m s" style={{ display: 'block' }}>یک خودرو، پاسخ نداد</span></span>
                      <span className="g x">۴ روز</span>
                      <a className="b" href="tel:" aria-label="تماس با بهزاد کریمی" style={{ width: '44px', height: '44px', padding: '0' }}>
                        <Icon name="phone" />
                      </a>
                    </li>
                    <li style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto 44px', gap: '12px', alignItems: 'center', padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <span>
                        حمل‌ونقل زاینده‌رود
                        <span className="m s" style={{ display: 'block' }}>۱۸ خودرو، پیش‌فاکتور فرستاده شد</span>
                      </span>
                      <span className="g o">۱۱ روز</span>
                      <a className="b" href="tel:" aria-label="تماس با حمل‌ونقل زاینده‌رود" style={{ width: '44px', height: '44px', padding: '0' }}>
                        <Icon name="phone" />
                      </a>
                    </li>
                    <li style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto 44px', gap: '12px', alignItems: 'center', padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <span>الهام نصیری<span className="m s" style={{ display: 'block' }}>۲ خودرو</span></span>
                      <span className="g ">۱۹ روز</span>
                      <a className="b" href="tel:" aria-label="تماس با الهام نصیری" style={{ width: '44px', height: '44px', padding: '0' }}>
                        <Icon name="phone" />
                      </a>
                    </li>
                    <li style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto 44px', gap: '12px', alignItems: 'center', padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <span>آژانس نقش جهان<span className="m s" style={{ display: 'block' }}>۷ خودرو</span></span>
                      <span className="g ">۲۶ روز</span>
                      <a className="b" href="tel:" aria-label="تماس با آژانس نقش جهان" style={{ width: '44px', height: '44px', padding: '0' }}>
                        <Icon name="phone" />
                      </a>
                    </li>
                  </ul>
                  <p className="m s f" style={{ paddingTop: '12px', borderTop: '1px solid var(--line-soft)' }}>
                    <Icon name="lock" size={16} />
                    موقعیت خودروها برای نماینده نمایش داده نمی‌شود
                  </p>
                </section>
                <section className="c" style={{ flex: '2 1 260px', padding: '20px' }}>
                  <h2 style={{ marginBottom: '8px' }}>موجودی من</h2>
                  <table className="t">
                    <thead>
                      <tr>
                        <th scope="col" style={{ width: '46%', paddingInlineStart: '0' }}>کالا</th>
                        <th scope="col" style={{ width: '27%' }}>امانی</th>
                        <th scope="col" style={{ width: '27%' }}>خریداری</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><th scope="row" style={{ paddingInlineStart: '0' }}>FMC130</th><td>۳۲</td><td>۱۴</td></tr>
                      <tr><th scope="row" style={{ paddingInlineStart: '0' }}>GT06N</th><td>۱۸</td><td>۹</td></tr>
                      <tr><th scope="row" style={{ paddingInlineStart: '0' }}>دکمه اضطراری</th><td>۴</td><td>۰</td></tr>
                      <tr><th scope="row" style={{ paddingInlineStart: '0' }}>رله ۱۲ ولت</th><td>۰</td><td>۲۵</td></tr>
                    </tbody>
                  </table>
                  <p className="m s" style={{ marginTop: '8px' }}>سقف اعتبار امانی: ۵۴ از ۶۰ عدد</p>
                </section>
                <section className="c" style={{ flex: '2 1 260px', padding: '20px' }}>
                  <h2 style={{ marginBottom: '8px' }}>سفارش‌های باز</h2>
                  <ul style={{ listStyle: 'none' }}>
                    <li style={{ padding: '12px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <div className="sb"><span>۲۰ ردیاب FMC130</span><span className="m s">در راه</span></div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: '4px', marginTop: '8px' }}>
                        <span style={{ height: '6px', borderRadius: '3px', background: 'var(--primary)' }} />
                        <span style={{ height: '6px', borderRadius: '3px', background: 'var(--primary)' }} />
                        <span style={{ height: '6px', borderRadius: '3px', background: 'var(--primary)' }} />
                        <span style={{ height: '6px', borderRadius: '3px', background: 'var(--line)' }} />
                      </div>
                    </li>
                    <li style={{ padding: '12px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <div className="sb"><span>۱۰ دکمه اضطراری</span><span className="m s">تأمین کالا</span></div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: '4px', marginTop: '8px' }}>
                        <span style={{ height: '6px', borderRadius: '3px', background: 'var(--primary)' }} />
                        <span style={{ height: '6px', borderRadius: '3px', background: 'var(--primary)' }} />
                        <span style={{ height: '6px', borderRadius: '3px', background: 'var(--line)' }} />
                        <span style={{ height: '6px', borderRadius: '3px', background: 'var(--line)' }} />
                      </div>
                    </li>
                    <li style={{ padding: '12px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <div className="sb"><span>تعویض ۲ دستگاه معیوب</span><span className="m s">ثبت شد</span></div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: '4px', marginTop: '8px' }}>
                        <span style={{ height: '6px', borderRadius: '3px', background: 'var(--primary)' }} />
                        <span style={{ height: '6px', borderRadius: '3px', background: 'var(--line)' }} />
                        <span style={{ height: '6px', borderRadius: '3px', background: 'var(--line)' }} />
                        <span style={{ height: '6px', borderRadius: '3px', background: 'var(--line)' }} />
                      </div>
                    </li>
                  </ul>
                  <p className="m s" style={{ marginTop: '4px' }}>ثبت، تأمین، ارسال، تحویل</p>
                </section>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
