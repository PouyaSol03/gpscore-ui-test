import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import LoginScene from '../components/LoginScene.jsx'
import exirLogo from '../assets/exir-logo.png'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/login.css?inline'

const initial = {
  tabs: { w: [2,0] },
  toggles: { ot: 0 },
  fields: { f0: "", f1: "", f2: "" },
  checks: { c0: false },
}

export default function Login() {
  const v = useFrameState(initial)
  const navigate = useNavigate()
  const [going, setGoing] = useState(false)
  // the truck drives off, then the next page opens
  const enter = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    e.preventDefault()
    setGoing(true)
  }
  useEffect(() => {
    if (!going) return
    const timer = setTimeout(() => navigate('/org-pick'), 480)
    return () => clearTimeout(timer)
  }, [going, navigate])
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="wr login" style={{ display: 'flex', minHeight: '100vh', padding: '8px', gap: '8px' }}>
          <main style={{ flex: '0 1 520px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '14px', padding: '48px 64px', display: 'flex', flexDirection: 'column' }}>
            <img src={exirLogo} alt="اکسیر ارتباط" style={{ height: '48px', width: 'auto', alignSelf: 'flex-start' }} />
            <div className="lg-form" style={{ margin: 'auto 0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ marginBottom: '4px' }}>
                <h1 style={{ fontSize: '28px' }}>ورود به سامانه</h1>
                <p className="m">موقعیت، مسیر و هشدار خودروهای شما</p>
              </div>
              <div className="lgw">
                <div className="sgm" role="group">
                  <button onClick={v.w_0} aria-pressed={v.w_a0}>رمز عبور</button>
                  <button onClick={v.w_1} aria-pressed={v.w_a1}>کد یک‌بارمصرف</button>
                </div>
              </div>
              {v.w_w0 && (
                <><label className="fd">
                    <span>موبایل یا نام کاربری</span>
                    <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="09xxxxxxxxx" value={v.f0} onChange={v.f0_s} />
                  </label><label className="fd">
                    <span>رمز عبور</span>
                    <input type="password" dir="ltr" style={{ textAlign: 'left' }} placeholder="" value={v.f1} onChange={v.f1_s} />
                  </label><div className="sb">
                    <label className="ckl">
                      <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
                      <span>این مرورگر را به خاطر بسپار</span>
                    </label>
                    <Link to="/recover">بازیابی رمز عبور</Link>
                  </div><Link className="b bp" to="/org-pick" onClick={enter} style={{ width: '100%', height: '48px' }}>ورود</Link></>
              )}
              {v.w_w1 && (
                <>{v.ot_off && (
                    <><label className="fd">
                        <span>شماره موبایل</span>
                        <input type="text" dir="ltr" style={{ textAlign: 'left' }} placeholder="09xxxxxxxxx" value={v.f2} onChange={v.f2_s} />
                      </label><button className="b bp" onClick={v.ot_do} style={{ width: '100%', height: '48px' }}>فرستادن کد</button></>
                  )}{v.ot_on && (
                    <><p className="m">
                        {"کد ۶ رقمی به "}
                        <bdi dir="ltr">۰۹۱۲···۳۴۵۶</bdi>
                        {" پیامک شد. "}
                        <button onClick={v.ot_un} style={{ border: '0', background: 'none', padding: '0', color: 'var(--primary-strong)' }}>
                          تغییر شماره
                        </button>
                      </p><div dir="ltr" style={{ display: 'flex', gap: '8px' }}>
                        <input aria-label="رقم ۱" inputMode="numeric" maxLength="1" style={{ flex: 1, minWidth: '0', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '10px', textAlign: 'center', fontSize: '20px', background: 'var(--surface)' }} />
                        <input aria-label="رقم ۲" inputMode="numeric" maxLength="1" style={{ flex: 1, minWidth: '0', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '10px', textAlign: 'center', fontSize: '20px', background: 'var(--surface)' }} />
                        <input aria-label="رقم ۳" inputMode="numeric" maxLength="1" style={{ flex: 1, minWidth: '0', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '10px', textAlign: 'center', fontSize: '20px', background: 'var(--surface)' }} />
                        <input aria-label="رقم ۴" inputMode="numeric" maxLength="1" style={{ flex: 1, minWidth: '0', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '10px', textAlign: 'center', fontSize: '20px', background: 'var(--surface)' }} />
                        <input aria-label="رقم ۵" inputMode="numeric" maxLength="1" style={{ flex: 1, minWidth: '0', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '10px', textAlign: 'center', fontSize: '20px', background: 'var(--surface)' }} />
                        <input aria-label="رقم ۶" inputMode="numeric" maxLength="1" style={{ flex: 1, minWidth: '0', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '10px', textAlign: 'center', fontSize: '20px', background: 'var(--surface)' }} />
                      </div><p className="m s">فرستادن دوباره تا ۱:۴۲</p><Link className="b bp" to="/org-pick" onClick={enter} style={{ width: '100%', height: '48px' }}>ورود</Link></>
                  )}</>
              )}
              <p className="m">{"حساب ندارید؟ "}<Link to="/signup">ایجاد حساب</Link></p>
            </div>
            <p className="m s">پشتیبانی: شنبه تا چهارشنبه، ۸ تا ۲۰</p>
          </main>
          <LoginScene go={going} />
        </div>
      </div>
    </>
  )
}
