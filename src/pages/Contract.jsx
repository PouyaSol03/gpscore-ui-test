import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { ContractRecord } from '../records/SalesRecords.jsx'
import withRecord from '../records/withRecord.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { t: [3,0] },
  toggles: { x: 0 },
}

export default withRecord(Contract, ContractRecord, 'contracts')

function Contract() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="crm" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>قرارداد ۱۴۰۵-۱۱۸</h1><p className="m">ترابری سپهر، سالانه ناوگان، ۷ دی ۱۴۰۵ تا ۷ دی ۱۴۰۶</p></div>
                <div className="f wr">
                  <Link className="b" to="/contract">دریافت PDF</Link>
                  <Link className="b bp" to="/invoice">دیدن فاکتور</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/leads">قیف فروش</Link>
                <Link to="/customers">مشتریان</Link>
                <Link to="/quotes">پیش‌فاکتورها</Link>
                <Link to="/orders">سفارش‌ها</Link>
                <Link to="/contracts" aria-current="page">قراردادها</Link>
                <Link to="/campaigns">کمپین‌ها</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden' }}>
                    <div style={{ padding: '14px 20px' }}>
                      <div className="sgm" role="group">
                        <button onClick={v.t_0} aria-pressed={v.t_a0}>تعهدها</button>
                        <button onClick={v.t_1} aria-pressed={v.t_a1}>نسخه‌ها</button>
                        <button onClick={v.t_2} aria-pressed={v.t_a2}>سندها</button>
                      </div>
                    </div>
                    {v.t_w0 && (
                      <div style={{ overflowX: 'auto' }}>
                          <table className="t" style={{ minWidth: '600px' }}>
                            <thead>
                              <tr><th scope="col">بند</th><th scope="col">قرار</th><th scope="col">تا امروز</th><th scope="col">وضعیت</th></tr>
                            </thead>
                            <tbody>
                              <tr>
                                <th scope="row">پاسخ به تیکت بحرانی</th>
                                <td>۲ ساعت</td>
                                <td>بدون تیکت</td>
                                <td><span className="g v">رعایت شده</span></td>
                              </tr>
                              <tr>
                                <th scope="row">تعویض دستگاه خراب</th>
                                <td>۲ روز کاری</td>
                                <td>بدون خرابی</td>
                                <td><span className="g v">رعایت شده</span></td>
                              </tr>
                              <tr>
                                <th scope="row">نصب ۱۲ خودرو</th>
                                <td>تا ۱۰ دی</td>
                                <td>۲ خودرو آماده</td>
                                <td><span className="g o">در حال انجام</span></td>
                              </tr>
                              <tr>
                                <th scope="row">نگهداری تاریخچه</th>
                                <td>۱۲ ماه</td>
                                <td>فعال</td>
                                <td><span className="g v">رعایت شده</span></td>
                              </tr>
                              <tr>
                                <th scope="row">گارانتی دستگاه</th>
                                <td>۱۸ ماه</td>
                                <td>از روز فعال‌سازی</td>
                                <td><span className="g v">فعال</span></td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                    )}
                    {v.t_w1 && (
                      <div style={{ overflowX: 'auto' }}>
                          <table className="t" style={{ minWidth: '600px' }}>
                            <thead>
                              <tr><th scope="col">نسخه</th><th scope="col">تاریخ</th><th scope="col">تغییر</th><th scope="col">تأیید</th></tr>
                            </thead>
                            <tbody>
                              <tr><th scope="row">۲</th><td>۶ دی</td><td>اعلام لغو از ۱۵ به ۳۰ روز رسید</td><td>مجید سپهری</td></tr>
                              <tr><th scope="row">۱</th><td>۵ دی</td><td>پیش‌نویس اول</td><td>سمیرا کاظمی</td></tr>
                            </tbody>
                          </table>
                        </div>
                    )}
                    {v.t_w2 && (
                      <div style={{ overflowX: 'auto' }}>
                          <table className="t" style={{ minWidth: '600px' }}>
                            <thead><tr><th scope="col">سند</th><th scope="col">تاریخ</th><th scope="col" /></tr></thead>
                            <tbody>
                              <tr>
                                <th scope="row"><Link className="k" style={{ color: 'var(--ink)' }} to="/quote">پیش‌فاکتور ۱۴۰۵-۳۴۰۲</Link></th>
                                <td>۷ دی</td>
                                <td><span className="g v">تأیید شد</span></td>
                              </tr>
                              <tr>
                                <th scope="row"><Link className="k" style={{ color: 'var(--ink)' }} to="/invoice">فاکتور ۱۴۰۵-۲۲۶۰</Link></th>
                                <td>۷ دی</td>
                                <td><span className="g v">پرداخت شد</span></td>
                              </tr>
                              <tr><th scope="row">پیوست پردازش داده مکانی</th><td>۷ دی</td><td><span className="g v">پذیرفته</span></td></tr>
                            </tbody>
                          </table>
                        </div>
                    )}
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>اگر پیش از پایان لغو شود</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="m" style={{ marginBottom: '14px' }}>نمونه برای لغو پس از ۹۰ روز. دستگاه‌ها نزد مشتری می‌ماند.</p>
                      <div style={{ maxWidth: '420px' }}>
                        <dl className="kv">
                          <dt>مبلغ سالانه، بدون مالیات</dt>
                          <dd>۷٬۹۲۰٬۰۰۰</dd>
                          <dt>مصرف ۹۰ روز</dt>
                          <dd><bdi dir="ltr">−۱٬۹۵۲٬۸۷۷</bdi></dd>
                        </dl>
                        <div className="sb" style={{ borderTop: '1.5px solid var(--ink)', marginTop: '14px', paddingTop: '12px' }}>
                          <span className="k">برگشت به مشتری</span>
                          <span>
                            <span style={{ fontSize: '22px', fontWeight: 600 }}>۵٬۹۶۷٬۱۲۳</span>
                            {' '}
                            <span className="m s">تومان</span>
                          </span>
                        </div>
                      </div>
                      <p className="nt o" style={{ marginTop: '16px' }}>
                        پورسانت اشتراک هم به همین نسبت، ۴۳۳٬۹۷۳ تومان، منفی ثبت می‌شود.
                      </p>
                      <div className="f wr" style={{ marginTop: '14px' }}>
                        {v.x_off && (
                          <button className="b" onClick={v.x_do} style={{ color: 'var(--danger)' }}>درخواست لغو قرارداد</button>
                        )}
                        {v.x_on && (
                          <p className="nt">درخواست برای مدیر عملیات رفت. تا تأیید، قرارداد جاری می‌ماند.</p>
                        )}
                        <Link className="b" to="/settle">دیدن پورسانت</Link>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>امضاها</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>مجید سپهری</span>
                            <span className="m s" style={{ display: 'block' }}>ترابری سپهر، ۷ دی ۱۱:۴۰</span>
                          </span>
                          <span className="g v">امضا کرد</span>
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>سمیرا کاظمی</span>
                            <span className="m s" style={{ display: 'block' }}>اکسیر ارتباط، ۷ دی ۱۱:۰۵</span>
                          </span>
                          <span className="g v">امضا کرد</span>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>پایان و تمدید</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <dl className="kv">
                        <dt>پایان</dt>
                        <dd>۷ دی ۱۴۰۶</dd>
                        <dt>یادآوری</dt>
                        <dd>۳۰ روز پیش از پایان</dd>
                        <dt>مسئول پیگیری</dt>
                        <dd>آرمان ربیعی</dd>
                      </dl>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>الحاقیه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <p className="m" style={{ marginBottom: '12px' }}>
                        قرارداد امضاشده تغییر نمی‌کند. خودروی تازه با الحاقیه اضافه می‌شود.
                      </p>
                      <Link className="b" to="/new-contract" style={{ width: '100%' }}>ساخت الحاقیه</Link>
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
