import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

const initial = {
  tabs: { k: [3,0] },
  fields: { f0: "0935 000 1183", f1: "352093081428847" },
}

export default function InstFault() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link aria-label="بازگشت" to="/inst-jobs" style={{ width: '44px', height: '44px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface)', display: 'grid', placeItems: 'center', color: 'var(--ink)' }}>
            <Icon name="next" />
          </Link>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '19px' }}>بازدید و تشخیص</h1>
            <p className="m s">نوید کاوه، قطع ارتباط</p>
          </div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'hidden', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <section className="c" style={{ padding: '16px' }}>
            <h2 style={{ marginBottom: '4px' }}>چه دیدید؟</h2>
            <div>
              <div className="li">
                <span className="x1">
                  <span>برق دستگاه</span>
                  <span className="m s" style={{ display: 'block' }}>۱۲٫۴ ولت</span>
                </span>
                <span className="g v">سالم</span>
              </div>
              <div className="li">
                <span className="x1">
                  <span>سیم‌کارت</span>
                  <span className="m s" style={{ display: 'block' }}>بدون سیگنال</span>
                </span>
                <span className="g x">خراب</span>
              </div>
              <div className="li">
                <span className="x1">
                  <span>آنتن GPS</span>
                  <span className="m s" style={{ display: 'block' }}>۱۰ ماهواره</span>
                </span>
                <span className="g v">سالم</span>
              </div>
              <div className="li"><span className="x1"><span>پلمب</span></span><span className="g v">سالم</span></div>
            </div>
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <div className="stk" style={{ gap: '14px' }}>
              <h2>کار انجام‌شده</h2>
              <div className="sgm" role="group">
                <button onClick={v.k_0} aria-pressed={v.k_a0}>سیم‌کارت</button>
                <button onClick={v.k_1} aria-pressed={v.k_a1}>دستگاه</button>
                <button onClick={v.k_2} aria-pressed={v.k_a2}>تعمیرگاه</button>
              </div>
              {v.k_w0 && (
                <label className="fd">
                    <span>سیم‌کارت تازه</span>
                    <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f0} onChange={v.f0_s} />
                  </label>
              )}
              {v.k_w1 && (
                <label className="fd">
                    <span>IMEI تازه</span>
                    <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f1} onChange={v.f1_s} />
                  </label>
              )}
              {v.k_w2 && (
                <p className="m">دستگاه با رسید به تعمیرگاه می‌رود. مشتری دستگاه امانی می‌گیرد.</p>
              )}
              <button className="b" data-mock="upload">افزودن عکس</button>
            </div>
          </section>
        </main>
        <div style={{ flex: 'none', padding: '12px 20px 20px', background: 'var(--surface)', borderTop: '1px solid var(--line)', display: 'flex', gap: '8px' }}>
          <Link className="b bp" to="/inst-test" style={{ flex: 1, height: '52px' }}>تست و تحویل</Link>
        </div>
      </div>
    </>
  )
}
