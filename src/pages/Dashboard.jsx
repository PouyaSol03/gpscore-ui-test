import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-dashboard.css?inline'

export default function Dashboard() {
  return (
    <>
      <PageStyle css={css} />
      <div className="r " dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="dash" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>یکشنبه ۶ دی ۱۴۰۵</h1><p className="m">همه شعبه‌ها، به‌روز شده در ۱۴:۳۲</p></div>
                <div className="f">
                  <button className="b" data-mock="menu">دی ۱۴۰۵</button>
                  <Link to="/reports" className="b">
                    <Icon name="download" />
                    خروجی اکسل
                  </Link>
                </div>
              </header>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(220px,100%),1fr))', gap: '16px' }}>
                <div className="c" style={{ padding: '16px 20px' }}>
                  <div className="m">خودروی آنلاین</div>
                  <div style={{ fontSize: '28px', fontWeight: 600, lineHeight: '1.5' }}>
                    {"۳٬۷۴۸ "}
                    <span className="m" style={{ fontSize: '14px', fontWeight: 400 }}>از ۳٬۹۴۲</span>
                  </div>
                  <div className="s m">۱۲ خودرو کمتر از دیروز همین ساعت</div>
                </div>
                <div className="c" style={{ padding: '16px 20px' }}>
                  <div className="m">درآمد اشتراک دی</div>
                  <div style={{ fontSize: '28px', fontWeight: 600, lineHeight: '1.5' }}>
                    {"۴۸۲ "}
                    <span className="m" style={{ fontSize: '14px', fontWeight: 400 }}>میلیون تومان</span>
                  </div>
                  <div className="s m">۶۱٪ هدف ماه تا امروز</div>
                </div>
                <div className="c" style={{ padding: '16px 20px' }}>
                  <div className="m">نرخ تمدید</div>
                  <div style={{ fontSize: '28px', fontWeight: 600, lineHeight: '1.5' }}>
                    {"۸۶٪ "}
                    <span className="m" style={{ fontSize: '14px', fontWeight: 400 }} />
                  </div>
                  <div className="s m">۳ واحد بیشتر از آذر</div>
                </div>
                <div className="c" style={{ padding: '16px 20px' }}>
                  <div className="m">هشدار بحرانی باز</div>
                  <div style={{ fontSize: '28px', fontWeight: 600, lineHeight: '1.5' }}>
                    {"۷ "}
                    <span className="m" style={{ fontSize: '14px', fontWeight: 400 }} />
                  </div>
                  <div className="s m">قدیمی‌ترین: ۲۲ دقیقه بدون رسیدگی</div>
                </div>
              </div>
              <div className="wr" style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
                <section className="c" style={{ flex: '999 1 560px', minWidth: '0', padding: '20px' }}>
                  <div className="sb" style={{ marginBottom: '16px' }}>
                    <h2>دستگاه‌های آنلاین در ۲۴ ساعت</h2>
                    <span className="f s m">
                      <span style={{ width: '16px', height: '3px', borderRadius: '2px', background: 'var(--primary)' }} />
                      امروز
                      <span style={{ width: '16px', height: '3px', borderRadius: '2px', background: 'var(--c-a7afc6)', marginInlineStart: '12px' }} />
                      دیروز
                    </span>
                  </div>
                  <svg viewBox="0 -24 820 294" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="دستگاه‌های آنلاین امروز در برابر دیروز. ساعت ۴ بامداد به ۳۱۸۰ دستگاه افت کرد" fontFamily="Vazirmatn,Tahoma,sans-serif">
                    <path d="M0 240H820" stroke="var(--line-soft)" />
                    <text x="818" y="234" textAnchor="start" fontSize="12" fill="var(--muted)">۳٬۰۰۰</text>
                    <path d="M0 160H820" stroke="var(--line-soft)" />
                    <text x="818" y="154" textAnchor="start" fontSize="12" fill="var(--muted)">۳٬۳۰۰</text>
                    <path d="M0 80H820" stroke="var(--line-soft)" />
                    <text x="818" y="74" textAnchor="start" fontSize="12" fill="var(--muted)">۳٬۶۰۰</text>
                    <path d="M0 0H820" stroke="var(--line-soft)" />
                    <text x="818" y="-6" textAnchor="start" fontSize="12" fill="var(--muted)">۳٬۹۰۰</text>
                    <text x="802" y="262" textAnchor="middle" fontSize="12" fill="var(--muted)">۰۰:۰۰</text>
                    <text x="683" y="262" textAnchor="middle" fontSize="12" fill="var(--muted)">۰۴:۰۰</text>
                    <text x="547" y="262" textAnchor="middle" fontSize="12" fill="var(--muted)">۰۸:۰۰</text>
                    <text x="410" y="262" textAnchor="middle" fontSize="12" fill="var(--muted)">۱۲:۰۰</text>
                    <text x="273" y="262" textAnchor="middle" fontSize="12" fill="var(--muted)">۱۶:۰۰</text>
                    <text x="137" y="262" textAnchor="middle" fontSize="12" fill="var(--muted)">۲۰:۰۰</text>
                    <text x="18" y="262" textAnchor="middle" fontSize="12" fill="var(--muted)">۲۴:۰۰</text>
                    <path d="M820.0 77.3C802.9 77.3 802.9 82.7 785.8 82.7C768.8 82.7 768.8 90.7 751.7 90.7C734.6 90.7 734.6 96.0 717.5 96.0C700.4 96.0 700.4 98.7 683.3 98.7C666.2 98.7 666.2 94.7 649.2 94.7C632.1 94.7 632.1 80.0 615.0 80.0C597.9 80.0 597.9 58.7 580.8 58.7C563.8 58.7 563.8 45.3 546.7 45.3C529.6 45.3 529.6 38.7 512.5 38.7C495.4 38.7 495.4 37.3 478.3 37.3C461.2 37.3 461.2 39.5 444.2 39.5C427.1 39.5 427.1 40.5 410.0 40.5C392.9 40.5 392.9 41.3 375.8 41.3C358.8 41.3 358.8 40.0 341.7 40.0C324.6 40.0 324.6 39.5 307.5 39.5C290.4 39.5 290.4 42.7 273.3 42.7C256.2 42.7 256.2 45.9 239.2 45.9C222.1 45.9 222.1 50.7 205.0 50.7C187.9 50.7 187.9 56.0 170.8 56.0C153.8 56.0 153.8 61.3 136.7 61.3C119.6 61.3 119.6 65.3 102.5 65.3C85.4 65.3 85.4 69.3 68.3 69.3C51.2 69.3 51.2 72.0 34.2 72.0C17.1 72.0 17.1 74.7 0.0 74.7" fill="none" stroke="var(--c-a7afc6)" strokeWidth="2" />
                    <path d="M820.0 74.7C802.9 74.7 802.9 80.0 785.8 80.0C768.8 80.0 768.8 86.7 751.7 86.7C734.6 86.7 734.6 92.8 717.5 92.8C700.4 92.8 700.4 192.0 683.3 192.0C666.2 192.0 666.2 128.0 649.2 128.0C632.1 128.0 632.1 77.3 615.0 77.3C597.9 77.3 597.9 56.0 580.8 56.0C563.8 56.0 563.8 42.1 546.7 42.1C529.6 42.1 529.6 37.3 512.5 37.3C495.4 37.3 495.4 35.2 478.3 35.2C461.2 35.2 461.2 37.9 444.2 37.9C427.1 37.9 427.1 40.0 410.0 40.0C392.9 40.0 392.9 41.1 375.8 41.1C358.8 41.1 358.8 40.5 341.7 40.5" fill="none" stroke="var(--primary)" strokeWidth="2.500" strokeLinecap="round" />
                    <circle cx="341.6666666666667" cy="40.5" r="5" fill="var(--primary)" stroke="var(--surface)" strokeWidth="2" />
                    <text x="331.6666666666667" y="65" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--primary-strong)">
                      اکنون ۳٬۷۴۸
                    </text>
                    <text x="119.58333333333337" y="47" textAnchor="middle" fontSize="13" fill="var(--muted)">دیروز</text>
                    <circle cx="683.3333333333334" cy="192.0" r="4" fill="var(--surface)" stroke="var(--primary)" strokeWidth="2.500" />
                    <text x="638.9166666666666" y="197" textAnchor="start" fontSize="13" fill="var(--ink)">
                      افت شبکه همراه اول، ۲۶ دقیقه
                    </text>
                  </svg>
                </section>
                <section className="c" style={{ flex: '1 1 300px', padding: '20px', display: 'flex', flexDirection: 'column' }}>
                  <h2>اشتراک‌های رو به پایان</h2>
                  <p className="m s" style={{ marginBottom: '12px' }}>تا ۳۰ روز آینده ۴۱۶ خودرو</p>
                  <ul style={{ listStyle: 'none' }}>
                    <li className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <span>تا ۷ روز</span>
                      <span className="f">
                        <span className="k">۹۴</span>
                        <span className="m s" style={{ width: '112px', textAlign: 'end' }}>۴۵ میلیون تومان</span>
                      </span>
                    </li>
                    <li className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <span>۸ تا ۱۴ روز</span>
                      <span className="f">
                        <span className="k">۱۲۷</span>
                        <span className="m s" style={{ width: '112px', textAlign: 'end' }}>۶۱ میلیون تومان</span>
                      </span>
                    </li>
                    <li className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <span>۱۵ تا ۳۰ روز</span>
                      <span className="f">
                        <span className="k">۱۹۵</span>
                        <span className="m s" style={{ width: '112px', textAlign: 'end' }}>۹۴ میلیون تومان</span>
                      </span>
                    </li>
                    <li className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <span>در دوره ارفاق</span>
                      <span className="f">
                        <span className="k">۳۸</span>
                        <span className="m s" style={{ width: '112px', textAlign: 'end' }}>۱۸ میلیون تومان</span>
                      </span>
                    </li>
                  </ul>
                  <Link className="b" to="/renewals" style={{ marginTop: 'auto' }}>پیگیری تمدیدها</Link>
                </section>
              </div>
              <div className="wr" style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
                <section className="c" style={{ flex: '3 1 340px', padding: '20px' }}>
                  <h2 style={{ marginBottom: '8px' }}>نصب‌های امروز</h2>
                  <ul style={{ listStyle: 'none' }}>
                    <li style={{ display: 'grid', gridTemplateColumns: '52px minmax(0,1fr) auto', gap: '12px', alignItems: 'center', padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <span className="k">۰۹:۰۰</span>
                      <span style={{ minWidth: '0' }}>
                        <span style={{ display: 'block' }}>ترابری البرز، ۲ خودرو</span>
                        <span className="m s">نصاب: امید حیدری</span>
                      </span>
                      <span className="g v">تحویل شد</span>
                    </li>
                    <li style={{ display: 'grid', gridTemplateColumns: '52px minmax(0,1fr) auto', gap: '12px', alignItems: 'center', padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <span className="k">۱۱:۳۰</span>
                      <span style={{ minWidth: '0' }}>
                        <span style={{ display: 'block' }}>پخش مهرآوران، ایسوزو NPR</span>
                        <span className="m s">نصاب: امید حیدری</span>
                      </span>
                      <span className="g v">تحویل شد</span>
                    </li>
                    <li style={{ display: 'grid', gridTemplateColumns: '52px minmax(0,1fr) auto', gap: '12px', alignItems: 'center', padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <span className="k">۱۴:۰۰</span>
                      <span style={{ minWidth: '0' }}>
                        <span style={{ display: 'block' }}>تاکسی‌سرویس ونک، سمند</span>
                        <span className="m s">نصاب: لیلا فتحی</span>
                      </span>
                      <span className="g u">در حال تست</span>
                    </li>
                    <li style={{ display: 'grid', gridTemplateColumns: '52px minmax(0,1fr) auto', gap: '12px', alignItems: 'center', padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <span className="k">۱۶:۳۰</span>
                      <span style={{ minWidth: '0' }}>
                        <span style={{ display: 'block' }}>رضا محمدی، پژو ۲۰۷</span>
                        <span className="m s">نصاب: تعیین نشده</span>
                      </span>
                      <span className="g o">بدون نصاب</span>
                    </li>
                  </ul>
                </section>
                <section className="c" style={{ flex: '3 1 320px', padding: '20px' }}>
                  <h2>فروش نمایندگان در دی</h2>
                  <p className="m s" style={{ marginBottom: '8px' }}>تعداد دستگاه فعال‌شده</p>
                  <ul style={{ listStyle: 'none' }}>
                    <li style={{ display: 'grid', gridTemplateColumns: '88px 1fr 40px', alignItems: 'center', gap: '12px', height: '36px' }}>
                      <span>اصفهان</span>
                      <span style={{ height: '8px', borderRadius: '4px', background: 'var(--neutral-soft)', display: 'block' }}>
                        <span style={{ display: 'block', height: '8px', borderRadius: '4px', width: '100%', background: 'var(--primary)' }} />
                      </span>
                      <span className="k" style={{ textAlign: 'end' }}>۶۴</span>
                    </li>
                    <li style={{ display: 'grid', gridTemplateColumns: '88px 1fr 40px', alignItems: 'center', gap: '12px', height: '36px' }}>
                      <span>مشهد</span>
                      <span style={{ height: '8px', borderRadius: '4px', background: 'var(--neutral-soft)', display: 'block' }}>
                        <span style={{ display: 'block', height: '8px', borderRadius: '4px', width: '80%', background: 'var(--c-a7afc6)' }} />
                      </span>
                      <span className="k" style={{ textAlign: 'end' }}>۵۱</span>
                    </li>
                    <li style={{ display: 'grid', gridTemplateColumns: '88px 1fr 40px', alignItems: 'center', gap: '12px', height: '36px' }}>
                      <span>شیراز</span>
                      <span style={{ height: '8px', borderRadius: '4px', background: 'var(--neutral-soft)', display: 'block' }}>
                        <span style={{ display: 'block', height: '8px', borderRadius: '4px', width: '58%', background: 'var(--c-a7afc6)' }} />
                      </span>
                      <span className="k" style={{ textAlign: 'end' }}>۳۷</span>
                    </li>
                    <li style={{ display: 'grid', gridTemplateColumns: '88px 1fr 40px', alignItems: 'center', gap: '12px', height: '36px' }}>
                      <span>تبریز</span>
                      <span style={{ height: '8px', borderRadius: '4px', background: 'var(--neutral-soft)', display: 'block' }}>
                        <span style={{ display: 'block', height: '8px', borderRadius: '4px', width: '45%', background: 'var(--c-a7afc6)' }} />
                      </span>
                      <span className="k" style={{ textAlign: 'end' }}>۲۹</span>
                    </li>
                    <li style={{ display: 'grid', gridTemplateColumns: '88px 1fr 40px', alignItems: 'center', gap: '12px', height: '36px' }}>
                      <span>اهواز</span>
                      <span style={{ height: '8px', borderRadius: '4px', background: 'var(--neutral-soft)', display: 'block' }}>
                        <span style={{ display: 'block', height: '8px', borderRadius: '4px', width: '19%', background: 'var(--c-a7afc6)' }} />
                      </span>
                      <span className="k" style={{ textAlign: 'end' }}>۱۲</span>
                    </li>
                    <li style={{ display: 'grid', gridTemplateColumns: '88px 1fr 40px', alignItems: 'center', gap: '12px', height: '36px' }}>
                      <span>رشت</span>
                      <span style={{ height: '8px', borderRadius: '4px', background: 'var(--neutral-soft)', display: 'block' }}>
                        <span style={{ display: 'block', height: '8px', borderRadius: '4px', width: '13%', background: 'var(--c-a7afc6)' }} />
                      </span>
                      <span className="k" style={{ textAlign: 'end' }}>۸</span>
                    </li>
                  </ul>
                </section>
                <section className="c" style={{ flex: '2 1 260px', padding: '20px', display: 'flex', flexDirection: 'column' }}>
                  <h2 style={{ marginBottom: '8px' }}>زیر نقطه سفارش</h2>
                  <ul style={{ listStyle: 'none' }}>
                    <li className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <span>دکمه اضطراری</span>
                      <span><span className="k">۶</span>{' '}<span className="m s">از حداقل ۲۰</span></span>
                    </li>
                    <li className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <span>رله قطع‌کن ۲۴ ولت</span>
                      <span><span className="k">۱۴</span>{' '}<span className="m s">از حداقل ۴۰</span></span>
                    </li>
                    <li className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <span>ردیاب FMC130</span>
                      <span><span className="k">۲۲</span>{' '}<span className="m s">از حداقل ۵۰</span></span>
                    </li>
                  </ul>
                  <Link className="b" to="/stock-in" style={{ marginTop: 'auto' }}>ثبت سفارش خرید</Link>
                </section>
              </div>
              <div className="wr" style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
                <section className="c" style={{ flex: '1 1 240px', padding: '16px 20px' }}>
                  <div className="sb" style={{ marginBottom: '10px' }}>
                    <h2>وضعیت دستگاه‌ها</h2>
                    <Link to="/offline-report">آفلاین‌ها</Link>
                  </div>
                  <div style={{ marginTop: '10px' }}>
                    <div className="sb"><span>آنلاین</span><span className="k">۳٬۷۴۸</span></div>
                    <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '4px' }}>
                      <div style={{ height: '6px', borderRadius: '3px', width: '95%', background: 'var(--primary)' }} />
                    </div>
                  </div>
                  <div style={{ marginTop: '10px' }}>
                    <div className="sb"><span>آفلاین</span><span className="k">۱۴۶</span></div>
                    <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '4px' }}>
                      <div style={{ height: '6px', borderRadius: '3px', width: '4%', background: 'var(--faint)' }} />
                    </div>
                  </div>
                  <div style={{ marginTop: '10px' }}>
                    <div className="sb"><span>بدون اشتراک</span><span className="k">۴۸</span></div>
                    <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '4px' }}>
                      <div style={{ height: '6px', borderRadius: '3px', width: '2%', background: 'var(--faint)' }} />
                    </div>
                  </div>
                </section>
                <section className="c" style={{ flex: '1 1 240px', padding: '16px 20px' }}>
                  <div className="sb" style={{ marginBottom: '10px' }}><h2>ریزش مشتری</h2><Link to="/survey">رضایت</Link></div>
                  <div style={{ marginTop: '10px' }}>
                    <div className="sb"><span>قیمت</span><span className="k">۹ مشتری</span></div>
                    <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '4px' }}>
                      <div style={{ height: '6px', borderRadius: '3px', width: '90%', background: 'var(--primary)' }} />
                    </div>
                  </div>
                  <div style={{ marginTop: '10px' }}>
                    <div className="sb"><span>فروش خودرو</span><span className="k">۷</span></div>
                    <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '4px' }}>
                      <div style={{ height: '6px', borderRadius: '3px', width: '70%', background: 'var(--faint)' }} />
                    </div>
                  </div>
                  <div style={{ marginTop: '10px' }}>
                    <div className="sb"><span>نارضایتی</span><span className="k">۴</span></div>
                    <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '4px' }}>
                      <div style={{ height: '6px', borderRadius: '3px', width: '40%', background: 'var(--faint)' }} />
                    </div>
                  </div>
                </section>
                <section className="c" style={{ flex: '1 1 240px', padding: '16px 20px' }}>
                  <div className="sb" style={{ marginBottom: '10px' }}><h2>تیکت‌ها</h2><Link to="/tickets">همه</Link></div>
                  <div style={{ marginTop: '10px' }}>
                    <div className="sb"><span>فنی</span><span className="k">۲۸ باز</span></div>
                    <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '4px' }}>
                      <div style={{ height: '6px', borderRadius: '3px', width: '95%', background: 'var(--primary)' }} />
                    </div>
                  </div>
                  <div style={{ marginTop: '10px' }}>
                    <div className="sb"><span>مالی</span><span className="k">۱۱</span></div>
                    <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '4px' }}>
                      <div style={{ height: '6px', borderRadius: '3px', width: '38%', background: 'var(--faint)' }} />
                    </div>
                  </div>
                  <div style={{ marginTop: '10px' }}>
                    <div className="sb"><span>فروش</span><span className="k">۸</span></div>
                    <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '4px' }}>
                      <div style={{ height: '6px', borderRadius: '3px', width: '27%', background: 'var(--faint)' }} />
                    </div>
                  </div>
                </section>
                <section className="c" style={{ flex: '1 1 240px', padding: '16px 20px' }}>
                  <div className="sb" style={{ marginBottom: '10px' }}>
                    <h2>بازاریاب‌ها، دی</h2>
                    <Link to="/marketers">عملکرد</Link>
                  </div>
                  <div style={{ marginTop: '10px' }}>
                    <div className="sb"><span>آرمان ربیعی</span><span className="k">۱۲ دستگاه</span></div>
                    <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '4px' }}>
                      <div style={{ height: '6px', borderRadius: '3px', width: '82%', background: 'var(--primary)' }} />
                    </div>
                  </div>
                  <div style={{ marginTop: '10px' }}>
                    <div className="sb"><span>لیلا صابری</span><span className="k">۹</span></div>
                    <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '4px' }}>
                      <div style={{ height: '6px', borderRadius: '3px', width: '64%', background: 'var(--faint)' }} />
                    </div>
                  </div>
                  <div style={{ marginTop: '10px' }}>
                    <div className="sb"><span>نوید فلاح</span><span className="k">۲</span></div>
                    <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '4px' }}>
                      <div style={{ height: '6px', borderRadius: '3px', width: '21%', background: 'var(--faint)' }} />
                    </div>
                  </div>
                </section>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
