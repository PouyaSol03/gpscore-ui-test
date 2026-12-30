import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  toggles: { x: 0 },
  fields: { f0: "همه ۶۴ خودرو", f1: "۱۴۰۵/۱۰/۱", f2: "۱۴۰۵/۱۰/۷", f3: "هفته پیش" },
}

export default function Report() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="replay" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>پیمایش ناوگان</h1><p className="m">پخش مهرآوران، ۱ تا ۷ دی ۱۴۰۵</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/reports" aria-current="page">گزارش‌ها</Link>
                <Link to="/trips">سفرها و توقف‌ها</Link>
                <Link to="/replay">بازپخش مسیر</Link>
              </nav>
              <section className="c pd">
                <div className="g4">
                  <label className="fd">
                    <span>گروه</span>
                    <select value={v.f0} onChange={v.f0_s}>
                      <option value="همه ۶۴ خودرو">همه ۶۴ خودرو</option>
                      <option value="پخش تهران">پخش تهران</option>
                      <option value="انبار کرج">انبار کرج</option>
                    </select>
                  </label>
                  <label className="fd"><span>از</span><input type="text" placeholder="" value={v.f1} onChange={v.f1_s} /></label>
                  <label className="fd">
                    <span>تا</span>
                    <input type="text" placeholder="" value={v.f2} onChange={v.f2_s} />
                    <span className="m s">حداکثر ۹۲ روز</span>
                  </label>
                  <label className="fd">
                    <span>مقایسه با</span>
                    <select value={v.f3} onChange={v.f3_s}>
                      <option value="هفته پیش">هفته پیش</option>
                      <option value="ماه پیش">ماه پیش</option>
                      <option value="ندارد">ندارد</option>
                    </select>
                  </label>
                </div>
              </section>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>کیلومتر در روز</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div role="img" aria-label="پیمایش روزانه، بیشترین ۵ دی با ۵۶۲۰ کیلومتر" style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '232px' }}>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۵۱۲۰</span>
                          <div style={{ height: '164px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">۱ دی</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۵۴۸۰</span>
                          <div style={{ height: '176px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">۲ دی</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۵۳۱۰</span>
                          <div style={{ height: '170px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">۳ دی</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۴۹۸۰</span>
                          <div style={{ height: '160px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">۴ دی</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s k">۵۶۲۰</span>
                          <div style={{ height: '180px', borderRadius: '4px 4px 0 0', background: 'var(--primary)', marginTop: '4px' }} />
                          <span className="m s">۵ دی</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۲۱۱۰</span>
                          <div style={{ height: '68px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">۶ دی</span>
                        </div>
                        <div style={{ flex: 1, textAlign: 'center', minWidth: '0' }}>
                          <span className="s m">۴۹۱۲</span>
                          <div style={{ height: '157px', borderRadius: '4px 4px 0 0', background: 'var(--c-c5cde0)', marginTop: '4px' }} />
                          <span className="m s">۷ دی</span>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>به تفکیک خودرو</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '700px' }}>
                        <thead>
                          <tr>
                            <th scope="col">خودرو</th>
                            <th scope="col">مسافت</th>
                            <th scope="col">زمان حرکت</th>
                            <th scope="col">موتور روشن در توقف</th>
                            <th scope="col">روز بدون داده</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row"><Plate serial="IR77-345A12" width={130} style={{ flex: 'none' }} /></th>
                            <td>۱٬۶۴۲ کیلومتر</td>
                            <td>۳۸:۲۰</td>
                            <td>۳:۱۰</td>
                            <td>۰</td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR68-217A48" width={130} style={{ flex: 'none' }} /></th>
                            <td>۱٬۴۸۸ کیلومتر</td>
                            <td>۳۵:۰۵</td>
                            <td>۵:۴۲</td>
                            <td>۰</td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR55-862j35" width={130} style={{ flex: 'none' }} /></th>
                            <td>۹۰۲ کیلومتر</td>
                            <td>۲۴:۳۰</td>
                            <td>۲:۱۵</td>
                            <td><span className="g o">۱ روز</span></td>
                          </tr>
                          <tr>
                            <th scope="row"><Plate serial="IR33-538s19" width={130} style={{ flex: 'none' }} /></th>
                            <td>۲۱۴ کیلومتر</td>
                            <td>۶:۴۰</td>
                            <td>۰:۲۰</td>
                            <td><span className="g x">۲ روز</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 320px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>جمع بازه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>مسافت</dt>
                        <dd>۳۳٬۵۳۲ کیلومتر</dd>
                        <dt>نسبت به هفته پیش</dt>
                        <dd><bdi dir="ltr">+۴٫۲٪</bdi></dd>
                        <dt>میانگین هر خودرو</dt>
                        <dd>۵۲۴ کیلومتر</dd>
                        <dt>زمان حرکت</dt>
                        <dd>۸۱۲ ساعت</dd>
                      </dl>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>کیفیت داده</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="nt o">۳ خودرو در این بازه روز بدون ارتباط دارند. مسافت آن روزها حساب نشده است.</p>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>خروجی</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk">
                        {v.x_off && (
                          <button className="b bp" onClick={v.x_do} style={{ width: '100%', height: '44px' }}>اکسل، تاریخ شمسی</button>
                        )}
                        {v.x_on && (
                          <p className="nt v">آماده شد. گرفتن خروجی به نام شما ثبت شد.</p>
                        )}
                        <button className="b" data-mock="print">PDF</button>
                        <button className="b" data-mock="done">ذخیره این فیلتر</button>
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
