import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { s: 0 },
  fields: { f0: "تعمیر به‌صرفه نیست", f1: "" },
  checks: { c0: true, c1: true, c2: false, c3: false },
}

export default function Scrap() {
  const v = useFrameState(initial)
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
                <div><h1>اسقاط دستگاه</h1><p className="m">359000001204274، GT06N</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/installs">تقویم نصب</Link>
                <Link to="/repairs" aria-current="page">تعمیرات</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پیش از اسقاط</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>از خودرو جدا شده است</span>
                            <span className="m s" style={{ display: 'block' }}>پژو پارس، دستگاه تازه نصب شد</span>
                          </span>
                          <span className="g v">درست</span>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>سیم‌کارت آزاد شده است</span>
                            <span className="m s" style={{ display: 'block' }}><bdi dir="ltr">۰۹۱۲···۷۷۴۵</bdi></span>
                          </span>
                          <span className="g v">درست</span>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>تاریخچه مسیر نزد خودرو می‌ماند</span>
                            <span className="m s" style={{ display: 'block' }}>۱۸ ماه</span>
                          </span>
                          <span className="g v">درست</span>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>گارانتی سازنده بررسی شد</span>
                            <span className="m s" style={{ display: 'block' }}>۵ روز مانده</span>
                          </span>
                          <span className="g o">می‌شود تعویض گرفت</span>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>قطعه قابل استفاده</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g2">
                        <label className="ckl"><input type="checkbox" checked={v.c0} onChange={v.c0_t} /><span>باتری داخلی</span></label>
                        <label className="ckl"><input type="checkbox" checked={v.c1} onChange={v.c1_t} /><span>بدنه و کابل</span></label>
                        <label className="ckl"><input type="checkbox" checked={v.c2} onChange={v.c2_t} /><span>برد اصلی</span></label>
                        <label className="ckl"><input type="checkbox" checked={v.c3} onChange={v.c3_t} /><span>آنتن</span></label>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>دلیل</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>دلیل</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="تعمیر به‌صرفه نیست">تعمیر به‌صرفه نیست</option>
                            <option value="آسیب آب">آسیب آب</option>
                            <option value="قطعه موجود نیست">قطعه موجود نیست</option>
                          </select>
                        </label>
                        <label className="fd"><span>توضیح</span><textarea placeholder="" value={v.f1} onChange={v.f1_s} /></label>
                        <dl className="kv"><dt>ارزش دفتری</dt><dd>۴۱۰٬۰۰۰ تومان</dd><dt>تأیید</dt><dd>مدیر انبار</dd></dl>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px 18px' }}>
                      <div className="stk">
                        <Link className="b" to="/repairs">برگشت به تعمیرات</Link>
                        {v.s_off && (
                          <button className="b" style={{ color: 'var(--danger)', height: '44px' }} onClick={v.s_do}>درخواست اسقاط</button>
                        )}
                        {v.s_on && (
                          <p className="nt v">برای تأیید مدیر انبار رفت. تا تأیید، دستگاه در قرنطینه است.</p>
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
