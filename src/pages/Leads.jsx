import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import { Chip } from '../components/cells.jsx'
import { isNew, linkTo } from '../lib/records.js'
import { digits } from '../mock/format.js'
import { useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

export default function Leads() {
  const { leads } = useData()
  const added = leads.filter((l) => isNew(l) && !l.lost)
  const cards = (stage) => added.filter((l) => l.stage === stage).map((l) => (
    <Link className="kc" key={l.id} to={linkTo('leads', l.id)}>
      <span className="k">{l.name}</span>
      <span className="m s">{`${digits(l.qty)} ${l.kind}، ${l.city}`}</span>
      <span className="sb"><Chip tone={l.stageTone}>{l.next}</Chip><span className="m s">{l.owner.split(' ')[0]}</span></span>
    </Link>
  ))
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="crm" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>قیف فروش</h1><p className="m">{`${digits(38 + added.length)} فرصت باز، ۲٬۱۴۰ میلیون تومان`}</p></div>
                <div className="f wr">
                  <Link className="b" to="/activities">فعالیت‌ها</Link>
                  <Link className="b bp" to="/new-lead">ثبت سرنخ</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/leads" aria-current="page">قیف فروش</Link>
                <Link to="/customers">مشتریان</Link>
                <Link to="/quotes">پیش‌فاکتورها</Link>
                <Link to="/orders">سفارش‌ها</Link>
                <Link to="/contracts">قراردادها</Link>
                <Link to="/campaigns">کمپین‌ها</Link>
              </nav>
              <nav className="stp" aria-label="مرحله‌ها">
                <Link className="cu" aria-current="step" to="/leads"><i>۱</i>سرنخ</Link>
                <Link className="" to="/quote"><i>۲</i>پیش‌فاکتور</Link>
                <Link className="" to="/order"><i>۳</i>پرداخت و تخصیص</Link>
                <Link className="" to="/installs"><i>۴</i>نوبت نصب</Link>
                <Link className="" to="/install-job"><i>۵</i>نصب و تست</Link>
                <Link className="" to="/activate"><i>۶</i>فعال‌سازی</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'stretch' }}>
                <section style={{ flex: '1 1 0', minWidth: '200px', background: 'var(--canvas)', border: '1px solid var(--border)', borderRadius: '14px', padding: '12px' }} className="stk">
                  <div style={{ padding: '0 4px' }}>
                    <div className="sb"><h2 style={{ fontSize: '14px' }}>سرنخ تازه</h2><span className="m s">{digits(14 + added.filter((l) => l.stage === 'تازه').length)}</span></div>
                    <span className="m s">از سایت و معرفی</span>
                  </div>
                  {cards('تازه')}
                  <Link className="kc" to="/lead">
                    <span className="k">ترابری سپهر</span>
                    <span className="m s">۱۲ کامیون، اصفهان</span>
                    <span className="sb"><span className="g u">تماس امروز</span><span className="m s">آرمان</span></span>
                  </Link>
                  <Link className="kc" to="/lead">
                    <span className="k">آموزشگاه رانندگی مهر</span>
                    <span className="m s">۸ سواری</span>
                    <span className="sb"><span className="g ">بدون پیگیری</span><span className="m s">—</span></span>
                  </Link>
                  <Link className="kc" to="/lead">
                    <span className="k">پیک بادپا</span>
                    <span className="m s">۴۰ موتورسیکلت</span>
                    <span className="sb"><span className="g ">فردا</span><span className="m s">لیلا</span></span>
                  </Link>
                </section>
                <section style={{ flex: '1 1 0', minWidth: '200px', background: 'var(--canvas)', border: '1px solid var(--border)', borderRadius: '14px', padding: '12px' }} className="stk">
                  <div style={{ padding: '0 4px' }}>
                    <div className="sb"><h2 style={{ fontSize: '14px' }}>بررسی نیاز</h2><span className="m s">۹</span></div>
                    <span className="m s">۴۸۰ میلیون</span>
                  </div>
                  <Link className="kc" to="/lead">
                    <span className="k">سرویس مدارس آفتاب</span>
                    <span className="m s">۲۶ ون</span>
                    <span className="sb"><span className="g o">۲ روز دیر</span><span className="m s">آرمان</span></span>
                  </Link>
                  <Link className="kc" to="/lead">
                    <span className="k">اجاره خودرو پارسیان</span>
                    <span className="m s">۵۵ سواری</span>
                    <span className="sb"><span className="g u">جلسه ۹ دی</span><span className="m s">سمیرا</span></span>
                  </Link>
                </section>
                <section style={{ flex: '1 1 0', minWidth: '200px', background: 'var(--canvas)', border: '1px solid var(--border)', borderRadius: '14px', padding: '12px' }} className="stk">
                  <div style={{ padding: '0 4px' }}>
                    <div className="sb"><h2 style={{ fontSize: '14px' }}>پیش‌فاکتور</h2><span className="m s">{digits(8 + added.filter((l) => l.stage === 'پیش‌فاکتور').length)}</span></div>
                    <span className="m s">۷۶۰ میلیون</span>
                  </div>
                  {cards('پیش‌فاکتور')}
                  <Link className="kc" to="/quote">
                    <span className="k">ترابری البرز</span>
                    <span className="m s">۶ دستگاه اضافه</span>
                    <span className="sb"><span className="g o">منتظر تأیید</span><span className="m s">لیلا</span></span>
                  </Link>
                  <Link className="kc" to="/quote">
                    <span className="k">پخش نوین</span>
                    <span className="m s">۱۸ وانت</span>
                    <span className="sb"><span className="g ">اعتبار تا ۱۲ دی</span><span className="m s">آرمان</span></span>
                  </Link>
                </section>
                <section style={{ flex: '1 1 0', minWidth: '200px', background: 'var(--canvas)', border: '1px solid var(--border)', borderRadius: '14px', padding: '12px' }} className="stk">
                  <div style={{ padding: '0 4px' }}>
                    <div className="sb"><h2 style={{ fontSize: '14px' }}>پرداخت و کالا</h2><span className="m s">۴</span></div>
                    <span className="m s">۳۹۰ میلیون</span>
                  </div>
                  <Link className="kc" to="/order">
                    <span className="k">پخش مهرآوران</span>
                    <span className="m s">۱۰ دستگاه FMC130</span>
                    <span className="sb"><span className="g v">پرداخت شد</span><span className="m s">سمیرا</span></span>
                  </Link>
                </section>
                <section style={{ flex: '1 1 0', minWidth: '200px', background: 'var(--canvas)', border: '1px solid var(--border)', borderRadius: '14px', padding: '12px' }} className="stk">
                  <div style={{ padding: '0 4px' }}>
                    <div className="sb"><h2 style={{ fontSize: '14px' }}>نصب</h2><span className="m s">۳</span></div>
                    <span className="m s">۵۱۰ میلیون</span>
                  </div>
                  <Link className="kc" to="/installs">
                    <span className="k">تاکسی‌سرویس ونک</span>
                    <span className="m s">۱۵ از ۲۲ نصب شده</span>
                    <span className="sb"><span className="g u">تا ۱۱ دی</span><span className="m s">رضا</span></span>
                  </Link>
                </section>
              </div>
              <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                <div className="sb ch"><h2>چرا فروش از دست رفت، پاییز ۱۴۰۵</h2></div>
                <div style={{ padding: '4px 20px 18px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div>
                      <div className="sb"><span>قیمت بالاتر از رقیب</span><span className="k">۱۱ فرصت</span></div>
                      <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                        <div style={{ height: '6px', borderRadius: '3px', width: '100%', background: 'var(--primary)' }} />
                      </div>
                    </div>
                    <div>
                      <div className="sb"><span>مدل دستگاه موجود نبود</span><span className="k">۶ فرصت</span></div>
                      <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                        <div style={{ height: '6px', borderRadius: '3px', width: '55%', background: 'var(--faint)' }} />
                      </div>
                    </div>
                    <div>
                      <div className="sb"><span>پاسخ دیر</span><span className="k">۴ فرصت</span></div>
                      <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                        <div style={{ height: '6px', borderRadius: '3px', width: '36%', background: 'var(--faint)' }} />
                      </div>
                    </div>
                    <div>
                      <div className="sb"><span>سایر</span><span className="k">۳ فرصت</span></div>
                      <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                        <div style={{ height: '6px', borderRadius: '3px', width: '27%', background: 'var(--faint)' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
