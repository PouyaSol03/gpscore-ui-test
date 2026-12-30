import { Component } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarLive from '../components/TopbarLive.jsx'
import { act } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-health.css?inline'

export default class NewAccount extends Component {
  state = { nm: 'فرهاد سلیمی', ml: 'farhad@example.com', pw: '', r: 0, q: 1, x: 2, j: [0, 1], du: false, dv: '200', au: false, av: '5', done: false }

  renderVals() {
    const s = this.state, o = { nm: s.nm, ml: s.ml, pw: s.pw }, fa = (s) => String(s).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]), P = ["راه‌داری شمال", "پخش مرکزی", "تاکسی شهری", "خودروهای اداری"], set = (v) => this.setState({ ...v, done: false }); const pick = (p, n, cur, set) => { for (let i = 0; i < n; i++) { const y = i === cur; o[p + i] = () => set(i); o[p + 'a' + i] = y ? 'true' : 'false'; o[p + 'b' + i] = y ? 'var(--primary-soft)' : 'var(--surface)'; o[p + 'c' + i] = y ? 'var(--primary)' : 'var(--border-strong)'; } };
    pick('r', 3, s.r, (i) => set({ r: i })); pick('q', 3, s.q, (i) => set({ q: i })); pick('x', 4, s.x, (i) => set({ x: i }));
    [['sn', 'nm'], ['sl', 'ml'], ['sw', 'pw']].forEach(([a, b]) => { o[a] = (e) => set({ [b]: e.target.value }); });
    P.forEach((_, i) => { const y = s.j.includes(i); o['j' + i] = y; o['jt' + i] = () => set({ j: y ? s.j.filter((k) => k !== i) : [...s.j, i].sort() }); });
    ['d', 'a'].forEach((k) => { const u = s[k + 'u']; o[k + 'u'] = u; o[k + 'v'] = u ? '' : s[k + 'v']; o[k + 'g'] = u ? 'var(--fill)' : 'var(--surface)'; o[k + 't'] = () => set({ [k + 'u']: !u }); o[k + 's'] = (e) => set({ [k + 'v']: e.target.value.replace(/[^0-9]/g, '') }); o[k + 'n'] = u ? 'نامحدود' : fa(s[k + 'v'] || 0); });
    o.rep = s.r === 0; const pk = s.pw.length >= 8;
    o.ph = !s.pw ? 'دست‌کم ۸ نویسه' : pk ? 'قابل قبول' : fa(8 - s.pw.length) + ' نویسه مانده است'; o.pc = pk ? 'var(--success)' : 'var(--muted)';
    o.sn1 = s.nm || 'بدون نام'; o.ml1 = s.ml || '—'; o.rn = ['نماینده', 'کاربر', 'مشاهده‌گر'][s.r]; o.qn = ['مدیر پروژه', 'عضو', 'مشاهده‌گر'][s.q];
    o.pjn = s.j.length === 0 ? 'هیچ‌کدام' : s.j.length === 1 ? P[s.j[0]] : fa(s.j.length) + ' پروژه'; o.xn = ['بدون انقضا', '۶ فروردین ۱۴۰۶', '۶ دی ۱۴۰۶', 'انتخاب نشده'][s.x];
    o.why = s.done ? '' : !s.nm.trim() ? 'نام لازم است' : !s.ml.includes('@') ? 'ایمیل لازم است' : !pk ? 'رمز عبور لازم است' : ''; o.no = !!o.why || s.done; o.cta = s.done ? 'حساب ساخته شد' : 'ساخت حساب'; o.save = async () => { if (await act('add', { kind: 'accounts', record: { name: s.nm.trim(), email: s.ml.trim(), role: o.rn, limit: o.dn, expires: o.xn } })) this.setState({ done: true }) };
    return o;
  }

  render() {
    const v = this.renderVals()
    return (
      <>
        <PageStyle css={css} />
        <div className="r " dir="rtl" style={{ minHeight: '100vh' }}>
          <div className="shell" style={{ minHeight: '100vh' }}>
            <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="accounts" panel="live" /></div>
            <div className="col">
              <TopbarLive />
              <main className="body" style={{ gap: '16px' }}>
                <header className="sb wr">
                  <div>
                    <nav className="f s m" aria-label="مسیر صفحه">
                      <Link to="/accounts">حساب‌ها</Link>
                      <Icon name="back" size={14} />
                      <span>حساب جدید</span>
                    </nav>
                    <h1>حساب جدید</h1>
                  </div>
                </header>
                <div className="wr" style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div className="c" style={{ flex: '999 1 620px', minWidth: '0', overflow: 'hidden' }}>
                    <section className="wr" style={{ display: 'flex', gap: '24px', padding: '24px' }}>
                      <div style={{ flex: '0 0 168px' }}><h2>مشخصات</h2><p className="m s">ایمیل همان نام کاربری است</p></div>
                      <div style={{ flex: '1 1 380px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '16px' }}>
                          <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <span className="k" style={{ fontWeight: 500 }}>نام</span>
                            <input type="text" value={v.nm} onChange={v.sn} placeholder="" style={{ height: '44px', border: '1px solid var(--border-strong)', borderRadius: '10px', padding: '0 12px', background: 'var(--surface)', width: '100%', color: 'var(--ink)' }} />
                          </label>
                          <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <span className="k" style={{ fontWeight: 500 }}>ایمیل</span>
                            <input type="email" dir="ltr" value={v.ml} onChange={v.sl} placeholder="name@example.com" autoComplete="off" style={{ height: '44px', border: '1px solid var(--border-strong)', borderRadius: '10px', padding: '0 12px', background: 'var(--surface)', width: '100%', color: 'var(--ink)', textAlign: 'right' }} />
                          </label>
                        </div>
                        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <span className="k" style={{ fontWeight: 500 }}>رمز عبور</span>
                          <input type="password" dir="ltr" value={v.pw} onChange={v.sw} placeholder="" autoComplete="new-password" style={{ height: '44px', border: '1px solid var(--border-strong)', borderRadius: '10px', padding: '0 12px', background: 'var(--surface)', width: '100%', color: 'var(--ink)', textAlign: 'right' }} />
                          <span className="s" style={{ color: v.pc, minHeight: '21px' }}>{v.ph}</span>
                        </label>
                      </div>
                    </section>
                    <section className="wr" style={{ display: 'flex', gap: '24px', padding: '24px', borderTop: '1px solid var(--line-soft)' }}>
                      <div style={{ flex: '0 0 168px' }}><h2>نقش</h2><p className="m s">کل سامانه</p></div>
                      <div style={{ flex: '1 1 380px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))', gap: '8px' }}>
                          <button onClick={v.r0} aria-pressed={v.ra0} style={{ textAlign: 'start', minHeight: '44px', padding: '10px 14px', borderRadius: '10px', border: `1px solid ${v.rc0}`, background: v.rb0 }}>
                            <span style={{ fontWeight: 500 }}>نماینده</span>
                            <span className="m s" style={{ display: 'block' }}>حساب زیرمجموعه می‌سازد</span>
                          </button>
                          <button onClick={v.r1} aria-pressed={v.ra1} style={{ textAlign: 'start', minHeight: '44px', padding: '10px 14px', borderRadius: '10px', border: `1px solid ${v.rc1}`, background: v.rb1 }}>
                            <span style={{ fontWeight: 500 }}>کاربر</span>
                            <span className="m s" style={{ display: 'block' }}>دستگاه‌های خودش</span>
                          </button>
                          <button onClick={v.r2} aria-pressed={v.ra2} style={{ textAlign: 'start', minHeight: '44px', padding: '10px 14px', borderRadius: '10px', border: `1px solid ${v.rc2}`, background: v.rb2 }}>
                            <span style={{ fontWeight: 500 }}>مشاهده‌گر</span>
                            <span className="m s" style={{ display: 'block' }}>فقط دیدن</span>
                          </button>
                        </div>
                      </div>
                    </section>
                    <section className="wr" style={{ display: 'flex', gap: '24px', padding: '24px', borderTop: '1px solid var(--line-soft)' }}>
                      <div style={{ flex: '0 0 168px' }}><h2>پروژه‌ها</h2><p className="m s">یک یا چند پروژه</p></div>
                      <div style={{ flex: '1 1 380px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div style={{ border: '1px solid var(--line)', borderRadius: '10px', padding: '0 14px' }}>
                          <label className="f" style={{ height: '44px', borderTop: '0' }}>
                            <input type="checkbox" checked={v.j0} onChange={v.jt0} style={{ width: '18px', height: '18px', margin: '0', accentColor: 'var(--primary)' }} />
                            <span style={{ flex: 1 }}>راه‌داری شمال</span>
                          </label>
                          <label className="f" style={{ height: '44px', borderTop: '1px solid var(--line-soft)' }}>
                            <input type="checkbox" checked={v.j1} onChange={v.jt1} style={{ width: '18px', height: '18px', margin: '0', accentColor: 'var(--primary)' }} />
                            <span style={{ flex: 1 }}>پخش مرکزی</span>
                          </label>
                          <label className="f" style={{ height: '44px', borderTop: '1px solid var(--line-soft)' }}>
                            <input type="checkbox" checked={v.j2} onChange={v.jt2} style={{ width: '18px', height: '18px', margin: '0', accentColor: 'var(--primary)' }} />
                            <span style={{ flex: 1 }}>تاکسی شهری</span>
                          </label>
                          <label className="f" style={{ height: '44px', borderTop: '1px solid var(--line-soft)' }}>
                            <input type="checkbox" checked={v.j3} onChange={v.jt3} style={{ width: '18px', height: '18px', margin: '0', accentColor: 'var(--primary)' }} />
                            <span style={{ flex: 1 }}>خودروهای اداری</span>
                          </label>
                        </div>
                        <div>
                          <div style={{ fontWeight: 500, marginBottom: '6px' }}>نقش در این پروژه‌ها</div>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(110px,1fr))', gap: '8px' }}>
                            <button onClick={v.q0} aria-pressed={v.qa0} style={{ textAlign: 'start', minHeight: '44px', padding: '10px 14px', borderRadius: '10px', border: `1px solid ${v.qc0}`, background: v.qb0 }}>
                              <span style={{ fontWeight: 500 }}>مدیر پروژه</span>
                            </button>
                            <button onClick={v.q1} aria-pressed={v.qa1} style={{ textAlign: 'start', minHeight: '44px', padding: '10px 14px', borderRadius: '10px', border: `1px solid ${v.qc1}`, background: v.qb1 }}>
                              <span style={{ fontWeight: 500 }}>عضو</span>
                            </button>
                            <button onClick={v.q2} aria-pressed={v.qa2} style={{ textAlign: 'start', minHeight: '44px', padding: '10px 14px', borderRadius: '10px', border: `1px solid ${v.qc2}`, background: v.qb2 }}>
                              <span style={{ fontWeight: 500 }}>مشاهده‌گر</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </section>
                    <section className="wr" style={{ display: 'flex', gap: '24px', padding: '24px', borderTop: '1px solid var(--line-soft)' }}>
                      <div style={{ flex: '0 0 168px' }}><h2>محدودیت‌ها</h2><p className="m s">سقف و تاریخ پایان</p></div>
                      <div style={{ flex: '1 1 380px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div className="sb wr" style={{ minHeight: '44px' }}>
                          <span style={{ fontWeight: 500 }}>سقف دستگاه</span>
                          <span className="f" style={{ gap: '16px' }}>
                            <label className="f">
                              <input type="checkbox" checked={v.du} onChange={v.dt} style={{ width: '18px', height: '18px', margin: '0', accentColor: 'var(--primary)' }} />
                              نامحدود
                            </label>
                            <input aria-label="سقف دستگاه" type="text" inputMode="numeric" dir="ltr" value={v.dv} onChange={v.ds} disabled={v.du} style={{ height: '44px', border: '1px solid var(--border-strong)', borderRadius: '10px', padding: '0 12px', background: 'var(--surface)', width: '100%', color: 'var(--ink)', width: '96px', background: v.dg }} />
                          </span>
                        </div>
                        {v.rep && (
                          <div className="sb wr" style={{ minHeight: '44px' }}>
                              <span style={{ fontWeight: 500 }}>سقف ساخت حساب</span>
                              <span className="f" style={{ gap: '16px' }}>
                                <label className="f">
                                  <input type="checkbox" checked={v.au} onChange={v.at} style={{ width: '18px', height: '18px', margin: '0', accentColor: 'var(--primary)' }} />
                                  نامحدود
                                </label>
                                <input aria-label="سقف ساخت حساب" type="text" inputMode="numeric" dir="ltr" value={v.av} onChange={v.as} disabled={v.au} style={{ height: '44px', border: '1px solid var(--border-strong)', borderRadius: '10px', padding: '0 12px', background: 'var(--surface)', width: '100%', color: 'var(--ink)', width: '96px', background: v.ag }} />
                              </span>
                            </div>
                        )}
                        <div>
                          <div style={{ fontWeight: 500, marginBottom: '6px' }}>تاریخ انقضا</div>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(110px,1fr))', gap: '8px' }}>
                            <button onClick={v.x0} aria-pressed={v.xa0} style={{ textAlign: 'start', minHeight: '44px', padding: '10px 14px', borderRadius: '10px', border: `1px solid ${v.xc0}`, background: v.xb0 }}>
                              <span style={{ fontWeight: 500 }}>بدون انقضا</span>
                            </button>
                            <button onClick={v.x1} aria-pressed={v.xa1} style={{ textAlign: 'start', minHeight: '44px', padding: '10px 14px', borderRadius: '10px', border: `1px solid ${v.xc1}`, background: v.xb1 }}>
                              <span style={{ fontWeight: 500 }}>۳ ماه</span>
                            </button>
                            <button onClick={v.x2} aria-pressed={v.xa2} style={{ textAlign: 'start', minHeight: '44px', padding: '10px 14px', borderRadius: '10px', border: `1px solid ${v.xc2}`, background: v.xb2 }}>
                              <span style={{ fontWeight: 500 }}>۱ سال</span>
                            </button>
                            <button onClick={v.x3} aria-pressed={v.xa3} style={{ textAlign: 'start', minHeight: '44px', padding: '10px 14px', borderRadius: '10px', border: `1px solid ${v.xc3}`, background: v.xb3 }}>
                              <span style={{ fontWeight: 500 }}>تاریخ دلخواه</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </section>
                  </div>
                  <aside className="c" style={{ flex: '1 1 300px', padding: '20px' }}>
                    <h2>{v.sn1}</h2>
                    <p className="m s" style={{ marginBottom: '8px' }}><bdi dir="ltr">{v.ml1}</bdi></p>
                    <dl>
                      <div className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                        <dt className="m">نقش</dt>
                        <dd className="k">{v.rn}</dd>
                      </div>
                      <div className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                        <dt className="m">پروژه‌ها</dt>
                        <dd className="k">{v.pjn}</dd>
                      </div>
                      <div className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                        <dt className="m">نقش پروژه</dt>
                        <dd className="k">{v.qn}</dd>
                      </div>
                      <div className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                        <dt className="m">سقف دستگاه</dt>
                        <dd className="k">{v.dn}</dd>
                      </div>
                      {v.rep && (
                        <div className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                            <dt className="m">ساخت حساب</dt>
                            <dd className="k">{v.an}</dd>
                          </div>
                      )}
                      <div className="sb" style={{ padding: '10px 0', borderTop: '1px solid var(--line-soft)' }}>
                        <dt className="m">انقضا</dt>
                        <dd className="k">{v.xn}</dd>
                      </div>
                    </dl>
                    <button className="b bp" style={{ width: '100%', marginTop: '16px' }} disabled={v.no} onClick={v.save}>
                      {v.cta}
                    </button>
                    <p className="m s" style={{ marginTop: '8px', minHeight: '21px' }}>{v.why}</p>
                    <Link className="b" to="/accounts" style={{ width: '100%', marginTop: '4px', borderColor: 'transparent' }}>
                      انصراف
                    </Link>
                  </aside>
                </div>
              </main>
            </div>
          </div>
        </div>
      </>
    )
  }
}
