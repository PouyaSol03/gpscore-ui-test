import { Link } from 'react-router-dom'
import exirLogo from '../assets/exir-logo.png'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-flows.css?inline'

const initial = {
  tabs: { step: [3,0] },
  fields: { f0: "", f1: "", f2: "" },
}

export default function Recover() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh', padding: '48px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
        <img src={exirLogo} alt="اکسیر ارتباط" style={{ height: '36px', width: 'auto', display: 'block' }} />
        <main className="c" style={{ width: '100%', maxWidth: '440px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div><h1>بازیابی رمز عبور</h1><p className="m">پس از تغییر رمز، همه نشست‌های دیگر بسته می‌شوند</p></div>
          {v.step_w0 && (
            <div className="stk" style={{ gap: '20px' }}>
                <label className="fd">
                  <span>شماره موبایل یا نام کاربری</span>
                  <input type="text" placeholder="۰۹…" value={v.f0} onChange={v.f0_s} />
                </label>
                <button className="b bp" style={{ width: '100%', height: '44px' }} onClick={v.step_1}>ارسال کد</button>
              </div>
          )}
          {v.step_w1 && (
            <div className="stk" style={{ gap: '20px' }}>
                <p>کد پیامک‌شده را وارد کنید</p>
                <div dir="ltr" style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                  <input aria-label="رقم ۱" inputMode="numeric" maxLength="1" placeholder="۴" style={{ width: '52px', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '12px', textAlign: 'center', fontSize: '22px' }} />
                  <input aria-label="رقم ۲" inputMode="numeric" maxLength="1" placeholder="۸" style={{ width: '52px', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '12px', textAlign: 'center', fontSize: '22px' }} />
                  <input aria-label="رقم ۳" inputMode="numeric" maxLength="1" placeholder="۱" style={{ width: '52px', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '12px', textAlign: 'center', fontSize: '22px' }} />
                  <input aria-label="رقم ۴" inputMode="numeric" maxLength="1" placeholder="·" style={{ width: '52px', height: '56px', border: '1px solid var(--primary)', borderRadius: '12px', textAlign: 'center', fontSize: '22px' }} />
                  <input aria-label="رقم ۵" inputMode="numeric" maxLength="1" placeholder="·" style={{ width: '52px', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '12px', textAlign: 'center', fontSize: '22px' }} />
                  <input aria-label="رقم ۶" inputMode="numeric" maxLength="1" placeholder="·" style={{ width: '52px', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '12px', textAlign: 'center', fontSize: '22px' }} />
                </div>
                <button className="b bp" style={{ width: '100%', height: '44px' }} onClick={v.step_2}>تأیید کد</button>
              </div>
          )}
          {v.step_w2 && (
            <div className="stk" style={{ gap: '20px' }}>
                <label className="fd">
                  <span>رمز تازه</span>
                  <input type="password" placeholder="دست‌کم ۸ نویسه" value={v.f1} onChange={v.f1_s} />
                </label>
                <label className="fd">
                  <span>تکرار رمز تازه</span>
                  <input type="password" placeholder="" value={v.f2} onChange={v.f2_s} />
                </label>
                <Link className="b bp" to="/login" style={{ width: '100%', height: '44px' }}>ثبت رمز و ورود</Link>
              </div>
          )}
        </main>
        <p className="m">{"رمز را به خاطر آوردید؟ "}<Link to="/login">ورود</Link></p>
      </div>
    </>
  )
}
