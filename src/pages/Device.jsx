import { Link, Navigate, useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarLive from '../components/TopbarLive.jsx'
import useFrameState from '../lib/useFrameState.js'
import DeviceRecord from '../records/DeviceRecord.jsx'
import { digits } from '../mock/format.js'
import { useData } from '../mock/store.js'
import { Live, SpeedChart, VehicleMap } from '../map/parts.jsx'
import { useMapData } from '../map/live.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-commands.css?inline'

const initial = {
  tabs: { t: [5,0] },
}

/** The artboard page for its sample tracker, the live view for any other one. */
export default function DevicePage() {
  const id = useSearchParams()[0].get('id')
  const { devices } = useData()
  const { fleet } = useMapData()
  if (!id || id === '5100214') return <Device />
  const record = devices.find((d) => d.id === id) ?? fleet.find((d) => d.id === id)
  if (record) return <DeviceRecord key={id} record={record} />
  return fleet.length ? <Navigate to="/devices" replace /> : null
}

function Device() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="devices" panel="live" /></div>
          <div className="col">
            <TopbarLive />
            <main className="body">
              <header className="sb wr">
                <div>
                  <nav className="f s m" aria-label="مسیر صفحه" style={{ gap: '6px' }}>
                    <Link to="/devices">دستگاه‌ها</Link>
                    <span aria-hidden="true">/</span>
                    <span>راه‌داری شمال</span>
                  </nav>
                  <h1>5100214</h1>
                </div>
                <div className="f wr">
                  <Plate serial="IR77-345A12" width={156} style={{ flex: 'none' }} />
                  <span className="g v">
                    <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true" style={{ flex: 'none' }}>
                      <circle cx="8" cy="8" r="5.500" fill="var(--success)" />
                    </svg>
                    آنلاین
                  </span>
                  <span style={{ width: '12px' }} />
                  <Link className="b" to="/vehicle-edit">
                    <Icon name="edit" />
                    ویرایش
                  </Link>
                  <Link className="b" to="/commands">
                    <Icon name="command" />
                    فرمان
                  </Link>
                  <Link className="b bp" to="/replay">
                    <Icon name="play" />
                    بازپخش مسیر
                  </Link>
                </div>
              </header>
              <div className="f">
                <div className="sgm" role="group">
                  <button onClick={v.t_0} aria-pressed={v.t_a0}>خلاصه</button>
                  <button onClick={v.t_1} aria-pressed={v.t_a1}>اتصال‌ها</button>
                  <button onClick={v.t_2} aria-pressed={v.t_a2}>فرمان‌ها</button>
                  <button onClick={v.t_3} aria-pressed={v.t_a3}>هشدارها</button>
                  <button onClick={v.t_4} aria-pressed={v.t_a4}>سابقه</button>
                </div>
              </div>
              {v.t_w0 && (
                <div className="wr gp" style={{ display: 'flex', alignItems: 'stretch' }}>
                    <div className="stk" style={{ flex: '1.7 1 560px' }}>
                      <section className="map" style={{ height: '440px' }}>
                        <VehicleMap id="5100214" trail />
                        <div className="s" style={{ position: 'absolute', top: '12px', right: '12px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '8px 14px' }}>
                          <Live id="5100214">{(d) => <><span className="k">{d.place}</span>{' '}<span className="m">همین الان</span></>}</Live>
                        </div>
                      </section>
                      <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                        <div className="sb ch">
                          <h2>سرعت امروز</h2>
                          <Link className="b" to="/device-data" style={{ height: '36px' }}>همه داده‌ها</Link>
                        </div>
                        <div style={{ padding: '4px 20px 18px' }}>
                          <SpeedChart id="5100214" />
                        </div>
                      </section>
                    </div>
                    <div className="stk" style={{ flex: '1 1 320px' }}>
                      <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                        <div className="sb ch"><h2>وضعیت سخت‌افزار</h2></div>
                        <div style={{ padding: '4px 20px 18px' }}>
                          <dl className="fx" style={{ gridTemplateColumns: '1fr 1fr', margin: '0 -16px' }}>
                            <div><dt>سرعت</dt><dd><Live id="5100214">{(d) => `${digits(d.speed)} km/h`}</Live></dd></div>
                            <div><dt>سوییچ</dt><dd><Live id="5100214">{(d) => (d.speed ? 'روشن' : 'خاموش')}</Live></dd></div>
                            <div><dt>باتری داخلی</dt><dd>۱۰۰٪</dd></div>
                            <div><dt>شارژ</dt><dd>در حال شارژ</dd></div>
                            <div><dt>GSM</dt><dd>۴ از ۴</dd></div>
                            <div><dt>ماهواره</dt><dd><Live id="5100214">{(d, more) => digits(more?.satellites ?? '—')}</Live></dd></div>
                            <div><dt>رله</dt><dd>وصل</dd></div>
                            <div><dt>دزدگیر</dt><dd>غیرفعال</dd></div>
                          </dl>
                        </div>
                      </section>
                      <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                        <div className="sb ch">
                          <h2>دستگاه و خودرو</h2>
                          <Link className="b" to="/device-conn" style={{ height: '36px' }}>تنظیمات اتصال</Link>
                        </div>
                        <div style={{ padding: '4px 20px 18px' }}>
                          <dl className="kv">
                            <dt>پلاک</dt>
                            <dd><Plate serial="IR77-345A12" width={130} style={{ flex: 'none' }} /></dd>
                            <dt>مدل</dt>
                            <dd>A210</dd>
                            <dt>پروتکل</dt>
                            <dd><bdi dir="ltr">gt06</bdi></dd>
                            <dt>سیم‌کارت</dt>
                            <dd>
                              <Link className="k" style={{ color: 'var(--ink)' }} to="/sim-detail"><bdi dir="ltr">۰۹۳۵···۱۱۸۰</bdi></Link>
                            </dd>
                            <dt>پروژه</dt>
                            <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/projects">راه‌داری شمال</Link></dd>
                            <dt>گروه</dt>
                            <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/groups">ماشین‌آلات</Link></dd>
                            <dt>مختصات</dt>
                            <dd><span className="id"><Live id="5100214">{(d) => `${d.lat.toFixed(4)}, ${d.lng.toFixed(4)}`}</Live></span></dd>
                            <dt>پذیرش داده</dt>
                            <dd><span className="g v">فعال</span></dd>
                          </dl>
                        </div>
                      </section>
                    </div>
                  </div>
              )}
              {v.t_w1 && (
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch">
                      <h2>۲۴ ساعت گذشته</h2>
                      <Link className="b" to="/health" style={{ height: '36px' }}>سلامت همه دستگاه‌ها</Link>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '640px' }}>
                        <thead>
                          <tr>
                            <th scope="col">شروع</th>
                            <th scope="col">پایان</th>
                            <th scope="col">مدت</th>
                            <th scope="col">علت قطع</th>
                            <th scope="col">پیام</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">امروز ۰۹:۱۲</th>
                            <td>اکنون</td>
                            <td>۶ ساعت و ۲۶ دقیقه</td>
                            <td><span className="g v">متصل</span></td>
                            <td>۲٬۳۱۸</td>
                          </tr>
                          <tr><th scope="row">امروز ۰۹:۱۱</th><td>۰۹:۱۲</td><td>۳۸ ثانیه</td><td>نشست تازه جایگزین شد</td><td>۴</td></tr>
                          <tr>
                            <th scope="row">دیروز ۱۸:۴۰</th>
                            <td>امروز ۰۹:۱۱</td>
                            <td>۱۴ ساعت و ۳۱ دقیقه</td>
                            <td>نشست تازه جایگزین شد</td>
                            <td>۳٬۹۰۲</td>
                          </tr>
                          <tr>
                            <th scope="row">دیروز ۱۸:۲۲</th>
                            <td>۱۸:۴۰</td>
                            <td>۱۸ دقیقه</td>
                            <td><span className="g x">خطای سوکت</span></td>
                            <td>۹۶</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
              )}
              {v.t_w2 && (
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch">
                      <h2>آخرین فرمان‌ها</h2>
                      <Link className="b" to="/commands" style={{ height: '36px' }}>فرمان تازه</Link>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '640px' }}>
                        <thead>
                          <tr>
                            <th scope="col">دستور</th>
                            <th scope="col">دلیل</th>
                            <th scope="col">فرستنده</th>
                            <th scope="col">زمان</th>
                            <th scope="col">نتیجه</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td><span className="id">RELAY,0#</span></td>
                            <td>برگشت رله پس از سرویس</td>
                            <td>سمیرا کاظمی</td>
                            <td>۱۵:۲۰:۱۱</td>
                            <td><span className="g v">اجرا شد</span></td>
                          </tr>
                          <tr>
                            <td><span className="id">STATUS#</span></td>
                            <td>بررسی وضعیت</td>
                            <td>سمیرا کاظمی</td>
                            <td>۱۲:۰۴:۴۰</td>
                            <td><span className="g v">اجرا شد</span></td>
                          </tr>
                          <tr>
                            <td><span className="id">TIMER,30#</span></td>
                            <td>فاصله ارسال ۳۰ ثانیه</td>
                            <td>نازنین راد</td>
                            <td>۵ دی ۱۰:۱۵</td>
                            <td><span className="g x">ناموفق</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
              )}
              {v.t_w3 && (
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>هشدارهای این دستگاه</h2></div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '600px' }}>
                        <thead>
                          <tr><th scope="col">رویداد</th><th scope="col">زمان</th><th scope="col">مقدار</th><th scope="col">وضعیت</th></tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row"><Link className="k" style={{ color: 'var(--ink)' }} to="/events">سرعت غیرمجاز</Link></th>
                            <td>۱۵:۳۸:۴۶</td>
                            <td>۹۶ در محدوده ۹۰</td>
                            <td><span className="g o">رسیدگی‌نشده</span></td>
                          </tr>
                          <tr>
                            <th scope="row">لرزش</th>
                            <td>۵ دی ۲۲:۱۰</td>
                            <td>سوییچ خاموش</td>
                            <td><span className="g v">رسیدگی شد</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
              )}
              {v.t_w4 && (
                <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>سابقه دستگاه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div>
                        <div className="li">
                          <span className="x1">
                            <span>روی خودرو نصب شد</span>
                            <span className="m s" style={{ display: 'block' }}>مهسا نوری، انبار ستاری</span>
                          </span>
                          ۵ آبان ۱۴۰۴
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>سیم‌کارت عوض شد</span>
                            <span className="m s" style={{ display: 'block' }}>
                              {"از "}
                              <bdi dir="ltr">۰۹۱۲···۷۷۴۵</bdi>
                              {" به "}
                              <bdi dir="ltr">۰۹۳۵···۱۱۸۰</bdi>
                            </span>
                          </span>
                          ۵ آبان ۱۴۰۴
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>پروژه تغییر کرد</span>
                            <span className="m s" style={{ display: 'block' }}>از پخش مرکزی به راه‌داری شمال</span>
                          </span>
                          ۱۲ مهر ۱۴۰۴
                        </div>
                        <div className="li">
                          <span className="x1">
                            <span>در سامانه ثبت شد</span>
                            <span className="m s" style={{ display: 'block' }}>ورود گروهی، ۵۰ دستگاه</span>
                          </span>
                          ۲ مهر ۱۴۰۴
                        </div>
                      </div>
                    </div>
                  </section>
              )}
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
