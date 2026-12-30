import { Component } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Plate from '../components/Plate.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/installer.css?inline'

export default class Installer extends Component {
  state = { c: [1, 1, 1, 1, 0, 0] }

  renderVals() {
    const c = this.state.c, n = c.reduce((a, b) => a + b, 0), o = { n: '۰۱۲۳۴۵۶'[n], p: n / 6, no: n < 6, yes: n === 6, cta: n < 6 ? 'فعال‌سازی پس از ' + '۰۱۲۳۴۵۶'[6 - n] + ' مورد دیگر' : 'فعال‌سازی و تحویل' };
    c.forEach((v, i) => { o['c' + i] = !!v; o['t' + i] = () => this.setState({ c: c.map((x, j) => (j === i ? 1 - x : x)) }); });
    return o;
  }

  render() {
    const v = this.renderVals()
    return (
      <>
        <PageStyle css={css} />
        <div className="r " dir="rtl" style={{ width: '390px', height: '844px', position: 'relative', overflow: 'hidden' }}>
          <header style={{ padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Link to="/inst-jobs" aria-label="بازگشت" style={{ color: 'var(--ink)', width: '44px', height: '44px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface)', display: 'grid', placeItems: 'center' }}>
              <Icon name="next" />
            </Link>
            <div style={{ flex: 1 }}>
              <h1 style={{ fontSize: '19px' }}>نصب ۲۲۱۳</h1>
              <p className="m s">۱۶:۳۰ تا ۱۷:۳۰، صادقیه</p>
            </div>
            <a href="tel:" aria-label="تماس با مشتری" style={{ width: '44px', height: '44px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface)', display: 'grid', placeItems: 'center', color: 'var(--ink)' }}>
              <Icon name="phone" />
            </a>
          </header>
          <main style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <section className="c" style={{ padding: '16px 20px' }}>
              <div className="sb">
                <Plate serial="IR44-415c86" width={175} style={{ flex: 'none' }} />
                <span style={{ textAlign: 'end' }}>
                  <span className="k">پژو ۲۰۷</span>
                  <span className="m s" style={{ display: 'block' }}>رضا محمدی</span>
                </span>
              </div>
            </section>
            <section className="c" style={{ padding: '16px 20px 4px' }}>
              <div className="sb" style={{ marginBottom: '12px' }}>
                <h2>چک‌لیست نصب</h2>
                <span className="m"><span>{v.n}</span>{" از ۶"}</span>
              </div>
              <div style={{ height: '6px', borderRadius: '3px', background: 'var(--neutral-soft)', marginBottom: '12px', overflow: 'hidden' }}>
                <div style={{ height: '6px', borderRadius: '3px', background: 'var(--primary)', transformOrigin: 'right', transform: `scaleX(${v.p})`, transition: 'transform 300ms cubic-bezier(.22,1,.36,1)' }} />
              </div>
              <ul style={{ listStyle: 'none' }}>
                <li style={{ borderTop: '1px solid var(--line-soft)' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '11px 0' }}>
                    <input type="checkbox" checked={v.c0} onChange={v.t0} style={{ width: '24px', height: '24px', margin: '0', flex: 'none', accentColor: 'var(--primary)' }} />
                    <span style={{ flex: 1 }}>
                      <span style={{ fontWeight: 500 }}>پلاک با خودرو یکی است</span>
                      <span className="m s" style={{ display: 'block' }}>۸۶ ص ۴۱۵ ایران ۴۴</span>
                    </span>
                  </label>
                </li>
                <li style={{ borderTop: '1px solid var(--line-soft)' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '11px 0' }}>
                    <input type="checkbox" checked={v.c1} onChange={v.t1} style={{ width: '24px', height: '24px', margin: '0', flex: 'none', accentColor: 'var(--primary)' }} />
                    <span style={{ flex: 1 }}>
                      <span style={{ fontWeight: 500 }}>سریال با حواله انبار یکی است</span>
                      <span className="m s" style={{ display: 'block' }}>IMEI …428847، حواله ۲۲۱۳</span>
                    </span>
                  </label>
                </li>
                <li style={{ borderTop: '1px solid var(--line-soft)' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '11px 0' }}>
                    <input type="checkbox" checked={v.c2} onChange={v.t2} style={{ width: '24px', height: '24px', margin: '0', flex: 'none', accentColor: 'var(--primary)' }} />
                    <span style={{ flex: 1 }}>
                      <span style={{ fontWeight: 500 }}>برق و اتصال‌ها</span>
                      <span className="m s" style={{ display: 'block' }}>۱۲٫۶ ولت، رله نصب نشده</span>
                    </span>
                  </label>
                </li>
                <li style={{ borderTop: '1px solid var(--line-soft)' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '11px 0' }}>
                    <input type="checkbox" checked={v.c3} onChange={v.t3} style={{ width: '24px', height: '24px', margin: '0', flex: 'none', accentColor: 'var(--primary)' }} />
                    <span style={{ flex: 1 }}>
                      <span style={{ fontWeight: 500 }}>داده معتبر رسید</span>
                      <span className="m s" style={{ display: 'block' }}>GPS با ۱۱ ماهواره، سیگنال خوب</span>
                    </span>
                  </label>
                </li>
                <li style={{ borderTop: '1px solid var(--line-soft)' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '11px 0' }}>
                    <input type="checkbox" checked={v.c4} onChange={v.t4} style={{ width: '24px', height: '24px', margin: '0', flex: 'none', accentColor: 'var(--primary)' }} />
                    <span style={{ flex: 1 }}>
                      <span style={{ fontWeight: 500 }}>ورودی‌ها آزمایش شد</span>
                      <span className="m s" style={{ display: 'block' }}>سوییچ و دکمه اضطراری</span>
                    </span>
                  </label>
                </li>
                <li style={{ borderTop: '1px solid var(--line-soft)' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '11px 0' }}>
                    <input type="checkbox" checked={v.c5} onChange={v.t5} style={{ width: '24px', height: '24px', margin: '0', flex: 'none', accentColor: 'var(--primary)' }} />
                    <span style={{ flex: 1 }}>
                      <span style={{ fontWeight: 500 }}>تأیید مشتری با پیامک</span>
                      <span className="m s" style={{ display: 'block' }}>کد به ۰۹۱۲···۴۰۸۱ می‌رود</span>
                    </span>
                  </label>
                </li>
              </ul>
            </section>
          </main>
          <div style={{ position: 'absolute', bottom: '0', insetInline: '0', padding: '16px 20px 28px', background: 'var(--surface)', borderTop: '1px solid var(--line)' }}>
            <div className="f" style={{ marginBottom: '12px' }}>
              <button className="b" style={{ flex: 1 }} data-mock="upload">
                <Icon name="camera" />
                عکس
              </button>
              <button className="b" style={{ flex: 1 }} data-mock="done">ناسازگاری دارد</button>
            </div>
            {v.no && (
              <button className="b bp" style={{ width: '100%' }} disabled={v.no}>{v.cta}</button>
            )}
            {v.yes && (
              <Link className="b bp" to="/inst-test" style={{ width: '100%' }}>تست دستگاه</Link>
            )}
          </div>
        </div>
      </>
    )
  }
}
