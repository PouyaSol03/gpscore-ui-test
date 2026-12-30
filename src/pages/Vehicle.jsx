import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import VehicleRecord from '../records/VehicleRecord.jsx'
import withRecord from '../records/withRecord.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-alerts.css?inline'

export default withRecord(Vehicle, VehicleRecord, 'vehicles')

function Vehicle() {
  return (
    <>
      <PageStyle css={css} />
      <div className="r " dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="vehicle" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <nav className="f s m" aria-label="مسیر صفحه">
                <Link to="/main">خودروها</Link>
                <Icon name="back" size={14} />
                <span>پخش مهرآوران</span>
              </nav>
              <header className="sb wr" style={{ alignItems: 'center' }}>
                <div className="f wr" style={{ gap: '20px' }}>
                  <Plate serial="IR77-345A12" width={270} style={{ flex: 'none' }} />
                  <div><h1>{"ایسوزو "}<bdi>NPR</bdi>، ۱۳۹۹</h1><p className="m">مالک: پخش مهرآوران، راننده: رضا مرادی</p></div>
                </div>
                <div className="f">
                  <Link className="b" to="/vehicle-edit">ویرایش</Link>
                  <Link className="b" to="/replay">
                    <Icon name="play" />
                    بازپخش مسیر
                  </Link>
                  <Link to="/device-swap" className="b">
                    <Icon name="swap" />
                    تعویض دستگاه
                  </Link>
                  <Link className="b bp" to="/renewals">تمدید اشتراک</Link>
                </div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/fleet-dash">نمای ناوگان</Link>
                <Link to="/vehicles" aria-current="page">خودروها</Link>
                <Link to="/service">سرویس و مدارک</Link>
                <Link to="/costs">هزینه و سوخت</Link>
                <Link to="/transfer">انتقال مالکیت</Link>
              </nav>
              <section className="c" style={{ padding: '20px 24px 24px' }}>
                <div className="sb wr" style={{ marginBottom: '12px' }}>
                  <div>
                    <h2>سرگذشت خودرو</h2>
                    <p className="m s">پلاک، دستگاه و سیم‌کارت عوض شده‌اند، تاریخچه مسیر پیوسته مانده است</p>
                  </div>
                  <Link to="/transfer" className="b">ثبت تغییر</Link>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <div style={{ minWidth: '760px', position: 'relative' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '120px minmax(0,1fr)' }}>
                      <span />
                      <div className="s m" style={{ position: 'relative', height: '28px' }}>
                        <span style={{ position: 'absolute', insetInlineStart: '0%', top: '0' }}>۱۴۰۳</span>
                        <span style={{ position: 'absolute', insetInlineStart: '33.33%', top: '0' }}>۱۴۰۴</span>
                        <span style={{ position: 'absolute', insetInlineStart: '66.67%', top: '0' }}>۱۴۰۵</span>
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '120px minmax(0,1fr)', borderTop: '1px solid var(--line-soft)' }}>
                      <div className="f" style={{ height: '48px', color: 'var(--c-3b4366)' }}>
                        <Icon name="map" />
                        مسیر
                      </div>
                      <div style={{ position: 'relative' }}>
                        <div style={{ position: 'absolute', top: '8px', height: '32px', insetInlineStart: 'calc(0.00% + 1px)', width: 'calc(91.67% - 3px)', borderRadius: '6px', background: 'var(--primary)', color: '#FFF', padding: '0 10px', display: 'flex', alignItems: 'center', fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                          ۱۸۴٬۲۱۰ کیلومتر ثبت‌شده، بدون شکاف در تعویض‌ها
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '120px minmax(0,1fr)', borderTop: '1px solid var(--line-soft)' }}>
                      <div className="f" style={{ height: '48px', color: 'var(--c-3b4366)' }}>
                        <Icon name="truck" />
                        پلاک
                      </div>
                      <div style={{ position: 'relative' }}>
                        <div style={{ position: 'absolute', top: '8px', height: '32px', insetInlineStart: 'calc(0.00% + 1px)', width: 'calc(38.89% - 3px)', borderRadius: '6px', background: 'var(--c-dde2ee)', color: 'var(--ink)', padding: '0 10px', display: 'flex', alignItems: 'center', fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                          ۲۳ ع ۶۱۸ ایران ۱۱
                        </div>
                        <div style={{ position: 'absolute', top: '8px', height: '32px', insetInlineStart: 'calc(38.89% + 1px)', width: 'calc(52.78% - 3px)', borderRadius: '6px', background: 'var(--surface)', color: 'var(--ink)', border: '1.5px solid var(--ink)', padding: '0 10px', display: 'flex', alignItems: 'center', fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                          ۱۲ ع ۳۴۵ ایران ۷۷
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '120px minmax(0,1fr)', borderTop: '1px solid var(--line-soft)' }}>
                      <div className="f" style={{ height: '48px', color: 'var(--c-3b4366)' }}>
                        <Icon name="device" />
                        دستگاه
                      </div>
                      <div style={{ position: 'relative' }}>
                        <div style={{ position: 'absolute', top: '8px', height: '32px', insetInlineStart: 'calc(0.00% + 1px)', width: 'calc(52.78% - 3px)', borderRadius: '6px', background: 'var(--c-dde2ee)', color: 'var(--ink)', padding: '0 10px', display: 'flex', alignItems: 'center', fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                          GT06N، خرابی آنتن
                        </div>
                        <div style={{ position: 'absolute', top: '8px', height: '32px', insetInlineStart: 'calc(52.78% + 1px)', width: 'calc(38.89% - 3px)', borderRadius: '6px', background: 'var(--surface)', color: 'var(--ink)', border: '1.5px solid var(--ink)', padding: '0 10px', display: 'flex', alignItems: 'center', fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                          FMC130، نصب ۵ آبان ۱۴۰۴
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '120px minmax(0,1fr)', borderTop: '1px solid var(--line-soft)' }}>
                      <div className="f" style={{ height: '48px', color: 'var(--c-3b4366)' }}>
                        <Icon name="sim" />
                        سیم‌کارت
                      </div>
                      <div style={{ position: 'relative' }}>
                        <div style={{ position: 'absolute', top: '8px', height: '32px', insetInlineStart: 'calc(0.00% + 1px)', width: 'calc(25.00% - 3px)', borderRadius: '6px', background: 'var(--c-dde2ee)', color: 'var(--ink)', padding: '0 10px', display: 'flex', alignItems: 'center', fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                          همراه اول
                        </div>
                        <div style={{ position: 'absolute', top: '8px', height: '32px', insetInlineStart: 'calc(25.00% + 1px)', width: 'calc(66.67% - 3px)', borderRadius: '6px', background: 'var(--surface)', color: 'var(--ink)', border: '1.5px solid var(--ink)', padding: '0 10px', display: 'flex', alignItems: 'center', fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                          ایرانسل، بسته ۱۲ ماهه
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '120px minmax(0,1fr)', borderTop: '1px solid var(--line-soft)' }}>
                      <div className="f" style={{ height: '48px', color: 'var(--c-3b4366)' }}>
                        <Icon name="refresh" />
                        اشتراک
                      </div>
                      <div style={{ position: 'relative' }}>
                        <div style={{ position: 'absolute', top: '8px', height: '32px', insetInlineStart: 'calc(0.00% + 1px)', width: 'calc(33.33% - 3px)', borderRadius: '6px', background: 'var(--c-dde2ee)', color: 'var(--ink)', padding: '0 10px', display: 'flex', alignItems: 'center', fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                          سالانه
                        </div>
                        <div style={{ position: 'absolute', top: '8px', height: '32px', insetInlineStart: 'calc(33.33% + 1px)', width: 'calc(33.33% - 3px)', borderRadius: '6px', background: 'var(--c-dde2ee)', color: 'var(--ink)', padding: '0 10px', display: 'flex', alignItems: 'center', fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                          سالانه
                        </div>
                        <div style={{ position: 'absolute', top: '8px', height: '32px', insetInlineStart: 'calc(66.67% + 1px)', width: 'calc(25.00% - 3px)', borderRadius: '6px', background: 'var(--surface)', color: 'var(--ink)', border: '1.5px solid var(--ink)', padding: '0 10px', display: 'flex', alignItems: 'center', fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                          سالانه
                        </div>
                        <div style={{ position: 'absolute', top: '8px', height: '32px', insetInlineStart: 'calc(91.67% + 1px)', width: 'calc(8.33% - 3px)', borderRadius: '6px', background: 'var(--surface)', border: '1.5px dashed var(--c-a7afc6)', color: 'var(--muted)', padding: '0 10px', display: 'flex', alignItems: 'center', fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                          ۸۴ روز
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '120px minmax(0,1fr)', borderTop: '1px solid var(--line-soft)' }}>
                      <div className="f" style={{ height: '48px', color: 'var(--c-3b4366)' }}>
                        <Icon name="lock" />
                        گارانتی
                      </div>
                      <div style={{ position: 'relative' }}>
                        <div style={{ position: 'absolute', top: '8px', height: '32px', insetInlineStart: 'calc(0.00% + 1px)', width: 'calc(50.00% - 3px)', borderRadius: '6px', background: 'var(--c-dde2ee)', color: 'var(--ink)', padding: '0 10px', display: 'flex', alignItems: 'center', fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                          دستگاه اول
                        </div>
                        <div style={{ position: 'absolute', top: '8px', height: '32px', insetInlineStart: 'calc(52.78% + 1px)', width: 'calc(38.89% - 3px)', borderRadius: '6px', background: 'var(--surface)', color: 'var(--ink)', border: '1.5px solid var(--ink)', padding: '0 10px', display: 'flex', alignItems: 'center', fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                          دستگاه دوم
                        </div>
                        <div style={{ position: 'absolute', top: '8px', height: '32px', insetInlineStart: 'calc(91.67% + 1px)', width: 'calc(8.33% - 3px)', borderRadius: '6px', background: 'var(--surface)', border: '1.5px dashed var(--c-a7afc6)', color: 'var(--muted)', padding: '0 10px', display: 'flex', alignItems: 'center', fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                          آبان ۱۴۰۶
                        </div>
                      </div>
                    </div>
                    <div aria-hidden="true" style={{ position: 'absolute', top: '0', bottom: '0', insetInlineStart: 'calc(120px + (100% - 120px) * .9167)', width: '0', borderInlineStart: '1.5px solid var(--ink)' }} />
                    <span className="s k" style={{ position: 'absolute', top: '0', insetInlineStart: 'calc(120px + (100% - 120px) * .9167 + 8px)' }}>
                      امروز
                    </span>
                  </div>
                </div>
              </section>
              <div className="wr" style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
                <section className="c" style={{ flex: '999 1 600px', minWidth: '0', padding: '16px 0 4px', overflowX: 'auto' }}>
                  <h2 style={{ padding: '0 20px 8px' }}>داده‌های دستگاه</h2>
                  <table className="t" style={{ minWidth: '560px', whiteSpace: 'nowrap' }}>
                    <thead>
                      <tr>
                        <th scope="col" style={{ width: '19%' }}>داده</th>
                        <th scope="col" style={{ width: '25%' }}>منبع</th>
                        <th scope="col" style={{ width: '18%' }}>آخرین مقدار</th>
                        <th scope="col" style={{ width: '19%' }}>آخرین پیام</th>
                        <th scope="col" style={{ width: '19%' }}>وضعیت</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">سوییچ</th>
                        <td className="m">ورودی دیجیتال ۱</td>
                        <td className="k">روشن</td>
                        <td className="m">۸ ثانیه پیش</td>
                        <td><span className="g v">سالم</span></td>
                      </tr>
                      <tr>
                        <th scope="row">برق خودرو</th>
                        <td className="m">برق اصلی</td>
                        <td className="k">۲۴٫۸ ولت</td>
                        <td className="m">۸ ثانیه پیش</td>
                        <td><span className="g v">سالم</span></td>
                      </tr>
                      <tr>
                        <th scope="row">باتری داخلی</th>
                        <td className="m">دستگاه</td>
                        <td className="k">۳٫۶ ولت</td>
                        <td className="m">۸ ثانیه پیش</td>
                        <td><span className="g o">ضعیف</span></td>
                      </tr>
                      <tr>
                        <th scope="row">موقعیت</th>
                        <td className="m">آنتن GPS</td>
                        <td className="k">۱۱ ماهواره</td>
                        <td className="m">۸ ثانیه پیش</td>
                        <td><span className="g v">سالم</span></td>
                      </tr>
                      <tr>
                        <th scope="row">شبکه</th>
                        <td className="m">سیم‌کارت ایرانسل</td>
                        <td className="k">سیگنال خوب</td>
                        <td className="m">۸ ثانیه پیش</td>
                        <td><span className="g v">سالم</span></td>
                      </tr>
                    </tbody>
                  </table>
                </section>
                <section className="c" style={{ flex: '1 1 220px', padding: '16px 20px' }}>
                  <h2 style={{ marginBottom: '8px' }}>دستگاه نصب‌شده</h2>
                  <div style={{ display: 'grid', gap: '10px', paddingTop: '4px' }}>
                    <div><div className="m s">مدل</div><div>Teltonika FMC130</div></div>
                    <div><div className="m s">IMEI</div><div><span className="id">352093081429175</span></div></div>
                    <div><div className="m s">میان‌افزار</div><div><span className="id">03.27.14</span></div></div>
                    <div>
                      <div className="m s">محل نصب</div>
                      <div>
                        <span className="f">
                          <Icon name="lock" size={16} />
                          محدود به نصاب
                        </span>
                      </div>
                    </div>
                  </div>
                </section>
                <section className="c" style={{ flex: '1 1 236px', padding: '16px 20px' }}>
                  <h2 style={{ marginBottom: '8px' }}>مدارک و سرویس</h2>
                  <ul style={{ listStyle: 'none' }}>
                    <li className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <span>بیمه شخص ثالث<span className="m s" style={{ display: 'block' }}>۲۱ دی ۱۴۰۵</span></span>
                      <span className="g o">۱۵ روز</span>
                    </li>
                    <li className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <span>معاینه فنی<span className="m s" style={{ display: 'block' }}>۳ اسفند ۱۴۰۵</span></span>
                      <span className="g ">۵۷ روز</span>
                    </li>
                    <li className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                      <span>تعویض روغن<span className="m s" style={{ display: 'block' }}>هر ۱۰٬۰۰۰ کیلومتر</span></span>
                      <span className="g x">۴۲۰ گذشته</span>
                    </li>
                  </ul>
                </section>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
