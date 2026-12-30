import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { act, useData } from '../mock/store.js'
import { SAMPLE, find } from '../lib/records.js'
import { Messages } from '../records/Conversation.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-3.css?inline'

export default function OwnerTicket() {
  const ticket = find(useData().tickets, SAMPLE.tickets)
  const confirm = async () => {
    if (await act('replyTicket', { id: ticket.id, body: 'زمان بازدید، امروز ۱۴:۰۰، مناسب است.' })) act('edit', { kind: 'tickets', id: ticket.id, patch: { visitConfirmed: true } })
  }
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ width: '390px', height: '844px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ flex: 'none', padding: '20px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link aria-label="بازگشت" to="/owner-home" style={{ width: '44px', height: '44px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface)', display: 'grid', placeItems: 'center', color: 'var(--ink)' }}>
            <Icon name="next" />
          </Link>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '19px' }}>پشتیبانی</h1>
            <p className="m s">تیکت ۲۲۱۴، پژو پارس</p>
          </div>
        </header>
        <main data-fit="" style={{ flex: 1, minHeight: '0', overflow: 'auto', padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ maxWidth: '78%', alignSelf: 'flex-end', background: 'var(--primary-soft)', borderRadius: '14px', padding: '10px 14px' }}>
              <span className="sb"><span className="k s">شما</span><span className="m s">۰۹:۱۲</span></span>
              <p>از دیروز ظهر ماشین روی نقشه در آزادی مانده.</p>
            </div>
            <div style={{ maxWidth: '78%', alignSelf: 'flex-start', background: 'var(--canvas)', borderRadius: '14px', padding: '10px 14px' }}>
              <span className="sb"><span className="k s">سمیرا، پشتیبانی</span><span className="m s">۰۹:۳۱</span></span>
              <p>دستگاه ماهواره پیدا نمی‌کند. در گارانتی رایگان عوض می‌شود.</p>
            </div>
            <Messages ticket={ticket} me="customer" />
          </div>
          <section className="c" style={{ padding: '16px' }}>
            <span className="k">تعویض دستگاه، رایگان</span>
            <p className="m s" style={{ margin: '4px 0 12px' }}>امروز ۱۴:۰۰، مهسا نوری به نشانی شما می‌آید</p>
            {!ticket.visitConfirmed && (
              <div className="f">
                  <button className="b bp" onClick={confirm} style={{ flex: 1 }}>تأیید زمان</button>
                  <button className="b" style={{ flex: 1 }} data-mock="menu">زمان دیگر</button>
                </div>
            )}
            {ticket.visitConfirmed && (
              <p className="nt v">تأیید شد. نیم ساعت قبل پیامک می‌آید.</p>
            )}
          </section>
          <section className="c" style={{ padding: '16px' }}>
            <div>
              <div className="li"><span className="x1"><span>ثبت مشکل تازه</span></span></div>
              <Link className="li" to="/owner-help"><span className="x1"><span>پرسش‌های پرتکرار</span></span></Link>
              <Link className="li" to="/owner-privacy"><span className="x1"><span>حریم خصوصی و دسترسی</span></span></Link>
              <div className="li">
                <span className="x1"><span>تماس تلفنی</span><span className="m s" style={{ display: 'block' }}>۸ تا ۲۰</span></span>
              </div>
            </div>
          </section>
        </main>
        <nav aria-label="منوی اپ" style={{ flex: 'none', display: 'flex', background: 'var(--surface)', borderTop: '1px solid var(--line)', padding: '6px 8px 14px' }}>
          <Link to="/owner-home" style={{ flex: 1, height: '52px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px', fontSize: '13px', textDecoration: 'none', color: 'var(--muted)', fontWeight: 400 }}>
            <Icon name="house" size={22} />
            خودروها
          </Link>
          <Link to="/owner-live" style={{ flex: 1, height: '52px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px', fontSize: '13px', textDecoration: 'none', color: 'var(--muted)', fontWeight: 400 }}>
            <Icon name="pin" size={22} />
            نقشه
          </Link>
          <Link to="/owner-alerts" style={{ flex: 1, height: '52px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px', fontSize: '13px', textDecoration: 'none', color: 'var(--muted)', fontWeight: 400 }}>
            <Icon name="bell" size={22} />
            هشدارها
          </Link>
          <Link to="/owner-ticket" aria-current="page" style={{ flex: 1, height: '52px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px', fontSize: '13px', textDecoration: 'none', color: 'var(--primary-strong)', fontWeight: 600 }}>
            <Icon name="chat" size={22} weight="fill" />
            پشتیبانی
          </Link>
        </nav>
      </div>
    </>
  )
}
