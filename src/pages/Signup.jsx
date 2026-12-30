import { Link } from 'react-router-dom'
import exirLogo from '../assets/exir-logo.png'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-flows.css?inline'

const initial = {
  tabs: { kind: [2,0] },
  fields: { f0: "نگار", f1: "شریفی", f2: "", f3: "", f4: "", f5: "۰۹۱۲ ۳۴۵ ۴۰۸۱", f6: "" },
  checks: { c0: true, c1: true },
}

export default function Signup() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh', padding: '48px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
        <img src={exirLogo} alt="اکسیر ارتباط" style={{ height: '36px', width: 'auto', display: 'block' }} />
        <main className="c" style={{ width: '100%', maxWidth: '520px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div><h1>ایجاد حساب</h1><p className="m">کد تأیید به همین شماره موبایل پیامک می‌شود</p></div>
          <div className="sgm" role="group">
            <button onClick={v.kind_0} aria-pressed={v.kind_a0}>شخص حقیقی</button>
            <button onClick={v.kind_1} aria-pressed={v.kind_a1}>شرکت یا سازمان</button>
          </div>
          <div className="g2">
            <label className="fd"><span>نام</span><input type="text" placeholder="" value={v.f0} onChange={v.f0_s} /></label>
            <label className="fd">
              <span>نام خانوادگی</span>
              <input type="text" placeholder="" value={v.f1} onChange={v.f1_s} />
            </label>
          </div>
          {v.kind_w0 && (
            <label className="fd">
                <span>کد ملی</span>
                <input type="text" placeholder="۱۰ رقم" value={v.f2} onChange={v.f2_s} />
              </label>
          )}
          {v.kind_w1 && (
            <div className="g2">
                <label className="fd">
                  <span>نام شرکت</span>
                  <input type="text" placeholder="مطابق روزنامه رسمی" value={v.f3} onChange={v.f3_s} />
                </label>
                <label className="fd">
                  <span>شناسه ملی</span>
                  <input type="text" placeholder="۱۱ رقم" value={v.f4} onChange={v.f4_s} />
                </label>
              </div>
          )}
          <label className="fd">
            <span>شماره موبایل</span>
            <input type="text" placeholder="" value={v.f5} onChange={v.f5_s} />
            <span className="m s">با ۰۹ یا ۹۸+ پذیرفته می‌شود</span>
          </label>
          <label className="fd">
            <span>رمز عبور</span>
            <input type="password" placeholder="دست‌کم ۸ نویسه" value={v.f6} onChange={v.f6_s} />
          </label>
          <div className="c" style={{ padding: '14px 16px' }}>
            <label className="ckl">
              <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
              <span>
                خودروی من را هم ثبت کن
                <span className="m s" style={{ display: 'block' }}>پلاک و مدل در مرحله بعد پرسیده می‌شود</span>
              </span>
            </label>
          </div>
          <label className="ckl">
            <input type="checkbox" checked={v.c1} onChange={v.c1_t} />
            <span>شرایط استفاده و سیاست حریم خصوصی، نسخه ۳، را می‌پذیرم</span>
          </label>
          <Link className="b bp" to="/verify" style={{ width: '100%', height: '44px' }}>دریافت کد تأیید</Link>
        </main>
        <p className="m">{"حساب دارید؟ "}<Link to="/login">ورود</Link></p>
      </div>
    </>
  )
}
