import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarLive from '../components/TopbarLive.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-accounts.css?inline'

const initial = {
  tabs: { s: [4,0], l: [11,3] },
  toggles: { pz: 0 },
  blocks: { s: [1,1,1,3,1,2,1,3,1,1,2] },
}

export default function Logs() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="logs" panel="live" /></div>
          <div className="col">
            <TopbarLive />
            <main className="body">
              <header className="sb wr">
                <div><h1>لاگ سرور</h1><p className="m">زنده، تازه‌ترین رکورد بالاست</p></div>
                <div className="f wr">
                  {v.pz_off && (
                    <button className="b" onClick={v.pz_do}>توقف جریان</button>
                  )}
                  {v.pz_on && (
                    <button className="b bp" onClick={v.pz_un}>ادامه جریان زنده</button>
                  )}
                </div>
              </header>
              <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                <div className="sb ch">
                  <h2>۳۰ دقیقه گذشته</h2>
                  <span className="f s m">
                    <span style={{ width: '10px', height: '10px', borderRadius: '2px', background: 'var(--c-b9c4dc)' }} />
                    همه رکوردها
                    <span style={{ width: '10px', height: '10px', borderRadius: '2px', background: 'var(--red)', marginInlineStart: '10px' }} />
                    خطا
                  </span>
                </div>
                <div style={{ padding: '4px 20px 18px' }}>
                  <div role="img" aria-label="تعداد رکورد در هر دقیقه از ۳۰ دقیقه گذشته. افت در ۱۵:۲۲" style={{ display: 'flex', gap: '4px', alignItems: 'flex-end', height: '72px' }}>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '54px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '50px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '56px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '52px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '58px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '55px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '51px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '53px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '57px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '52px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '49px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '54px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '56px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '14px', borderRadius: '2px', background: 'var(--red)' }} />
                      <span style={{ height: '18px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '19px', borderRadius: '2px', background: 'var(--red)' }} />
                      <span style={{ height: '22px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '11px', borderRadius: '2px', background: 'var(--red)' }} />
                      <span style={{ height: '41px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '50px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '55px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '52px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '58px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '56px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '53px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '55px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '57px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '5px', borderRadius: '2px', background: 'var(--red)' }} />
                      <span style={{ height: '54px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '52px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '56px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '58px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '6px', borderRadius: '2px', background: 'var(--red)' }} />
                      <span style={{ height: '53px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
                      <span style={{ height: '55px', borderRadius: '3px', background: 'var(--c-b9c4dc)' }} />
                    </span>
                  </div>
                  <div className="sb m s" style={{ marginTop: '6px' }}><span>۱۵:۰۹</span><span>۱۵:۲۴</span><span>۱۵:۳۹</span></div>
                </div>
              </section>
              <div className="wr" style={{ display: 'flex', gap: '8px', alignItems: 'stretch' }}>
                <section className="c" style={{ flex: '2 1 640px', minWidth: '0', overflow: 'hidden' }}>
                  <div className="sb wr" style={{ padding: '14px 20px', borderBottom: '1px solid var(--line-soft)' }}>
                    <label className="gs" style={{ flex: '0 1 280px' }}>
                      <Icon name="search" />
                      <input aria-label="جست‌وجو در لاگ" placeholder="IMEI یا نام رویداد" />
                    </label>
                    <div className="sgm" role="group">
                      <button onClick={v.s_0} aria-pressed={v.s_a0}>همه</button>
                      <button onClick={v.s_1} aria-pressed={v.s_a1}>اطلاع</button>
                      <button onClick={v.s_2} aria-pressed={v.s_a2}>هشدار</button>
                      <button onClick={v.s_3} aria-pressed={v.s_a3}>خطا</button>
                    </div>
                  </div>
                  <button className="lr" style={{ display: v.s_b0, padding: '10px 20px', gap: '16px' }} onClick={v.l_0} aria-pressed={v.l_a0}>
                    <span className="id m" style={{ width: '98px', flex: 'none' }}>15:39:11.106</span>
                    <span style={{ width: '56px', flex: 'none' }}><span className="g u">اطلاع</span></span>
                    <span className="id k" style={{ width: '150px', flex: 'none', textAlign: 'left' }}>packet.received</span>
                    <span className="id" style={{ flex: 1, minWidth: '0', textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      Device info
                    </span>
                    <span className="id m" style={{ width: '130px', flex: 'none' }}>359000001204000</span>
                  </button>
                  <button className="lr" style={{ display: v.s_b1, padding: '10px 20px', gap: '16px' }} onClick={v.l_1} aria-pressed={v.l_a1}>
                    <span className="id m" style={{ width: '98px', flex: 'none' }}>15:39:11.104</span>
                    <span style={{ width: '56px', flex: 'none' }}><span className="g u">اطلاع</span></span>
                    <span className="id k" style={{ width: '150px', flex: 'none', textAlign: 'left' }}>position.stored</span>
                    <span className="id" style={{ flex: 1, minWidth: '0', textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      Position stored
                    </span>
                    <span className="id m" style={{ width: '130px', flex: 'none' }}>359000001204137</span>
                  </button>
                  <button className="lr" style={{ display: v.s_b2, padding: '10px 20px', gap: '16px' }} onClick={v.l_2} aria-pressed={v.l_a2}>
                    <span className="id m" style={{ width: '98px', flex: 'none' }}>15:39:11.095</span>
                    <span style={{ width: '56px', flex: 'none' }}><span className="g u">اطلاع</span></span>
                    <span className="id k" style={{ width: '150px', flex: 'none', textAlign: 'left' }}>position.stored</span>
                    <span className="id" style={{ flex: 1, minWidth: '0', textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      Position stored
                    </span>
                    <span className="id m" style={{ width: '130px', flex: 'none' }}>359000001204411</span>
                  </button>
                  <button className="lr" style={{ display: v.s_b3, padding: '10px 20px', gap: '16px' }} onClick={v.l_3} aria-pressed={v.l_a3}>
                    <span className="id m" style={{ width: '98px', flex: 'none' }}>15:39:10.871</span>
                    <span style={{ width: '56px', flex: 'none' }}><span className="g x">خطا</span></span>
                    <span className="id k" style={{ width: '150px', flex: 'none', textAlign: 'left' }}>frame.malformed</span>
                    <span className="id" style={{ flex: 1, minWidth: '0', textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      Checksum mismatch
                    </span>
                    <span className="id m" style={{ width: '130px', flex: 'none' }}>359000001204685</span>
                  </button>
                  <button className="lr" style={{ display: v.s_b4, padding: '10px 20px', gap: '16px' }} onClick={v.l_4} aria-pressed={v.l_a4}>
                    <span className="id m" style={{ width: '98px', flex: 'none' }}>15:39:10.640</span>
                    <span style={{ width: '56px', flex: 'none' }}><span className="g u">اطلاع</span></span>
                    <span className="id k" style={{ width: '150px', flex: 'none', textAlign: 'left' }}>position.stored</span>
                    <span className="id" style={{ flex: 1, minWidth: '0', textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      Position stored
                    </span>
                    <span className="id m" style={{ width: '130px', flex: 'none' }}>359000001204822</span>
                  </button>
                  <button className="lr" style={{ display: v.s_b5, padding: '10px 20px', gap: '16px' }} onClick={v.l_5} aria-pressed={v.l_a5}>
                    <span className="id m" style={{ width: '98px', flex: 'none' }}>15:39:10.412</span>
                    <span style={{ width: '56px', flex: 'none' }}><span className="g o">هشدار</span></span>
                    <span className="id k" style={{ width: '150px', flex: 'none', textAlign: 'left' }}>session.replaced</span>
                    <span className="id" style={{ flex: 1, minWidth: '0', textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      New socket for the same IMEI
                    </span>
                    <span className="id m" style={{ width: '130px', flex: 'none' }}>359000001204274</span>
                  </button>
                  <button className="lr" style={{ display: v.s_b6, padding: '10px 20px', gap: '16px' }} onClick={v.l_6} aria-pressed={v.l_a6}>
                    <span className="id m" style={{ width: '98px', flex: 'none' }}>15:39:10.230</span>
                    <span style={{ width: '56px', flex: 'none' }}><span className="g u">اطلاع</span></span>
                    <span className="id k" style={{ width: '150px', flex: 'none', textAlign: 'left' }}>position.stored</span>
                    <span className="id" style={{ flex: 1, minWidth: '0', textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      Position stored
                    </span>
                    <span className="id m" style={{ width: '130px', flex: 'none' }}>359000001204000</span>
                  </button>
                  <button className="lr" style={{ display: v.s_b7, padding: '10px 20px', gap: '16px' }} onClick={v.l_7} aria-pressed={v.l_a7}>
                    <span className="id m" style={{ width: '98px', flex: 'none' }}>15:39:09.918</span>
                    <span style={{ width: '56px', flex: 'none' }}><span className="g x">خطا</span></span>
                    <span className="id k" style={{ width: '150px', flex: 'none', textAlign: 'left' }}>forward.failed</span>
                    <span className="id" style={{ flex: 1, minWidth: '0', textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      Destination timeout
                    </span>
                    <span className="id m" style={{ width: '130px', flex: 'none' }}>359000001204137</span>
                  </button>
                  <button className="lr" style={{ display: v.s_b8, padding: '10px 20px', gap: '16px' }} onClick={v.l_8} aria-pressed={v.l_a8}>
                    <span className="id m" style={{ width: '98px', flex: 'none' }}>15:39:09.702</span>
                    <span style={{ width: '56px', flex: 'none' }}><span className="g u">اطلاع</span></span>
                    <span className="id k" style={{ width: '150px', flex: 'none', textAlign: 'left' }}>command.sent</span>
                    <span className="id" style={{ flex: 1, minWidth: '0', textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      STATUS# queued to socket
                    </span>
                    <span className="id m" style={{ width: '130px', flex: 'none' }}>359000001204000</span>
                  </button>
                  <button className="lr" style={{ display: v.s_b9, padding: '10px 20px', gap: '16px' }} onClick={v.l_9} aria-pressed={v.l_a9}>
                    <span className="id m" style={{ width: '98px', flex: 'none' }}>15:39:09.655</span>
                    <span style={{ width: '56px', flex: 'none' }}><span className="g u">اطلاع</span></span>
                    <span className="id k" style={{ width: '150px', flex: 'none', textAlign: 'left' }}>position.stored</span>
                    <span className="id" style={{ flex: 1, minWidth: '0', textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      Position stored
                    </span>
                    <span className="id m" style={{ width: '130px', flex: 'none' }}>359000001205096</span>
                  </button>
                  <button className="lr" style={{ display: v.s_b10, padding: '10px 20px', gap: '16px' }} onClick={v.l_10} aria-pressed={v.l_a10}>
                    <span className="id m" style={{ width: '98px', flex: 'none' }}>15:39:09.310</span>
                    <span style={{ width: '56px', flex: 'none' }}><span className="g o">هشدار</span></span>
                    <span className="id k" style={{ width: '150px', flex: 'none', textAlign: 'left' }}>queue.slow</span>
                    <span className="id" style={{ flex: 1, minWidth: '0', textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      Write took 480 ms
                    </span>
                    <span className="id m" style={{ width: '130px', flex: 'none' }}>—</span>
                  </button>
                </section>
                <section className="c" style={{ flex: '1 1 340px', minWidth: '0', overflow: 'hidden' }}>
                  {v.l_w0 && (
                    <div className="stk" style={{ padding: '20px', gap: '14px' }}>
                        <div className="sb"><h2 style={{ fontSize: '18px' }}>پیام عادی</h2><span className="g u">اطلاع</span></div>
                        <p className="m">این رویداد نیاز به رسیدگی ندارد.</p>
                        <div className="sb">
                          <span className="k">داده خام</span>
                          <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="copy">
                            <Icon name="copy" size={16} />
                            کپی
                          </button>
                        </div>
                        <pre className="cd id">
                          {"{\n  \"event\": \"packet.received\",\n  \"imei\": \"359000001204000\",\n  \"protocol\": \"gt06\",\n  \"duration_ms\": ۴\n}"}
                        </pre>
                        <Link className="b" to="/device">جزئیات دستگاه</Link>
                      </div>
                  )}
                  {v.l_w1 && (
                    <div className="stk" style={{ padding: '20px', gap: '14px' }}>
                        <div className="sb"><h2 style={{ fontSize: '18px' }}>پیام عادی</h2><span className="g u">اطلاع</span></div>
                        <p className="m">این رویداد نیاز به رسیدگی ندارد.</p>
                        <div className="sb">
                          <span className="k">داده خام</span>
                          <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="copy">
                            <Icon name="copy" size={16} />
                            کپی
                          </button>
                        </div>
                        <pre className="cd id">
                          {"{\n  \"event\": \"position.stored\",\n  \"imei\": \"359000001204137\",\n  \"protocol\": \"gt06\",\n  \"duration_ms\": ۴\n}"}
                        </pre>
                        <Link className="b" to="/device">جزئیات دستگاه</Link>
                      </div>
                  )}
                  {v.l_w2 && (
                    <div className="stk" style={{ padding: '20px', gap: '14px' }}>
                        <div className="sb"><h2 style={{ fontSize: '18px' }}>پیام عادی</h2><span className="g u">اطلاع</span></div>
                        <p className="m">این رویداد نیاز به رسیدگی ندارد.</p>
                        <div className="sb">
                          <span className="k">داده خام</span>
                          <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="copy">
                            <Icon name="copy" size={16} />
                            کپی
                          </button>
                        </div>
                        <pre className="cd id">
                          {"{\n  \"event\": \"position.stored\",\n  \"imei\": \"359000001204411\",\n  \"protocol\": \"gt06\",\n  \"duration_ms\": ۴\n}"}
                        </pre>
                        <Link className="b" to="/device">جزئیات دستگاه</Link>
                      </div>
                  )}
                  {v.l_w3 && (
                    <div className="stk" style={{ padding: '20px', gap: '14px' }}>
                        <div className="sb"><h2 style={{ fontSize: '18px' }}>فریم خراب</h2><span className="g x">خطا</span></div>
                        <p className="m">
                          دستگاه پیام را ناقص فرستاده است. اگر در یک ساعت بیش از ۲۰ بار شد، آنتن یا سیم‌کارت را بررسی کنید.
                        </p>
                        <div className="sb">
                          <span className="k">داده خام</span>
                          <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="copy">
                            <Icon name="copy" size={16} />
                            کپی
                          </button>
                        </div>
                        <pre className="cd id">
                          {"{\n  \"event\": \"frame.malformed\",\n  \"imei\": \"359000001204685\",\n  \"expected\": \"9A4C\",\n  \"received\": \"9A00\",\n  \"frame\": \"78780A134406040002001F9A00\"\n}"}
                        </pre>
                        <Link className="b" to="/device">جزئیات دستگاه</Link>
                      </div>
                  )}
                  {v.l_w4 && (
                    <div className="stk" style={{ padding: '20px', gap: '14px' }}>
                        <div className="sb"><h2 style={{ fontSize: '18px' }}>پیام عادی</h2><span className="g u">اطلاع</span></div>
                        <p className="m">این رویداد نیاز به رسیدگی ندارد.</p>
                        <div className="sb">
                          <span className="k">داده خام</span>
                          <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="copy">
                            <Icon name="copy" size={16} />
                            کپی
                          </button>
                        </div>
                        <pre className="cd id">
                          {"{\n  \"event\": \"position.stored\",\n  \"imei\": \"359000001204822\",\n  \"protocol\": \"gt06\",\n  \"duration_ms\": ۴\n}"}
                        </pre>
                        <Link className="b" to="/device">جزئیات دستگاه</Link>
                      </div>
                  )}
                  {v.l_w5 && (
                    <div className="stk" style={{ padding: '20px', gap: '14px' }}>
                        <div className="sb"><h2 style={{ fontSize: '18px' }}>نشست جایگزین شد</h2><span className="g o">هشدار</span></div>
                        <p className="m">دستگاه بدون بستن اتصال قبلی دوباره وصل شد. معمولاً پس از قطع آنتن رخ می‌دهد.</p>
                        <div className="sb">
                          <span className="k">داده خام</span>
                          <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="copy">
                            <Icon name="copy" size={16} />
                            کپی
                          </button>
                        </div>
                        <pre className="cd id">
                          {"{\n  \"event\": \"session.replaced\",\n  \"imei\": \"359000001204274\",\n  \"old_socket\": ۴۴۱۸,\n  \"new_socket\": ۴۵۰۲\n}"}
                        </pre>
                        <Link className="b" to="/device">جزئیات دستگاه</Link>
                      </div>
                  )}
                  {v.l_w6 && (
                    <div className="stk" style={{ padding: '20px', gap: '14px' }}>
                        <div className="sb"><h2 style={{ fontSize: '18px' }}>پیام عادی</h2><span className="g u">اطلاع</span></div>
                        <p className="m">این رویداد نیاز به رسیدگی ندارد.</p>
                        <div className="sb">
                          <span className="k">داده خام</span>
                          <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="copy">
                            <Icon name="copy" size={16} />
                            کپی
                          </button>
                        </div>
                        <pre className="cd id">
                          {"{\n  \"event\": \"position.stored\",\n  \"imei\": \"359000001204000\",\n  \"protocol\": \"gt06\",\n  \"duration_ms\": ۴\n}"}
                        </pre>
                        <Link className="b" to="/device">جزئیات دستگاه</Link>
                      </div>
                  )}
                  {v.l_w7 && (
                    <div className="stk" style={{ padding: '20px', gap: '14px' }}>
                        <div className="sb"><h2 style={{ fontSize: '18px' }}>ارسال ناموفق</h2><span className="g x">خطا</span></div>
                        <p className="m">مقصد پاسخ نداد. پیام در قرنطینه ماند و دوباره فرستاده می‌شود.</p>
                        <div className="sb">
                          <span className="k">داده خام</span>
                          <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="copy">
                            <Icon name="copy" size={16} />
                            کپی
                          </button>
                        </div>
                        <pre className="cd id">
                          {"{\n  \"event\": \"forward.failed\",\n  \"imei\": \"359000001204137\",\n  \"url\": \"https://erp.example.com/positions\",\n  \"attempt\": ۳,\n  \"next_retry_s\": ۲۰\n}"}
                        </pre>
                        <Link className="b" to="/device">جزئیات دستگاه</Link>
                      </div>
                  )}
                  {v.l_w8 && (
                    <div className="stk" style={{ padding: '20px', gap: '14px' }}>
                        <div className="sb"><h2 style={{ fontSize: '18px' }}>پیام عادی</h2><span className="g u">اطلاع</span></div>
                        <p className="m">این رویداد نیاز به رسیدگی ندارد.</p>
                        <div className="sb">
                          <span className="k">داده خام</span>
                          <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="copy">
                            <Icon name="copy" size={16} />
                            کپی
                          </button>
                        </div>
                        <pre className="cd id">
                          {"{\n  \"event\": \"command.sent\",\n  \"imei\": \"359000001204000\",\n  \"protocol\": \"gt06\",\n  \"duration_ms\": ۴\n}"}
                        </pre>
                        <Link className="b" to="/device">جزئیات دستگاه</Link>
                      </div>
                  )}
                  {v.l_w9 && (
                    <div className="stk" style={{ padding: '20px', gap: '14px' }}>
                        <div className="sb"><h2 style={{ fontSize: '18px' }}>پیام عادی</h2><span className="g u">اطلاع</span></div>
                        <p className="m">این رویداد نیاز به رسیدگی ندارد.</p>
                        <div className="sb">
                          <span className="k">داده خام</span>
                          <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="copy">
                            <Icon name="copy" size={16} />
                            کپی
                          </button>
                        </div>
                        <pre className="cd id">
                          {"{\n  \"event\": \"position.stored\",\n  \"imei\": \"359000001205096\",\n  \"protocol\": \"gt06\",\n  \"duration_ms\": ۴\n}"}
                        </pre>
                        <Link className="b" to="/device">جزئیات دستگاه</Link>
                      </div>
                  )}
                  {v.l_w10 && (
                    <div className="stk" style={{ padding: '20px', gap: '14px' }}>
                        <div className="sb"><h2 style={{ fontSize: '18px' }}>صف کند شد</h2><span className="g o">هشدار</span></div>
                        <p className="m">نوشتن در پایگاه داده کندتر از ۲۰۰ میلی‌ثانیه بود.</p>
                        <div className="sb">
                          <span className="k">داده خام</span>
                          <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="copy">
                            <Icon name="copy" size={16} />
                            کپی
                          </button>
                        </div>
                        <pre className="cd id">
                          {"{\n  \"event\": \"queue.slow\",\n  \"imei\": \"\",\n  \"queue\": ۳,\n  \"limit_ms\": ۲۰۰\n}"}
                        </pre>
                        <Link className="b" to="/health">سلامت ارتباط</Link>
                      </div>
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
