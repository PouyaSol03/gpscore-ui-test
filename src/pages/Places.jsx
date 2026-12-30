import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { useState } from 'react'
import { useMapData } from '../map/live.js'
import MapView from '../map/MapView.jsx'
import { placeShapes } from '../map/shapes.js'
import { digits } from '../mock/format.js'
import { act, removeWithUndo, useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  fields: { f0: "", f1: "انبار", f2: "", f3: "۱۰۰ متر" },
}

export default function Places() {
  const v = useFrameState(initial)
  const { places } = useMapData()
  const { places: added } = useData()
  const all = [...places, ...added]
  const [kind, setKind] = useState('همه')
  const [at, setAt] = useState()
  const [focus, setFocus] = useState()
  const [saved, setSaved] = useState(false)
  const save = async () => {
    if (!(await act('add', { kind: 'places', record: { name: v.f0.trim(), type: v.f1, address: v.f2, radius: v.f3, at } }))) return
    setSaved(true)
    setAt()
    v.f0_s({ target: { value: '' } })
  }
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="fence" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>نقاط مهم</h1><p className="m">نام این نقاط در سفرها، مسیرها و گزارش‌ها به جای نشانی می‌آید</p></div>
                <div className="f wr" />
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/geofences">محدوده‌ها</Link>
                <Link to="/routes">مسیرهای مجاز</Link>
                <Link to="/places" aria-current="page">نقاط مهم</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ overflow: 'hidden', flex: 'none' }}>
                    <MapView
                      label="نقاط مهم روی نقشه" style={{ height: '400px' }} wheel={false} onClick={setAt}
                      shapes={[...placeShapes(all.filter((p) => kind === 'همه' || p.type === kind)), ...(at ? [{ key: 'new', type: 'dot', at, label: v.f0 || 'نقطه تازه', color: 'danger', onDrag: setAt }] : [])]}
                      fit={focus ? [focus.at] : places.map((p) => p.at)} fitKey={focus?.id ?? ''}
                    />
                    <p className="m s" style={{ padding: '10px 20px' }}>برای نقطه تازه، جای آن را روی نقشه بزنید.</p>
                  </section>
                  <section className="c" style={{ overflow: 'hidden' }}>
                    <div style={{ padding: '14px 20px' }}>
                      <div className="sgm" role="group">
                        {['همه', 'انبار', 'شعبه', 'مشتری', 'تعمیرگاه', 'پارکینگ'].map((x) => (
                          <button key={x} onClick={() => setKind(x)} aria-pressed={kind === x}>{`${x} ${digits(x === 'همه' ? all.length : all.filter((p) => p.type === x).length)}`}</button>
                        ))}
                      </div>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t" style={{ minWidth: '680px' }}>
                        <thead>
                          <tr>
                            <th scope="col">نام</th>
                            <th scope="col">نوع</th>
                            <th scope="col">شعاع</th>
                            <th scope="col">توقف امروز</th>
                            <th scope="col">در مسیر مجاز</th>
                          </tr>
                        </thead>
                        <tbody>
                          {all.filter((p) => kind === 'همه' || p.type === kind).map((p) => (
                            <tr key={p.id}>
                              <th scope="row"><button className="k" style={{ border: 0, background: 'none', padding: 0, color: 'var(--ink)' }} title="نمایش روی نقشه" onClick={() => setFocus(p)}>{p.name}</button></th>
                              <td>{p.type}</td>
                              <td>{p.radius}</td>
                              <td>{p.visits ?? digits(0)}</td>
                              <td>{p.route
                                ? <Link className="k" style={{ color: 'var(--ink)' }} to="/routes">{p.route}</Link>
                                : <button className="b" style={{ height: '32px', padding: '0 12px' }} onClick={() => removeWithUndo('places', p.id, p.name)}>حذف</button>}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>نقطه تازه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk" style={{ gap: '14px' }}>
                        <label className="fd"><span>نام</span><input type="text" placeholder="" value={v.f0} onChange={v.f0_s} /></label>
                        <label className="fd">
                          <span>نوع</span>
                          <select value={v.f1} onChange={v.f1_s}>
                            <option value="انبار">انبار</option>
                            <option value="شعبه">شعبه</option>
                            <option value="مشتری">مشتری</option>
                            <option value="تعمیرگاه">تعمیرگاه</option>
                            <option value="پارکینگ">پارکینگ</option>
                          </select>
                        </label>
                        <label className="fd"><span>نشانی</span><input type="text" placeholder="" value={v.f2} onChange={v.f2_s} /></label>
                        <label className="fd">
                          <span>شعاع</span>
                          <input type="text" placeholder="" value={v.f3} onChange={v.f3_s} />
                          <span className="m s">توقف در این شعاع به نام همین نقطه ثبت می‌شود</span>
                        </label>
                        <button className="b bp" disabled={!at || !v.f0.trim()} onClick={save} style={{ width: '100%', height: '44px' }}>ثبت نقطه</button>
                        {(!at || !v.f0.trim()) && !saved && <p className="m s">{at ? 'نام نقطه لازم است' : 'جای نقطه را روی نقشه بزنید'}</p>}
                        {saved && !at && (
                          <div className="stk">
                              <p className="nt v">ثبت شد</p>
                              <Link className="b" to="/new-route">ساخت مسیر از این نقطه</Link>
                            </div>
                        )}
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
