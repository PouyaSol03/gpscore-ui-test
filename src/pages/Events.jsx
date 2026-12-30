import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarLive from '../components/TopbarLive.jsx'
import useFrameState from '../lib/useFrameState.js'
import { PointMap } from '../map/parts.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-commands.css?inline'

const initial = {
  tabs: { s: [4,0], g: [3,0], e: [9,0] },
  toggles: { h0: 0, h1: 0, h2: 0, h7: 0 },
  blocks: { s: [1,1,1,2,2,3,2,1,3] },
}

export default function Events() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="events" panel="live" /></div>
          <div className="col">
            <TopbarLive />
            <main className="body">
              <header className="sb wr">
                <div><h1>رویدادها</h1><p className="m">۱۳۳ رویداد امروز، ۷ هشدار رسیدگی‌نشده</p></div>
                <div className="f wr">
                  <Link className="b" to="/alert-rules">قوانین هشدار</Link>
                  <button className="b" data-mock="export">
                    <Icon name="download" />
                    خروجی اکسل
                  </button>
                </div>
              </header>
              <div className="wr" style={{ display: 'flex', gap: '8px', alignItems: 'stretch' }}>
                <section className="c" style={{ flex: '1.8 1 600px', minWidth: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <div className="sb wr" style={{ padding: '14px 20px', borderBottom: '1px solid var(--line-soft)' }}>
                    <div className="sgm" role="group">
                      <button onClick={v.s_0} aria-pressed={v.s_a0}>همه ۱۳۳</button>
                      <button onClick={v.s_1} aria-pressed={v.s_a1}>هشدار ۴۱</button>
                      <button onClick={v.s_2} aria-pressed={v.s_a2}>عادی ۷۴</button>
                      <button onClick={v.s_3} aria-pressed={v.s_a3}>سایر ۱۸</button>
                    </div>
                    <div className="sgm" role="group">
                      <button onClick={v.g_0} aria-pressed={v.g_a0}>۱ روز</button>
                      <button onClick={v.g_1} aria-pressed={v.g_a1}>۳ روز</button>
                      <button onClick={v.g_2} aria-pressed={v.g_a2}>۱ هفته</button>
                    </div>
                  </div>
                  <button className="lr" style={{ display: v.s_b0, padding: '13px 20px' }} onClick={v.e_0} aria-pressed={v.e_a0}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '2px', background: 'var(--red)', flex: 'none' }} />
                    <span style={{ flex: 1, minWidth: '0' }}>
                      <span className="k" style={{ display: 'block' }}>سرعت غیرمجاز</span>
                      <span className="m s">۹۶ در محدوده ۹۰</span>
                    </span>
                    <span style={{ width: '104px', flex: 'none' }}>5100214</span>
                    <Plate serial="IR77-345A12" width={112} style={{ flex: 'none' }} />
                    <span className="m" style={{ width: '72px', textAlign: 'end', flex: 'none' }}>۱۵:۳۸:۴۶</span>
                  </button>
                  <button className="lr" style={{ display: v.s_b1, padding: '13px 20px' }} onClick={v.e_1} aria-pressed={v.e_a1}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '2px', background: 'var(--red)', flex: 'none' }} />
                    <span style={{ flex: 1, minWidth: '0' }}>
                      <span className="k" style={{ display: 'block' }}>لرزش</span>
                      <span className="m s">سوییچ خاموش</span>
                    </span>
                    <span style={{ width: '104px', flex: 'none' }}>5100236</span>
                    <Plate serial="IR11-719b24" width={112} style={{ flex: 'none' }} />
                    <span className="m" style={{ width: '72px', textAlign: 'end', flex: 'none' }}>۱۵:۳۷:۵۸</span>
                  </button>
                  <button className="lr" style={{ display: v.s_b2, padding: '13px 20px' }} onClick={v.e_2} aria-pressed={v.e_a2}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '2px', background: 'var(--red)', flex: 'none' }} />
                    <span style={{ flex: 1, minWidth: '0' }}>
                      <span className="k" style={{ display: 'block' }}>آفلاین شدن دستگاه</span>
                      <span className="m s">قطع بدون پیام خروج</span>
                    </span>
                    <span style={{ width: '104px', flex: 'none' }}>5100267</span>
                    <Plate serial="IR10-283f14" width={112} style={{ flex: 'none' }} />
                    <span className="m" style={{ width: '72px', textAlign: 'end', flex: 'none' }}>۱۵:۳۷:۴۰</span>
                  </button>
                  <button className="lr" style={{ display: v.s_b3, padding: '13px 20px' }} onClick={v.e_3} aria-pressed={v.e_a3}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '5px', background: 'var(--success)', flex: 'none' }} />
                    <span style={{ flex: 1, minWidth: '0' }}>
                      <span className="k" style={{ display: 'block' }}>آنلاین شدن دستگاه</span>
                      <span className="m s">پس از ۴ دقیقه</span>
                    </span>
                    <span style={{ width: '104px', flex: 'none' }}>5100248</span>
                    <Plate serial="IR22-406T71" width={112} style={{ flex: 'none' }} />
                    <span className="m" style={{ width: '72px', textAlign: 'end', flex: 'none' }}>۱۵:۳۷:۲۲</span>
                  </button>
                  <button className="lr" style={{ display: v.s_b4, padding: '13px 20px' }} onClick={v.e_4} aria-pressed={v.e_a4}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '5px', background: 'var(--success)', flex: 'none' }} />
                    <span style={{ flex: 1, minWidth: '0' }}>
                      <span className="k" style={{ display: 'block' }}>روشن شدن سوییچ</span>
                      <span className="m s">خیابان بعثت</span>
                    </span>
                    <span style={{ width: '104px', flex: 'none' }}>5100270</span>
                    <Plate serial="IR68-931A57" width={112} style={{ flex: 'none' }} />
                    <span className="m" style={{ width: '72px', textAlign: 'end', flex: 'none' }}>۱۵:۳۶:۵۹</span>
                  </button>
                  <button className="lr" style={{ display: v.s_b5, padding: '13px 20px' }} onClick={v.e_5} aria-pressed={v.e_a5}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '5px', background: 'var(--faint)', flex: 'none' }} />
                    <span style={{ flex: 1, minWidth: '0' }}>
                      <span className="k" style={{ display: 'block' }}>توقف</span>
                      <span className="m s">میدان آزادی</span>
                    </span>
                    <span style={{ width: '104px', flex: 'none' }}>5100236</span>
                    <Plate serial="IR11-719b24" width={112} style={{ flex: 'none' }} />
                    <span className="m" style={{ width: '72px', textAlign: 'end', flex: 'none' }}>۱۵:۳۵:۴۵</span>
                  </button>
                  <button className="lr" style={{ display: v.s_b6, padding: '13px 20px' }} onClick={v.e_6} aria-pressed={v.e_a6}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '5px', background: 'var(--success)', flex: 'none' }} />
                    <span style={{ flex: 1, minWidth: '0' }}>
                      <span className="k" style={{ display: 'block' }}>شروع حرکت</span>
                      <span className="m s">انبار ستاری</span>
                    </span>
                    <span style={{ width: '104px', flex: 'none' }}>5100221</span>
                    <Plate serial="IR11-618A23" width={112} style={{ flex: 'none' }} />
                    <span className="m" style={{ width: '72px', textAlign: 'end', flex: 'none' }}>۱۵:۳۵:۱۰</span>
                  </button>
                  <button className="lr" style={{ display: v.s_b7, padding: '13px 20px' }} onClick={v.e_7} aria-pressed={v.e_a7}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '2px', background: 'var(--red)', flex: 'none' }} />
                    <span style={{ flex: 1, minWidth: '0' }}>
                      <span className="k" style={{ display: 'block' }}>سرعت غیرمجاز</span>
                      <span className="m s">۱۰۲ در محدوده ۹۰</span>
                    </span>
                    <span style={{ width: '104px', flex: 'none' }}>5100221</span>
                    <Plate serial="IR11-618A23" width={112} style={{ flex: 'none' }} />
                    <span className="m" style={{ width: '72px', textAlign: 'end', flex: 'none' }}>۱۵:۳۴:۱۵</span>
                  </button>
                  <button className="lr" style={{ display: v.s_b8, padding: '13px 20px' }} onClick={v.e_8} aria-pressed={v.e_a8}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '5px', background: 'var(--faint)', flex: 'none' }} />
                    <span style={{ flex: 1, minWidth: '0' }}>
                      <span className="k" style={{ display: 'block' }}>توقف</span>
                      <span className="m s">یادگار امام</span>
                    </span>
                    <span style={{ width: '104px', flex: 'none' }}>5100253</span>
                    <span className="m s" style={{ width: '112px', textAlign: 'center', flex: 'none' }}>بدون پلاک</span>
                    <span className="m" style={{ width: '72px', textAlign: 'end', flex: 'none' }}>۱۵:۳۳:۰۸</span>
                  </button>
                  <div className="sb" style={{ padding: '12px 20px', marginTop: 'auto' }}>
                    <span className="m">۹ رویداد تازه از ۱۳۳</span>
                    <button className="b" style={{ height: '36px' }} data-mock="more">قدیمی‌تر</button>
                  </div>
                </section>
                <section className="c" aria-label="رویداد انتخاب‌شده" style={{ flex: '1 1 380px', minWidth: '0', overflow: 'hidden' }}>
                  {v.e_w0 && (
                    <><div className="map" style={{ height: '240px', borderWidth: '0 0 1px', borderRadius: '0' }}>
                        <PointMap at={[35.7549, 51.316]} heading={-85} speed={96} state="online" label="محل رویداد" />
                      </div><div style={{ padding: '16px 20px 20px' }} className="stk">
                        <div className="sb"><h2 style={{ fontSize: '18px' }}>سرعت غیرمجاز</h2><span className="g x">هشدار</span></div>
                        <p className="m">۹۶ در محدوده ۹۰، بزرگراه همت</p>
                        <div style={{ margin: '8px 0' }}>
                          <dl className="kv">
                            <dt>دستگاه</dt>
                            <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100214</Link></dd>
                            <dt>پروژه</dt>
                            <dd>راه‌داری شمال</dd>
                            <dt>زمان GPS</dt>
                            <dd>۶ دی، ۱۵:۳۸:۴۶</dd>
                            <dt>دریافت در سرور</dt>
                            <dd>۱ ثانیه بعد</dd>
                            <dt>سرعت</dt>
                            <dd>۶۴ km/h</dd>
                          </dl>
                        </div>
                        <div className="f">
                          {v.h0_off && (
                            <button className="b bp" onClick={v.h0_do} style={{ flex: 1 }}>رسیدگی شد</button>
                          )}
                          {v.h0_on && (
                            <p className="nt v" style={{ flex: 1 }}>
                                {"با نام شما ثبت شد. "}
                                <button onClick={v.h0_un} style={{ border: '0', background: 'none', color: 'var(--primary-strong)', padding: '0' }}>
                                  بازگرداندن
                                </button>
                              </p>
                          )}
                        </div>
                        <div className="f">
                          <Link className="b" to="/replay" style={{ flex: 1 }}>دیدن مسیر</Link>
                          <Link className="b" to="/commands" style={{ flex: 1 }}>فرستادن فرمان</Link>
                        </div>
                      </div><div style={{ padding: '14px 20px', borderTop: '1px solid var(--line-soft)' }}>
                        <h2 style={{ fontSize: '14px', marginBottom: '4px' }}>پیش از این، همین دستگاه</h2>
                        <div>
                          <div className="li">
                            <span className="x1"><span>توقف</span><span className="m s" style={{ display: 'block' }}>بزرگراه همت</span></span>
                            ۱۴:۵۲
                          </div>
                          <div className="li">
                            <span className="x1">
                              <span>ورود به محدوده</span>
                              <span className="m s" style={{ display: 'block' }}>کارگاه پردیسان</span>
                            </span>
                            ۱۴:۲۲
                          </div>
                          <div className="li">
                            <span className="x1">
                              <span>سوییچ روشن</span>
                              <span className="m s" style={{ display: 'block' }}>انبار ستاری</span>
                            </span>
                            ۰۹:۱۲
                          </div>
                        </div>
                      </div></>
                  )}
                  {v.e_w1 && (
                    <><div className="map" style={{ height: '240px', borderWidth: '0 0 1px', borderRadius: '0' }}>
                        <PointMap at={[35.6997, 51.338]} heading={0} speed={0} state="online" label="محل رویداد" />
                      </div><div style={{ padding: '16px 20px 20px' }} className="stk">
                        <div className="sb"><h2 style={{ fontSize: '18px' }}>لرزش</h2><span className="g x">هشدار</span></div>
                        <p className="m">سوییچ خاموش، میدان آزادی</p>
                        <div style={{ margin: '8px 0' }}>
                          <dl className="kv">
                            <dt>دستگاه</dt>
                            <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100236</Link></dd>
                            <dt>پروژه</dt>
                            <dd>پخش مرکزی</dd>
                            <dt>زمان GPS</dt>
                            <dd>۶ دی، ۱۵:۳۷:۵۸</dd>
                            <dt>دریافت در سرور</dt>
                            <dd>۱ ثانیه بعد</dd>
                            <dt>سرعت</dt>
                            <dd>۰ km/h</dd>
                          </dl>
                        </div>
                        <div className="f">
                          {v.h1_off && (
                            <button className="b bp" onClick={v.h1_do} style={{ flex: 1 }}>رسیدگی شد</button>
                          )}
                          {v.h1_on && (
                            <p className="nt v" style={{ flex: 1 }}>
                                {"با نام شما ثبت شد. "}
                                <button onClick={v.h1_un} style={{ border: '0', background: 'none', color: 'var(--primary-strong)', padding: '0' }}>
                                  بازگرداندن
                                </button>
                              </p>
                          )}
                        </div>
                        <div className="f">
                          <Link className="b" to="/replay" style={{ flex: 1 }}>دیدن مسیر</Link>
                          <Link className="b" to="/commands" style={{ flex: 1 }}>فرستادن فرمان</Link>
                        </div>
                      </div><div style={{ padding: '14px 20px', borderTop: '1px solid var(--line-soft)' }}>
                        <h2 style={{ fontSize: '14px', marginBottom: '4px' }}>پیش از این، همین دستگاه</h2>
                        <div>
                          <div className="li">
                            <span className="x1"><span>توقف</span><span className="m s" style={{ display: 'block' }}>میدان آزادی</span></span>
                            ۱۴:۵۲
                          </div>
                          <div className="li">
                            <span className="x1">
                              <span>ورود به محدوده</span>
                              <span className="m s" style={{ display: 'block' }}>کارگاه پردیسان</span>
                            </span>
                            ۱۴:۲۲
                          </div>
                          <div className="li">
                            <span className="x1">
                              <span>سوییچ روشن</span>
                              <span className="m s" style={{ display: 'block' }}>انبار ستاری</span>
                            </span>
                            ۰۹:۱۲
                          </div>
                        </div>
                      </div></>
                  )}
                  {v.e_w2 && (
                    <><div className="map" style={{ height: '240px', borderWidth: '0 0 1px', borderRadius: '0' }}>
                        <PointMap at={[35.679, 51.3795]} heading={0} speed={0} state="offline" label="محل رویداد" />
                      </div><div style={{ padding: '16px 20px 20px' }} className="stk">
                        <div className="sb"><h2 style={{ fontSize: '18px' }}>آفلاین شدن دستگاه</h2><span className="g x">هشدار</span></div>
                        <p className="m">قطع بدون پیام خروج، خیابان نواب</p>
                        <div style={{ margin: '8px 0' }}>
                          <dl className="kv">
                            <dt>دستگاه</dt>
                            <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100267</Link></dd>
                            <dt>پروژه</dt>
                            <dd>خودروهای اداری</dd>
                            <dt>زمان GPS</dt>
                            <dd>۶ دی، ۱۵:۳۷:۴۰</dd>
                            <dt>دریافت در سرور</dt>
                            <dd>۱ ثانیه بعد</dd>
                            <dt>سرعت</dt>
                            <dd>۰ km/h</dd>
                          </dl>
                        </div>
                        <div className="f">
                          {v.h2_off && (
                            <button className="b bp" onClick={v.h2_do} style={{ flex: 1 }}>رسیدگی شد</button>
                          )}
                          {v.h2_on && (
                            <p className="nt v" style={{ flex: 1 }}>
                                {"با نام شما ثبت شد. "}
                                <button onClick={v.h2_un} style={{ border: '0', background: 'none', color: 'var(--primary-strong)', padding: '0' }}>
                                  بازگرداندن
                                </button>
                              </p>
                          )}
                        </div>
                        <div className="f">
                          <Link className="b" to="/replay" style={{ flex: 1 }}>دیدن مسیر</Link>
                          <Link className="b" to="/commands" style={{ flex: 1 }}>فرستادن فرمان</Link>
                        </div>
                      </div><div style={{ padding: '14px 20px', borderTop: '1px solid var(--line-soft)' }}>
                        <h2 style={{ fontSize: '14px', marginBottom: '4px' }}>پیش از این، همین دستگاه</h2>
                        <div>
                          <div className="li">
                            <span className="x1"><span>توقف</span><span className="m s" style={{ display: 'block' }}>خیابان نواب</span></span>
                            ۱۴:۵۲
                          </div>
                          <div className="li">
                            <span className="x1">
                              <span>ورود به محدوده</span>
                              <span className="m s" style={{ display: 'block' }}>کارگاه پردیسان</span>
                            </span>
                            ۱۴:۲۲
                          </div>
                          <div className="li">
                            <span className="x1">
                              <span>سوییچ روشن</span>
                              <span className="m s" style={{ display: 'block' }}>انبار ستاری</span>
                            </span>
                            ۰۹:۱۲
                          </div>
                        </div>
                      </div></>
                  )}
                  {v.e_w3 && (
                    <><div className="map" style={{ height: '240px', borderWidth: '0 0 1px', borderRadius: '0' }}>
                        <PointMap at={[35.7387, 51.4771]} heading={178} speed={38} state="online" label="محل رویداد" />
                      </div><div style={{ padding: '16px 20px 20px' }} className="stk">
                        <div className="sb"><h2 style={{ fontSize: '18px' }}>آنلاین شدن دستگاه</h2><span className="g v">عادی</span></div>
                        <p className="m">پس از ۴ دقیقه، خیابان رسالت</p>
                        <div style={{ margin: '8px 0' }}>
                          <dl className="kv">
                            <dt>دستگاه</dt>
                            <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100248</Link></dd>
                            <dt>پروژه</dt>
                            <dd>تاکسی شهری</dd>
                            <dt>زمان GPS</dt>
                            <dd>۶ دی، ۱۵:۳۷:۲۲</dd>
                            <dt>دریافت در سرور</dt>
                            <dd>۱ ثانیه بعد</dd>
                            <dt>سرعت</dt>
                            <dd>۳۸ km/h</dd>
                          </dl>
                        </div>
                        <div className="f" />
                        <div className="f">
                          <Link className="b" to="/replay" style={{ flex: 1 }}>دیدن مسیر</Link>
                          <Link className="b" to="/commands" style={{ flex: 1 }}>فرستادن فرمان</Link>
                        </div>
                      </div><div style={{ padding: '14px 20px', borderTop: '1px solid var(--line-soft)' }}>
                        <h2 style={{ fontSize: '14px', marginBottom: '4px' }}>پیش از این، همین دستگاه</h2>
                        <div>
                          <div className="li">
                            <span className="x1"><span>توقف</span><span className="m s" style={{ display: 'block' }}>خیابان رسالت</span></span>
                            ۱۴:۵۲
                          </div>
                          <div className="li">
                            <span className="x1">
                              <span>ورود به محدوده</span>
                              <span className="m s" style={{ display: 'block' }}>کارگاه پردیسان</span>
                            </span>
                            ۱۴:۲۲
                          </div>
                          <div className="li">
                            <span className="x1">
                              <span>سوییچ روشن</span>
                              <span className="m s" style={{ display: 'block' }}>انبار ستاری</span>
                            </span>
                            ۰۹:۱۲
                          </div>
                        </div>
                      </div></>
                  )}
                  {v.e_w4 && (
                    <><div className="map" style={{ height: '240px', borderWidth: '0 0 1px', borderRadius: '0' }}>
                        <PointMap at={[35.73, 51.4838]} heading={5} speed={55} state="online" label="محل رویداد" />
                      </div><div style={{ padding: '16px 20px 20px' }} className="stk">
                        <div className="sb"><h2 style={{ fontSize: '18px' }}>روشن شدن سوییچ</h2><span className="g v">عادی</span></div>
                        <p className="m">خیابان بعثت، بزرگراه امام علی</p>
                        <div style={{ margin: '8px 0' }}>
                          <dl className="kv">
                            <dt>دستگاه</dt>
                            <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100270</Link></dd>
                            <dt>پروژه</dt>
                            <dd>راه‌داری شمال</dd>
                            <dt>زمان GPS</dt>
                            <dd>۶ دی، ۱۵:۳۶:۵۹</dd>
                            <dt>دریافت در سرور</dt>
                            <dd>۱ ثانیه بعد</dd>
                            <dt>سرعت</dt>
                            <dd>۵۵ km/h</dd>
                          </dl>
                        </div>
                        <div className="f" />
                        <div className="f">
                          <Link className="b" to="/replay" style={{ flex: 1 }}>دیدن مسیر</Link>
                          <Link className="b" to="/commands" style={{ flex: 1 }}>فرستادن فرمان</Link>
                        </div>
                      </div><div style={{ padding: '14px 20px', borderTop: '1px solid var(--line-soft)' }}>
                        <h2 style={{ fontSize: '14px', marginBottom: '4px' }}>پیش از این، همین دستگاه</h2>
                        <div>
                          <div className="li">
                            <span className="x1">
                              <span>توقف</span>
                              <span className="m s" style={{ display: 'block' }}>بزرگراه امام علی</span>
                            </span>
                            ۱۴:۵۲
                          </div>
                          <div className="li">
                            <span className="x1">
                              <span>ورود به محدوده</span>
                              <span className="m s" style={{ display: 'block' }}>کارگاه پردیسان</span>
                            </span>
                            ۱۴:۲۲
                          </div>
                          <div className="li">
                            <span className="x1">
                              <span>سوییچ روشن</span>
                              <span className="m s" style={{ display: 'block' }}>انبار ستاری</span>
                            </span>
                            ۰۹:۱۲
                          </div>
                        </div>
                      </div></>
                  )}
                  {v.e_w5 && (
                    <><div className="map" style={{ height: '240px', borderWidth: '0 0 1px', borderRadius: '0' }}>
                        <PointMap at={[35.6997, 51.338]} heading={0} speed={0} state="online" label="محل رویداد" />
                      </div><div style={{ padding: '16px 20px 20px' }} className="stk">
                        <div className="sb"><h2 style={{ fontSize: '18px' }}>توقف</h2><span className="g ">سایر</span></div>
                        <p className="m">میدان آزادی، میدان آزادی</p>
                        <div style={{ margin: '8px 0' }}>
                          <dl className="kv">
                            <dt>دستگاه</dt>
                            <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100236</Link></dd>
                            <dt>پروژه</dt>
                            <dd>پخش مرکزی</dd>
                            <dt>زمان GPS</dt>
                            <dd>۶ دی، ۱۵:۳۵:۴۵</dd>
                            <dt>دریافت در سرور</dt>
                            <dd>۱ ثانیه بعد</dd>
                            <dt>سرعت</dt>
                            <dd>۰ km/h</dd>
                          </dl>
                        </div>
                        <div className="f" />
                        <div className="f">
                          <Link className="b" to="/replay" style={{ flex: 1 }}>دیدن مسیر</Link>
                          <Link className="b" to="/commands" style={{ flex: 1 }}>فرستادن فرمان</Link>
                        </div>
                      </div><div style={{ padding: '14px 20px', borderTop: '1px solid var(--line-soft)' }}>
                        <h2 style={{ fontSize: '14px', marginBottom: '4px' }}>پیش از این، همین دستگاه</h2>
                        <div>
                          <div className="li">
                            <span className="x1"><span>توقف</span><span className="m s" style={{ display: 'block' }}>میدان آزادی</span></span>
                            ۱۴:۵۲
                          </div>
                          <div className="li">
                            <span className="x1">
                              <span>ورود به محدوده</span>
                              <span className="m s" style={{ display: 'block' }}>کارگاه پردیسان</span>
                            </span>
                            ۱۴:۲۲
                          </div>
                          <div className="li">
                            <span className="x1">
                              <span>سوییچ روشن</span>
                              <span className="m s" style={{ display: 'block' }}>انبار ستاری</span>
                            </span>
                            ۰۹:۱۲
                          </div>
                        </div>
                      </div></>
                  )}
                  {v.e_w6 && (
                    <><div className="map" style={{ height: '240px', borderWidth: '0 0 1px', borderRadius: '0' }}>
                        <PointMap at={[35.642, 51.305]} heading={100} speed={40} state="online" label="محل رویداد" />
                      </div><div style={{ padding: '16px 20px 20px' }} className="stk">
                        <div className="sb"><h2 style={{ fontSize: '18px' }}>شروع حرکت</h2><span className="g v">عادی</span></div>
                        <p className="m">انبار ستاری، بزرگراه آزادگان</p>
                        <div style={{ margin: '8px 0' }}>
                          <dl className="kv">
                            <dt>دستگاه</dt>
                            <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100221</Link></dd>
                            <dt>پروژه</dt>
                            <dd>راه‌داری شمال</dd>
                            <dt>زمان GPS</dt>
                            <dd>۶ دی، ۱۵:۳۵:۱۰</dd>
                            <dt>دریافت در سرور</dt>
                            <dd>۱ ثانیه بعد</dd>
                            <dt>سرعت</dt>
                            <dd>۷۱ km/h</dd>
                          </dl>
                        </div>
                        <div className="f" />
                        <div className="f">
                          <Link className="b" to="/replay" style={{ flex: 1 }}>دیدن مسیر</Link>
                          <Link className="b" to="/commands" style={{ flex: 1 }}>فرستادن فرمان</Link>
                        </div>
                      </div><div style={{ padding: '14px 20px', borderTop: '1px solid var(--line-soft)' }}>
                        <h2 style={{ fontSize: '14px', marginBottom: '4px' }}>پیش از این، همین دستگاه</h2>
                        <div>
                          <div className="li">
                            <span className="x1">
                              <span>توقف</span>
                              <span className="m s" style={{ display: 'block' }}>بزرگراه آزادگان</span>
                            </span>
                            ۱۴:۵۲
                          </div>
                          <div className="li">
                            <span className="x1">
                              <span>ورود به محدوده</span>
                              <span className="m s" style={{ display: 'block' }}>کارگاه پردیسان</span>
                            </span>
                            ۱۴:۲۲
                          </div>
                          <div className="li">
                            <span className="x1">
                              <span>سوییچ روشن</span>
                              <span className="m s" style={{ display: 'block' }}>انبار ستاری</span>
                            </span>
                            ۰۹:۱۲
                          </div>
                        </div>
                      </div></>
                  )}
                  {v.e_w7 && (
                    <><div className="map" style={{ height: '240px', borderWidth: '0 0 1px', borderRadius: '0' }}>
                        <PointMap at={[35.642, 51.305]} heading={100} speed={102} state="online" label="محل رویداد" />
                      </div><div style={{ padding: '16px 20px 20px' }} className="stk">
                        <div className="sb"><h2 style={{ fontSize: '18px' }}>سرعت غیرمجاز</h2><span className="g x">هشدار</span></div>
                        <p className="m">۱۰۲ در محدوده ۹۰، بزرگراه آزادگان</p>
                        <div style={{ margin: '8px 0' }}>
                          <dl className="kv">
                            <dt>دستگاه</dt>
                            <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100221</Link></dd>
                            <dt>پروژه</dt>
                            <dd>راه‌داری شمال</dd>
                            <dt>زمان GPS</dt>
                            <dd>۶ دی، ۱۵:۳۴:۱۵</dd>
                            <dt>دریافت در سرور</dt>
                            <dd>۱ ثانیه بعد</dd>
                            <dt>سرعت</dt>
                            <dd>۷۱ km/h</dd>
                          </dl>
                        </div>
                        <div className="f">
                          {v.h7_off && (
                            <button className="b bp" onClick={v.h7_do} style={{ flex: 1 }}>رسیدگی شد</button>
                          )}
                          {v.h7_on && (
                            <p className="nt v" style={{ flex: 1 }}>
                                {"با نام شما ثبت شد. "}
                                <button onClick={v.h7_un} style={{ border: '0', background: 'none', color: 'var(--primary-strong)', padding: '0' }}>
                                  بازگرداندن
                                </button>
                              </p>
                          )}
                        </div>
                        <div className="f">
                          <Link className="b" to="/replay" style={{ flex: 1 }}>دیدن مسیر</Link>
                          <Link className="b" to="/commands" style={{ flex: 1 }}>فرستادن فرمان</Link>
                        </div>
                      </div><div style={{ padding: '14px 20px', borderTop: '1px solid var(--line-soft)' }}>
                        <h2 style={{ fontSize: '14px', marginBottom: '4px' }}>پیش از این، همین دستگاه</h2>
                        <div>
                          <div className="li">
                            <span className="x1">
                              <span>توقف</span>
                              <span className="m s" style={{ display: 'block' }}>بزرگراه آزادگان</span>
                            </span>
                            ۱۴:۵۲
                          </div>
                          <div className="li">
                            <span className="x1">
                              <span>ورود به محدوده</span>
                              <span className="m s" style={{ display: 'block' }}>کارگاه پردیسان</span>
                            </span>
                            ۱۴:۲۲
                          </div>
                          <div className="li">
                            <span className="x1">
                              <span>سوییچ روشن</span>
                              <span className="m s" style={{ display: 'block' }}>انبار ستاری</span>
                            </span>
                            ۰۹:۱۲
                          </div>
                        </div>
                      </div></>
                  )}
                  {v.e_w8 && (
                    <><div className="map" style={{ height: '240px', borderWidth: '0 0 1px', borderRadius: '0' }}>
                        <PointMap at={[35.7281, 51.357]} heading={0} speed={0} state="unknown" label="محل رویداد" />
                      </div><div style={{ padding: '16px 20px 20px' }} className="stk">
                        <div className="sb"><h2 style={{ fontSize: '18px' }}>توقف</h2><span className="g ">سایر</span></div>
                        <p className="m">یادگار امام، یادگار امام</p>
                        <div style={{ margin: '8px 0' }}>
                          <dl className="kv">
                            <dt>دستگاه</dt>
                            <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100253</Link></dd>
                            <dt>پروژه</dt>
                            <dd>پخش مرکزی</dd>
                            <dt>زمان GPS</dt>
                            <dd>۶ دی، ۱۵:۳۳:۰۸</dd>
                            <dt>دریافت در سرور</dt>
                            <dd>۱ ثانیه بعد</dd>
                            <dt>سرعت</dt>
                            <dd>۰ km/h</dd>
                          </dl>
                        </div>
                        <div className="f" />
                        <div className="f">
                          <Link className="b" to="/replay" style={{ flex: 1 }}>دیدن مسیر</Link>
                          <Link className="b" to="/commands" style={{ flex: 1 }}>فرستادن فرمان</Link>
                        </div>
                      </div><div style={{ padding: '14px 20px', borderTop: '1px solid var(--line-soft)' }}>
                        <h2 style={{ fontSize: '14px', marginBottom: '4px' }}>پیش از این، همین دستگاه</h2>
                        <div>
                          <div className="li">
                            <span className="x1"><span>توقف</span><span className="m s" style={{ display: 'block' }}>یادگار امام</span></span>
                            ۱۴:۵۲
                          </div>
                          <div className="li">
                            <span className="x1">
                              <span>ورود به محدوده</span>
                              <span className="m s" style={{ display: 'block' }}>کارگاه پردیسان</span>
                            </span>
                            ۱۴:۲۲
                          </div>
                          <div className="li">
                            <span className="x1">
                              <span>سوییچ روشن</span>
                              <span className="m s" style={{ display: 'block' }}>انبار ستاری</span>
                            </span>
                            ۰۹:۱۲
                          </div>
                        </div>
                      </div></>
                  )}
                </section>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
