import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import { Chip, Sub, To } from '../components/cells.jsx'
import { digits } from '../mock/format.js'
import { act, useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

export default function Resellers() {
  const db = useData()
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="resellers" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>نمایندگان</h1><p className="m">{`${digits(db.totals.resellers + db.resellers.length)} نماینده، ۱٬۱۲۶ خودرو`}</p></div>
                <div className="f wr"><Link className="b bp" to="/new-reseller">نماینده تازه</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/resellers" aria-current="page">نمایندگان</Link>
                <Link to="/marketers">بازاریابان</Link>
              </nav>
              <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                <div style={{ overflowX: 'auto' }}>
                  <table className="t" style={{ minWidth: '960px' }}>
                    <thead>
                      <tr>
                        <th scope="col">نماینده</th>
                        <th scope="col">منطقه</th>
                        <th scope="col">مشتری</th>
                        <th scope="col">خودرو</th>
                        <th scope="col">موجودی امانی</th>
                        <th scope="col">اعتبار</th>
                        <th scope="col">هدف دی</th>
                        <th scope="col">وضعیت</th>
                      </tr>
                    </thead>
                    <tbody>
                      {db.resellers.map((r) => (
                        <tr key={r.id}>
                          <th scope="row"><To to="/reseller-file">{r.name}</To><Sub>{r.manager}</Sub></th>
                          <td>{r.region}</td>
                          <td>{digits(r.customers + db.customers.filter((c) => c.createdAt && c.reseller === r.name).length)}</td>
                          <td>{digits(r.vehicles)}</td>
                          <td>{digits(r.stock)}</td>
                          <td>{r.credit}</td>
                          <td>{r.target}</td>
                          <td><Chip tone={r.statusTone}>{r.status}</Chip></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
              <div className="g2 gp">
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>فروش دستگاه، دی ۱۴۰۵</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div>
                        <div className="sb"><span>شیراز</span><span className="k">۴۴ دستگاه</span></div>
                        <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                          <div style={{ height: '6px', borderRadius: '3px', width: '100%', background: 'var(--primary)' }} />
                        </div>
                      </div>
                      <div>
                        <div className="sb"><span>اصفهان</span><span className="k">۳۷ دستگاه</span></div>
                        <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                          <div style={{ height: '6px', borderRadius: '3px', width: '84%', background: 'var(--faint)' }} />
                        </div>
                      </div>
                      <div>
                        <div className="sb"><span>کرج</span><span className="k">۲۳ دستگاه</span></div>
                        <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                          <div style={{ height: '6px', borderRadius: '3px', width: '52%', background: 'var(--faint)' }} />
                        </div>
                      </div>
                      <div>
                        <div className="sb"><span>مشهد</span><span className="k">۸ دستگاه</span></div>
                        <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                          <div style={{ height: '6px', borderRadius: '3px', width: '18%', background: 'var(--faint)' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>درخواست‌های باز</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <div>
                      {db.stockRequests.map((x) => (
                        <div className="li" key={x.id}>
                          <span className="x1"><span>{`کالا، ${x.reseller}`}</span><Sub>{x.items}</Sub></span>
                          {x.sent ? <Chip tone="v">ارسال شد</Chip> : <button className="b" onClick={() => act('edit', { kind: 'stockRequests', id: x.id, patch: { sent: true } })}>ثبت ارسال</button>}
                        </div>
                      ))}
                      <Link className="li" to="/stock-move">
                        <span className="x1">
                          <span>کالا، نمایندگی اصفهان</span>
                          <span className="m s" style={{ display: 'block' }}>۲۰ دستگاه</span>
                        </span>
                        <span className="g o">منتظر ارسال</span>
                      </Link>
                      <Link className="li" to="/settle">
                        <span className="x1">
                          <span>تسویه، نمایندگی شیراز</span>
                          <span className="m s" style={{ display: 'block' }}>۳۸٬۲۰۰٬۰۰۰ تومان</span>
                        </span>
                        <span className="g o">منتظر تأیید</span>
                      </Link>
                      <Link className="li" to="/reseller-file">
                        <span className="x1">
                          <span>تمدید قرارداد، نمایندگی مشهد</span>
                          <span className="m s" style={{ display: 'block' }}>تا ۳۰ دی</span>
                        </span>
                        <span className="g x">۲۳ روز</span>
                      </Link>
                    </div>
                  </div>
                </section>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
