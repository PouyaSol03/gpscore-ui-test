import { Link } from 'react-router-dom'
import exirLogo from '../assets/exir-logo.png'
import useFrameState from '../lib/useFrameState.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-flows.css?inline'

const initial = {
  checks: { c0: false },
}

export default function Verify() {
  const v = useFrameState(initial)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh', padding: '48px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
        <img src={exirLogo} alt="اکسیر ارتباط" style={{ height: '36px', width: 'auto', display: 'block' }} />
        <main className="c" style={{ width: '100%', maxWidth: '440px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <h1>تأیید شماره موبایل</h1>
            <p className="m">{"کد ۶ رقمی به "}<bdi dir="ltr">۰۹۱۲···۴۰۸۱</bdi>{" فرستاده شد"}</p>
          </div>
          <div dir="ltr" style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
            <input aria-label="رقم ۱" inputMode="numeric" maxLength="1" placeholder="۴" style={{ width: '52px', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '12px', textAlign: 'center', fontSize: '22px' }} />
            <input aria-label="رقم ۲" inputMode="numeric" maxLength="1" placeholder="۸" style={{ width: '52px', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '12px', textAlign: 'center', fontSize: '22px' }} />
            <input aria-label="رقم ۳" inputMode="numeric" maxLength="1" placeholder="۱" style={{ width: '52px', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '12px', textAlign: 'center', fontSize: '22px' }} />
            <input aria-label="رقم ۴" inputMode="numeric" maxLength="1" placeholder="·" style={{ width: '52px', height: '56px', border: '1px solid var(--primary)', borderRadius: '12px', textAlign: 'center', fontSize: '22px' }} />
            <input aria-label="رقم ۵" inputMode="numeric" maxLength="1" placeholder="·" style={{ width: '52px', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '12px', textAlign: 'center', fontSize: '22px' }} />
            <input aria-label="رقم ۶" inputMode="numeric" maxLength="1" placeholder="·" style={{ width: '52px', height: '56px', border: '1px solid var(--border-strong)', borderRadius: '12px', textAlign: 'center', fontSize: '22px' }} />
          </div>
          <div className="sb">
            <span className="m">ارسال دوباره تا ۱:۴۲</span>
            <button className="b" style={{ height: '36px' }} data-mock="done">تماس صوتی</button>
          </div>
          <label className="ckl">
            <input type="checkbox" checked={v.c0} onChange={v.c0_t} />
            <span>این دستگاه تا ۳۰ روز کد نخواهد</span>
          </label>
          <Link className="b bp" to="/org-pick" style={{ width: '100%', height: '44px' }}>تأیید و ادامه</Link>
          <p className="nt">پس از ۵ تلاش ناموفق، ورود ۱۵ دقیقه بسته می‌شود.</p>
        </main>
        <p className="m">{"شماره اشتباه است؟ "}<Link to="/signup">ویرایش شماره</Link></p>
      </div>
    </>
  )
}
