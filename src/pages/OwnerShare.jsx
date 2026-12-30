import { Component } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Plate from '../components/Plate.jsx'
import { VehicleMap } from '../map/parts.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-driver.css?inline'

export default class OwnerShare extends Component {
  state = { off: [], last: null }

  renderVals() {
    const { off, last } = this.state, n = 3 - off.length;
    const o = { cnt: n ? '۰۱۲۳'[n] + ' نفر دسترسی دارند' : 'هیچ‌کس دسترسی ندارد', ub: last === null ? 'none' : 'flex', undo: () => this.setState({ off: off.filter((i) => i !== last), last: null }) };
    [0, 1, 2].forEach((i) => { o['d' + i] = off.includes(i) ? 'none' : 'flex'; o['x' + i] = () => this.setState({ off: [...off, i], last: i }); });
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
            <div style={{ flex: 1 }}><h1 style={{ fontSize: '19px' }}>دسترسی خانواده</h1><p className="m s">پژو پارس</p></div>
          </header>
          <main style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <section className="c" style={{ overflow: 'hidden' }}>
              <VehicleMap id="5100236" names={false} controls="none" style={{ height: '130px' }} />
              <div className="sb" style={{ padding: '12px 16px' }}>
                <Plate serial="IR11-719b24" width={160} style={{ flex: 'none' }} />
                <span className="m s">آنچه این افراد می‌بینند</span>
              </div>
            </section>
            <section className="c" style={{ padding: '16px 20px 4px' }}>
              <h2 style={{ marginBottom: '8px' }}>{v.cnt}</h2>
              <ul style={{ listStyle: 'none' }}>
                <li style={{ display: v.d0, padding: '14px 0', borderTop: '1px solid var(--line-soft)', gap: '12px', alignItems: 'center' }}>
                  <span style={{ width: '44px', height: '44px', borderRadius: '22px', background: 'var(--neutral-soft)', display: 'grid', placeItems: 'center', fontWeight: 600, flex: 'none' }}>
                    آ
                  </span>
                  <span style={{ flex: 1, minWidth: '0' }}>
                    <span className="k">آرش شریفی</span>
                    <span style={{ display: 'block' }}>موقعیت زنده و تاریخچه</span>
                    <span className="m s">بدون پایان</span>
                  </span>
                  <button onClick={v.x0} className="b" style={{ height: '44px', padding: '0 12px', color: 'var(--danger)' }}>
                    لغو
                  </button>
                </li>
                <li style={{ display: v.d1, padding: '14px 0', borderTop: '1px solid var(--line-soft)', gap: '12px', alignItems: 'center' }}>
                  <span style={{ width: '44px', height: '44px', borderRadius: '22px', background: 'var(--neutral-soft)', display: 'grid', placeItems: 'center', fontWeight: 600, flex: 'none' }}>
                    ل
                  </span>
                  <span style={{ flex: 1, minWidth: '0' }}>
                    <span className="k">لاله شریفی</span>
                    <span style={{ display: 'block' }}>فقط موقعیت زنده</span>
                    <span className="m s">تا ۳۰ دی ۱۴۰۵</span>
                  </span>
                  <button onClick={v.x1} className="b" style={{ height: '44px', padding: '0 12px', color: 'var(--danger)' }}>
                    لغو
                  </button>
                </li>
                <li style={{ display: v.d2, padding: '14px 0', borderTop: '1px solid var(--line-soft)', gap: '12px', alignItems: 'center' }}>
                  <span style={{ width: '44px', height: '44px', borderRadius: '22px', background: 'var(--neutral-soft)', display: 'grid', placeItems: 'center', fontWeight: 600, flex: 'none' }}>
                    م
                  </span>
                  <span style={{ flex: 1, minWidth: '0' }}>
                    <span className="k">محسن عطایی</span>
                    <span style={{ display: 'block' }}>فقط هشدارها</span>
                    <span className="m s">تا ۱۰ دی ۱۴۰۵</span>
                  </span>
                  <button onClick={v.x2} className="b" style={{ height: '44px', padding: '0 12px', color: 'var(--danger)' }}>
                    لغو
                  </button>
                </li>
              </ul>
            </section>
            <p className="m s">با لغو، دسترسی همان لحظه قطع می‌شود. هر بار مشاهده تاریخچه برای شما ثبت می‌شود.</p>
            <div className="f" style={{ display: v.ub, background: 'var(--ink-fill)', color: '#FFF', borderRadius: '12px', padding: '4px 16px 4px 4px', justifyContent: 'space-between' }}>
              <span>دسترسی لغو شد</span>
              <button onClick={v.undo} style={{ height: '44px', padding: '0 16px', border: '0', background: 'none', color: 'var(--c-a9cbfa)', fontWeight: 600 }}>
                برگرداندن
              </button>
            </div>
          </main>
          <div style={{ position: 'absolute', bottom: '0', insetInline: '0', padding: '16px 20px 28px', background: 'var(--surface)', borderTop: '1px solid var(--line)' }}>
            <button className="b bp" style={{ width: '100%' }} data-mock="done">
              <Icon name="plus" />
              دعوت با شماره موبایل
            </button>
          </div>
        </div>
      </>
    )
  }
}
