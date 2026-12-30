import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { s: 0 },
  fields: { f0: "پیامک", f1: "از پاسخ ما راضی بودید؟" },
  checks: { c0: true, c1: true, c2: false },
}

export default function Survey() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="tickets" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>رضایت مشتری</h1><p className="m">۲۱۲ پاسخ در ۳۰ روز، از ۳۱۸ تیکت بسته</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/tickets">تیکت‌ها</Link>
                <Link to="/complaints">شکایت‌ها</Link>
                <Link to="/survey" aria-current="page">رضایت</Link>
                <Link to="/outage">وضعیت سرویس</Link>
                <Link to="/help">راهنما</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">میانگین</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۴٫۶
                  </span>
                  <span className="m s">از ۵</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">پاسخ‌داده</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۶۷٪
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">ناراضی</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--danger)' }}>
                    ۱۴
                  </span>
                  <span className="m s">امتیاز ۱ و ۲</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">حل در اولین تماس</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۷۱٪
                  </span>
                  <span className="m s" />
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>امتیازها</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div>
                          <div className="sb"><span>۵</span><span className="k">۱۵۲ نفر</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '100%', background: 'var(--primary)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>۴</span><span className="k">۳۶</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '24%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>۳</span><span className="k">۱۰</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '7%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>۲</span><span className="k">۸</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '5%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="sb"><span>۱</span><span className="k">۶</span></div>
                          <div aria-hidden="true" style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '6px' }}>
                            <div style={{ height: '6px', borderRadius: '3px', width: '4%', background: 'var(--faint)' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>نظرهای ناراضی</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '680px' }}>
                        <thead>
                          <tr>
                            <th scope="col">امتیاز</th>
                            <th scope="col">مشتری</th>
                            <th scope="col">نظر</th>
                            <th scope="col">تیکت</th>
                            <th scope="col">پیگیری</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row"><span className="g x">۱</span></th>
                            <td>مریم توکلی</td>
                            <td>سه بار تماس گرفتم</td>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/ticket">۲۱۸۸</Link></td>
                            <td><Link className="b" to="/complaints" style={{ height: '32px', padding: '0 12px' }}>ثبت شکایت</Link></td>
                          </tr>
                          <tr>
                            <th scope="row"><span className="g x">۲</span></th>
                            <td>پخش نوین</td>
                            <td>نصاب یک ساعت دیر آمد</td>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/ticket">۲۱۷۹</Link></td>
                            <td><span className="g v">تماس گرفته شد</span></td>
                          </tr>
                          <tr>
                            <th scope="row"><span className="g x">۲</span></th>
                            <td>جواد ملکی</td>
                            <td>مشکل دوباره برگشت</td>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/ticket">۲۱۷۱</Link></td>
                            <td><Link className="b" to="/new-ticket" style={{ height: '32px', padding: '0 12px' }}>باز کردن دوباره</Link></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>چه وقت بپرسیم</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="ckl"><input type="checkbox" checked={v.c0} onChange={v.c0_t} /><span>پس از بستن تیکت</span></label>
                        <label className="ckl"><input type="checkbox" checked={v.c1} onChange={v.c1_t} /><span>پس از نصب</span></label>
                        <label className="ckl"><input type="checkbox" checked={v.c2} onChange={v.c2_t} /><span>پس از تمدید</span></label>
                        <label className="fd">
                          <span>کانال</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="پیامک">پیامک</option>
                            <option value="اپ">اپ</option>
                            <option value="هر دو">هر دو</option>
                          </select>
                        </label>
                        <label className="fd"><span>سؤال</span><input type="text" placeholder="" value={v.f1} onChange={v.f1_s} /></label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ذخیره</button>
                        )}
                        {v.s_on && (
                          <div className="stk"><p className="nt v">ذخیره شد</p></div>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>به تفکیک نفر</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t">
                        <thead><tr><th scope="col">پشتیبان</th><th scope="col">امتیاز</th><th scope="col">پاسخ</th></tr></thead>
                        <tbody>
                          <tr><th scope="row">مهسا نوری</th><td>۴٫۹</td><td>۴۱</td></tr>
                          <tr><th scope="row">سمیرا کاظمی</th><td>۴٫۷</td><td>۶۳</td></tr>
                          <tr><th scope="row">فرزاد مالکی</th><td><span className="g o">۴٫۱</span></td><td>۵۸</td></tr>
                        </tbody>
                      </table>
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
