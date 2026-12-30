import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarLive from '../components/TopbarLive.jsx'
import useFrameState from '../lib/useFrameState.js'
import { digits } from '../mock/format.js'
import { removeWithUndo, useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-accounts.css?inline'

const initial = {
  tabs: { g: [3,0] },
}

export default function Groups() {
  const v = useFrameState(initial)
  const { devices, groups } = useData()
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="groups" panel="live" /></div>
          <div className="col">
            <TopbarLive />
            <main className="body">
              <header className="sb wr">
                <div>
                  <h1>گروه‌ها</h1>
                  <p className="m">برای فیلتر، گزارش و فرمان یک‌جا. هر دستگاه می‌تواند در چند گروه باشد</p>
                </div>
                <div className="f wr">
                  <Link className="b bp" to="/new-group">
                    <Icon name="plus" />
                    گروه جدید
                  </Link>
                </div>
              </header>
              <div className="g3" style={{ gap: '8px' }}>
                <button className="op" style={{ padding: '16px 20px', borderRadius: '14px' }} onClick={v.g_0} aria-pressed={v.g_a0}>
                  <span className="sb">
                    <span className="k" style={{ fontSize: '16px' }}>ماشین‌آلات</span>
                    <span className="k" style={{ fontSize: '20px' }}>۴۸</span>
                  </span>
                  <span className="sb m s"><span>راه‌داری شمال</span><span>۴۱ آنلاین</span></span>
                  <span aria-hidden="true" style={{ display: 'block', height: '6px', borderRadius: '3px', background: 'var(--border)', marginTop: '12px' }}>
                    <span style={{ display: 'block', height: '6px', borderRadius: '3px', width: '85%', background: 'var(--primary)' }} />
                  </span>
                </button>
                <button className="op" style={{ padding: '16px 20px', borderRadius: '14px' }} onClick={v.g_1} aria-pressed={v.g_a1}>
                  <span className="sb">
                    <span className="k" style={{ fontSize: '16px' }}>کامیون‌های پخش</span>
                    <span className="k" style={{ fontSize: '20px' }}>۱۳۲</span>
                  </span>
                  <span className="sb m s"><span>پخش مرکزی</span><span>۱۱۸ آنلاین</span></span>
                  <span aria-hidden="true" style={{ display: 'block', height: '6px', borderRadius: '3px', background: 'var(--border)', marginTop: '12px' }}>
                    <span style={{ display: 'block', height: '6px', borderRadius: '3px', width: '89%', background: 'var(--primary)' }} />
                  </span>
                </button>
                <button className="op" style={{ padding: '16px 20px', borderRadius: '14px' }} onClick={v.g_2} aria-pressed={v.g_a2}>
                  <span className="sb">
                    <span className="k" style={{ fontSize: '16px' }}>خودروهای سبک</span>
                    <span className="k" style={{ fontSize: '20px' }}>۶۴</span>
                  </span>
                  <span className="sb m s"><span>خودروهای اداری</span><span>۶۰ آنلاین</span></span>
                  <span aria-hidden="true" style={{ display: 'block', height: '6px', borderRadius: '3px', background: 'var(--border)', marginTop: '12px' }}>
                    <span style={{ display: 'block', height: '6px', borderRadius: '3px', width: '94%', background: 'var(--primary)' }} />
                  </span>
                </button>
                {groups.map((x) => (
                  <div className="op" key={x.id} style={{ padding: '16px 20px', borderRadius: '14px', textAlign: 'start' }}>
                    <span className="sb"><span className="k" style={{ fontSize: '16px' }}>{x.name}</span><span className="k" style={{ fontSize: '20px' }}>{digits(x.devices.length)}</span></span>
                    <span className="sb m s"><span>{x.project}</span><span>{`${digits(devices.filter((d) => x.devices.includes(d.id) && d.state === 'online').length)} آنلاین`}</span></span>
                    <span className="sb" style={{ marginTop: '8px' }}><span className="m s">{devices.filter((d) => x.devices.includes(d.id)).map((d) => d.name).join('، ')}</span><button className="b" style={{ height: '32px', padding: '0 12px' }} onClick={() => removeWithUndo('groups', x.id, x.name)}>حذف</button></span>
                  </div>
                ))}
              </div>
              {v.g_w0 && (
                <section className="c" style={{ overflow: 'hidden' }}>
                    <div className="sb wr" style={{ padding: '16px 20px' }}>
                      <div>
                        <h2 style={{ fontSize: '18px' }}>ماشین‌آلات</h2>
                        <p className="m s">مالک: سمیرا کاظمی، ساخته‌شده در ۲۳ آذر ۱۴۰۵</p>
                      </div>
                      <div className="f">
                        <Link className="b" to="/commands">
                          <Icon name="command" />
                          فرمان گروهی
                        </Link>
                        <Link className="b" to="/reports">گزارش گروه</Link>
                        <Link className="b" to="/new-group">افزودن دستگاه</Link>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '820px' }}>
                        <thead>
                          <tr>
                            <th scope="col">دستگاه</th>
                            <th scope="col">پلاک</th>
                            <th scope="col">وضعیت</th>
                            <th scope="col">مکان</th>
                            <th scope="col">آخرین پیام</th>
                            <th scope="col" />
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100214</Link></td>
                            <td><Plate serial="IR77-345A12" width={126} style={{ flex: 'none' }} /></td>
                            <td>
                              <span className="g v">
                                <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true" style={{ flex: 'none' }}>
                                  <circle cx="8" cy="8" r="5.500" fill="var(--success)" />
                                </svg>
                                آنلاین
                              </span>
                            </td>
                            <td>بزرگراه همت</td>
                            <td>همین الان</td>
                            <td>
                              <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">برداشتن از گروه</button>
                            </td>
                          </tr>
                          <tr>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100221</Link></td>
                            <td><Plate serial="IR11-618A23" width={126} style={{ flex: 'none' }} /></td>
                            <td>
                              <span className="g v">
                                <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true" style={{ flex: 'none' }}>
                                  <circle cx="8" cy="8" r="5.500" fill="var(--success)" />
                                </svg>
                                آنلاین
                              </span>
                            </td>
                            <td>بزرگراه آزادگان</td>
                            <td>۱ دقیقه پیش</td>
                            <td>
                              <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">برداشتن از گروه</button>
                            </td>
                          </tr>
                          <tr>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100270</Link></td>
                            <td><Plate serial="IR68-931A57" width={126} style={{ flex: 'none' }} /></td>
                            <td>
                              <span className="g v">
                                <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true" style={{ flex: 'none' }}>
                                  <circle cx="8" cy="8" r="5.500" fill="var(--success)" />
                                </svg>
                                آنلاین
                              </span>
                            </td>
                            <td>بزرگراه امام علی</td>
                            <td>همین الان</td>
                            <td>
                              <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">برداشتن از گروه</button>
                            </td>
                          </tr>
                          <tr>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100253</Link></td>
                            <td><span className="m s" style={{ width: '126px', textAlign: 'center', flex: 'none' }}>بدون پلاک</span></td>
                            <td>
                              <span className="g o">
                                <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true" style={{ flex: 'none' }}>
                                  <circle cx="8" cy="8" r="4.500" fill="var(--surface)" stroke="var(--warning)" strokeWidth="2.500" />
                                </svg>
                                نامشخص
                              </span>
                            </td>
                            <td>یادگار امام</td>
                            <td>۴۷ دقیقه پیش</td>
                            <td>
                              <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">برداشتن از گروه</button>
                            </td>
                          </tr>
                          <tr>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100248</Link></td>
                            <td><Plate serial="IR22-406T71" width={126} style={{ flex: 'none' }} /></td>
                            <td>
                              <span className="g v">
                                <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true" style={{ flex: 'none' }}>
                                  <circle cx="8" cy="8" r="5.500" fill="var(--success)" />
                                </svg>
                                آنلاین
                              </span>
                            </td>
                            <td>خیابان رسالت</td>
                            <td>همین الان</td>
                            <td>
                              <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">برداشتن از گروه</button>
                            </td>
                          </tr>
                          <tr>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100284</Link></td>
                            <td><Plate serial="IR33-538s19" width={126} style={{ flex: 'none' }} /></td>
                            <td>
                              <span className="g v">
                                <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true" style={{ flex: 'none' }}>
                                  <circle cx="8" cy="8" r="5.500" fill="var(--success)" />
                                </svg>
                                آنلاین
                              </span>
                            </td>
                            <td>خیابان بعثت</td>
                            <td>۲ دقیقه پیش</td>
                            <td>
                              <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">برداشتن از گروه</button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="sb" style={{ padding: '12px 20px', borderTop: '1px solid var(--line-soft)' }}>
                      <span className="m">۶ تا از ۴۸ دستگاه</span>
                      <button className="b" style={{ height: '36px' }} data-mock="more">بقیه دستگاه‌ها</button>
                    </div>
                  </section>
              )}
              {v.g_w1 && (
                <section className="c" style={{ overflow: 'hidden' }}>
                    <div className="sb wr" style={{ padding: '16px 20px' }}>
                      <div>
                        <h2 style={{ fontSize: '18px' }}>کامیون‌های پخش</h2>
                        <p className="m s">مالک: پیمان اسدی، ساخته‌شده در ۱۱ آبان ۱۴۰۵</p>
                      </div>
                      <div className="f">
                        <Link className="b" to="/commands">
                          <Icon name="command" />
                          فرمان گروهی
                        </Link>
                        <Link className="b" to="/reports">گزارش گروه</Link>
                        <Link className="b" to="/new-group">افزودن دستگاه</Link>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '820px' }}>
                        <thead>
                          <tr>
                            <th scope="col">دستگاه</th>
                            <th scope="col">پلاک</th>
                            <th scope="col">وضعیت</th>
                            <th scope="col">مکان</th>
                            <th scope="col">آخرین پیام</th>
                            <th scope="col" />
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100236</Link></td>
                            <td><Plate serial="IR11-719b24" width={126} style={{ flex: 'none' }} /></td>
                            <td>
                              <span className="g v">
                                <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true" style={{ flex: 'none' }}>
                                  <circle cx="8" cy="8" r="5.500" fill="var(--success)" />
                                </svg>
                                آنلاین
                              </span>
                            </td>
                            <td>میدان آزادی</td>
                            <td>۳ دقیقه پیش</td>
                            <td>
                              <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">برداشتن از گروه</button>
                            </td>
                          </tr>
                          <tr>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100284</Link></td>
                            <td><Plate serial="IR33-538s19" width={126} style={{ flex: 'none' }} /></td>
                            <td>
                              <span className="g v">
                                <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true" style={{ flex: 'none' }}>
                                  <circle cx="8" cy="8" r="5.500" fill="var(--success)" />
                                </svg>
                                آنلاین
                              </span>
                            </td>
                            <td>خیابان بعثت</td>
                            <td>۲ دقیقه پیش</td>
                            <td>
                              <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">برداشتن از گروه</button>
                            </td>
                          </tr>
                          <tr>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100253</Link></td>
                            <td><span className="m s" style={{ width: '126px', textAlign: 'center', flex: 'none' }}>بدون پلاک</span></td>
                            <td>
                              <span className="g o">
                                <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true" style={{ flex: 'none' }}>
                                  <circle cx="8" cy="8" r="4.500" fill="var(--surface)" stroke="var(--warning)" strokeWidth="2.500" />
                                </svg>
                                نامشخص
                              </span>
                            </td>
                            <td>یادگار امام</td>
                            <td>۴۷ دقیقه پیش</td>
                            <td>
                              <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">برداشتن از گروه</button>
                            </td>
                          </tr>
                          <tr>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100221</Link></td>
                            <td><Plate serial="IR11-618A23" width={126} style={{ flex: 'none' }} /></td>
                            <td>
                              <span className="g v">
                                <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true" style={{ flex: 'none' }}>
                                  <circle cx="8" cy="8" r="5.500" fill="var(--success)" />
                                </svg>
                                آنلاین
                              </span>
                            </td>
                            <td>بزرگراه آزادگان</td>
                            <td>۱ دقیقه پیش</td>
                            <td>
                              <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">برداشتن از گروه</button>
                            </td>
                          </tr>
                          <tr>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100270</Link></td>
                            <td><Plate serial="IR68-931A57" width={126} style={{ flex: 'none' }} /></td>
                            <td>
                              <span className="g v">
                                <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true" style={{ flex: 'none' }}>
                                  <circle cx="8" cy="8" r="5.500" fill="var(--success)" />
                                </svg>
                                آنلاین
                              </span>
                            </td>
                            <td>بزرگراه امام علی</td>
                            <td>همین الان</td>
                            <td>
                              <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">برداشتن از گروه</button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="sb" style={{ padding: '12px 20px', borderTop: '1px solid var(--line-soft)' }}>
                      <span className="m">۵ تا از ۱۳۲ دستگاه</span>
                      <button className="b" style={{ height: '36px' }} data-mock="more">بقیه دستگاه‌ها</button>
                    </div>
                  </section>
              )}
              {v.g_w2 && (
                <section className="c" style={{ overflow: 'hidden' }}>
                    <div className="sb wr" style={{ padding: '16px 20px' }}>
                      <div>
                        <h2 style={{ fontSize: '18px' }}>خودروهای سبک</h2>
                        <p className="m s">مالک: پیمان اسدی، ساخته‌شده در ۲ مهر ۱۴۰۵</p>
                      </div>
                      <div className="f">
                        <Link className="b" to="/commands">
                          <Icon name="command" />
                          فرمان گروهی
                        </Link>
                        <Link className="b" to="/reports">گزارش گروه</Link>
                        <Link className="b" to="/new-group">افزودن دستگاه</Link>
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '820px' }}>
                        <thead>
                          <tr>
                            <th scope="col">دستگاه</th>
                            <th scope="col">پلاک</th>
                            <th scope="col">وضعیت</th>
                            <th scope="col">مکان</th>
                            <th scope="col">آخرین پیام</th>
                            <th scope="col" />
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100267</Link></td>
                            <td><Plate serial="IR10-283f14" width={126} style={{ flex: 'none' }} /></td>
                            <td>
                              <span className="g x">
                                <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true" style={{ flex: 'none' }}>
                                  <path d="M4 4l8 8M12 4l-8 8" stroke="var(--danger)" strokeWidth="2.500" strokeLinecap="round" />
                                </svg>
                                آفلاین
                              </span>
                            </td>
                            <td>خیابان نواب</td>
                            <td>۲ روز پیش</td>
                            <td>
                              <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">برداشتن از گروه</button>
                            </td>
                          </tr>
                          <tr>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100248</Link></td>
                            <td><Plate serial="IR22-406T71" width={126} style={{ flex: 'none' }} /></td>
                            <td>
                              <span className="g v">
                                <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true" style={{ flex: 'none' }}>
                                  <circle cx="8" cy="8" r="5.500" fill="var(--success)" />
                                </svg>
                                آنلاین
                              </span>
                            </td>
                            <td>خیابان رسالت</td>
                            <td>همین الان</td>
                            <td>
                              <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">برداشتن از گروه</button>
                            </td>
                          </tr>
                          <tr>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100291</Link></td>
                            <td><Plate serial="IR55-862T35" width={126} style={{ flex: 'none' }} /></td>
                            <td>
                              <span className="g v">
                                <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true" style={{ flex: 'none' }}>
                                  <circle cx="8" cy="8" r="5.500" fill="var(--success)" />
                                </svg>
                                آنلاین
                              </span>
                            </td>
                            <td>خیابان نیایش</td>
                            <td>همین الان</td>
                            <td>
                              <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">برداشتن از گروه</button>
                            </td>
                          </tr>
                          <tr>
                            <td><Link className="k" style={{ color: 'var(--ink)' }} to="/device">5100214</Link></td>
                            <td><Plate serial="IR77-345A12" width={126} style={{ flex: 'none' }} /></td>
                            <td>
                              <span className="g v">
                                <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true" style={{ flex: 'none' }}>
                                  <circle cx="8" cy="8" r="5.500" fill="var(--success)" />
                                </svg>
                                آنلاین
                              </span>
                            </td>
                            <td>بزرگراه همت</td>
                            <td>همین الان</td>
                            <td>
                              <button className="b" style={{ height: '32px', padding: '0 12px' }} data-mock="remove">برداشتن از گروه</button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="sb" style={{ padding: '12px 20px', borderTop: '1px solid var(--line-soft)' }}>
                      <span className="m">۴ تا از ۶۴ دستگاه</span>
                      <button className="b" style={{ height: '36px' }} data-mock="more">بقیه دستگاه‌ها</button>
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
