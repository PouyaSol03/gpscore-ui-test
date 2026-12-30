import { Component } from 'react'
import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarLive from '../components/TopbarLive.jsx'
import { act, useData } from '../mock/store.js'
import { useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import MapView from '../map/MapView.jsx'
import { fenceBounds } from '../map/shapes.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/new-geofence.css?inline'

const SHAPES = ['دایره', 'چندضلعی', 'مسیر']
const PROJECTS = ['راه‌داری شمال', 'پخش مرکزی', 'تاکسی شهری', 'خودروهای اداری']
const MAX = 40

/** `?id=` opens a stored area for editing. */
export default function NewGeofencePage() {
  const id = useSearchParams()[0].get('id')
  const fence = useData().geofences.find((x) => x.id === id)
  return <NewGeofence key={fence?.id} id={fence?.id} fence={fence} />
}

class NewGeofence extends Component {
  state = this.props.fence
    ? { t: SHAPES.indexOf(this.props.fence.shape), pts: this.props.fence.points, p: Math.max(0, PROJECTS.indexOf(this.props.fence.project)), nm: this.props.fence.name, sp: this.props.fence.speed ?? '', ds: this.props.fence.note ?? '', rd: +this.props.fence.radius || 600, wd: +this.props.fence.width || 150, hr: this.props.fence.hours ?? 'همیشه', nt: this.props.fence.notify ?? 'ورود یا خروج', done: false }
    : { t: 1, pts: [[35.7462, 51.3425], [35.7470, 51.3590], [35.7385, 51.3625], [35.7300, 51.3545], [35.7325, 51.3420]], p: 0, nm: '', sp: '60', ds: '', rd: 600, wd: 150, hr: 'همیشه', nt: 'ورود یا خروج', done: false }

  fit = fenceBounds({ shape: SHAPES[this.state.t], points: this.state.pts, radius: this.state.rd })

  renderVals() {
    const s = this.state, { t, pts } = s, o = { nm: s.nm, sp: s.sp, ds: s.ds, hr: s.hr, nt: s.nt, rd: s.rd, wd: s.wd }, fa = (s) => String(s).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]), set = (v) => this.setState({ ...v, done: false }), n = pts.length; const pick = (p, n, cur, set) => { for (let i = 0; i < n; i++) { const y = i === cur; o[p + i] = () => set(i); o[p + 'a' + i] = y ? 'true' : 'false'; o[p + 'b' + i] = y ? 'var(--primary-soft)' : 'var(--surface)'; o[p + 'c' + i] = y ? 'var(--primary)' : 'var(--border-strong)'; } };
    pick('p', 4, s.p, (i) => set({ p: i })); pick('t', 3, t, (i) => set({ t: i, pts: i === 0 ? pts.slice(0, 1) : pts }));
    [['sn', 'nm'], ['ss', 'sp'], ['sd', 'ds'], ['sh', 'hr'], ['st', 'nt']].forEach(([a, b]) => { o[a] = (e) => set({ [b]: e.target.value }); });
    o.sr = (e) => set({ rd: +e.target.value }); o.swd = (e) => set({ wd: +e.target.value }); o.rt = fa(s.rd) + ' متر'; o.wt = fa(s.wd) + ' متر';
    o.isc = t === 0; o.isp = t === 2; o.fit = this.fit
    const at = (i) => (p) => set({ pts: pts.map((q, k) => (k === i ? p : q)) })
    o.shapes = [
      ...(t === 0 && n ? [{ key: 'shape', type: 'circle', at: pts[0], radius: s.rd }] : []),
      ...(t === 1 && n > 1 ? [{ key: 'shape', type: 'area', points: pts }] : []),
      ...(t === 2 && n > 1 ? [{ key: 'width', type: 'line', points: pts, metres: s.wd, opacity: 0.25 }, { key: 'shape', type: 'line', points: pts, width: 3 }] : []),
      ...pts.map((p, i) => ({ key: `d${i}`, type: 'dot', at: p, onDrag: at(i) })),
    ]
    const need = [1, 3, 2][t] - n; o.nu = !n;
    o.tip = t === 0 ? (n ? 'برای جابه‌جایی مرکز، جای دیگری بزنید' : 'مرکز دایره را روی نقشه بزنید') : need > 0 ? 'روی نقشه بزنید، ' + fa(need) + ' نقطه دیگر لازم است' : n >= MAX ? 'بیشتر از ' + fa(MAX) + ' نقطه نمی‌شود' : fa(n) + ' نقطه. بزنید تا اضافه شود، بکشید تا جابه‌جا شود';
    o.add = (c) => { if (t === 0) set({ pts: [c] }); else if (n < MAX) set({ pts: [...pts, c] }) }
    o.undo = () => set({ pts: pts.slice(0, -1) }); o.clear = () => set({ pts: [] });
    o.why = s.done ? 'ذخیره شد و در لیست محدوده‌ها دیده می‌شود' : need > 0 ? 'شکل روی نقشه کامل نیست' : !s.nm.trim() ? 'نام محدوده لازم است' : ''; o.no = s.done || need > 0 || !s.nm.trim(); o.cta = s.done ? 'ذخیره شد' : 'ذخیره محدوده'; 
    o.save = async () => {
      const record = { name: s.nm.trim(), shape: SHAPES[t], points: pts, radius: t === 0 ? s.rd : 0, width: t === 2 ? s.wd : 0, speed: s.sp, note: s.ds, hours: s.hr, notify: s.nt, project: PROJECTS[s.p] }
      const { id } = this.props
      if (await (id ? act('edit', { kind: 'geofences', id, patch: record }) : act('add', { kind: 'geofences', record }))) this.setState({ done: true })
    }
    return o;
  }

  render() {
    const v = this.renderVals()
    return (
      <>
        <PageStyle css={css} />
        <div className="r " dir="rtl" style={{ minHeight: '100vh' }}>
          <div className="shell" style={{ minHeight: '100vh' }}>
            <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="fence" panel="live" /></div>
            <div className="col">
              <TopbarLive />
              <div className="wr" style={{ flex: 'none', display: 'flex', gap: '8px', height: 'calc(100vh - 84px)' }}>
                <section style={{ width: '376px', flex: 'none', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '14px', overflow: 'hidden', display: 'flex', flexDirection: 'column', minHeight: '0' }}>
                  <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <nav className="f s m" aria-label="مسیر صفحه">
                      <Link to="/geofences">محدوده‌ها</Link>
                      <Icon name="back" size={14} />
                      <span>{this.props.id ? 'ویرایش محدوده' : 'محدوده جدید'}</span>
                    </nav>
                    <h1>{this.props.id ? 'ویرایش محدوده' : 'محدوده جدید'}</h1>
                    <div>
                      <div style={{ fontWeight: 500, marginBottom: '6px' }}>نوع محدوده</div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                        <button onClick={v.t0} aria-pressed={v.ta0} style={{ height: '72px', borderRadius: '10px', border: `1px solid ${v.tc0}`, background: v.tb0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                          <Icon name="circleArea" size={22} />
                          دایره
                        </button>
                        <button onClick={v.t1} aria-pressed={v.ta1} style={{ height: '72px', borderRadius: '10px', border: `1px solid ${v.tc1}`, background: v.tb1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                          <Icon name="polygon" size={22} />
                          چندضلعی
                        </button>
                        <button onClick={v.t2} aria-pressed={v.ta2} style={{ height: '72px', borderRadius: '10px', border: `1px solid ${v.tc2}`, background: v.tb2, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                          <Icon name="path" size={22} />
                          مسیر
                        </button>
                      </div>
                    </div>
                    {v.isc && (
                      <label style={{ display: 'block' }}>
                          <span className="sb"><span style={{ fontWeight: 500 }}>شعاع</span><span className="k">{v.rt}</span></span>
                          <input type="range" dir="rtl" min="100" max="2000" step="50" value={v.rd} onChange={v.sr} style={{ width: '100%', accentColor: 'var(--primary)', margin: '10px 0 0' }} />
                        </label>
                    )}
                    {v.isp && (
                      <label style={{ display: 'block' }}>
                          <span className="sb"><span style={{ fontWeight: 500 }}>عرض راهرو</span><span className="k">{v.wt}</span></span>
                          <input type="range" dir="rtl" min="50" max="500" step="50" value={v.wd} onChange={v.swd} style={{ width: '100%', accentColor: 'var(--primary)', margin: '10px 0 0' }} />
                        </label>
                    )}
                    <div>
                      <div style={{ fontWeight: 500, marginBottom: '6px' }}>پروژه</div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))', gap: '8px' }}>
                        <button onClick={v.p0} aria-pressed={v.pa0} style={{ textAlign: 'start', minHeight: '44px', padding: '10px 14px', borderRadius: '10px', border: `1px solid ${v.pc0}`, background: v.pb0 }}>
                          <span style={{ fontWeight: 500 }}>راه‌داری شمال</span>
                        </button>
                        <button onClick={v.p1} aria-pressed={v.pa1} style={{ textAlign: 'start', minHeight: '44px', padding: '10px 14px', borderRadius: '10px', border: `1px solid ${v.pc1}`, background: v.pb1 }}>
                          <span style={{ fontWeight: 500 }}>پخش مرکزی</span>
                        </button>
                        <button onClick={v.p2} aria-pressed={v.pa2} style={{ textAlign: 'start', minHeight: '44px', padding: '10px 14px', borderRadius: '10px', border: `1px solid ${v.pc2}`, background: v.pb2 }}>
                          <span style={{ fontWeight: 500 }}>تاکسی شهری</span>
                        </button>
                        <button onClick={v.p3} aria-pressed={v.pa3} style={{ textAlign: 'start', minHeight: '44px', padding: '10px 14px', borderRadius: '10px', border: `1px solid ${v.pc3}`, background: v.pb3 }}>
                          <span style={{ fontWeight: 500 }}>خودروهای اداری</span>
                        </button>
                      </div>
                    </div>
                    <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <span className="k" style={{ fontWeight: 500 }}>نام</span>
                      <input type="text" value={v.nm} onChange={v.sn} placeholder="مثل محدوده انبار مرکزی" style={{ height: '44px', border: '1px solid var(--border-strong)', borderRadius: '10px', padding: '0 12px', background: 'var(--surface)', width: '100%', color: 'var(--ink)' }} />
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
                      <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <span className="k" style={{ fontWeight: 500 }}>
                          {"سقف سرعت، km/h "}
                          <span className="m" style={{ fontWeight: 400 }}>اختیاری</span>
                        </span>
                        <input type="text" dir="ltr" value={v.sp} onChange={v.ss} placeholder="" inputMode="numeric" style={{ height: '44px', border: '1px solid var(--border-strong)', borderRadius: '10px', padding: '0 12px', background: 'var(--surface)', width: '100%', color: 'var(--ink)', textAlign: 'right' }} />
                        <span className="s" style={{ color: 'var(--muted)', minHeight: '21px' }}>
                          بیشتر از این، رویداد سرعت غیرمجاز ثبت می‌شود
                        </span>
                      </label>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                        <label className="gf">
                          <span>ساعت فعال</span>
                          <select value={v.hr} onChange={v.sh}><option>همیشه</option><option>شنبه تا چهارشنبه، ۰۷ تا ۱۷</option><option>هر روز، ۰۶ تا ۲۲</option></select>
                        </label>
                        <label className="gf">
                          <span>خبر بده وقتی</span>
                          <select value={v.nt} onChange={v.st}>
                            <option>ورود یا خروج</option>
                            <option>فقط خروج</option>
                            <option>توقف بیش از ۳۰ دقیقه</option>
                            <option>خارج از ساعت فعال</option>
                          </select>
                        </label>
                      </div>
                      <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <span className="k" style={{ fontWeight: 500 }}>
                          {"توضیح "}
                          <span className="m" style={{ fontWeight: 400 }}>اختیاری</span>
                        </span>
                        <input type="text" value={v.ds} onChange={v.sd} placeholder="" style={{ height: '44px', border: '1px solid var(--border-strong)', borderRadius: '10px', padding: '0 12px', background: 'var(--surface)', width: '100%', color: 'var(--ink)' }} />
                      </label>
                    </div>
                  </div>
                  <div style={{ padding: '12px 20px 16px', borderTop: '1px solid var(--line)' }}>
                    <p className="m s" style={{ minHeight: '21px', marginBottom: '8px' }}>{v.why}</p>
                    <div className="f">
                      <button className="b bp" style={{ flex: 2 }} disabled={v.no} onClick={v.save}>{v.cta}</button>
                      <Link className="b" to="/geofences" style={{ flex: 1 }}>انصراف</Link>
                    </div>
                  </div>
                </section>
                <section style={{ border: '1px solid var(--border)', borderRadius: '14px', flex: '1 1 480px', minWidth: '0', minHeight: '520px', position: 'relative', overflow: 'hidden' }}>
                  <MapView label="نقشه برای رسم محدوده" onClick={v.add} shapes={v.shapes} fit={v.fit} fitKey={this.props.id} maxFit={16} />
                  <div className="c f wr" style={{ position: 'absolute', top: '16px', right: '16px', padding: '8px 16px 8px 8px', gap: '12px', boxShadow: '0 6px 16px rgba(27,34,64,.08)' }}>
                    <span role="status">{v.tip}</span>
                    <button className="b" style={{ height: '36px' }} onClick={v.undo} disabled={v.nu}>حذف نقطه آخر</button>
                    <button className="b" style={{ height: '36px' }} onClick={v.clear} disabled={v.nu}>پاک کردن</button>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </>
    )
  }
}
