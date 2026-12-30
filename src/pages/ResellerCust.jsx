import { Link, useSearchParams } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarReseller from '../components/TopbarReseller.jsx'
import useFrameState from '../lib/useFrameState.js'
import { Chip, Ltr, PlateCell, Sub } from '../components/cells.jsx'
import { customerSummary, isNew } from '../lib/records.js'
import { digits, maskPhone } from '../mock/format.js'
import { useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-flows.css?inline'

const initial = (tab) => ({
  tabs: { t: [3, tab] },
  rows: { t: [1,1,2,0] },
})

/** «تمدیدها» in the menu is this page with the renewal filter on. */
export default function ResellerCust() {
  const due = useSearchParams()[0].has('due')
  return <List key={due} due={due} />
}

function List({ due }) {
  const v = useFrameState(initial(due ? 1 : 0))
  const db = useData()
  const added = db.customers.filter((c) => isNew(c) && c.reseller === 'نمایندگی اصفهان').map((c) => ({ ...c, ...customerSummary(db, c) }))
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active={due ? 'renew' : 'cust'} panel="reseller" /></div>
          <div className="col">
            <TopbarReseller />
            <main className="body">
              <header className="sb wr">
                <div><h1>مشتریان من</h1><p className="m">{`${digits(212 + added.length)} مشتری، ${digits(380 + added.reduce((sum, c) => sum + c.fleet, 0))} خودرو، بدون نمایش موقعیت`}</p></div>
                <div className="f wr"><Link className="b bp" to="/reseller-order">سفارش کالا</Link></div>
              </header>
              <section className="c" style={{ overflow: 'hidden' }}>
                <div style={{ padding: '14px 20px' }}>
                  <div className="sgm" role="group">
                    <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                    <button onClick={v.t_1} aria-pressed={v.t_a1}>تمدید تا ۳۰ روز</button>
                    <button onClick={v.t_2} aria-pressed={v.t_a2}>منقضی</button>
                  </div>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="t" style={{ minWidth: '900px' }}>
                    <thead>
                      <tr>
                        <th scope="col">مشتری</th>
                        <th scope="col">خودرو</th>
                        <th scope="col">پایان اشتراک</th>
                        <th scope="col">سهم من از تمدید</th>
                        <th scope="col">پیگیری</th>
                        <th scope="col" />
                      </tr>
                    </thead>
                    <tbody>
                      {v.t_w0 && added.map((c) => <tr key={c.id}><th scope="row">{c.name}<Sub><Ltr>{maskPhone(c.mobile)}</Ltr></Sub></th><td><PlateCell plate={c.vehicles[0]?.plate} /></td><td>{c.renewal}</td><td>—</td><td><Chip>لازم نیست</Chip></td><td>—</td></tr>)}
                      <tr style={{ display: v.t_r0 }}>
                        <th scope="row">
                          کاشی نقش جهان
                          <span className="m s" style={{ display: 'block' }}><bdi dir="ltr">۰۹۱۳···۵۵۰۲</bdi></span>
                        </th>
                        <td><Plate serial="IR13-551b72" width={130} style={{ flex: 'none' }} /></td>
                        <td>۹ دی ۱۴۰۵</td>
                        <td>۴۸٬۰۰۰</td>
                        <td><span className="g o">تماس نگرفته</span></td>
                        <td>
                          <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="done">فرستادن لینک تمدید</button>
                        </td>
                      </tr>
                      <tr style={{ display: v.t_r1 }}>
                        <th scope="row">
                          مهدی اسدی
                          <span className="m s" style={{ display: 'block' }}><bdi dir="ltr">۰۹۱۳···۱۱۸۷</bdi></span>
                        </th>
                        <td><Plate serial="IR43-904m18" width={130} style={{ flex: 'none' }} /></td>
                        <td>۱۵ دی ۱۴۰۵</td>
                        <td>۴۸٬۰۰۰</td>
                        <td><span className="g u">لینک فرستاده شد</span></td>
                        <td>
                          <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="done">فرستادن لینک تمدید</button>
                        </td>
                      </tr>
                      <tr style={{ display: v.t_r2 }}>
                        <th scope="row">
                          دارو پخش زاینده
                          <span className="m s" style={{ display: 'block' }}><bdi dir="ltr">۰۹۱۳···۹۰۰۴</bdi></span>
                        </th>
                        <td><Plate serial="IR13-377A60" width={130} style={{ flex: 'none' }} /></td>
                        <td>۲ دی ۱۴۰۵</td>
                        <td>۴۸٬۰۰۰</td>
                        <td><span className="g x">منقضی</span></td>
                        <td>
                          <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="done">فرستادن لینک تمدید</button>
                        </td>
                      </tr>
                      <tr style={{ display: v.t_r3 }}>
                        <th scope="row">
                          سپیده رهنما
                          <span className="m s" style={{ display: 'block' }}><bdi dir="ltr">۰۹۱۲···۲۷۱۹</bdi></span>
                        </th>
                        <td><Plate serial="IR67-128l33" width={130} style={{ flex: 'none' }} /></td>
                        <td>۱۴ مرداد ۱۴۰۶</td>
                        <td>۴۸٬۰۰۰</td>
                        <td><span className="g ">لازم نیست</span></td>
                        <td>—</td>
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
