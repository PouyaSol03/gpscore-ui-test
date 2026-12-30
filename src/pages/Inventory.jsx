import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-alerts.css?inline'

export default function Inventory() {
  return (
    <>
      <PageStyle css={css} />
      <div className="r " dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="stock" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>انبار</h1><p className="m">ردیاب با شماره سریال، لوازم جانبی با تعداد</p></div>
                <div className="f">
                  <Link to="/stock-count" className="b">انبارگردانی</Link>
                  <Link to="/stock-move" className="b">انتقال</Link>
                  <Link to="/stock-in" className="b bp">
                    <Icon name="plus" />
                    رسید خرید
                  </Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/inventory" aria-current="page">موجودی</Link>
                <Link to="/products">کالا</Link>
                <Link to="/stock-in">خرید و رسید</Link>
                <Link to="/stock-move">انتقال</Link>
                <Link to="/ret-customer">برگشت</Link>
                <Link to="/stock-count">انبارگردانی</Link>
              </nav>
              <section className="c wr" aria-label="دستگاه‌ها کجا هستند" style={{ display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: '1 1 130px', padding: '16px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <div className="f m">
                    <Icon name="package" />
                    انبار مرکزی
                  </div>
                  <div style={{ fontSize: '26px', fontWeight: 600, lineHeight: '1.6' }}>۴۱۲</div>
                  <div className="m s">۶۰ عدد رزرو شده</div>
                </div>
                <div style={{ flex: '1 1 130px', padding: '16px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <div className="f m">
                    <Icon name="package" />
                    شعبه‌ها
                  </div>
                  <div style={{ fontSize: '26px', fontWeight: 600, lineHeight: '1.6' }}>۱۳۸</div>
                  <div className="m s">۳ شعبه</div>
                </div>
                <div style={{ flex: '1 1 130px', padding: '16px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <div className="f m">
                    <Icon name="store" />
                    نزد نمایندگان
                  </div>
                  <div style={{ fontSize: '26px', fontWeight: 600, lineHeight: '1.6' }}>۲۸۶</div>
                  <div className="m s">۱۹۰ امانی، ۹۶ خریداری‌شده</div>
                </div>
                <div style={{ flex: '1 1 130px', padding: '16px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <div className="f m">
                    <Icon name="wrench" />
                    نزد نصابان
                  </div>
                  <div style={{ fontSize: '26px', fontWeight: 600, lineHeight: '1.6' }}>۴۷</div>
                  <div className="m s">۸ نصاب</div>
                </div>
                <div style={{ flex: '1 1 130px', padding: '16px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <div className="f m">
                    <Icon name="truck" />
                    نصب‌شده
                  </div>
                  <div style={{ fontSize: '26px', fontWeight: 600, lineHeight: '1.6' }}>۳٬۹۴۲</div>
                  <div className="m s">فعال روی خودرو</div>
                </div>
                <div style={{ flex: '1 1 130px', padding: '16px 20px', borderInlineStart: '1px solid var(--line)' }}>
                  <div className="f m">
                    <Icon name="close" />
                    معیوب و مرجوعی
                  </div>
                  <div style={{ fontSize: '26px', fontWeight: 600, lineHeight: '1.6' }}>۳۰</div>
                  <div className="m s">۱۱ مورد بررسی نشده</div>
                </div>
              </section>
              <div className="wr" style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
                <section className="c" style={{ flex: '999 1 520px', minWidth: '0', overflowX: 'auto' }}>
                  <div className="sb wr" style={{ padding: '16px 20px' }}>
                    <label className="f" style={{ height: '40px', border: '1px solid var(--border-strong)', borderRadius: '10px', padding: '0 12px', width: '300px', color: 'var(--muted)' }}>
                      <Icon name="search" />
                      <input aria-label="جست‌وجوی سریال" placeholder="IMEI، سریال یا پلاک" style={{ border: '0', outline: '0', background: 'none', flex: 1, minWidth: '0' }} />
                    </label>
                    <div className="f">
                      <button className="b" data-mock="menu">همه انبارها</button>
                      <button className="b" data-mock="menu">همه مدل‌ها</button>
                    </div>
                  </div>
                  <table className="t" style={{ minWidth: '600px' }}>
                    <thead>
                      <tr>
                        <th scope="col" style={{ width: '28%' }}>IMEI</th>
                        <th scope="col" style={{ width: '16%' }}>مدل</th>
                        <th scope="col" style={{ width: '30%' }}>محل</th>
                        <th scope="col" style={{ width: '26%' }}>وضعیت</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row"><span className="id">352093081431502</span></th>
                        <td>FMC130</td>
                        <td>انبار مرکزی<span className="m s" style={{ display: 'block' }}>قفسه B4</span></td>
                        <td><span className="g ">موجود آزاد</span></td>
                      </tr>
                      <tr>
                        <th scope="row"><span className="id">352093081429308</span></th>
                        <td>FMC130</td>
                        <td>نمایندگی اصفهان<span className="m s" style={{ display: 'block' }}>امانی</span></td>
                        <td><span className="g o">امانی</span></td>
                      </tr>
                      <tr>
                        <th scope="row"><span className="id">352093081428847</span></th>
                        <td>FMC130</td>
                        <td>نزد نصاب<span className="m s" style={{ display: 'block' }}>امید حیدری</span></td>
                        <td><span className="g u">رزرو نصب ۱۶:۳۰</span></td>
                      </tr>
                      <tr>
                        <th scope="row"><span className="id">868120246713052</span></th>
                        <td>GT06N</td>
                        <td>نصب‌شده<span className="m s" style={{ display: 'block' }}>۴۸ ع ۲۱۷ ایران ۶۸</span></td>
                        <td><span className="g v">فعال</span></td>
                      </tr>
                      <tr>
                        <th scope="row"><span className="id">868120246713649</span></th>
                        <td>GT06N</td>
                        <td>قرنطینه<span className="m s" style={{ display: 'block' }}>آنتن معیوب</span></td>
                        <td><span className="g x">در تعمیر</span></td>
                      </tr>
                      <tr>
                        <th scope="row"><span className="id">352093081430116</span></th>
                        <td>FMC130</td>
                        <td>انبار شعبه غرب<span className="m s" style={{ display: 'block' }}>قفسه A1</span></td>
                        <td><span className="g u">فروخته، تحویل نشده</span></td>
                      </tr>
                      <tr>
                        <th scope="row"><span className="id">868120246712880</span></th>
                        <td>GT06N</td>
                        <td>مرجوعی مشتری<span className="m s" style={{ display: 'block' }}>در انتظار بررسی</span></td>
                        <td><span className="g o">مرجوعی</span></td>
                      </tr>
                    </tbody>
                  </table>
                </section>
                <div style={{ flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <section className="c" style={{ padding: '20px 20px 4px' }}>
                    <h2>گردش یک دستگاه</h2>
                    <p className="m s" style={{ marginBottom: '16px' }}><span className="id">868120246713052</span></p>
                    <ol style={{ listStyle: 'none' }}>
                      <li style={{ display: 'grid', gridTemplateColumns: '16px minmax(0,1fr)', gap: '12px' }}>
                        <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <span style={{ width: '12px', height: '12px', borderRadius: '6px', marginTop: '6px', flex: 'none', background: 'var(--primary)' }} />
                          <span style={{ flex: 1, width: '2px', background: 'var(--c-dde2ee)' }} />
                        </span>
                        <span style={{ paddingBottom: '16px' }}>
                          <span className="sb"><span className="k">نصب و فعال شد</span><span className="m s">۱۸ آبان</span></span>
                          <span className="m s">۴۸ ع ۲۱۷ ایران ۶۸، تحویل با تأیید مشتری</span>
                        </span>
                      </li>
                      <li style={{ display: 'grid', gridTemplateColumns: '16px minmax(0,1fr)', gap: '12px' }}>
                        <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <span style={{ width: '12px', height: '12px', borderRadius: '6px', marginTop: '6px', flex: 'none', border: '2px solid var(--faint)' }} />
                          <span style={{ flex: 1, width: '2px', background: 'var(--c-dde2ee)' }} />
                        </span>
                        <span style={{ paddingBottom: '16px' }}>
                          <span className="sb"><span className="k">تحویل به نصاب</span><span className="m s">۱۷ آبان</span></span>
                          <span className="m s">امید حیدری، حواله ۲۲۰۸</span>
                        </span>
                      </li>
                      <li style={{ display: 'grid', gridTemplateColumns: '16px minmax(0,1fr)', gap: '12px' }}>
                        <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <span style={{ width: '12px', height: '12px', borderRadius: '6px', marginTop: '6px', flex: 'none', border: '2px solid var(--faint)' }} />
                          <span style={{ flex: 1, width: '2px', background: 'var(--c-dde2ee)' }} />
                        </span>
                        <span style={{ paddingBottom: '16px' }}>
                          <span className="sb"><span className="k">فروش به پخش مهرآوران</span><span className="m s">۱۵ آبان</span></span>
                          <span className="m s">مالکیت منتقل شد، کالا در انبار ماند</span>
                        </span>
                      </li>
                      <li style={{ display: 'grid', gridTemplateColumns: '16px minmax(0,1fr)', gap: '12px' }}>
                        <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <span style={{ width: '12px', height: '12px', borderRadius: '6px', marginTop: '6px', flex: 'none', border: '2px solid var(--faint)' }} />
                          <span style={{ flex: 1, width: '2px', background: 'transparent' }} />
                        </span>
                        <span style={{ paddingBottom: '16px' }}>
                          <span className="sb"><span className="k">ورود به انبار مرکزی</span><span className="m s">۲ مهر</span></span>
                          <span className="m s">رسید خرید ۱۱۴۷</span>
                        </span>
                      </li>
                    </ol>
                  </section>
                  <section className="c" style={{ padding: '20px 20px 8px' }}>
                    <h2 style={{ marginBottom: '8px' }}>زیر نقطه سفارش</h2>
                    <ul style={{ listStyle: 'none' }}>
                      <li style={{ padding: '12px 0', borderTop: '1px solid var(--line-soft)' }}>
                        <div className="sb">
                          <span>دکمه اضطراری</span>
                          <span><span className="k">۶</span>{' '}<span className="m s">از ۲۰</span></span>
                        </div>
                        <div style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '8px' }}>
                          <div style={{ width: '30%', height: '6px', borderRadius: '3px', background: 'var(--amber)' }} />
                        </div>
                      </li>
                      <li style={{ padding: '12px 0', borderTop: '1px solid var(--line-soft)' }}>
                        <div className="sb">
                          <span>رله قطع‌کن ۲۴ ولت</span>
                          <span><span className="k">۱۴</span>{' '}<span className="m s">از ۴۰</span></span>
                        </div>
                        <div style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginTop: '8px' }}>
                          <div style={{ width: '35%', height: '6px', borderRadius: '3px', background: 'var(--amber)' }} />
                        </div>
                      </li>
                    </ul>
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
