import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarLive from '../components/TopbarLive.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-health.css?inline'

export default function Health() {
  return (
    <>
      <PageStyle css={css} />
      <div className="r " dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="health" panel="live" /></div>
          <div className="col">
            <TopbarLive />
            <main className="body" style={{ gap: '16px' }}>
              <header className="sb wr">
                <div>
                  <h1>سلامت ارتباط دستگاه‌ها</h1>
                  <p className="m">زنده، آخرین دریافت ۱۵:۳۹:۱۶، عمر اجرا ۱ ساعت و ۲ دقیقه</p>
                </div>
                <div className="f wr">
                  <button className="b " data-mock="pause">
                    <Icon name="pause" />
                    توقف به‌روزرسانی
                  </button>
                </div>
              </header>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 180px', padding: '16px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <div className="m">سوکت TCP باز</div>
                  <div style={{ fontSize: '26px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>۱٬۰۱۲</div>
                  <div className="m s">۱٬۰۰۹ شناسایی‌شده</div>
                </div>
                <div style={{ flex: '1 1 180px', padding: '16px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <div className="m">سوکت بدون شناسه</div>
                  <div style={{ fontSize: '26px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>۳</div>
                  <div className="m s">از ۱۵:۳۱</div>
                </div>
                <div style={{ flex: '1 1 180px', padding: '16px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <div className="m">صف پردازش موقعیت</div>
                  <div style={{ fontSize: '26px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>۳</div>
                  <div className="m s">بدون سوکت تحت فشار</div>
                </div>
                <div style={{ flex: '1 1 180px', padding: '16px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <div className="m">تأخیر حلقه رویداد</div>
                  <div style={{ fontSize: '26px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    {"۲۱ "}
                    <span style={{ fontSize: '14px', fontWeight: 400 }}>میلی‌ثانیه</span>
                  </div>
                  <div className="m s">عادی</div>
                </div>
                <div style={{ flex: '1 1 180px', padding: '16px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <div className="m">قرنطینه ارسال</div>
                  <div style={{ fontSize: '26px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>۱۲٬۴۰۰</div>
                  <div className="m s">قدیمی‌ترین ۱۳ دقیقه</div>
                </div>
              </section>
              <div className="wr" style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
                <section className="c" style={{ flex: '999 1 560px', minWidth: '0', padding: '20px' }}>
                  <div className="sb" style={{ marginBottom: '12px' }}>
                    <div><h2>اتصال‌های باز در یک ساعت</h2></div>
                    <span className="k" style={{ fontSize: '20px' }}>۱٬۰۱۲</span>
                  </div>
                  <svg viewBox="0 0 760 236" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="تعداد اتصال در یک ساعت گذشته، با افت کوتاه حدود ۱۵:۱۵" fontFamily="Vazirmatn,Tahoma,sans-serif" fontSize="12" fill="var(--muted)">
                    <path d="M0 200H760" stroke="var(--line-soft)" />
                    <text x="756" y="194" textAnchor="start">۷۰۰</text>
                    <path d="M0 146H760" stroke="var(--line-soft)" />
                    <text x="756" y="140" textAnchor="start">۸۰۰</text>
                    <path d="M0 91H760" stroke="var(--line-soft)" />
                    <text x="756" y="85" textAnchor="start">۹۰۰</text>
                    <path d="M0 37H760" stroke="var(--line-soft)" />
                    <text x="756" y="31" textAnchor="start">۱٬۰۰۰</text>
                    <path d="M760.0 75.3L747.3 70.4L734.7 65.1L722.0 62.9L709.3 59.5L696.7 56.3L684.0 55.0L671.3 51.6L658.7 49.1L646.0 46.7L633.3 47.3L620.7 45.1L608.0 44.5L595.3 40.9L582.7 40.3L570.0 41.4L557.3 37.5L544.7 36.8L532.0 37.1L519.3 36.6L506.7 37.5L494.0 37.5L481.3 35.4L468.7 36.5L456.0 35.7L443.3 35.3L430.7 35.7L418.0 34.0L405.3 33.8L392.7 32.3L380.0 33.2L367.3 32.6L354.7 33.0L342.0 32.7L329.3 35.6L316.7 45.2L304.0 64.1L291.3 92.6L278.7 107.2L266.0 93.4L253.3 66.1L240.7 44.9L228.0 35.6L215.3 33.9L202.7 31.2L190.0 32.3L177.3 30.8L164.7 32.3L152.0 30.4L139.3 30.8L126.7 33.5L114.0 32.8L101.3 30.5L88.7 31.9L76.0 30.3L63.3 32.1L50.7 33.2L38.0 31.4L25.3 30.9L12.7 32.5L0.0 33.1" fill="none" stroke="var(--primary)" strokeWidth="2.500" strokeLinejoin="round" />
                    <circle cx="4" cy="33" r="4" fill="var(--primary)" />
                    <text x="279" y="127" textAnchor="middle" fill="var(--ink)">افت ۱۴۰ اتصال، ۱۵:۱۵</text>
                    <text x="760" y="226" textAnchor="start">۱۴:۳۷</text>
                    <text x="507" y="226" textAnchor="middle">۱۴:۵۸</text>
                    <text x="253" y="226" textAnchor="middle">۱۵:۱۸</text>
                    <text x="0" y="226" textAnchor="end">۱۵:۳۹</text>
                  </svg>
                </section>
                <section className="c" style={{ flex: '1 1 320px', padding: '20px 20px 8px' }}>
                  <h2 style={{ marginBottom: '12px' }}>نرخ در ثانیه</h2>
                  <div style={{ padding: '14px 0', borderTop: '1px solid var(--line-soft)' }}>
                    <div className="sb">
                      <span>موقعیت</span>
                      <span><span className="k">۳۵٫۵</span>{' '}<span className="m s">بیشینه ۸۳٫۴</span></span>
                    </div>
                    <svg viewBox="0 0 300 36" preserveAspectRatio="none" style={{ width: '100%', height: '36px', display: 'block', marginTop: '8px' }} aria-hidden="true">
                      <path d="M300.0 21.3L296.6 15.6L293.3 17.5L289.9 23.2L286.5 22.1L283.1 23.4L279.8 23.8L276.4 17.1L273.0 22.7L269.7 19.3L266.3 20.3L262.9 22.6L259.6 17.7L256.2 23.1L252.8 18.5L249.4 23.3L246.1 20.5L242.7 22.4L239.3 21.9L236.0 15.6L232.6 17.1L229.2 21.6L225.8 16.3L222.5 22.4L219.1 20.8L215.7 16.6L212.4 18.5L209.0 23.4L205.6 15.4L202.2 22.4L198.9 22.0L195.5 17.3L192.1 21.3L188.8 21.6L185.4 23.6L182.0 23.5L178.7 19.1L175.3 22.1L171.9 18.9L168.5 21.0L165.2 20.2L161.8 15.7L158.4 19.9L155.1 19.1L151.7 16.5L148.3 22.7L144.9 22.9L141.6 16.1L138.2 16.9L134.8 22.1L131.5 22.6L128.1 17.6L124.7 15.8L121.3 22.5L118.0 15.7L114.6 16.4L111.2 18.9L107.9 20.5L104.5 23.4L101.1 24.0L97.8 15.6L94.4 22.2L91.0 18.0L87.6 22.0L84.3 16.9L80.9 18.9L77.5 21.7L74.2 22.7L70.8 17.8L67.4 23.7L64.0 22.2L60.7 19.3L57.3 16.6L53.9 18.8L50.6 21.8L47.2 16.0L43.8 22.5L40.4 24.2L37.1 21.9L33.7 20.3L30.3 23.8L27.0 22.7L23.6 21.0L20.2 19.2L16.9 23.1L13.5 21.0L10.1 16.3L6.7 15.5L3.4 18.4L0.0 18.1" fill="none" stroke="var(--faint)" strokeWidth="1.500" vectorEffect="non-scaling-stroke" />
                    </svg>
                  </div>
                  <div style={{ padding: '14px 0', borderTop: '1px solid var(--line-soft)' }}>
                    <div className="sb">
                      <span>ضربان</span>
                      <span><span className="k">۴٫۹</span>{' '}<span className="m s">بیشینه ۶۸٫۴</span></span>
                    </div>
                    <svg viewBox="0 0 300 36" preserveAspectRatio="none" style={{ width: '100%', height: '36px', display: 'block', marginTop: '8px' }} aria-hidden="true">
                      <path d="M300.0 33.7L296.6 35.1L293.3 35.4L289.9 35.4L286.5 3.9L283.1 33.3L279.8 32.5L276.4 35.4L273.0 33.5L269.7 34.0L266.3 33.2L262.9 34.5L259.6 32.4L256.2 6.5L252.8 33.8L249.4 33.2L246.1 32.7L242.7 33.2L239.3 33.3L236.0 33.0L232.6 32.7L229.2 34.4L225.8 4.6L222.5 32.7L219.1 32.8L215.7 34.2L212.4 33.0L209.0 32.8L205.6 33.7L202.2 33.6L198.9 34.3L195.5 4.9L192.1 33.6L188.8 35.2L185.4 33.5L182.0 32.4L178.7 32.8L175.3 33.2L171.9 34.3L168.5 33.2L165.2 4.9L161.8 34.1L158.4 32.9L155.1 35.2L151.7 33.2L148.3 35.4L144.9 33.6L141.6 34.0L138.2 34.8L134.8 4.5L131.5 34.0L128.1 33.6L124.7 32.6L121.3 34.7L118.0 35.5L114.6 34.6L111.2 33.4L107.9 34.9L104.5 6.2L101.1 32.7L97.8 33.4L94.4 34.1L91.0 32.7L87.6 34.5L84.3 33.4L80.9 34.9L77.5 34.2L74.2 4.2L70.8 32.7L67.4 32.8L64.0 34.3L60.7 33.7L57.3 34.5L53.9 35.1L50.6 34.0L47.2 32.9L43.8 4.1L40.4 33.3L37.1 32.6L33.7 34.6L30.3 35.0L27.0 34.1L23.6 34.6L20.2 34.8L16.9 34.2L13.5 4.8L10.1 34.0L6.7 34.5L3.4 32.9L0.0 32.5" fill="none" stroke="var(--faint)" strokeWidth="1.500" vectorEffect="non-scaling-stroke" />
                    </svg>
                  </div>
                  <div style={{ padding: '14px 0', borderTop: '1px solid var(--line-soft)' }}>
                    <div className="sb">
                      <span>رویداد</span>
                      <span><span className="k">۷٫۰</span>{' '}<span className="m s">بیشینه ۲۱٫۴</span></span>
                    </div>
                    <svg viewBox="0 0 300 36" preserveAspectRatio="none" style={{ width: '100%', height: '36px', display: 'block', marginTop: '8px' }} aria-hidden="true">
                      <path d="M300.0 25.0L296.6 28.7L293.3 29.1L289.9 20.9L286.5 16.0L283.1 22.5L279.8 23.9L276.4 26.4L273.0 21.7L269.7 29.3L266.3 28.1L262.9 25.0L259.6 29.2L256.2 8.2L252.8 27.1L249.4 28.1L246.1 29.0L242.7 23.3L239.3 25.1L236.0 23.3L232.6 23.0L229.2 21.5L225.8 7.0L222.5 22.7L219.1 27.5L215.7 24.8L212.4 27.7L209.0 29.3L205.6 24.8L202.2 22.4L198.9 27.7L195.5 13.7L192.1 26.1L188.8 22.6L185.4 24.3L182.0 23.4L178.7 22.0L175.3 25.6L171.9 21.7L168.5 20.6L165.2 15.5L161.8 20.3L158.4 22.4L155.1 28.2L151.7 25.0L148.3 23.3L144.9 20.5L141.6 25.8L138.2 23.9L134.8 7.7L131.5 21.6L128.1 20.2L124.7 24.9L121.3 23.1L118.0 27.4L114.6 22.4L111.2 21.4L107.9 23.2L104.5 9.3L101.1 27.4L97.8 20.6L94.4 19.8L91.0 19.9L87.6 24.2L84.3 21.7L80.9 26.3L77.5 20.5L74.2 8.0L70.8 26.0L67.4 28.6L64.0 25.1L60.7 24.1L57.3 21.9L53.9 24.7L50.6 29.2L47.2 21.5L43.8 15.7L40.4 21.6L37.1 27.8L33.7 26.2L30.3 21.7L27.0 28.1L23.6 28.0L20.2 24.4L16.9 22.4L13.5 8.1L10.1 22.7L6.7 20.2L3.4 24.6L0.0 20.1" fill="none" stroke="var(--faint)" strokeWidth="1.500" vectorEffect="non-scaling-stroke" />
                    </svg>
                  </div>
                </section>
              </div>
              <div className="wr" style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
                <section className="c" style={{ flex: '1 1 360px', padding: '20px' }}>
                  <h2 style={{ marginBottom: '8px' }}>علت بسته‌شدن اتصال‌ها</h2>
                  <ul style={{ listStyle: 'none' }}>
                    <li style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <div className="sb">
                        <span>{"نشست تازه جایگزین شد "}<span className="id m">session-replaced</span></span>
                        <span className="k">۱٬۴۲۰</span>
                      </div>
                      <div style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '8px' }}>
                        <div style={{ width: '100%', height: '6px', borderRadius: '3px', background: 'var(--primary)' }} />
                      </div>
                    </li>
                    <li style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <div className="sb">
                        <span>{"خطای سوکت "}<span className="id m">socket-error</span></span>
                        <span className="k">۹۷۳</span>
                      </div>
                      <div style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '8px' }}>
                        <div style={{ width: '68%', height: '6px', borderRadius: '3px', background: 'var(--c-a7afc6)' }} />
                      </div>
                    </li>
                    <li style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <div className="sb">
                        <span>{"قطع از سمت دستگاه "}<span className="id m">peer-closed</span></span>
                        <span className="k">۱۰۱</span>
                      </div>
                      <div style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '8px' }}>
                        <div style={{ width: '7%', height: '6px', borderRadius: '3px', background: 'var(--c-a7afc6)' }} />
                      </div>
                    </li>
                    <li style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <div className="sb">
                        <span>{"فریم خراب "}<span className="id m">malformed-frame</span></span>
                        <span className="k">۳۳</span>
                      </div>
                      <div style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '8px' }}>
                        <div style={{ width: '3%', height: '6px', borderRadius: '3px', background: 'var(--c-a7afc6)' }} />
                      </div>
                    </li>
                  </ul>
                </section>
                <section className="c" style={{ flex: '2 1 520px', minWidth: '0', overflow: 'hidden' }}>
                  <h2 style={{ padding: '20px 20px 8px' }}>شمارنده‌ها</h2>
                  <div style={{ overflowX: 'auto' }}>
                    <table className="t" style={{ minWidth: '520px' }}>
                      <thead>
                        <tr>
                          <th scope="col" style={{ width: '30%' }}>دریافت و ذخیره</th>
                          <th scope="col" style={{ width: '20%' }}>تعداد</th>
                          <th scope="col" style={{ width: '30%' }}>اتصال و خطا</th>
                          <th scope="col" style={{ width: '20%' }}>تعداد</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr><th scope="row">موقعیت دریافت‌شده</th><td>۴۵٬۵۰۰</td><td>اتصال باز شده</td><td>۳٬۵۳۹</td></tr>
                        <tr><th scope="row">موقعیت ذخیره‌شده</th><td>۴۳٬۰۱۰</td><td>اتصال بسته شده</td><td>۲٬۵۲۷</td></tr>
                        <tr>
                          <th scope="row">رویداد ذخیره‌شده</th>
                          <td>۷٬۷۰۲</td>
                          <td>خطای فریم</td>
                          <td><span className="k" style={{ color: 'var(--danger)' }}>۵۸</span></td>
                        </tr>
                        <tr><th scope="row">پاسخ موفق گیرنده</th><td>۶۲٬۱۱۰</td><td>ACK ناموفق</td><td>۰</td></tr>
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>
              <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                <div className="sb ch"><h2>مقصدهای ارسال</h2></div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="t" style={{ minWidth: '760px' }}>
                    <thead>
                      <tr>
                        <th scope="col">مقصد</th>
                        <th scope="col">پروژه</th>
                        <th scope="col">آخرین پاسخ</th>
                        <th scope="col">در صف</th>
                        <th scope="col">وضعیت</th>
                        <th scope="col" />
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><span className="id">erp.example.com</span></td>
                        <td>راه‌داری شمال</td>
                        <td>۱۵:۲۶:۰۴</td>
                        <td>۱۲٬۴۰۰</td>
                        <td><span className="g x">پاسخ نمی‌دهد، ۱۳ دقیقه</span></td>
                        <td><Link className="b" to="/projects" style={{ height: '32px', padding: '0 12px' }}>بررسی مقصد</Link></td>
                      </tr>
                      <tr>
                        <td><span className="id">api.example.org</span></td>
                        <td>پخش مرکزی</td>
                        <td>۱۵:۳۹:۱۶</td>
                        <td>۰</td>
                        <td><span className="g v">سالم</span></td>
                        <td />
                      </tr>
                      <tr>
                        <td><span className="id">fleet.example.net</span></td>
                        <td>تاکسی شهری</td>
                        <td>۱۵:۳۹:۱۵</td>
                        <td>۳</td>
                        <td><span className="g v">سالم</span></td>
                        <td />
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
