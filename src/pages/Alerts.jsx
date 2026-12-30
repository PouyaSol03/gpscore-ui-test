import { Component } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-alerts.css?inline'

export default class Alerts extends Component {
  state = { ack: false, why: 0, closed: false }

  renderVals() {
    const { ack, why, closed } = this.state;
    const o = { acked: ack, ack: () => this.setState({ ack: true }), ackL: ack ? 'مشاهده شد' : 'تأیید مشاهده', close: () => this.setState({ closed: !closed, ack: true }), closeL: closed ? 'باز کردن دوباره' : 'بستن هشدار',
      sla: closed ? 'هشدار بسته شد و دلیل آن ثبت شد' : ack ? 'رسیدگی از ۱۴:۳۲ در دست شماست' : '۲۲ دقیقه بدون رسیدگی. ۸ دقیقه دیگر به مدیر شیفت ارجاع می‌شود',
      sbg: closed ? 'var(--success-soft)' : ack ? 'var(--primary-soft)' : 'var(--danger-soft)', sfg: closed ? 'var(--success)' : ack ? 'var(--primary-strong)' : 'var(--danger)' };
    [0, 1, 2].forEach((i) => { o['w' + i] = i === why; o['sw' + i] = () => this.setState({ why: i }); });
    return o;
  }

  render() {
    const v = this.renderVals()
    return (
      <>
        <PageStyle css={css} />
        <div className="r " dir="rtl" style={{ minHeight: '100vh' }}>
          <div className="shell" style={{ minHeight: '100vh' }}>
            <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="alerts" panel="company" /></div>
            <div className="col">
              <TopbarCompany />
              <div className="wr" style={{ flex: 1, minWidth: '0', display: 'flex', gap: '8px' }}>
                <section style={{ flex: '1 1 380px', maxWidth: '440px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '14px', overflow: 'hidden' }}>
                  <div style={{ padding: '24px 20px 16px' }}>
                    <h1>مرکز هشدار</h1>
                    <div className="f" style={{ marginTop: '12px' }}>
                      <button className="b" aria-pressed="true" style={{ background: 'var(--ink-fill)', borderColor: 'var(--ink)', color: '#FFF' }} data-mock="segment">
                        همه ۶۹
                      </button>
                      <button className="b" data-mock="segment">بحرانی ۷</button>
                      <button className="b" data-mock="segment">مهم ۱۹</button>
                    </div>
                  </div>
                  <ul style={{ listStyle: 'none' }}>
                    <li style={{ borderTop: '1px solid var(--line-soft)', padding: '14px 20px', background: 'var(--primary-soft)' }}>
                      <div className="sb">
                        <span className="k">برق اصلی دستگاه قطع شد</span>
                        <span className="m s" style={{ whiteSpace: 'nowrap' }}>۲۲ دقیقه پیش</span>
                      </div>
                      <div className="sb" style={{ marginTop: '8px' }}>
                        <span className="f">
                          <Plate serial="IR68-931A57" width={130} style={{ flex: 'none' }} />
                          <span className="m s" style={{ whiteSpace: 'nowrap' }}>ترابری البرز</span>
                        </span>
                        <span className="g x">بدون رسیدگی</span>
                      </div>
                    </li>
                    <li style={{ borderTop: '1px solid var(--line-soft)', padding: '14px 20px', background: 'var(--surface)' }}>
                      <div className="sb">
                        <span className="k">دکمه اضطراری فشرده شد</span>
                        <span className="m s" style={{ whiteSpace: 'nowrap' }}>۳ دقیقه پیش</span>
                      </div>
                      <div className="sb" style={{ marginTop: '8px' }}>
                        <span className="f">
                          <Plate serial="IR22-406T71" width={130} style={{ flex: 'none' }} />
                          <span className="m s" style={{ whiteSpace: 'nowrap' }}>تاکسی‌سرویس ونک</span>
                        </span>
                        <span className="g u">نازنین راد</span>
                      </div>
                    </li>
                    <li style={{ borderTop: '1px solid var(--line-soft)', padding: '14px 20px', background: 'var(--surface)' }}>
                      <div className="sb">
                        <span className="k">ارتباط دستگاه قطع شد</span>
                        <span className="m s" style={{ whiteSpace: 'nowrap' }}>۲ روز پیش</span>
                      </div>
                      <div className="sb" style={{ marginTop: '8px' }}>
                        <span className="f">
                          <Plate serial="IR33-538s19" width={130} style={{ flex: 'none' }} />
                          <span className="m s" style={{ whiteSpace: 'nowrap' }}>پخش مهرآوران</span>
                        </span>
                        <span className="g u">اعزام نصاب</span>
                      </div>
                    </li>
                    <li style={{ borderTop: '1px solid var(--line-soft)', padding: '14px 20px', background: 'var(--surface)' }}>
                      <div className="sb">
                        <span className="k">سرعت ۱۲۴ در محدوده ۹۵</span>
                        <span className="m s" style={{ whiteSpace: 'nowrap' }}>۶ دقیقه پیش</span>
                      </div>
                      <div className="sb" style={{ marginTop: '8px' }}>
                        <span className="f">
                          <Plate serial="IR68-217A48" width={130} style={{ flex: 'none' }} />
                          <span className="m s" style={{ whiteSpace: 'nowrap' }}>پخش مهرآوران</span>
                        </span>
                        <span className="g ">۴ تکرار ادغام شده</span>
                      </div>
                    </li>
                    <li style={{ borderTop: '1px solid var(--line-soft)', padding: '14px 20px', background: 'var(--surface)' }}>
                      <div className="sb">
                        <span className="k">خروج از محدوده انبار</span>
                        <span className="m s" style={{ whiteSpace: 'nowrap' }}>۳۱ دقیقه پیش</span>
                      </div>
                      <div className="sb" style={{ marginTop: '8px' }}>
                        <span className="f">
                          <Plate serial="IR55-862j35" width={130} style={{ flex: 'none' }} />
                          <span className="m s" style={{ whiteSpace: 'nowrap' }}>پخش مهرآوران</span>
                        </span>
                        <span className="g ">ارجاع به پشتیبانی</span>
                      </div>
                    </li>
                    <li style={{ borderTop: '1px solid var(--line-soft)', padding: '14px 20px', background: 'var(--surface)' }}>
                      <div className="sb">
                        <span className="k">باتری داخلی دستگاه ضعیف است</span>
                        <span className="m s" style={{ whiteSpace: 'nowrap' }}>۴۷ دقیقه پیش</span>
                      </div>
                      <div className="sb" style={{ marginTop: '8px' }}>
                        <span className="f">
                          <Plate serial="IR78-154A63" width={130} style={{ flex: 'none' }} />
                          <span className="m s" style={{ whiteSpace: 'nowrap' }}>پخش مهرآوران</span>
                        </span>
                        <span className="g o">نیاز به تعویض</span>
                      </div>
                    </li>
                  </ul>
                </section>
                <main className="body" style={{ flex: '999 1 520px' }}>
                  <header className="sb wr">
                    <div className="f wr" style={{ gap: '16px' }}>
                      <Plate serial="IR68-931A57" width={230} style={{ flex: 'none' }} />
                      <div><h1>برق اصلی دستگاه قطع شد</h1><p className="m">ترابری البرز، راننده: کاوه رحیمی</p></div>
                    </div>
                    <div className="f">
                      <a className="b" href="tel:">
                        <Icon name="phone" />
                        تماس با راننده
                      </a>
                      <button className="b bp" onClick={v.ack} disabled={v.acked}>{v.ackL}</button>
                    </div>
                  </header>
                  <nav className="sn" aria-label="صفحه‌های این بخش">
                    <Link to="/alerts" aria-current="page">هشدارهای باز</Link>
                    <Link to="/alert-rules">قوانین هشدار</Link>
                  </nav>
                  <div className="f" style={{ background: v.sbg, color: v.sfg, borderRadius: '10px', padding: '12px 16px' }}>
                    <Icon name="bell" />
                    <span>{v.sla}</span>
                  </div>
                  <div className="wr" style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
                    <section className="c" style={{ flex: '999 1 420px', minWidth: '0', padding: '20px' }}>
                      <div className="sb" style={{ marginBottom: '12px' }}>
                        <h2>ولتاژ ورودی، ۴۲ دقیقه گذشته</h2>
                        <span className="k" style={{ fontSize: '20px', color: 'var(--danger)' }}>۰ ولت</span>
                      </div>
                      <svg viewBox="0 0 480 240" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="ولتاژ ورودی تا ساعت ۱۴:۱۰ حدود ۲۵ ولت بود و سپس ناگهانی صفر شد" fontFamily="Vazirmatn,Tahoma,sans-serif" fontSize="12">
                        <rect x="0" y="6" width="251" height="190" fill="var(--c-fdf3f2)" />
                        <path d="M0 196H480" stroke="var(--line)" />
                        <path d="M0 42H480" stroke="var(--red)" strokeWidth="1.500" strokeDasharray="6 5" />
                        <text x="476" y="60" textAnchor="start" fill="var(--danger)">حداقل ۲۲ ولت</text>
                        <path d="M480 20.299999999999983L411 21L331 20.299999999999983L251 21V196H4" fill="none" stroke="var(--ink)" strokeWidth="2.500" strokeLinejoin="round" strokeLinecap="round" />
                        <circle cx="5" cy="196" r="4" fill="var(--ink)" />
                        <text x="241" y="112" textAnchor="start" fill="var(--ink)">۱۴:۱۰، برق قطع شد</text>
                        <text x="464" y="222" textAnchor="middle" fill="var(--muted)">۱۳:۵۰</text>
                        <text x="366" y="222" textAnchor="middle" fill="var(--muted)">۱۴:۰۰</text>
                        <text x="251" y="222" textAnchor="middle" fill="var(--muted)">۱۴:۱۰</text>
                        <text x="137" y="222" textAnchor="middle" fill="var(--muted)">۱۴:۲۰</text>
                        <text x="16" y="222" textAnchor="middle" fill="var(--muted)">۱۴:۳۲</text>
                      </svg>
                    </section>
                    <section className="c" style={{ flex: '1 1 240px', padding: '20px' }}>
                      <h2 style={{ marginBottom: '8px' }}>قطع عمدی یا خرابی؟</h2>
                      <p className="m" style={{ marginBottom: '12px' }}>نشانه‌ها با جدا شدن سیم برق هم‌خوان است</p>
                      <ul style={{ listStyle: 'none' }}>
                        <li className="f" style={{ padding: '8px 0', borderTop: '1px solid var(--line-soft)', alignItems: 'flex-start' }}>
                          <Icon name="check" />
                          <span>ولتاژ ناگهانی صفر شد، نه تدریجی</span>
                        </li>
                        <li className="f" style={{ padding: '8px 0', borderTop: '1px solid var(--line-soft)', alignItems: 'flex-start' }}>
                          <Icon name="check" />
                          <span>خودرو خاموش و در پارک بود</span>
                        </li>
                        <li className="f" style={{ padding: '8px 0', borderTop: '1px solid var(--line-soft)', alignItems: 'flex-start' }}>
                          <Icon name="check" />
                          <span>موقعیت هنوز می‌رسد، باتری داخلی ۸۲٪</span>
                        </li>
                        <li className="f" style={{ padding: '8px 0', borderTop: '1px solid var(--line-soft)', alignItems: 'flex-start' }}>
                          <Icon name="close" />
                          <span>نصب یا سرویسی برای امروز ثبت نشده</span>
                        </li>
                      </ul>
                    </section>
                  </div>
                  <div className="wr" style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
                    <section className="c" style={{ flex: '3 1 360px', padding: '20px' }}>
                      <div className="sb" style={{ marginBottom: '8px' }}>
                        <h2 style={{ marginBottom: '8px' }}>اقدامات</h2>
                        <Link className="b" to="/commands" style={{ height: '36px' }}>فرستادن فرمان</Link>
                      </div>
                      <ol style={{ listStyle: 'none' }}>
                        {v.acked && (
                          <li style={{ display: 'grid', gridTemplateColumns: '56px minmax(0,1fr)', gap: '12px', padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                              <span className="k">۱۴:۳۲</span>
                              <span>مشاهده تأیید شد<span className="m s" style={{ display: 'block' }}>سمیرا کاظمی</span></span>
                            </li>
                        )}
                        <li style={{ display: 'grid', gridTemplateColumns: '56px minmax(0,1fr)', gap: '12px', padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                          <span className="k">۱۴:۱۲</span>
                          <span>پیامک به مالک خودرو تحویل شد<span className="m s" style={{ display: 'block' }}>خودکار</span></span>
                        </li>
                        <li style={{ display: 'grid', gridTemplateColumns: '56px minmax(0,1fr)', gap: '12px', padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                          <span className="k">۱۴:۱۰</span>
                          <span>هشدار بحرانی ساخته شد<span className="m s" style={{ display: 'block' }}>قانون قطع برق اصلی</span></span>
                        </li>
                        <li style={{ display: 'grid', gridTemplateColumns: '56px minmax(0,1fr)', gap: '12px', padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                          <span className="k">۱۴:۱۰</span>
                          <span>دستگاه روی باتری داخلی رفت<span className="m s" style={{ display: 'block' }}>گزارش خود دستگاه</span></span>
                        </li>
                      </ol>
                    </section>
                    <section className="c" style={{ flex: '2 1 280px', padding: '20px', display: 'flex', flexDirection: 'column' }}>
                      <h2>بستن هشدار</h2>
                      <fieldset style={{ border: '0', padding: '0', margin: '8px 0 16px' }}>
                        <legend className="m s" style={{ padding: '0' }}>دلیل در سابقه خودرو می‌ماند</legend>
                        <label className="f" style={{ height: '40px' }}>
                          <input type="radio" name="why" checked={v.w0} onChange={v.sw0} style={{ width: '18px', height: '18px', margin: '0', accentColor: 'var(--primary)' }} />
                          سرویس برق خودرو، با هماهنگی
                        </label>
                        <label className="f" style={{ height: '40px' }}>
                          <input type="radio" name="why" checked={v.w1} onChange={v.sw1} style={{ width: '18px', height: '18px', margin: '0', accentColor: 'var(--primary)' }} />
                          خرابی سیم‌کشی، اعزام نصاب
                        </label>
                        <label className="f" style={{ height: '40px' }}>
                          <input type="radio" name="why" checked={v.w2} onChange={v.sw2} style={{ width: '18px', height: '18px', margin: '0', accentColor: 'var(--primary)' }} />
                          دست‌کاری، پیگیری با مالک
                        </label>
                      </fieldset>
                      <div className="f" style={{ marginTop: 'auto' }}>
                        <button className="b" style={{ flex: 1 }} onClick={v.close}>{v.closeL}</button>
                        <Link to="/ticket" className="b" style={{ flex: 1 }}>ارجاع</Link>
                      </div>
                    </section>
                  </div>
                </main>
              </div>
            </div>
          </div>
        </div>
      </>
    )
  }
}
