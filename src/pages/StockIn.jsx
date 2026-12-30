import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { Chip } from '../components/cells.jsx'
import { digits, number } from '../mock/format.js'
import { act, useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  fields: { f0: "FMC130", f1: "۱۲۰", f2: "انبار مرکزی" },
}

export default function StockIn() {
  const v = useFrameState(initial)
  const { purchases } = useData()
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
                <div><h1>خرید و رسید</h1><p className="m">سفارش خرید ۱۴۰۵-۰۶۴، پارس تراشه</p></div>
                <div className="f wr">
                  <Link className="b" to="/suppliers">تأمین‌کنندگان</Link>
                  <Link className="b bp" to="/new-po">سفارش خرید تازه</Link>
                </div>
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
                  {purchases.length > 0 && (
                    <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                      <div className="sb ch"><h2>سفارش‌های خرید تازه</h2></div>
                      <div style={{ overflowX: 'auto' }}>
                        <table className="t">
                          <thead><tr><th scope="col">شماره</th><th scope="col">تأمین‌کننده</th><th scope="col">تحویل</th><th scope="col">مبلغ، تومان</th><th scope="col">وضعیت</th></tr></thead>
                          <tbody>{purchases.map((x) => <tr key={x.id}><th scope="row">{digits(x.id)}</th><td>{x.supplier}</td><td>{x.delivery}</td><td>{number(x.amount)}</td><td>{x.approved ? <Chip tone="v">تأیید شد</Chip> : <button className="b" onClick={() => act('edit', { kind: 'purchases', id: x.id, patch: { approved: true } })}>تأیید</button>}</td></tr>)}</tbody>
                        </table>
                      </div>
                    </section>
                  )}
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>اقلام سفارش</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '560px' }}>
                        <thead>
                          <tr>
                            <th scope="col">کالا</th>
                            <th scope="col">رهگیری</th>
                            <th scope="col">سفارش</th>
                            <th scope="col">رسیده</th>
                            <th scope="col">مانده</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr><th scope="row">دستگاه FMC130</th><td>با سریال</td><td>۲۰۰</td><td>۱۲۰</td><td>۸۰</td></tr>
                          <tr>
                            <th scope="row">دستگاه GT06N</th>
                            <td>با سریال</td>
                            <td>۱۰۰</td>
                            <td>۰</td>
                            <td><span className="g o">۱۰۰</span></td>
                          </tr>
                          <tr>
                            <th scope="row">دکمه اضطراری</th>
                            <td>تعدادی</td>
                            <td>۳۰۰</td>
                            <td>۳۰۰</td>
                            <td><span className="g v">۰</span></td>
                          </tr>
                          <tr>
                            <th scope="row">دسته سیم نصب</th>
                            <td>تعدادی</td>
                            <td>۳۰۰</td>
                            <td>۳۰۰</td>
                            <td><span className="g v">۰</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>زیر نقطه سفارش</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '560px' }}>
                        <thead>
                          <tr>
                            <th scope="col">کالا</th>
                            <th scope="col">موجودی</th>
                            <th scope="col">نقطه سفارش</th>
                            <th scope="col">مصرف ماه</th>
                            <th scope="col" />
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">دستگاه GT06N</th>
                            <td><span className="g x">۱۴</span></td>
                            <td>۶۰</td>
                            <td>۴۸</td>
                            <td>
                              <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="done">افزودن به سفارش</button>
                            </td>
                          </tr>
                          <tr>
                            <th scope="row">سیم‌کارت ایرانسل</th>
                            <td><span className="g o">۱۴۸</span></td>
                            <td>۱۵۰</td>
                            <td>۹۶</td>
                            <td>
                              <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="done">افزودن به سفارش</button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>رسید محموله</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>کالا</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="FMC130">FMC130</option>
                            <option value="GT06N">GT06N</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>تعداد رسیده</span>
                          <input type="text" placeholder="" value={v.f1} onChange={v.f1_s} />
                        </label>
                        <label className="fd">
                          <span>انبار</span>
                          <select value={v.f2} onChange={v.f2_s}>
                            <option value="انبار مرکزی">انبار مرکزی</option>
                            <option value="قرنطینه">قرنطینه</option>
                          </select>
                        </label>
                        <p className="m s">کالای سریالی بدون فهرست IMEI رسید نمی‌شود.</p>
                        <Link className="b bp" to="/device-import" style={{ width: '100%', height: '44px' }}>ثبت رسید و ورود IMEI</Link>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>سفارش</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>ثبت</dt>
                        <dd>۲۲ آذر ۱۴۰۵</dd>
                        <dt>تحویل</dt>
                        <dd>۵ دی ۱۴۰۵</dd>
                        <dt>مبلغ</dt>
                        <dd>۵۸۴٬۰۰۰٬۰۰۰ تومان</dd>
                        <dt>وضعیت</dt>
                        <dd><span className="g o">رسید ناقص</span></dd>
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
