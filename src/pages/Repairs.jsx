import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import { Chip } from '../components/cells.jsx'
import { digits } from '../mock/format.js'
import { act, useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

export default function Repairs() {
  const { repairs } = useData()
  const card = (r) => (
    <div className="kc" key={r.id}>
      <span className="k">{r.title}</span>
      <span className="m s">{r.imei}</span>
      <span className="m s">{r.note}</span>
      <span className="sb">
        <Chip tone="u">{r.technician}</Chip>
        {!r.done && <button className="b" style={{ height: '32px', padding: '0 12px' }} onClick={() => act('edit', { kind: 'repairs', id: r.id, patch: { done: true } })}>تعمیر شد</button>}
      </span>
    </div>
  )
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="install" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>تعمیرات</h1><p className="m">{`${digits(34 + repairs.filter((r) => !r.done).length)} دستگاه در تعمیر، میانگین ۴ روز`}</p></div>
                <div className="f wr">
                  <Link className="b" to="/defect-report">گزارش خرابی</Link>
                  <Link className="b" to="/repair-history">سابقه تعمیر</Link>
                  <Link className="b bp" to="/new-repair">پذیرش دستگاه</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/installs">تقویم نصب</Link>
                <Link to="/repairs" aria-current="page">تعمیرات</Link>
              </nav>
              <nav className="stp" aria-label="مرحله‌ها">
                <Link className="dn" to="/ticket"><i>✓</i>گزارش خرابی</Link>
                <Link className="cu" aria-current="step" to="/repairs"><i>۲</i>تشخیص</Link>
                <Link className="" to="/device-swap"><i>۳</i>تعویض دستگاه</Link>
                <Link className="" to="/activate"><i>۴</i>تست و فعال‌سازی</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'stretch' }}>
                <section style={{ flex: '1 1 0', minWidth: '200px', background: 'var(--canvas)', border: '1px solid var(--border)', borderRadius: '14px', padding: '12px' }} className="stk">
                  <div style={{ padding: '0 4px' }}>
                    <div className="sb"><h2 style={{ fontSize: '14px' }}>رسیده</h2><span className="m s">{digits(7 + repairs.filter((r) => !r.done).length)}</span></div>
                    <span className="m s">منتظر تشخیص</span>
                  </div>
                  {repairs.filter((r) => !r.done).map(card)}
                  <Link className="kc" to="/device-swap">
                    <span className="k">GT06N، نگار شریفی</span>
                    <span className="m s">359000001204274</span>
                    <span className="sb"><span className="g x">خرابی آنتن</span><span className="m s">تیکت ۲۲۱۴</span></span>
                  </Link>
                  <Link className="kc" to="/device-swap">
                    <span className="k">FMC130، ترابری البرز</span>
                    <span className="m s">352093081427004</span>
                    <span className="sb"><span className="g o">قطع برق</span><span className="m s">تیکت ۲۲۰۹</span></span>
                  </Link>
                </section>
                <section style={{ flex: '1 1 0', minWidth: '200px', background: 'var(--canvas)', border: '1px solid var(--border)', borderRadius: '14px', padding: '12px' }} className="stk">
                  <div style={{ padding: '0 4px' }}>
                    <div className="sb"><h2 style={{ fontSize: '14px' }}>در تعمیر</h2><span className="m s">۱۱</span></div>
                    <span className="m s">مهسا نوری</span>
                  </div>
                  <Link className="kc" to="/repairs">
                    <span className="k">A210، اداری</span>
                    <span className="m s">359000001198120</span>
                    <span className="sb"><span className="g u">تعویض باتری</span><span className="m s">۲ روز</span></span>
                  </Link>
                </section>
                <section style={{ flex: '1 1 0', minWidth: '200px', background: 'var(--canvas)', border: '1px solid var(--border)', borderRadius: '14px', padding: '12px' }} className="stk">
                  <div style={{ padding: '0 4px' }}>
                    <div className="sb"><h2 style={{ fontSize: '14px' }}>ارسال به سازنده</h2><span className="m s">۹</span></div>
                    <span className="m s">گارانتی</span>
                  </div>
                  <Link className="kc" to="/repairs">
                    <span className="k">FMC130، ۹ دستگاه</span>
                    <span className="m s">پارس تراشه</span>
                    <span className="sb"><span className="g ">تا ۲۰ دی</span><span className="m s">بسته ۱۸</span></span>
                  </Link>
                </section>
                <section style={{ flex: '1 1 0', minWidth: '200px', background: 'var(--canvas)', border: '1px solid var(--border)', borderRadius: '14px', padding: '12px' }} className="stk">
                  <div style={{ padding: '0 4px' }}>
                    <div className="sb"><h2 style={{ fontSize: '14px' }}>آماده برگشت</h2><span className="m s">{digits(5 + repairs.filter((r) => r.done).length)}</span></div>
                    <span className="m s">به انبار</span>
                  </div>
                  {repairs.filter((r) => r.done).map(card)}
                  <Link className="kc" to="/stock-move">
                    <span className="k">GT06N</span>
                    <span className="m s">359000001201555</span>
                    <span className="sb"><span className="g v">تست شد</span><span className="m s">انبار مرکزی</span></span>
                  </Link>
                </section>
                <section style={{ flex: '1 1 0', minWidth: '200px', background: 'var(--canvas)', border: '1px solid var(--border)', borderRadius: '14px', padding: '12px' }} className="stk">
                  <div style={{ padding: '0 4px' }}>
                    <div className="sb"><h2 style={{ fontSize: '14px' }}>اسقاط</h2><span className="m s">۲</span></div>
                    <span className="m s">این ماه</span>
                  </div>
                  <Link className="kc" to="/audit">
                    <span className="k">GT06N</span>
                    <span className="m s">359000001188003</span>
                    <span className="sb"><span className="g ">تأیید مدیر</span><span className="m s">آب‌خوردگی</span></span>
                  </Link>
                </section>
              </div>
              <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                <div className="sb ch"><h2>خرابی هر مدل، ۶ ماه</h2></div>
                <div style={{ padding: '4px 20px 18px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div>
                      <div className="sb"><span>GT06N</span><span className="k">۶٫۱٪ از ۱٬۴۲۰</span></div>
                      <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                        <div style={{ height: '6px', borderRadius: '3px', width: '100%', background: 'var(--primary)' }} />
                      </div>
                    </div>
                    <div>
                      <div className="sb"><span>A210</span><span className="k">۳٫۲٪ از ۶۱۰</span></div>
                      <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                        <div style={{ height: '6px', borderRadius: '3px', width: '52%', background: 'var(--faint)' }} />
                      </div>
                    </div>
                    <div>
                      <div className="sb"><span>FMC130</span><span className="k">۱٫۴٪ از ۱٬۷۱۸</span></div>
                      <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                        <div style={{ height: '6px', borderRadius: '3px', width: '23%', background: 'var(--faint)' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
