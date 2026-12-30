import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-2.css?inline'

const initial = {
  tabs: { t: [4,0] },
  rows: { t: [1,1,1,2,2,2,3] },
  toggles: { n: 0 },
  fields: { f0: "" },
}

export default function Products() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="stock" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>کالا و دسته‌ها</h1><p className="m">۳۸ کالا در ۶ دسته</p></div>
                <div className="f wr">
                  <Link className="b" to="/suppliers">تأمین‌کنندگان</Link>
                  <Link className="b bp" to="/model-spec">کالای تازه</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/inventory">موجودی</Link>
                <Link to="/products" aria-current="page">کالا</Link>
                <Link to="/stock-in">خرید و رسید</Link>
                <Link to="/stock-move">انتقال</Link>
                <Link to="/ret-customer">برگشت</Link>
                <Link to="/stock-count">انبارگردانی</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <section className="c pd" style={{ flex: '0 0 260px' }}>
                  <h2 style={{ marginBottom: '8px' }}>دسته‌ها</h2>
                  <div>
                    <div className="li"><span className="x1"><span>دستگاه ردیاب</span></span>۹</div>
                    <div className="li"><span className="x1"><span>سیم‌کارت</span></span>۴</div>
                    <div className="li"><span className="x1"><span>سنسور سوخت و درب</span></span>۷</div>
                    <div className="li"><span className="x1"><span>رله و دکمه</span></span>۶</div>
                    <div className="li"><span className="x1"><span>سیم و لوازم نصب</span></span>۱۰</div>
                    <div className="li"><span className="x1"><span>قطعه تعمیر</span></span>۲</div>
                  </div>
                  {v.n_off && (
                    <button className="b" onClick={v.n_do} style={{ width: '100%', marginTop: '8px' }}>دسته تازه</button>
                  )}
                  {v.n_on && (
                    <div className="stk" style={{ marginTop: '8px' }}>
                        <label className="fd">
                          <span>نام دسته</span>
                          <input type="text" placeholder="" value={v.f0} onChange={v.f0_s} />
                        </label>
                        <button className="b bp" onClick={v.n_un}>افزودن</button>
                      </div>
                  )}
                </section>
                <div style={{ flex: 1, minWidth: '0' }}>
                  <section className="c" style={{ overflow: 'hidden' }}>
                    <div className="sb wr" style={{ padding: '14px 20px' }}>
                      <div className="sgm" role="group">
                        <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                        <button onClick={v.t_1} aria-pressed={v.t_a1}>دستگاه</button>
                        <button onClick={v.t_2} aria-pressed={v.t_a2}>لوازم</button>
                        <button onClick={v.t_3} aria-pressed={v.t_a3}>غیرفعال</button>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '860px' }}>
                        <thead>
                          <tr>
                            <th scope="col">کالا</th>
                            <th scope="col">دسته</th>
                            <th scope="col">رهگیری</th>
                            <th scope="col">قیمت فروش، تومان</th>
                            <th scope="col">موجودی</th>
                            <th scope="col">نقطه سفارش</th>
                            <th scope="col">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ display: v.t_r0 }}>
                            <th scope="row">
                              <Link className="k" style={{ color: 'var(--ink)' }} to="/model-spec">FMC130</Link>
                              <span className="m s" style={{ display: 'block' }}>Teltonika</span>
                            </th>
                            <td>ردیاب</td>
                            <td>با سریال</td>
                            <td>۳٬۲۰۰٬۰۰۰</td>
                            <td>۸۶</td>
                            <td>۶۰</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr style={{ display: v.t_r1 }}>
                            <th scope="row">
                              <Link className="k" style={{ color: 'var(--ink)' }} to="/model-spec">GT06N</Link>
                              <span className="m s" style={{ display: 'block' }}>Concox</span>
                            </th>
                            <td>ردیاب</td>
                            <td>با سریال</td>
                            <td>۱٬۸۵۰٬۰۰۰</td>
                            <td><span className="g x">۱۴</span></td>
                            <td>۶۰</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr style={{ display: v.t_r2 }}>
                            <th scope="row"><Link className="k" style={{ color: 'var(--ink)' }} to="/model-spec">A210</Link></th>
                            <td>ردیاب</td>
                            <td>با سریال</td>
                            <td>۲٬۴۰۰٬۰۰۰</td>
                            <td>۲۲</td>
                            <td>۱۵</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr style={{ display: v.t_r3 }}>
                            <th scope="row">رله قطع موتور ۲۴ ولت</th>
                            <td>رله و دکمه</td>
                            <td>تعدادی</td>
                            <td>۲۸۰٬۰۰۰</td>
                            <td>۱۴۰</td>
                            <td>۵۰</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr style={{ display: v.t_r4 }}>
                            <th scope="row">دکمه اضطراری</th>
                            <td>رله و دکمه</td>
                            <td>تعدادی</td>
                            <td>۱۹۰٬۰۰۰</td>
                            <td>۳۰۰</td>
                            <td>۸۰</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr style={{ display: v.t_r5 }}>
                            <th scope="row">سنسور سوخت خازنی</th>
                            <td>سنسور</td>
                            <td>با سریال</td>
                            <td>۲٬۹۰۰٬۰۰۰</td>
                            <td>۱۸</td>
                            <td>۱۰</td>
                            <td><span className="g v">فعال</span></td>
                          </tr>
                          <tr style={{ display: v.t_r6 }}>
                            <th scope="row">ردیاب TK103</th>
                            <td>ردیاب</td>
                            <td>با سریال</td>
                            <td>—</td>
                            <td>۳</td>
                            <td>—</td>
                            <td><span className="g ">فروش بسته شد</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
