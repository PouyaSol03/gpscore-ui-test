import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { Chip, To } from '../components/cells.jsx'
import { number } from '../mock/format.js'
import { useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { t: [4,0] },
  rows: { t: [2,1,1,3] },
}

export default function Campaigns() {
  const v = useFrameState(initial)
  const db = useData()
  const inTab = (tab) => v.t_w0 || !!v[`t_w${tab}`]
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
                <div><h1>کمپین‌ها و منابع جذب</h1><p className="m">پاییز ۱۴۰۵، سه کمپین با نتیجه فروش</p></div>
                <div className="f wr"><Link className="b bp" to="/new-campaign">کمپین تازه</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/leads">قیف فروش</Link>
                <Link to="/customers">مشتریان</Link>
                <Link to="/quotes">پیش‌فاکتورها</Link>
                <Link to="/orders">سفارش‌ها</Link>
                <Link to="/contracts">قراردادها</Link>
                <Link to="/campaigns" aria-current="page">کمپین‌ها</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">هزینه</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۹۵
                  </span>
                  <span className="m s">میلیون تومان</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">سرنخ</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۲۱۳
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">فروش</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۲۷
                  </span>
                  <span className="m s">مشتری</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">هزینه هر فروش</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۳٫۵
                  </span>
                  <span className="m s">میلیون تومان</span>
                </div>
              </section>
              <section className="c" style={{ overflow: 'hidden' }}>
                <div style={{ padding: '14px 20px' }}>
                  <div className="sgm" role="group">
                    <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                    <button onClick={v.t_1} aria-pressed={v.t_a1}>در حال اجرا</button>
                    <button onClick={v.t_2} aria-pressed={v.t_a2}>پایان‌یافته</button>
                    <button onClick={v.t_3} aria-pressed={v.t_a3}>پیش‌نویس</button>
                  </div>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="t" style={{ minWidth: '900px' }}>
                    <thead>
                      <tr>
                        <th scope="col">کمپین</th>
                        <th scope="col">کانال</th>
                        <th scope="col">هزینه، تومان</th>
                        <th scope="col">سرنخ</th>
                        <th scope="col">فروش</th>
                        <th scope="col">هزینه هر فروش</th>
                        <th scope="col">وضعیت</th>
                      </tr>
                    </thead>
                    <tbody>
                      {db.campaigns.filter((c) => inTab(c.tab)).map((c) => (
                        <tr key={c.id}>
                          <th scope="row">{c.link ? <To to={c.link}>{c.name}</To> : c.name}</th>
                          <td>{c.channel}</td>
                          <td>{number(c.cost)}</td>
                          <td>{c.leads}</td>
                          <td>{c.sales}</td>
                          <td>{c.perSale}</td>
                          <td><Chip tone={c.statusTone}>{c.status}</Chip></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
              <div className="g2 gp" style={{ alignItems: 'start' }}>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>چند درصد سرنخ‌ها خرید کردند</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div>
                        <div className="sb"><span>معرفی مشتری</span><span className="k">۳۵٪، ۱۱ از ۳۱</span></div>
                        <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                          <div style={{ height: '6px', borderRadius: '3px', width: '100%', background: 'var(--primary)' }} />
                        </div>
                      </div>
                      <div>
                        <div className="sb"><span>نمایشگاه اصفهان</span><span className="k">۱۴٪، ۹ از ۶۴</span></div>
                        <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                          <div style={{ height: '6px', borderRadius: '3px', width: '40%', background: 'var(--faint)' }} />
                        </div>
                      </div>
                      <div>
                        <div className="sb"><span>تبلیغ گوگل</span><span className="k">۶٪، ۷ از ۱۱۸</span></div>
                        <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                          <div style={{ height: '6px', borderRadius: '3px', width: '17%', background: 'var(--faint)' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>سرنخ بدون منبع</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <p className="m" style={{ marginBottom: '12px' }}>۱۲ سرنخ پاییز منبع ندارند و در این جدول حساب نشده‌اند.</p>
                    <Link className="b" to="/leads">تعیین منبع</Link>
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
