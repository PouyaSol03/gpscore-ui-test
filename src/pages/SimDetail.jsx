import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { c: 0, q: 0 },
  fields: { f0: "۱۲ ماهه، ۵۰ MB، ۱۸۰٬۰۰۰ تومان" },
}

export default function SimDetail() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="devices" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1><bdi dir="ltr">۰۹۳۵···۱۱۸۰</bdi></h1><p className="m">ایرانسل، بسته ۱۲ ماهه تا ۵ آبان ۱۴۰۶</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/sims" aria-current="page">سیم‌کارت‌ها</Link>
                <Link to="/device-import">ورود گروهی دستگاه</Link>
                <Link to="/device-swap">تعویض دستگاه</Link>
                <Link to="/sensors">انواع سنسور</Link>
                <Link to="/sensor-calib">کالیبراسیون</Link>
                <Link to="/model-profile">پیکربندی مدل</Link>
              </nav>
              <section className="c wr" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">مصرف دی</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۸
                  </span>
                  <span className="m s">MB از ۵۰</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">آخرین اتصال</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    همین الان
                  </span>
                  <span className="m s" />
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">هزینه دی</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۱۵٬۰۰۰
                  </span>
                  <span className="m s">تومان</span>
                </div>
                <div style={{ flex: '1 1 140px', padding: '14px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <span className="m">شارژ مانده</span>
                  <span style={{ display: 'block', fontSize: '24px', fontWeight: 600, lineHeight: '1.5', color: 'var(--ink)' }}>
                    ۳۰۲
                  </span>
                  <span className="m s">روز</span>
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>مصرف روزانه دی، MB</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div role="img" aria-label="مصرف روزانه، حدود ۲٫۵ مگابایت در روز" style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '172px' }}>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۲٫۴</span>
                          <div style={{ height: '103px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">۱</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۲٫۶</span>
                          <div style={{ height: '111px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">۲</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۲٫۵</span>
                          <div style={{ height: '107px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">۳</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۲٫۷</span>
                          <div style={{ height: '116px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">۴</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۲٫۶</span>
                          <div style={{ height: '111px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">۵</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۲٫۸</span>
                          <div style={{ height: '120px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">۶</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s k">۲٫۴</span>
                          <div style={{ height: '103px', borderRadius: '4px 4px 0 0', background: 'var(--primary)', marginTop: '4px' }} />
                          <span className="m s">۷</span>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch">
                      <h2>شارژ و بسته</h2>
                      <Link className="b" to="/sim-costs" style={{ height: '32px', padding: '0 12px' }}>هزینه همه سیم‌ها</Link>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '560px' }}>
                        <thead>
                          <tr>
                            <th scope="col">تاریخ</th>
                            <th scope="col">بسته</th>
                            <th scope="col">مبلغ، تومان</th>
                            <th scope="col">پرداخت</th>
                            <th scope="col">نتیجه</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">۵ آبان ۱۴۰۵</th>
                            <td>۱۲ ماهه، ۵۰ MB</td>
                            <td>۱۸۰٬۰۰۰</td>
                            <td>شرکت</td>
                            <td><span className="g v">فعال شد</span></td>
                          </tr>
                          <tr>
                            <th scope="row">۵ آبان ۱۴۰۴</th>
                            <td>۱۲ ماهه، ۳۰ MB</td>
                            <td>۱۴۰٬۰۰۰</td>
                            <td>شرکت</td>
                            <td><span className="g ">تمام شد</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>اتصال</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>دستگاه</dt>
                        <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100214</Link></dd>
                        <dt>خودرو</dt>
                        <dd><Plate serial="IR77-345A12" width={130} style={{ flex: 'none' }} /></dd>
                        <dt>ICCID</dt>
                        <dd><span className="id">8998350000001180</span></dd>
                        <dt>APN</dt>
                        <dd><span className="id">internet</span></dd>
                        <dt>مالک</dt>
                        <dd>شرکت</dd>
                      </dl>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>کارها</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk">
                        <Link className="b" to="/sims">تعویض سیم‌کارت</Link>
                        {v.c_off && (
                          <button className="b" onClick={v.c_do} style={{ width: '100%' }}>خرید بسته تازه</button>
                        )}
                        {v.c_on && (
                          <div className="stk" style={{ gap: '14px' }}>
                              <label className="fd">
                                <span>بسته</span>
                                <select value={v.f0} onChange={v.f0_s}>
                                  <option value="۱۲ ماهه، ۵۰ MB، ۱۸۰٬۰۰۰ تومان">۱۲ ماهه، ۵۰ MB، ۱۸۰٬۰۰۰ تومان</option>
                                  <option value="ماهانه، ۱۹٬۰۰۰ تومان">ماهانه، ۱۹٬۰۰۰ تومان</option>
                                </select>
                              </label>
                              <button className="b bp" onClick={v.c_un}>ثبت خرید</button>
                            </div>
                        )}
                        {v.q_off && (
                          <button className="b" style={{ color: 'var(--danger)' }} onClick={v.q_do}>قطع موقت</button>
                        )}
                        {v.q_on && (
                          <div className="nt x">
                              <p style={{ marginBottom: '10px' }}>موقعیت 5100214 تا وصل دوباره نمی‌رسد.</p>
                              <div className="f">
                                <button className="b" data-mock="done">قطع شود</button>
                                <button className="b" onClick={v.q_un}>انصراف</button>
                              </div>
                            </div>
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
