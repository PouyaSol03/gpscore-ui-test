import { Link } from 'react-router-dom'
import { Chip } from '../components/cells.jsx'
import { customerName, find, linkTo } from '../lib/records.js'
import { digits } from '../mock/format.js'
import { useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

export default function InstJobs() {
  const db = useData()
  const jobs = db.installs.filter((i) => i.installer === 'رضا مرادی')
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '19px' }}>مأموریت‌های امروز</h1>
            <p className="m s">رضا مرادی، دوشنبه ۷ دی</p>
          </div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'auto', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {jobs.map((x) => (
            <Link className="c" key={x.id} to={linkTo('installs', x.id)} style={{ padding: '16px', color: 'var(--ink)', textDecoration: 'none' }}>
              <span className="sb"><span className="k">{`${x.time}، ${customerName(db, x.customerId)}`}</span><Chip tone={x.done ? 'v' : 'u'}>{x.done ? 'انجام شد' : 'تازه'}</Chip></span>
              <span className="m" style={{ display: 'block' }}>{`${x.day}، ${digits(find(db.orders, x.orderId)?.qty)} دستگاه`}</span>
              <span className="m s">{find(db.customers, x.customerId)?.address}</span>
            </Link>
          ))}
          <Link className="c" to="/installer" style={{ padding: '16px', color: 'var(--ink)', textDecoration: 'none' }}>
            <span className="sb"><span className="k">۰۹:۰۰، تاکسی ونک</span><span className="g v">انجام شد</span></span>
            <span className="m" style={{ display: 'block' }}>۴ خودرو، نصب FMC130</span>
            <span className="m s">ونک، خیابان ملاصدرا</span>
          </Link>
          <Link className="c" to="/installer" style={{ padding: '16px', color: 'var(--ink)', textDecoration: 'none' }}>
            <span className="sb"><span className="k">۱۶:۳۰، رضا محمدی</span><span className="g u">بعدی</span></span>
            <span className="m" style={{ display: 'block' }}>پژو ۲۰۷، نصب GT06N</span>
            <span className="m s">صادقیه، ۶ کیلومتر</span>
          </Link>
          <Link className="c" to="/inst-fault" style={{ padding: '16px', color: 'var(--ink)', textDecoration: 'none' }}>
            <span className="sb"><span className="k">۱۸:۳۰، نوید کاوه</span><span className="g ">در صف</span></span>
            <span className="m" style={{ display: 'block' }}>بازدید، قطع ارتباط</span>
            <span className="m s">جنت‌آباد</span>
          </Link>
          <section className="c" style={{ padding: '16px' }}>
            <div className="sb" style={{ marginBottom: '8px' }}><h2>کالای همراه من</h2><Link to="/inst-parts">همه</Link></div>
            <div>
              <div className="li"><span className="x1"><span>FMC130</span></span>۳ عدد</div>
              <div className="li"><span className="x1"><span>GT06N</span></span>۲ عدد</div>
              <div className="li"><span className="x1"><span>سیم‌کارت</span></span>۵ عدد</div>
            </div>
          </section>
        </main>
        <div style={{ flex: 'none', padding: '12px 20px 20px', background: 'var(--surface)', borderTop: '1px solid var(--line)', display: 'flex', gap: '8px' }}>
          <Link className="b bp" to="/installer" style={{ flex: 1 }}>شروع مأموریت بعدی</Link>
        </div>
      </div>
    </>
  )
}
