import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarReseller from '../components/TopbarReseller.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-mk-home.css?inline'

const initial = {
  toggles: { s: 0 },
  fields: { f0: "تعویض در گارانتی", f1: "پست", f2: "" },
}

export default function RsReturn() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="stock" panel="reseller" /></div>
          <div className="col">
            <TopbarReseller />
            <main className="body">
              <header className="sb wr">
                <div><h1>برگشت و خرابی</h1><p className="m">کالای امانی یا معیوب به انبار مرکزی</p></div>
                <div className="f wr" />
              </header>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>کالا</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '600px' }}>
                        <thead>
                          <tr>
                            <th scope="col">سریال</th>
                            <th scope="col">مدل</th>
                            <th scope="col">نوع</th>
                            <th scope="col">دلیل</th>
                            <th scope="col">گارانتی</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row"><span className="id">359000001207123</span></th>
                            <td>GT06N</td>
                            <td>خریداری</td>
                            <td>روشن نمی‌شود</td>
                            <td><span className="g v">تا مهر ۱۴۰۶</span></td>
                          </tr>
                          <tr>
                            <th scope="row"><span className="id">359000001207131</span></th>
                            <td>GT06N</td>
                            <td>خریداری</td>
                            <td>آنتن ضعیف</td>
                            <td><span className="g v">تا مهر ۱۴۰۶</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div style={{ padding: '12px 20px 18px' }}>
                      <button className="b" style={{ height: '36px' }} data-mock="done">افزودن سریال</button>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>برگشت‌های قبلی</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '560px' }}>
                        <thead>
                          <tr>
                            <th scope="col">شماره</th>
                            <th scope="col">کالا</th>
                            <th scope="col">فرستاده‌شده</th>
                            <th scope="col">نتیجه</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">R-88</th>
                            <td>۲ دستگاه امانی</td>
                            <td>۱۲ آذر</td>
                            <td><span className="g v">اعتبار اصلاح شد</span></td>
                          </tr>
                          <tr>
                            <th scope="row">R-81</th>
                            <td>۱ دستگاه GT06N</td>
                            <td>۲۰ آبان</td>
                            <td><span className="g v">دستگاه تازه رسید</span></td>
                          </tr>
                          <tr>
                            <th scope="row">R-79</th>
                            <td>۴ دکمه</td>
                            <td>۳ آبان</td>
                            <td><span className="g x">رد شد، آسیب فیزیکی</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>درخواست</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd">
                          <span>می‌خواهم</span>
                          <select value={v.f0} onChange={v.f0_s}>
                            <option value="تعویض در گارانتی">تعویض در گارانتی</option>
                            <option value="برگشت و اصلاح اعتبار">برگشت و اصلاح اعتبار</option>
                          </select>
                        </label>
                        <label className="fd">
                          <span>ارسال با</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="پست">پست</option>
                            <option value="پیک شرکت">پیک شرکت</option>
                            <option value="تحویل حضوری">تحویل حضوری</option>
                          </select>
                        </label>
                        <label className="fd"><span>توضیح</span><textarea placeholder="" value={v.f2} onChange={v.f2_s} /></label>
                        {v.s_off && (
                          <button className="b bp" onClick={v.s_do} style={{ width: '100%', height: '44px' }}>ثبت برگشت</button>
                        )}
                        {v.s_on && (
                          <div className="stk">
                              <p className="nt v">R-91 ثبت شد. برچسب ارسال آماده چاپ است.</p>
                              <Link className="b" to="/rs-stock">دیدن موجودی</Link>
                            </div>
                        )}
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>اثر مالی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="m">با رسیدن کالا به انبار، موجودی و حساب شما با هم اصلاح می‌شود.</p>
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
