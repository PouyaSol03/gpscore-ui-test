import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import CustomerRecord from '../records/CustomerRecord.jsx'
import withRecord from '../records/withRecord.jsx'
import { Chip, Num, PlateCell } from '../components/cells.jsx'
import { SAMPLE, contractState, deviceOf, driverOf, invoiceState, isNew, linkTo, vehicleState } from '../lib/records.js'
import { day, digits, number } from '../mock/format.js'
import { useData } from '../mock/store.js'
import NewQuoteButton from '../components/NewQuoteButton.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { t: [4,0] },
}

export default withRecord(Customer, CustomerRecord, 'customers')

function Customer() {
  const v = useFrameState(initial)
  const db = useData()
  const added = (kind) => db[kind].filter((r) => isNew(r) && r.customerId === SAMPLE.customers)
  const openTickets = added('tickets').filter((t) => !t.closed)
  const chip = (s) => <Chip tone={s.statusTone}>{s.status}</Chip>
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
                <div><h1>ترابری سپهر</h1><p className="m">شرکت، اصفهان، مشتری از ۷ دی ۱۴۰۵</p></div>
                <div className="f wr">
                  <Link className="b" to="/new-ticket?customer=sepehr">ثبت تیکت</Link>
                  <NewQuoteButton customerId={SAMPLE.customers} />
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/leads">قیف فروش</Link>
                <Link to="/customers" aria-current="page">مشتریان</Link>
                <Link to="/quotes">پیش‌فاکتورها</Link>
                <Link to="/orders">سفارش‌ها</Link>
                <Link to="/contracts">قراردادها</Link>
                <Link to="/campaigns">کمپین‌ها</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">خودرو فعال</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    {digits(12 + added('vehicles').length)}
                  </span>
                  <span className="m s">همه آنلاین</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">اشتراک</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    سالانه
                  </span>
                  <span className="m s">تا ۷ دی ۱۴۰۶</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">پرداختی</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۵۴٬۷۸۰٬۰۰۰
                  </span>
                  <span className="m s">تومان</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">تیکت باز</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    {openTickets.length ? openTickets.map((t) => <Num key={t.id} kind="tickets" record={t} />).reduce((a, b) => [a, '، ', b]) : '۰'}
                  </span>
                  <span className="m s" />
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden' }}>
                    <div style={{ padding: '14px 20px' }}>
                      <div className="sgm" role="group">
                        <button onClick={v.t_0} aria-pressed={v.t_a0}>خودروها</button>
                        <button onClick={v.t_1} aria-pressed={v.t_a1}>قراردادها</button>
                        <button onClick={v.t_2} aria-pressed={v.t_a2}>مالی</button>
                        <button onClick={v.t_3} aria-pressed={v.t_a3}>تماس‌ها</button>
                      </div>
                    </div>
                    {v.t_w0 && (
                      <div style={{ overflowX: 'auto' }}>
                          <table className="t">
                            <thead>
                              <tr>
                                <th scope="col">خودرو</th>
                                <th scope="col">مدل</th>
                                <th scope="col">دستگاه</th>
                                <th scope="col">راننده</th>
                                <th scope="col">وضعیت</th>
                              </tr>
                            </thead>
                            <tbody>
                              {added('vehicles').map((x) => <tr key={x.id}><th scope="row"><Link to={linkTo('vehicles', x.id)} style={{ textDecoration: 'none' }}><PlateCell plate={x.plate} /></Link></th><td>{x.name}</td><td>{deviceOf(db, x)?.model ?? '—'}</td><td>{driverOf(db, x)}</td><td>{chip(vehicleState(db, x))}</td></tr>)}
                              <tr>
                                <th scope="row"><Plate serial="IR13-214A46" width={130} style={{ flex: 'none' }} /></th>
                                <td>ولوو FH</td>
                                <td>FMC130</td>
                                <td>ناصر امینی</td>
                                <td><span className="g v">آنلاین</span></td>
                              </tr>
                              <tr>
                                <th scope="row"><Plate serial="IR13-215A46" width={130} style={{ flex: 'none' }} /></th>
                                <td>ولوو FH</td>
                                <td>FMC130</td>
                                <td>جواد کریمی</td>
                                <td><span className="g v">آنلاین</span></td>
                              </tr>
                              <tr>
                                <th scope="row"><Plate serial="IR13-318A52" width={130} style={{ flex: 'none' }} /></th>
                                <td>اسکانیا G410</td>
                                <td>FMC130</td>
                                <td>بدون راننده</td>
                                <td><span className="g v">آنلاین</span></td>
                              </tr>
                              <tr>
                                <th scope="row"><Plate serial="IR13-402A52" width={130} style={{ flex: 'none' }} /></th>
                                <td>اسکانیا G410</td>
                                <td>FMC130</td>
                                <td>حسن رضایی</td>
                                <td><span className="g v">آنلاین</span></td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                    )}
                    {v.t_w1 && (
                      <div style={{ overflowX: 'auto' }}>
                          <table className="t">
                            <thead>
                              <tr><th scope="col">قرارداد</th><th scope="col">شروع</th><th scope="col">پایان</th><th scope="col">وضعیت</th></tr>
                            </thead>
                            <tbody>
                              {added('contracts').map((x) => ({ ...x, ...contractState(x) })).map((x) => <tr key={x.id}><th scope="row">{`${x.kind} `}<Num kind="contracts" record={x} /></th><td>{x.start}</td><td>{x.end}</td><td>{chip(x)}</td></tr>)}
                              <tr>
                                <th scope="row">
                                  <Link className="k" style={{ color: 'var(--ink)' }} to="/contract">سالانه ناوگان، نسخه ۲</Link>
                                </th>
                                <td>۷ دی ۱۴۰۵</td>
                                <td>۷ دی ۱۴۰۶</td>
                                <td><span className="g v">جاری</span></td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                    )}
                    {v.t_w2 && (
                      <div style={{ overflowX: 'auto' }}>
                          <table className="t">
                            <thead>
                              <tr><th scope="col">سند</th><th scope="col">تاریخ</th><th scope="col">مبلغ</th><th scope="col">وضعیت</th></tr>
                            </thead>
                            <tbody>
                              {added('invoices').map((x) => <tr key={x.id}><th scope="row">{'فاکتور '}<Num kind="invoices" record={x} /></th><td>{day(x.createdAt)}</td><td>{number(x.amount)}</td><td>{chip(invoiceState(x))}</td></tr>)}
                              <tr>
                                <th scope="row"><Link className="k" style={{ color: 'var(--ink)' }} to="/invoice">فاکتور ۱۴۰۵-۲۲۶۰</Link></th>
                                <td>۷ دی</td>
                                <td>۵۴٬۷۸۰٬۰۰۰</td>
                                <td><span className="g v">پرداخت شد</span></td>
                              </tr>
                              <tr>
                                <th scope="row"><Link className="k" style={{ color: 'var(--ink)' }} to="/quote">پیش‌فاکتور ۱۴۰۵-۳۴۰۲</Link></th>
                                <td>۷ دی</td>
                                <td>۵۴٬۷۸۰٬۰۰۰</td>
                                <td><span className="g ">تبدیل شد</span></td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                    )}
                    {v.t_w3 && (
                      <div style={{ overflowX: 'auto' }}>
                          <table className="t">
                            <thead><tr><th scope="col">زمان</th><th scope="col">کارشناس</th><th scope="col">نتیجه</th></tr></thead>
                            <tbody>
                              <tr><th scope="row">امروز ۱۰:۲۰</th><td>آرمان ربیعی</td><td>درخواست پیش‌فاکتور</td></tr>
                              <tr><th scope="row">۵ دی ۱۶:۰۵</th><td>سامانه</td><td>پیامک معرفی تحویل شد</td></tr>
                            </tbody>
                          </table>
                        </div>
                    )}
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مسئولان</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>مجید سپهری</span>
                            <span className="m s" style={{ display: 'block' }}>مدیر عملیات، تأیید سفارش</span>
                          </span>
                          <span className="g ">اصلی</span>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>فرزانه یوسفی</span>
                            <span className="m s" style={{ display: 'block' }}>امور مالی، دریافت فاکتور</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>رضایت و دسترسی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>پردازش داده مکانی</span>
                            <span className="m s" style={{ display: 'block' }}>نسخه ۳، ۷ دی</span>
                          </span>
                          <span className="g v">پذیرفته</span>
                        </div>
                        <div className="li">
                          <span className="x1"><span>دیدن موقعیت برای نماینده</span></span>
                          <span className="g ">بسته</span>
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
