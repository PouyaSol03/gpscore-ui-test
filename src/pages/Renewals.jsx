import { Component } from 'react'
import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-alerts.css?inline'

export default class Renewals extends Component {
  state = { c: [0, 1, 1, 1, 0, 0, 0, 0], m: 12 }

  renderVals() {
    const { c, m } = this.state, f = (n) => Math.round(n).toLocaleString('fa-IR'), n = c.reduce((a, b) => a + b, 0);
    const base = n * { 3: 150000, 6: 270000, 12: 480000 }[m], sim = n * m * 15000, off = n >= 3 ? base * 0.05 : 0, vat = (base + sim - off) * 0.1;
    const o = { cnt: f(n), base: f(base), sim: f(sim), off: off ? '−' + f(off) : f(0), vat: f(vat), tot: f(base + sim - off + vat), none: n === 0 };
    c.forEach((v, i) => { o['c' + i] = !!v; o['rb' + i] = v ? 'var(--primary-soft)' : 'var(--surface)'; o['t' + i] = () => this.setState({ c: c.map((x, j) => (j === i ? 1 - x : x)) }); });
    [3, 6, 12].forEach((k) => { o['m' + k] = () => this.setState({ m: k }); o['ma' + k] = k === m ? 'true' : 'false'; o['mb' + k] = k === m ? 'var(--primary)' : 'var(--border-strong)'; o['mg' + k] = k === m ? 'var(--primary-soft)' : 'var(--surface)'; });
    return o;
  }

  render() {
    const v = this.renderVals()
    return (
      <>
        <PageStyle css={css} />
        <div className="r " dir="rtl" style={{ minHeight: '100vh' }}>
          <div className="shell" style={{ minHeight: '100vh' }}>
            <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="renew" panel="company" /></div>
            <div className="col">
              <TopbarCompany />
              <main className="body">
                <header className="sb wr">
                  <div><h1>اشتراک و تمدید</h1><p className="m">هر تمدید زودهنگام به پایان دوره فعلی اضافه می‌شود</p></div>
                  <div className="f">
                    <Link className="b" to="/renew-report">نرخ تمدید</Link>
                    <Link className="b" to="/manual-renew">تمدید دستی</Link>
                    <Link to="/expiry-policy" className="b">سیاست انقضا</Link>
                    <button className="b" data-mock="done">یادآوری گروهی</button>
                  </div>
                </header>
                <nav className="sn" aria-label="صفحه‌های این بخش">
                  <Link to="/renewals" aria-current="page">اشتراک‌ها</Link>
                  <Link to="/plans">طرح و قیمت</Link>
                  <Link to="/expiry-policy">سیاست انقضا</Link>
                </nav>
                <div className="c wr" style={{ display: 'flex', gap: '4px', padding: '6px' }}>
                  <button aria-pressed="true" style={{ flex: '1 1 140px', textAlign: 'start', padding: '10px 14px', border: '0', borderRadius: '9px', background: 'var(--primary-soft)' }} data-mock="bucket">
                    <span style={{ display: 'block', color: 'var(--primary-strong)', fontWeight: 600 }}>تا ۷ روز</span>
                    <span style={{ fontSize: '24px', fontWeight: 600, lineHeight: '1.5' }}>۹۴</span>
                    <span className="m s" style={{ display: 'block' }}>۴۵ میلیون تومان</span>
                  </button>
                  <button aria-pressed="false" style={{ flex: '1 1 140px', textAlign: 'start', padding: '10px 14px', border: '0', borderRadius: '9px', background: 'none' }} data-mock="bucket">
                    <span style={{ display: 'block', color: 'var(--muted)', fontWeight: 400 }}>۸ تا ۱۴ روز</span>
                    <span style={{ fontSize: '24px', fontWeight: 600, lineHeight: '1.5' }}>۱۲۷</span>
                    <span className="m s" style={{ display: 'block' }}>۶۱ میلیون تومان</span>
                  </button>
                  <button aria-pressed="false" style={{ flex: '1 1 140px', textAlign: 'start', padding: '10px 14px', border: '0', borderRadius: '9px', background: 'none' }} data-mock="bucket">
                    <span style={{ display: 'block', color: 'var(--muted)', fontWeight: 400 }}>۱۵ تا ۳۰ روز</span>
                    <span style={{ fontSize: '24px', fontWeight: 600, lineHeight: '1.5' }}>۱۹۵</span>
                    <span className="m s" style={{ display: 'block' }}>۹۴ میلیون تومان</span>
                  </button>
                  <button aria-pressed="false" style={{ flex: '1 1 140px', textAlign: 'start', padding: '10px 14px', border: '0', borderRadius: '9px', background: 'none' }} data-mock="bucket">
                    <span style={{ display: 'block', color: 'var(--muted)', fontWeight: 400 }}>دوره ارفاق</span>
                    <span style={{ fontSize: '24px', fontWeight: 600, lineHeight: '1.5' }}>۳۸</span>
                    <span className="m s" style={{ display: 'block' }}>موقعیت زنده فعال می‌ماند</span>
                  </button>
                  <button aria-pressed="false" style={{ flex: '1 1 140px', textAlign: 'start', padding: '10px 14px', border: '0', borderRadius: '9px', background: 'none' }} data-mock="bucket">
                    <span style={{ display: 'block', color: 'var(--muted)', fontWeight: 400 }}>منقضی</span>
                    <span style={{ fontSize: '24px', fontWeight: 600, lineHeight: '1.5' }}>۲۱۲</span>
                    <span className="m s" style={{ display: 'block' }}>فقط حساب و فاکتورها باز است</span>
                  </button>
                </div>
                <div className="wr" style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <section className="c" style={{ flex: '999 1 560px', minWidth: '0', overflowX: 'auto' }}>
                    <table className="t" style={{ minWidth: '680px' }}>
                      <thead>
                        <tr>
                          <th scope="col" style={{ width: '6%' }}>
                            <span style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}>انتخاب</span>
                          </th>
                          <th scope="col" style={{ width: '19%' }}>خودرو</th>
                          <th scope="col" style={{ width: '19%' }}>مشتری</th>
                          <th scope="col" style={{ width: '17%' }}>پایان اشتراک</th>
                          <th scope="col" style={{ width: '25%' }}>آخرین پیگیری</th>
                          <th scope="col" style={{ width: '14%' }}>نماینده</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td style={{ background: v.rb0 }}>
                            <input type="checkbox" aria-label="انتخاب نگار شریفی" checked={v.c0} onChange={v.t0} style={{ width: '18px', height: '18px', margin: '0', display: 'block', accentColor: 'var(--primary)' }} />
                          </td>
                          <th scope="row" style={{ background: v.rb0 }}>
                            <Plate serial="IR11-719b24" width={150} style={{ flex: 'none' }} />
                          </th>
                          <td style={{ background: v.rb0 }}>نگار شریفی</td>
                          <td style={{ background: v.rb0 }}>
                            ۱۲ دی ۱۴۰۵
                            <span className="s" style={{ display: 'block', color: 'var(--muted)' }}>۶ روز مانده</span>
                          </td>
                          <td style={{ background: v.rb0 }}>پیامک دوم، تحویل شد</td>
                          <td style={{ background: v.rb0 }} className="m">تهران مرکز</td>
                        </tr>
                        <tr>
                          <td style={{ background: v.rb1 }}>
                            <input type="checkbox" aria-label="انتخاب پخش مهرآوران" checked={v.c1} onChange={v.t1} style={{ width: '18px', height: '18px', margin: '0', display: 'block', accentColor: 'var(--primary)' }} />
                          </td>
                          <th scope="row" style={{ background: v.rb1 }}>
                            <Plate serial="IR77-807A12" width={150} style={{ flex: 'none' }} />
                          </th>
                          <td style={{ background: v.rb1 }}>پخش مهرآوران</td>
                          <td style={{ background: v.rb1 }}>
                            ۱۳ دی ۱۴۰۵
                            <span className="s" style={{ display: 'block', color: 'var(--muted)' }}>۷ روز مانده</span>
                          </td>
                          <td style={{ background: v.rb1 }}>تماس، منتظر تأیید مالی</td>
                          <td style={{ background: v.rb1 }} className="m">تهران مرکز</td>
                        </tr>
                        <tr>
                          <td style={{ background: v.rb2 }}>
                            <input type="checkbox" aria-label="انتخاب پخش مهرآوران" checked={v.c2} onChange={v.t2} style={{ width: '18px', height: '18px', margin: '0', display: 'block', accentColor: 'var(--primary)' }} />
                          </td>
                          <th scope="row" style={{ background: v.rb2 }}>
                            <Plate serial="IR77-326A45" width={150} style={{ flex: 'none' }} />
                          </th>
                          <td style={{ background: v.rb2 }}>پخش مهرآوران</td>
                          <td style={{ background: v.rb2 }}>
                            ۱۳ دی ۱۴۰۵
                            <span className="s" style={{ display: 'block', color: 'var(--muted)' }}>۷ روز مانده</span>
                          </td>
                          <td style={{ background: v.rb2 }}>تماس، منتظر تأیید مالی</td>
                          <td style={{ background: v.rb2 }} className="m">تهران مرکز</td>
                        </tr>
                        <tr>
                          <td style={{ background: v.rb3 }}>
                            <input type="checkbox" aria-label="انتخاب پخش مهرآوران" checked={v.c3} onChange={v.t3} style={{ width: '18px', height: '18px', margin: '0', display: 'block', accentColor: 'var(--primary)' }} />
                          </td>
                          <th scope="row" style={{ background: v.rb3 }}>
                            <Plate serial="IR68-192A66" width={150} style={{ flex: 'none' }} />
                          </th>
                          <td style={{ background: v.rb3 }}>پخش مهرآوران</td>
                          <td style={{ background: v.rb3 }}>
                            ۱۳ دی ۱۴۰۵
                            <span className="s" style={{ display: 'block', color: 'var(--muted)' }}>۷ روز مانده</span>
                          </td>
                          <td style={{ background: v.rb3 }}>تماس، منتظر تأیید مالی</td>
                          <td style={{ background: v.rb3 }} className="m">تهران مرکز</td>
                        </tr>
                        <tr>
                          <td style={{ background: v.rb4 }}>
                            <input type="checkbox" aria-label="انتخاب بهزاد کریمی" checked={v.c4} onChange={v.t4} style={{ width: '18px', height: '18px', margin: '0', display: 'block', accentColor: 'var(--primary)' }} />
                          </td>
                          <th scope="row" style={{ background: v.rb4 }}>
                            <Plate serial="IR13-248t91" width={150} style={{ flex: 'none' }} />
                          </th>
                          <td style={{ background: v.rb4 }}>بهزاد کریمی</td>
                          <td style={{ background: v.rb4 }}>
                            ۱۰ دی ۱۴۰۵
                            <span className="s" style={{ display: 'block', color: 'var(--muted)' }}>۴ روز مانده</span>
                          </td>
                          <td style={{ background: v.rb4 }}>پاسخ نداد</td>
                          <td style={{ background: v.rb4 }} className="m">اصفهان</td>
                        </tr>
                        <tr>
                          <td style={{ background: v.rb5 }}>
                            <input type="checkbox" aria-label="انتخاب تاکسی‌سرویس ونک" checked={v.c5} onChange={v.t5} style={{ width: '18px', height: '18px', margin: '0', display: 'block', accentColor: 'var(--primary)' }} />
                          </td>
                          <th scope="row" style={{ background: v.rb5 }}>
                            <Plate serial="IR22-551T37" width={150} style={{ flex: 'none' }} />
                          </th>
                          <td style={{ background: v.rb5 }}>تاکسی‌سرویس ونک</td>
                          <td style={{ background: v.rb5 }}>
                            ۹ دی ۱۴۰۵
                            <span className="s" style={{ display: 'block', color: 'var(--danger)' }}>۳ روز مانده</span>
                          </td>
                          <td style={{ background: v.rb5 }}>پیش‌فاکتور باز شده</td>
                          <td style={{ background: v.rb5 }} className="m">تهران مرکز</td>
                        </tr>
                        <tr>
                          <td style={{ background: v.rb6 }}>
                            <input type="checkbox" aria-label="انتخاب مریم توکلی" checked={v.c6} onChange={v.t6} style={{ width: '18px', height: '18px', margin: '0', display: 'block', accentColor: 'var(--primary)' }} />
                          </td>
                          <th scope="row" style={{ background: v.rb6 }}>
                            <Plate serial="IR12-614n53" width={150} style={{ flex: 'none' }} />
                          </th>
                          <td style={{ background: v.rb6 }}>مریم توکلی</td>
                          <td style={{ background: v.rb6 }}>
                            ۸ دی ۱۴۰۵
                            <span className="s" style={{ display: 'block', color: 'var(--danger)' }}>۲ روز مانده</span>
                          </td>
                          <td style={{ background: v.rb6 }}>لینک پرداخت فرستاده شد</td>
                          <td style={{ background: v.rb6 }} className="m">مشهد</td>
                        </tr>
                        <tr>
                          <td style={{ background: v.rb7 }}>
                            <input type="checkbox" aria-label="انتخاب علیرضا صادقی" checked={v.c7} onChange={v.t7} style={{ width: '18px', height: '18px', margin: '0', display: 'block', accentColor: 'var(--primary)' }} />
                          </td>
                          <th scope="row" style={{ background: v.rb7 }}>
                            <Plate serial="IR63-975q28" width={150} style={{ flex: 'none' }} />
                          </th>
                          <td style={{ background: v.rb7 }}>علیرضا صادقی</td>
                          <td style={{ background: v.rb7 }}>
                            ۷ دی ۱۴۰۵
                            <span className="s" style={{ display: 'block', color: 'var(--danger)' }}>۱ روز مانده</span>
                          </td>
                          <td style={{ background: v.rb7 }}>پیگیری نشده</td>
                          <td style={{ background: v.rb7 }} className="m">شیراز</td>
                        </tr>
                      </tbody>
                    </table>
                  </section>
                  <section className="c" style={{ flex: '1 1 320px', padding: '20px' }}>
                    <h2>{"تمدید "}<span>{v.cnt}</span>{" خودرو"}</h2>
                    <div className="f" style={{ margin: '12px 0 16px' }}>
                      <button onClick={v.m3} aria-pressed={v.ma3} style={{ flex: 1, borderRadius: '10px', padding: '8px 0', border: `1.5px solid ${v.mb3}`, background: v.mg3, lineHeight: '1.5' }}>
                        <span className="k" style={{ display: 'block' }}>۳ ماه</span>
                        <span className="m s">۱۵۰ هزار</span>
                      </button>
                      <button onClick={v.m6} aria-pressed={v.ma6} style={{ flex: 1, borderRadius: '10px', padding: '8px 0', border: `1.5px solid ${v.mb6}`, background: v.mg6, lineHeight: '1.5' }}>
                        <span className="k" style={{ display: 'block' }}>۶ ماه</span>
                        <span className="m s">۲۷۰ هزار</span>
                      </button>
                      <button onClick={v.m12} aria-pressed={v.ma12} style={{ flex: 1, borderRadius: '10px', padding: '8px 0', border: `1.5px solid ${v.mb12}`, background: v.mg12, lineHeight: '1.5' }}>
                        <span className="k" style={{ display: 'block' }}>۱۲ ماه</span>
                        <span className="m s">۴۸۰ هزار</span>
                      </button>
                    </div>
                    <div className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <span className="m">اشتراک نرم‌افزار</span>
                      <span>{v.base}</span>
                    </div>
                    <div className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <span className="m">بسته سیم‌کارت</span>
                      <span>{v.sim}</span>
                    </div>
                    <div className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <span className="m">تخفیف ناوگان، از ۳ خودرو</span>
                      <span><bdi dir="ltr">{v.off}</bdi></span>
                    </div>
                    <div className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <span className="m">مالیات ارزش افزوده</span>
                      <span>{v.vat}</span>
                    </div>
                    <div className="sb" style={{ padding: '14px 0 16px', borderTop: '1.5px solid var(--ink)' }}>
                      <span className="k">قابل پرداخت</span>
                      <span><span className="k" style={{ fontSize: '22px' }}>{v.tot}</span>{' '}<span className="m s">تومان</span></span>
                    </div>
                    <Link to="/renew-bulk" className="b bp" style={{ width: '100%', height: '44px' }}>صدور پیش‌فاکتور</Link>
                    <p className="m s" style={{ marginTop: '12px' }}>
                      اشتراک فقط پس از تأیید درگاه تمدید می‌شود و تأیید تکراری اثری ندارد
                    </p>
                  </section>
                </div>
              </main>
            </div>
          </div>
        </div>
      </>
    )
  }
}
