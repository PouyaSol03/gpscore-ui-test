import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { Chip, Num, Sub } from '../components/cells.jsx'
import { customerName, find, linkTo } from '../lib/records.js'
import { day, digits } from '../mock/format.js'
import { useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { d: [4,0] },
}

export default function Installs() {
  const v = useFrameState(initial)
  const db = useData()
  const NAMES = ['', 'رضا مرادی', 'کیان فرهادی', 'مهسا نوری']
  const jobs = db.installs.filter((i) => v.d_w0 || v[`d_w${NAMES.indexOf(i.installer)}`])
  const ready = db.orders.filter((o) => o.createdAt && o.stage === 'allocate')
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="install" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>تقویم نصب</h1><p className="m">این هفته ۲۳ مأموریت، ۳ نصاب</p></div>
                <div className="f wr"><Link className="b bp" to="/install-job">مأموریت تازه</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/installs" aria-current="page">تقویم نصب</Link>
                <Link to="/repairs">تعمیرات</Link>
              </nav>
              <nav className="stp" aria-label="مرحله‌ها">
                <Link className="dn" to="/leads"><i>✓</i>سرنخ</Link>
                <Link className="dn" to="/quote"><i>✓</i>پیش‌فاکتور</Link>
                <Link className="dn" to="/order"><i>✓</i>پرداخت و تخصیص</Link>
                <Link className="cu" aria-current="step" to="/installs"><i>۴</i>نوبت نصب</Link>
                <Link className="" to="/install-job"><i>۵</i>نصب و تست</Link>
                <Link className="" to="/activate"><i>۶</i>فعال‌سازی</Link>
              </nav>
              <section className="c" style={{ overflow: 'hidden' }}>
                <div className="sb wr" style={{ padding: '14px 20px', borderBottom: '1px solid var(--line-soft)' }}>
                  <div className="sgm" role="group">
                    <button onClick={v.d_0} aria-pressed={v.d_a0}>همه</button>
                    <button onClick={v.d_1} aria-pressed={v.d_a1}>رضا مرادی</button>
                    <button onClick={v.d_2} aria-pressed={v.d_a2}>کیان فرهادی</button>
                    <button onClick={v.d_3} aria-pressed={v.d_a3}>مهسا نوری</button>
                  </div>
                  <span className="k">۵ تا ۱۰ دی ۱۴۰۵</span>
                </div>
                {jobs.length > 0 && (
                <section className="c" style={{ overflow: 'hidden' }}>
                  <div className="sb ch"><h2>نوبت‌های ثبت‌شده</h2></div>
                  <div style={{ overflowX: 'auto' }}>
                    <table className="t">
                      <thead><tr><th scope="col">مأموریت</th><th scope="col">مشتری</th><th scope="col">زمان</th><th scope="col">نصاب</th><th scope="col">وضعیت</th></tr></thead>
                      <tbody>{jobs.map((x) => <tr key={x.id}><th scope="row"><Num kind="installs" record={x} /></th><td>{customerName(db, x.customerId)}</td><td>{`${x.day}، ${x.time}`}</td><td>{x.installer}</td><td><Chip tone={x.done ? 'v' : 'u'}>{x.done ? 'انجام شد' : 'زمان‌بندی شد'}</Chip></td></tr>)}</tbody>
                    </table>
                  </div>
                </section>
              )}
              <div className="wr" style={{ display: 'flex' }}>
                  <div className="stk" style={{ flex: '1 1 0', minWidth: '150px', padding: '12px', borderInlineStart: '1px solid var(--line-soft)', background: 'var(--surface)' }}>
                    <span className="m">شنبه ۵</span>
                    <Link className="kc" to="/install-job" style={{  }}>
                      <span className="k">۰۹:۰۰</span>
                      <span>ترابری البرز، ۲ خودرو</span>
                      <span className="m s">کیان، انجام شد</span>
                    </Link>
                  </div>
                  <div className="stk" style={{ flex: '1 1 0', minWidth: '150px', padding: '12px', borderInlineStart: '1px solid var(--line-soft)', background: 'var(--surface)' }}>
                    <span className="m">یکشنبه ۶</span>
                    <Link className="kc" to="/install-job" style={{  }}>
                      <span className="k">۱۰:۰۰</span>
                      <span>تاکسی ونک، ۵ خودرو</span>
                      <span className="m s">رضا، انجام شد</span>
                    </Link>
                    <Link className="kc" to="/install-job" style={{  }}>
                      <span className="k">۱۶:۳۰</span>
                      <span>پژو ۲۰۷، صادقیه</span>
                      <span className="m s">رضا، تعارض سریال</span>
                    </Link>
                  </div>
                  <div className="stk" style={{ flex: '1 1 0', minWidth: '150px', padding: '12px', borderInlineStart: '1px solid var(--line-soft)', background: 'var(--c-f3f8ff)' }}>
                    <span className="k">امروز، دوشنبه ۷</span>
                    <Link className="kc" to="/install-job" style={{ borderColor: 'var(--primary)' }}>
                      <span className="k">۰۹:۰۰</span>
                      <span>تاکسی ونک، ۴ خودرو</span>
                      <span className="m s">رضا، در محل</span>
                    </Link>
                    <Link className="kc" to="/install-job" style={{  }}>
                      <span className="k">۱۴:۰۰</span>
                      <span>نگار شریفی، تعویض</span>
                      <span className="m s">مهسا، در راه</span>
                    </Link>
                  </div>
                  <div className="stk" style={{ flex: '1 1 0', minWidth: '150px', padding: '12px', borderInlineStart: '1px solid var(--line-soft)', background: 'var(--surface)' }}>
                    <span className="m">سه‌شنبه ۸</span>
                    <Link className="kc" to="/install-job" style={{  }}>
                      <span className="k">۰۸:۳۰</span>
                      <span>ترابری سپهر، ۶ خودرو</span>
                      <span className="m s">کیان، اصفهان</span>
                    </Link>
                  </div>
                  <div className="stk" style={{ flex: '1 1 0', minWidth: '150px', padding: '12px', borderInlineStart: '1px solid var(--line-soft)', background: 'var(--surface)' }}>
                    <span className="m">چهارشنبه ۹</span>
                    <Link className="kc" to="/install-job" style={{  }}>
                      <span className="k">۰۸:۳۰</span>
                      <span>ترابری سپهر، ۶ خودرو</span>
                      <span className="m s">کیان، اصفهان</span>
                    </Link>
                    <Link className="kc" to="/install-job" style={{  }}>
                      <span className="k">۱۵:۰۰</span>
                      <span>پخش نوین، بازدید</span>
                      <span className="m s">مهسا</span>
                    </Link>
                  </div>
                  <div className="stk" style={{ flex: '1 1 0', minWidth: '150px', padding: '12px', borderInlineStart: '1px solid var(--line-soft)', background: 'var(--surface)' }}>
                    <span className="m">پنجشنبه ۱۰</span>
                    <Link className="kc" to="/install-job" style={{  }}>
                      <span className="k">۰۹:۰۰</span>
                      <span>تاکسی ونک، ۳ خودرو</span>
                      <span className="m s">رضا</span>
                    </Link>
                  </div>
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>منتظر زمان‌بندی</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '560px' }}>
                        <thead>
                          <tr>
                            <th scope="col">سفارش</th>
                            <th scope="col">مشتری</th>
                            <th scope="col">شهر</th>
                            <th scope="col">آماده از</th>
                            <th scope="col" />
                          </tr>
                        </thead>
                        <tbody>
                          {ready.map((o) => (
                            <tr key={o.id}>
                              <th scope="row"><Num kind="orders" record={o} /></th>
                              <td>{customerName(db, o.customerId)}<Sub>{`${digits(o.qty)} دستگاه`}</Sub></td>
                              <td>{find(db.customers, o.customerId)?.city}</td>
                              <td>{day(o.createdAt)}</td>
                              <td><Link className="b" to={linkTo('orders', o.id)} style={{ height: '32px', padding: '0 12px' }}>تخصیص نصاب</Link></td>
                            </tr>
                          ))}
                          <tr>
                            <th scope="row">۱۴۰۵-۱۱۸۷</th>
                            <td>ترابری سپهر<span className="m s" style={{ display: 'block' }}>۱۲ دستگاه</span></td>
                            <td>اصفهان</td>
                            <td>امروز</td>
                            <td><Link className="b" to="/install-job" style={{ height: '32px', padding: '0 12px' }}>تخصیص نصاب</Link></td>
                          </tr>
                          <tr>
                            <th scope="row">۱۴۰۵-۱۱۸۱</th>
                            <td>علیرضا صادقی<span className="m s" style={{ display: 'block' }}>۱ دستگاه</span></td>
                            <td>شیراز</td>
                            <td>۶ دی</td>
                            <td><Link className="b" to="/install-job" style={{ height: '32px', padding: '0 12px' }}>تخصیص نصاب</Link></td>
                          </tr>
                          <tr>
                            <th scope="row">تیکت ۲۲۱۴</th>
                            <td>نگار شریفی<span className="m s" style={{ display: 'block' }}>تعویض دستگاه</span></td>
                            <td>تهران</td>
                            <td>امروز</td>
                            <td><Link className="b" to="/device-swap" style={{ height: '32px', padding: '0 12px' }}>مشاهده</Link></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 340px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>ظرفیت نصابان</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div>
                          <div className="sb"><span>رضا مرادی</span><span className="k">۹ از ۱۰</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '90%', background: 'var(--primary)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>کیان فرهادی</span><span className="k">۸ از ۱۰</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '80%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>مهسا نوری</span><span className="k">۶ از ۱۰</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '60%', background: 'var(--faint)' }} />
                          </div>
                        </div>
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
