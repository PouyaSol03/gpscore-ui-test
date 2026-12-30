import Sidebar from '../components/Sidebar.jsx'
import TopbarReseller from '../components/TopbarReseller.jsx'
import useFrameState from '../lib/useFrameState.js'
import { usePanelTickets } from '../records/PanelTickets.jsx'
import { digits } from '../mock/format.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-mk-home.css?inline'

const initial = {
  tabs: { t: [3,0] },
  rows: { t: [1,2,2] },
  toggles: { s: 0 },
  fields: { f1: "دستگاه", f2: "" },
}

export default function RsTickets() {
  const v = useFrameState(initial)
  const t = usePanelTickets({ resellerId: 'r1' }, '2229')
  const create = async () => { if (await t.create('reseller', v.f1, v.f2)) v.s_do() }
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="tickets" panel="reseller" /></div>
          <div className="col">
            <TopbarReseller />
            <main className="body">
              <header className="sb wr">
                <div><h1>پشتیبانی</h1><p className="m">{`نمایندگی اصفهان، ${digits(t.open)} تیکت باز`}</p></div>
                <div className="f wr" />
              </header>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden' }}>
                    <div className="sb wr" style={{ padding: '14px 20px' }}>
                      <div className="sgm" role="group">
                        <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                        <button onClick={v.t_1} aria-pressed={v.t_a1}>باز</button>
                        <button onClick={v.t_2} aria-pressed={v.t_a2}>بسته</button>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '680px' }}>
                        <thead>
                          <tr>
                            <th scope="col">شماره</th>
                            <th scope="col">موضوع</th>
                            <th scope="col">خودرو یا کالا</th>
                            <th scope="col">آخرین پاسخ</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          {t.rows((x) => v.t_w0 || v.t_w1 === !x.closed)}
                          <tr style={{ display: v.t_r0 }}>
                            <th scope="row">۲۲۲۹</th>
                            <td>دستگاه روشن نمی‌شود</td>
                            <td>GT06N، ۷۱۲۳</td>
                            <td>امروز ۱۰:۰۵</td>
                            <td><span className="g o">باز</span></td>
                          </tr>
                          <tr style={{ display: v.t_r1 }}>
                            <th scope="row">۲۱۹۰</th>
                            <td>اختلاف صورت‌حساب آبان</td>
                            <td>—</td>
                            <td>۱۸ آذر</td>
                            <td><span className="g ">بسته</span></td>
                          </tr>
                          <tr style={{ display: v.t_r2 }}>
                            <th scope="row">۲۱۷۱</th>
                            <td>آموزش فعال‌سازی</td>
                            <td>—</td>
                            <td>۲ آذر</td>
                            <td><span className="g ">بسته</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>{t.title}</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      {t.isSample && (<div>
                        <div className="li">
                          <span className="x1">
                            <span>شما</span>
                            <span className="m s" style={{ display: 'block' }}>کد خطا را در پیوست فرستادم</span>
                          </span>
                          ۰۹:۲۰
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>سارا نجفی، پشتیبانی</span>
                            <span className="m s" style={{ display: 'block' }}>بررسی شد. دستگاه جایگزین امروز فرستاده می‌شود</span>
                          </span>
                          ۱۰:۰۵
                        </div>
                      </div>)}
                      {t.hasMessages && t.messages}
                      <div style={{ marginTop: '14px' }} className="stk">
                        <label className="fd"><span>پاسخ شما</span><textarea placeholder="" value={t.reply.text} onChange={(e) => t.reply.setText(e.target.value)} /></label>
                        {!t.closed && (
                          <button className="b" onClick={t.send}>فرستادن</button>
                        )}
                        {t.sent && (
                          <p className="nt v">فرستاده شد</p>
                        )}
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>درخواست تازه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>موضوع</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="دستگاه">دستگاه</option>
                            <option value="مالی">مالی</option>
                            <option value="دسترسی">دسترسی</option>
                            <option value="نصب">نصب</option>
                          </select>
                        </label>
                        <label className="fd"><span>شرح</span><textarea placeholder="" value={v.f2} onChange={v.f2_s} /></label>
                        <button className="b" data-mock="upload">افزودن پیوست</button>
                        {v.s_off && (
                          <button className="b bp" onClick={create} style={{ width: '100%', height: '44px' }}>فرستادن درخواست</button>
                        )}
                        {v.s_on && (
                          <div className="stk"><p className="nt v">{`تیکت ${digits(t.created?.id)} ثبت شد.`} پاسخ تا ۴ ساعت کاری.</p></div>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>تماس فوری</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="m">برای سرقت یا هشدار بحرانی، شبانه‌روزی.</p>
                      <p className="k" dir="ltr" style={{ textAlign: 'right', marginTop: '8px' }}>۰۲۱ ۰۰۰۰ ۴۴۰۰</p>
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
