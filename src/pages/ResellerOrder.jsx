import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarReseller from '../components/TopbarReseller.jsx'
import useFrameState from '../lib/useFrameState.js'
import { act, useData } from '../mock/store.js'
import { day, digits } from '../mock/format.js'
import { Chip } from '../components/cells.jsx'
import { useState } from 'react'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { o: 0 },
  fields: { f0: "امانی" },
}

export default function ResellerOrder() {
  const v = useFrameState(initial)
  const requests = useData().stockRequests.filter((x) => x.reseller === 'نمایندگی اصفهان')
  const [request, setRequest] = useState()
  const save = async () => {
    const made = await act('add', { kind: 'stockRequests', record: { reseller: 'نمایندگی اصفهان', items: '۱۶ دستگاه FMC130، ۴ دستگاه GT06N', count: 20, type: v.f0, amount: 50976000 } })
    if (made) { setRequest(made); v.o_do() }
  }
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="orders" panel="reseller" /></div>
          <div className="col">
            <TopbarReseller />
            <main className="body">
              <header className="sb wr">
                <div><h1>درخواست کالا</h1><p className="m">سقف اعتبار باز: ۸۸٬۰۰۰٬۰۰۰ تومان</p></div>
                <div className="f wr" />
              </header>
              <nav className="stp" aria-label="مرحله‌ها">
                <Link className="cu" aria-current="step" to="/reseller-order"><i>۱</i>درخواست کالا</Link>
                <Link className="" to="/stock-move"><i>۲</i>حواله و ارسال</Link>
                <Link className="" to="/reseller"><i>۳</i>دریافت و فروش</Link>
                <Link className="" to="/settle"><i>۴</i>تسویه</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>انتخاب دستگاه</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '620px' }}>
                        <thead>
                          <tr>
                            <th scope="col">مدل</th>
                            <th scope="col">موجودی من</th>
                            <th scope="col">فروش ۳۰ روز</th>
                            <th scope="col">قیمت همکار</th>
                            <th scope="col">تعداد</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">FMC130<span className="m s" style={{ display: 'block' }}>CAN، ۲ ورودی</span></th>
                            <td><span className="g x">۴</span></td>
                            <td>۲۹</td>
                            <td>۲٬۸۱۶٬۰۰۰</td>
                            <td>۱۶</td>
                          </tr>
                          <tr>
                            <th scope="row">GT06N<span className="m s" style={{ display: 'block' }}>پایه</span></th>
                            <td>۱۴</td>
                            <td>۸</td>
                            <td>۱٬۴۸۰٬۰۰۰</td>
                            <td>۴</td>
                          </tr>
                          <tr><th scope="row">دکمه اضطراری</th><td>۳۱</td><td>۱۲</td><td>۱۱۰٬۰۰۰</td><td>۰</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>سفارش‌های پیشین</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t">
                        <thead>
                          <tr><th scope="col">شماره</th><th scope="col">تاریخ</th><th scope="col">تعداد</th><th scope="col">وضعیت</th></tr>
                        </thead>
                        <tbody>
                          {requests.map((x) => <tr key={x.id}><th scope="row">{digits(x.id)}</th><td>{day(x.createdAt)}</td><td>{digits(x.count)}</td><td><Chip tone={x.sent ? 'v' : 'u'}>{x.sent ? 'ارسال شد' : 'در بررسی'}</Chip></td></tr>)}
                          <tr><th scope="row">۱۴۰۵-۴۹۸</th><td>۱۸ آذر</td><td>۲۴</td><td><span className="g v">تحویل شد</span></td></tr>
                          <tr><th scope="row">۱۴۰۵-۴۷۱</th><td>۲۹ آبان</td><td>۳۰</td><td><span className="g v">تحویل شد</span></td></tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>جمع</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv"><dt>FMC130، ۱۶ عدد</dt><dd>۴۵٬۰۵۶٬۰۰۰</dd><dt>GT06N، ۴ عدد</dt><dd>۵٬۹۲۰٬۰۰۰</dd></dl>
                      <div className="sb" style={{ borderTop: '1.5px solid var(--ink)', marginTop: '14px', paddingTop: '12px' }}>
                        <span className="k">از اعتبار کم می‌شود</span>
                        <span>
                          <span style={{ fontSize: '22px', fontWeight: 600 }}>۵۰٬۹۷۶٬۰۰۰</span>
                          {' '}
                          <span className="m s">تومان</span>
                        </span>
                      </div>
                      <div className="stk" style={{ gap: '14px', marginTop: '16px' }}>
                        <label className="fd">
                          <span>نوع</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="امانی">امانی</option>
                            <option value="خرید قطعی">خرید قطعی</option>
                          </select>
                        </label>
                        {v.o_off && (
                          <button className="b bp" onClick={save} style={{ width: '100%', height: '44px' }}>ثبت درخواست</button>
                        )}
                        {v.o_on && (
                          <><p className="nt v">{`درخواست ${digits(request?.id)} ثبت شد`}</p><Link className="b" to="/stock-move">دیدن حواله ارسال</Link></>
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
