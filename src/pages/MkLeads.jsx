import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarMarketer from '../components/TopbarMarketer.jsx'
import useFrameState from '../lib/useFrameState.js'
import { Chip, Maybe, Sub } from '../components/cells.jsx'
import { isNew, linkTo } from '../lib/records.js'
import { digits, number } from '../mock/format.js'
import { useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-mk-home.css?inline'

const initial = {
  tabs: { t: [5,0] },
}

export default function MkLeads() {
  const v = useFrameState(initial)
  const leads = useData().leads.filter((l) => l.owner === 'آرمان ربیعی' && !l.lost)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="leads" panel="marketer" /></div>
          <div className="col">
            <TopbarMarketer />
            <main className="body">
              <header className="sb wr">
                <div><h1>سرنخ‌های من</h1><p className="m">{`${digits(41 + leads.filter(isNew).length)} سرنخ باز. سرنخ همکاران دیده نمی‌شود`}</p></div>
                <div className="f wr"><Link className="b bp" to="/new-lead">ثبت سرنخ</Link></div>
              </header>
              <section className="c" style={{ overflow: 'hidden' }}>
                <div className="sb wr" style={{ padding: '14px 20px' }}>
                  <div className="sgm" role="group">
                    <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                    <button onClick={v.t_1} aria-pressed={v.t_a1}>تازه</button>
                    <button onClick={v.t_2} aria-pressed={v.t_a2}>بررسی نیاز</button>
                    <button onClick={v.t_3} aria-pressed={v.t_a3}>پیش‌فاکتور</button>
                    <button onClick={v.t_4} aria-pressed={v.t_a4}>دیرشده</button>
                  </div>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="t" style={{ minWidth: '940px' }}>
                    <thead>
                      <tr>
                        <th scope="col">مشتری</th>
                        <th scope="col">خودرو</th>
                        <th scope="col">منبع</th>
                        <th scope="col">مرحله</th>
                        <th scope="col">قدم بعدی</th>
                        <th scope="col">اشتراک سالانه، تومان</th>
                        <th scope="col" />
                      </tr>
                    </thead>
                    <tbody>
                        {leads.filter((l) => v.t_w0 || v[`t_w${l.tab}`]).map((l) => (
                          <tr key={l.id}>
                            <th scope="row">{l.name}<Sub>{l.contact}</Sub></th>
                            <td>{digits(l.qty)}</td>
                            <td>{l.source}</td>
                            <td><Chip tone={l.stageTone}>{l.stage}</Chip></td>
                            <td><Maybe tone={l.nextTone}>{l.next}</Maybe></td>
                            <td>{number(l.amount ?? l.qty * 660000)}</td>
                            <td><Link className="b" to={linkTo('leads', l.id)} style={{ height: '32px', padding: '0 12px' }}>{l.id === 'l1' ? 'پیش‌فاکتور' : l.id === 'l4' ? 'دیدن' : isNew(l) ? 'باز کردن' : 'ثبت نتیجه'}</Link></td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </section>
              <div className="g2 gp" style={{ alignItems: 'start' }}>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>از کجا آمده‌اند</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div>
                        <div className="sb"><span>سایت</span><span className="k">۱۷ سرنخ</span></div>
                        <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                          <div style={{ height: '6px', borderRadius: '3px', width: '100%', background: 'var(--primary)' }} />
                        </div>
                      </div>
                      <div>
                        <div className="sb"><span>نمایشگاه اصفهان</span><span className="k">۱۲</span></div>
                        <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                          <div style={{ height: '6px', borderRadius: '3px', width: '71%', background: 'var(--faint)' }} />
                        </div>
                      </div>
                      <div>
                        <div className="sb"><span>معرفی مشتری</span><span className="k">۸</span></div>
                        <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                          <div style={{ height: '6px', borderRadius: '3px', width: '47%', background: 'var(--faint)' }} />
                        </div>
                      </div>
                      <div>
                        <div className="sb"><span>تماس سرد</span><span className="k">۴</span></div>
                        <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                          <div style={{ height: '6px', borderRadius: '3px', width: '24%', background: 'var(--faint)' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb ch"><h2>مالکیت سرنخ</h2></div>
                  <div style={{ padding: '4px 20px 18px' }}>
                    <p className="m">سرنخ ۴۵ روز به نام شماست. اگر ۱۴ روز پیگیری ثبت نشود، به صف مشترک برمی‌گردد.</p>
                    <p className="nt o" style={{ marginTop: '14px' }}>سرویس مدارس آفتاب تا ۳ روز دیگر به صف مشترک می‌رود.</p>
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
