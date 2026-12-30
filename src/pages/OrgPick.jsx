import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import exirLogo from '../assets/exir-logo.png'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-flows.css?inline'

const initial = {
  checks: { c0: true },
}

export default function OrgPick() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh', padding: '48px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
        <img src={exirLogo} alt="اکسیر ارتباط" style={{ height: '36px', width: 'auto', display: 'block' }} />
        <main className="c" style={{ width: '100%', maxWidth: '480px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div><h1>انتخاب سازمان</h1><p className="m">این حساب عضو ۴ سازمان است و دسترسی هر کدام جداست</p></div>
          <div className="stk">
            <Link className="li" to="/dashboard" state={{ role: 'company' }} style={{ border: '1px solid var(--border)', borderRadius: '12px', padding: '14px 16px' }}>
              <span className="x1">
                <span className="k">اکسیر ارتباط</span>
                <span className="m s" style={{ display: 'block' }}>مدیر عملیات، همه پروژه‌ها</span>
              </span>
              <span className="g u">پیش‌فرض</span>
              <Icon name="back" />
            </Link>
            <Link className="li" to="/org-home" state={{ role: 'org' }} style={{ border: '1px solid var(--border)', borderRadius: '12px', padding: '14px 16px' }}>
              <span className="x1">
                <span className="k">ترابری سپهر</span>
                <span className="m s" style={{ display: 'block' }}>مدیر ناوگان، ۱۲ خودرو</span>
              </span>
              <span className="g n">مشتری</span>
              <Icon name="back" />
            </Link>
            <Link className="li" to="/fleet-dash" state={{ role: 'mehr' }} style={{ border: '1px solid var(--border)', borderRadius: '12px', padding: '14px 16px' }}>
              <span className="x1">
                <span className="k">پخش مهرآوران</span>
                <span className="m s" style={{ display: 'block' }}>مدیر ناوگان، ۶۴ خودرو</span>
              </span>
              <span className="g ">مشتری</span>
              <Icon name="back" />
            </Link>
            <Link className="li" to="/reseller" state={{ role: 'reseller' }} style={{ border: '1px solid var(--border)', borderRadius: '12px', padding: '14px 16px' }}>
              <span className="x1">
                <span className="k">نمایندگی اصفهان</span>
                <span className="m s" style={{ display: 'block' }}>همکار فروش، ۳۸۰ خودرو</span>
              </span>
              <span className="g ">نماینده</span>
              <Icon name="back" />
            </Link>
          </div>
          <label className="ckl">
            <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
            <span>دفعه بعد مستقیم وارد پیش‌فرض شو</span>
          </label>
        </main>
        <p className="m"><Link to="/login">ورود با حساب دیگر</Link></p>
      </div>
    </>
  )
}
