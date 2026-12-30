import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { act, useData } from '../mock/store.js'
import { digits } from '../mock/format.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { s: 0 },
  fields: { f0: "نوین ردیاب", f1: "۲۵ دی ۱۴۰۵", f2: "انبار مرکزی" },
}

export default function NewPO() {
  const v = useFrameState(initial)
  const { purchases, suppliers } = useData()
  const save = async () => {
    const made = await act('add', { kind: 'purchases', record: { supplier: v.f0, delivery: v.f1, warehouse: v.f2, items: '۱۲۰ دستگاه GT06N، ۲۰۰ سیم‌کارت، ۱۰۰ رله', amount: 222640000 } })
    if (made) v.s_do()
  }
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="stock" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>سفارش خرید تازه</h1><p className="m">{`پیش‌نویس ۱۴۰۵-۰${digits(65 + purchases.length - (v.s_on ? 1 : 0))}`}</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/inventory">موجودی</Link>
                <Link to="/products">کالا</Link>
                <Link to="/stock-in" aria-current="page">خرید و رسید</Link>
                <Link to="/stock-move">انتقال</Link>
                <Link to="/ret-customer">برگشت</Link>
                <Link to="/stock-count">انبارگردانی</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>اقلام</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '640px' }}>
                        <thead>
                          <tr>
                            <th scope="col">کالا</th>
                            <th scope="col">موجودی</th>
                            <th scope="col">مصرف ماه</th>
                            <th scope="col">پیشنهاد</th>
                            <th scope="col">قیمت واحد</th>
                            <th scope="col">جمع، تومان</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">دستگاه GT06N</th>
                            <td><span className="g x">۱۴</span></td>
                            <td>۴۸</td>
                            <td>۱۲۰</td>
                            <td>۱٬۴۲۰٬۰۰۰</td>
                            <td>۱۷۰٬۴۰۰٬۰۰۰</td>
                          </tr>
                          <tr>
                            <th scope="row">سیم‌کارت ایرانسل</th>
                            <td><span className="g o">۱۴۸</span></td>
                            <td>۹۶</td>
                            <td>۲۰۰</td>
                            <td>۶۵٬۰۰۰</td>
                            <td>۱۳٬۰۰۰٬۰۰۰</td>
                          </tr>
                          <tr><th scope="row">رله ۲۴ ولت</th><td>۱۴۰</td><td>۵۲</td><td>۱۰۰</td><td>۱۹۰٬۰۰۰</td><td>۱۹٬۰۰۰٬۰۰۰</td></tr>
                        </tbody>
                      </table>
                    </div>
                    <p className="m s" style={{ padding: '0 20px 16px' }}>
                      پیشنهاد یعنی مصرف دو ماه و نیم، منهای موجودی و سفارش در راه.
                    </p>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تحویل</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>تأمین‌کننده</span>
                          <select value={v.f0} onChange={v.f0_s}>{suppliers.map((s) => <option key={s.id}>{s.name}</option>)}</select>
                        </label>
                        <label className="fd">
                          <span>تاریخ تحویل</span>
                          <input type="text" placeholder="" value={v.f1} onChange={v.f1_s} />
                        </label>
                        <label className="fd">
                          <span>انبار مقصد</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="انبار مرکزی">انبار مرکزی</option>
                            <option value="شعبه اصفهان">شعبه اصفهان</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>جمع سفارش</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv"><dt>کالا</dt><dd>۲۰۲٬۴۰۰٬۰۰۰</dd><dt>مالیات ۱۰٪</dt><dd>۲۰٬۲۴۰٬۰۰۰</dd></dl>
                      <div className="sb" style={{ borderTop: '1.5px solid var(--ink)', marginTop: '14px', paddingTop: '12px' }}>
                        <span className="k">قابل پرداخت</span>
                        <span>
                          <span style={{ fontSize: '22px', fontWeight: 600 }}>۲۲۲٬۶۴۰٬۰۰۰</span>
                          {' '}
                          <span className="m s">تومان</span>
                        </span>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <p className="nt o">بیشتر از ۲۰۰ میلیون تومان است و تأیید مدیر شرکت می‌خواهد.</p>
                        {v.s_off && (
                          <button className="b bp" onClick={save} style={{ width: '100%', height: '44px' }}>فرستادن برای تأیید</button>
                        )}
                        {v.s_on && (
                          <div className="stk">
                              <p className="nt v">برای تأیید فرستاده شد</p>
                              <Link className="b" to="/stock-in">دیدن سفارش‌ها</Link>
                            </div>
                        )}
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
