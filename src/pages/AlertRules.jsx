import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import useFrameState from '../lib/useFrameState.js'
import { Chip, Maybe, Sub, To } from '../components/cells.jsx'
import { digits } from '../mock/format.js'
import { act, useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

const initial = {
  tabs: { t: [4,0] },
  rows: { t: [1,1,2,2,2,3,2] },
}

export default function AlertRules() {
  const v = useFrameState(initial)
  const db = useData()
  const LEVELS = ['', 'بحرانی', 'مهم', 'اطلاع‌رسانی']
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="alerts" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>قوانین هشدار</h1><p className="m">{`${digits(db.totals.rules + db.rules.length)} قانون، ۱٬۹۰۲ هشدار در ۳۰ روز`}</p></div>
                <div className="f wr"><Link className="b bp" to="/new-rule">قانون تازه</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/alerts">هشدارهای باز</Link>
                <Link to="/alert-rules" aria-current="page">قوانین هشدار</Link>
              </nav>
              <section className="c" style={{ overflow: 'hidden' }}>
                <div style={{ padding: '14px 20px' }}>
                  <div className="sgm" role="group">
                    <button onClick={v.t_0} aria-pressed={v.t_a0}>همه</button>
                    <button onClick={v.t_1} aria-pressed={v.t_a1}>بحرانی</button>
                    <button onClick={v.t_2} aria-pressed={v.t_a2}>مهم</button>
                    <button onClick={v.t_3} aria-pressed={v.t_a3}>اطلاع‌رسانی</button>
                  </div>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="t" style={{ minWidth: '960px' }}>
                    <thead>
                      <tr>
                        <th scope="col">قانون</th>
                        <th scope="col">شامل</th>
                        <th scope="col">شرط</th>
                        <th scope="col">به چه کسی</th>
                        <th scope="col">۳۰ روز</th>
                        <th scope="col">کاذب</th>
                        <th scope="col">فعال</th>
                      </tr>
                    </thead>
                    <tbody>
                      {db.rules.filter((r) => v.t_w0 || v[`t_w${LEVELS.indexOf(r.level)}`]).map((r) => (
                        <tr key={r.id}>
                          <th scope="row">{r.link ? <To to={r.link}>{r.name}</To> : r.name}<Sub>{r.level}</Sub></th>
                          <td>{r.scope}</td>
                          <td>{r.condition}</td>
                          <td>{r.to}</td>
                          <td>{r.count}</td>
                          <td><Maybe tone={r.falseTone}>{r.falseRate}</Maybe></td>
                          <td>
                            <button aria-pressed={r.on} title={r.on ? 'خاموش کردن' : 'روشن کردن'} onClick={() => act('edit', { kind: 'rules', id: r.id, patch: { on: !r.on } })} style={{ padding: 0, border: 0, background: 'none', font: 'inherit', cursor: 'pointer' }}>
                              <Chip tone={r.on ? 'v' : ''}>{r.on ? 'روشن' : 'خاموش'}</Chip>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
              <p className="nt o">«موتور روشن در توقف» ۳۱٪ هشدار کاذب دارد. زمان تأیید را از ۱۰ به ۱۵ دقیقه ببرید.</p>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
