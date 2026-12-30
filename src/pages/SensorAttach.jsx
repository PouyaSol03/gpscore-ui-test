import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  toggles: { t: 0, s: 0 },
  fields: { f0: "وزن بار", f1: "آنالوگ ۲", f2: "WG-00318" },
}

export default function SensorAttach() {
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
                <div><h1>نصب سنسور</h1><p className="m">ایسوزو NPR، دستگاه 5100214</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/sims">سیم‌کارت‌ها</Link>
                <Link to="/device-import">ورود گروهی دستگاه</Link>
                <Link to="/device-swap">تعویض دستگاه</Link>
                <Link to="/sensors" aria-current="page">انواع سنسور</Link>
                <Link to="/sensor-calib">کالیبراسیون</Link>
                <Link to="/model-profile">پیکربندی مدل</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>سنسورهای این خودرو</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '620px' }}>
                        <thead>
                          <tr>
                            <th scope="col">سنسور</th>
                            <th scope="col">ورودی دستگاه</th>
                            <th scope="col">سریال</th>
                            <th scope="col">آخرین مقدار</th>
                            <th scope="col">کالیبراسیون</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row"><Link className="k" style={{ color: 'var(--ink)' }} to="/sensor-chart">سطح سوخت</Link></th>
                            <td>آنالوگ ۱</td>
                            <td><span className="id">FS-20418</span></td>
                            <td>۱۶۸ لیتر</td>
                            <td><span className="g v">۳ آبان</span></td>
                          </tr>
                          <tr>
                            <th scope="row">سوییچ</th>
                            <td>دیجیتال ۱</td>
                            <td>—</td>
                            <td>روشن</td>
                            <td><span className="g ">لازم نیست</span></td>
                          </tr>
                          <tr>
                            <th scope="row">درب بار</th>
                            <td>دیجیتال ۳</td>
                            <td><span className="id">DR-0931</span></td>
                            <td>بسته</td>
                            <td><span className="g ">لازم نیست</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>سنسور تازه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="g3">
                        <label className="fd">
                          <span>نوع</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="وزن بار">وزن بار</option>
                            <option value="سطح سوخت">سطح سوخت</option>
                            <option value="درب">درب</option>
                            <option value="دور موتور">دور موتور</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>ورودی آزاد</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="آنالوگ ۲">آنالوگ ۲</option>
                            <option value="دیجیتال ۲">دیجیتال ۲</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>سریال</span>
                          <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f2} onChange={v.f2_s} />
                        </label>
                      </div>
                      <div style={{ marginTop: '16px' }}>
                        {v.t_off && (
                          <div className="sb wr">
                              <p className="m">پیش از ثبت، مقدار خام را بخوانید.</p>
                              <button className="b" onClick={v.t_do}>خواندن مقدار خام</button>
                            </div>
                        )}
                        {v.t_on && (
                          <p className="nt v">۱٫۸۴ ولت، پایدار در ۵ نمونه. سنسور درست وصل شده است.</p>
                        )}
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>خودرو</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <Plate serial="IR77-345A12" width={190} style={{ flex: 'none' }} />
                      <div style={{ height: '14px' }} />
                      <dl className="kv"><dt>ورودی آزاد</dt><dd>۲ از ۵</dd><dt>مدل</dt><dd>A210</dd><dt>نصاب</dt><dd>مهسا نوری</dd></dl>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px 18px' }}>
                      {v.s_off && (
                        <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ثبت سنسور</button>
                      )}
                      {v.s_on && (
                        <div className="stk">
                            <p className="nt v">ثبت شد. سنسور وزن پیش از استفاده کالیبراسیون می‌خواهد.</p>
                            <Link className="b" to="/sensor-calib">کالیبراسیون</Link>
                          </div>
                      )}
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
