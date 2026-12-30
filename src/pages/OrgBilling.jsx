import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarOrg from '../components/TopbarOrg.jsx'
import useFrameState from '../lib/useFrameState.js'
import { act, useData } from '../mock/store.js'
import { Chip } from '../components/cells.jsx'
import { invoiceState, isNew, linkTo, quoteState } from '../lib/records.js'
import { day, digits, number } from '../mock/format.js'
import { normalize } from '../mock/text.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-mk-home.css?inline'

const initial = {
  toggles: { s: 0 },
  fields: { f0: "۳" },
}

export default function OrgBilling() {
  const v = useFrameState(initial)
  const db = useData()
  const mine = (kind) => db[kind].filter((r) => isNew(r) && r.customerId === 'sepehr')
  const quotes = mine('quotes').filter((q) => quoteState(q).tab === 1)
  const qty = Number(normalize(v.f0)) || 0
  const net = qty * 660000
  const save = async () => { if (await act('addQuote', { customerId: 'sepehr', qty: v.f0, model: '', owner: 'لیلا صابری' })) v.s_do() }
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="renew" panel="org" /></div>
          <div className="col">
            <TopbarOrg />
            <main className="body">
              <header className="sb wr">
                <div><h1>اشتراک و فاکتور</h1><p className="m">۱۲ خودرو، همه تا ۷ دی ۱۴۰۶</p></div>
                <div className="f wr" />
              </header>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">اشتراک فعال</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۲
                  </span>
                  <span className="m s">خودرو</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">پرداختی امسال</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۵۴٬۷۸۰٬۰۰۰
                  </span>
                  <span className="m s">تومان</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">مانده حساب</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۸٬۴۰۰٬۰۰۰
                  </span>
                  <span className="m s">تومان پیش‌پرداخت</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">فاکتور باز</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    {digits(mine('invoices').filter((x) => !x.paid).length)}
                  </span>
                  <span className="m s" />
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  {quotes.length > 0 && (
                    <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                      <div className="sb ch"><h2>پیش‌فاکتورهای منتظر تأیید شما</h2></div>
                      <div style={{ padding: '4px 20px 18px' }}>
                        {quotes.map((q) => (
                          <div className="li" key={q.id}>
                            <span className="x1"><span>{digits(q.id)}</span><span className="m s" style={{ display: 'block' }}>{`${digits(q.qty)} خودرو، ${number(q.amount)} تومان`}</span></span>
                            <button className="b bp" onClick={() => act('approveQuote', { id: q.id }, 'پیش‌فاکتور تأیید شد')}>تأیید</button>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>فاکتورها</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '640px' }}>
                        <thead>
                          <tr>
                            <th scope="col">شماره</th>
                            <th scope="col">بابت</th>
                            <th scope="col">تاریخ</th>
                            <th scope="col">مبلغ، تومان</th>
                            <th scope="col">وضعیت</th>
                            <th scope="col" />
                          </tr>
                        </thead>
                        <tbody>
                          {mine('invoices').map((x) => {
                            const s = invoiceState(x)
                            return <tr key={x.id}><th scope="row">{digits(x.id)}</th><td>{x.title}</td><td>{day(x.createdAt)}</td><td>{number(x.amount)}</td><td><Chip tone={s.statusTone}>{s.status}</Chip></td><td><Link className="b" to={linkTo('invoices', x.id)}>دیدن</Link></td></tr>
                          })}
                          <tr>
                            <th scope="row">۱۴۰۵-۲۲۶۰</th>
                            <td>۱۲ دستگاه، نصب و اشتراک</td>
                            <td>۷ دی</td>
                            <td>۵۴٬۷۸۰٬۰۰۰</td>
                            <td><span className="g v">پرداخت شد</span></td>
                            <td><Link className="b" to="/invoice" style={{ height: '32px', padding: '0 12px' }}>دیدن</Link></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تمدید پیش رو</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '560px' }}>
                        <thead>
                          <tr>
                            <th scope="col">خودرو</th>
                            <th scope="col">طرح</th>
                            <th scope="col">پایان</th>
                            <th scope="col">قیمت سال بعد</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr><th scope="row">۱۲ کامیون</th><td>پایه و بسته سیم</td><td>۷ دی ۱۴۰۶</td><td>۷٬۹۲۰٬۰۰۰ و مالیات</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>افزودن خودرو</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd"><span>تعداد</span><input type="text" placeholder="" value={v.f0} onChange={v.f0_s} /></label>
                        <dl className="kv">
                          <dt>اشتراک سالانه</dt>
                          <dd>{number(qty * 480000)}</dd>
                          <dt>بسته سیم‌کارت</dt>
                          <dd>{number(qty * 180000)}</dd>
                          <dt>مالیات ۱۰٪</dt>
                          <dd>{number(net * 0.1)}</dd>
                        </dl>
                        <div className="sb" style={{ borderTop: '1.5px solid var(--ink)', marginTop: '14px', paddingTop: '12px' }}>
                          <span className="k">قابل پرداخت</span>
                          <span>
                            <span style={{ fontSize: '22px', fontWeight: 600 }}>{number(net * 1.1)}</span>
                            {' '}
                            <span className="m s">تومان</span>
                          </span>
                        </div>
                        {v.s_off && (
                          <button className="b bp" onClick={save} style={{ width: '100%', height: '44px' }}>درخواست پیش‌فاکتور</button>
                        )}
                        {v.s_on && (
                          <div className="stk"><p className="nt v">برای لیلا صابری فرستاده شد</p></div>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>اطلاعات فاکتور رسمی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>نام</dt>
                        <dd>ترابری سپهر</dd>
                        <dt>شناسه ملی</dt>
                        <dd>ثبت شده</dd>
                        <dt>دریافت‌کننده</dt>
                        <dd>فرزانه یوسفی</dd>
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
