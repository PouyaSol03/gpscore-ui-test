import { Component } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Plate from '../components/Plate.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-driver.css?inline'

export default class OwnerRenew extends Component {
  state = { m: 12, sim: true }

  renderVals() {
    const { m, sim } = this.state, f = (n) => Math.round(n).toLocaleString('fa-IR');
    const o = { sim, tsim: () => this.setState({ sim: !sim }), simp: f(m * 15000), end: { 3: '۱۲ فروردین ۱۴۰۶', 6: '۱۲ تیر ۱۴۰۶', 12: '۱۲ دی ۱۴۰۶' }[m], tot: f(({ 3: 150000, 6: 270000, 12: 480000 }[m] + (sim ? m * 15000 : 0)) * 1.1) };
    [3, 6, 12].forEach((k) => { const s = k === m; o['m' + k] = () => this.setState({ m: k }); o['a' + k] = s ? 'true' : 'false'; o['b' + k] = s ? 'var(--primary)' : 'var(--line)'; o['g' + k] = s ? 'var(--primary-soft)' : 'var(--surface)'; o['r' + k] = s ? '6px solid var(--primary)' : '1.5px solid var(--faint)'; });
    return o;
  }

  render() {
    const v = this.renderVals()
    return (
      <>
        <PageStyle css={css} />
        <div className="r " dir="rtl" style={{ width: '390px', height: '844px', position: 'relative', overflow: 'hidden' }}>
          <header style={{ padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Link to="/owner-home" aria-label="بازگشت" style={{ color: 'var(--ink)', width: '44px', height: '44px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface)', display: 'grid', placeItems: 'center' }}>
              <Icon name="next" />
            </Link>
            <div style={{ flex: 1 }}><h1 style={{ fontSize: '19px' }}>تمدید اشتراک</h1></div>
          </header>
          <main style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <section className="c" style={{ padding: '20px' }}>
              <div className="sb">
                <Plate serial="IR11-719b24" width={175} style={{ flex: 'none' }} />
                <span style={{ textAlign: 'end', whiteSpace: 'nowrap' }}>
                  <span className="k" style={{ fontSize: '28px', lineHeight: '1.2', display: 'block' }}>۶ روز</span>
                  <span className="m s">تا ۱۲ دی ۱۴۰۵</span>
                </span>
              </div>
              <div role="img" aria-label="۶ روز از ۳۶۵ روز مانده" style={{ height: '8px', borderRadius: '4px', background: 'var(--neutral-soft)', margin: '16px 0 8px' }}>
                <div style={{ width: '98%', height: '8px', borderRadius: '4px', background: 'var(--amber)' }} />
              </div>
              <p className="m s">پژو پارس، اشتراک سالانه</p>
            </section>
            <section style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h2>مدت تمدید</h2>
              <button onClick={v.m12} aria-pressed={v.a12} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', textAlign: 'start', padding: '12px 16px', borderRadius: '12px', border: `1.5px solid ${v.b12}`, background: v.g12 }}>
                <span style={{ width: '20px', height: '20px', borderRadius: '10px', border: v.r12, background: 'var(--surface)', flex: 'none' }} />
                <span style={{ flex: 1 }}>
                  <span className="k">۱۲ ماه</span>
                  <span className="m s" style={{ display: 'block' }}>ماهی ۴۰ هزار تومان</span>
                </span>
                <span className="k">۴۸۰٬۰۰۰</span>
              </button>
              <button onClick={v.m6} aria-pressed={v.a6} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', textAlign: 'start', padding: '12px 16px', borderRadius: '12px', border: `1.5px solid ${v.b6}`, background: v.g6 }}>
                <span style={{ width: '20px', height: '20px', borderRadius: '10px', border: v.r6, background: 'var(--surface)', flex: 'none' }} />
                <span style={{ flex: 1 }}>
                  <span className="k">۶ ماه</span>
                  <span className="m s" style={{ display: 'block' }}>ماهی ۴۵ هزار تومان</span>
                </span>
                <span className="k">۲۷۰٬۰۰۰</span>
              </button>
              <button onClick={v.m3} aria-pressed={v.a3} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', textAlign: 'start', padding: '12px 16px', borderRadius: '12px', border: `1.5px solid ${v.b3}`, background: v.g3 }}>
                <span style={{ width: '20px', height: '20px', borderRadius: '10px', border: v.r3, background: 'var(--surface)', flex: 'none' }} />
                <span style={{ flex: 1 }}>
                  <span className="k">۳ ماه</span>
                  <span className="m s" style={{ display: 'block' }}>ماهی ۵۰ هزار تومان</span>
                </span>
                <span className="k">۱۵۰٬۰۰۰</span>
              </button>
            </section>
            <label className="c f" style={{ padding: '12px 16px', gap: '12px' }}>
              <input type="checkbox" checked={v.sim} onChange={v.tsim} style={{ width: '20px', height: '20px', margin: '0', accentColor: 'var(--primary)' }} />
              <span style={{ flex: 1 }}>
                بسته سیم‌کارت دستگاه
                <span className="m s" style={{ display: 'block' }}>جدا از اشتراک، ماهی ۱۵ هزار تومان</span>
              </span>
              <span>{v.simp}</span>
            </label>
            <p className="m s">
              {"۶ روز باقی‌مانده از بین نمی‌رود. پایان تازه: "}
              <span style={{ color: 'var(--ink)', fontWeight: 600 }}>{v.end}</span>
            </p>
          </main>
          <div style={{ position: 'absolute', bottom: '0', insetInline: '0', padding: '16px 20px 28px', background: 'var(--surface)', borderTop: '1px solid var(--line)' }}>
            <div className="sb" style={{ marginBottom: '12px' }}>
              <span className="m">با ۱۰٪ مالیات</span>
              <span><span className="k" style={{ fontSize: '22px' }}>{v.tot}</span>{' '}<span className="m s">تومان</span></span>
            </div>
            <Link to="/owner-paid" className="b bp" style={{ width: '100%' }}>پرداخت</Link>
          </div>
        </div>
      </>
    )
  }
}
