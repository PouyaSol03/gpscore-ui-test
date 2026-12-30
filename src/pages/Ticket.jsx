import { Link } from 'react-router-dom'
import Plate from '../components/Plate.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarCompany from '../components/TopbarCompany.jsx'
import TicketRecord from '../records/TicketRecord.jsx'
import withRecord from '../records/withRecord.jsx'
import { SAMPLE, find } from '../lib/records.js'
import { act, useData } from '../mock/store.js'
import { Messages, useReply } from '../records/Conversation.jsx'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/base-1.css?inline'

export default withRecord(Ticket, TicketRecord, 'tickets')

function Ticket() {
  const ticket = find(useData().tickets, SAMPLE.tickets)
  const reply = useReply(ticket, true)
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="tickets" panel="company" /></div>
          <div className="col">
            <TopbarCompany />
            <main className="body">
              <header className="sb wr">
                <div><h1>موقعیت خودرو به‌روز نمی‌شود</h1><p className="m">تیکت ۲۲۱۴، نگار شریفی، ۴۲ دقیقه تا پایان مهلت</p></div>
                <div className="f wr"><Link className="b" to="/ticket-dept">ارجاع به واحد دیگر</Link></div>
              </header>
              <nav className="sn" aria-label="صفحه‌های این بخش">
                <Link to="/tickets" aria-current="page">تیکت‌ها</Link>
                <Link to="/complaints">شکایت‌ها</Link>
                <Link to="/survey">رضایت</Link>
                <Link to="/outage">وضعیت سرویس</Link>
                <Link to="/help">راهنما</Link>
              </nav>
              <nav className="stp" aria-label="مرحله‌ها">
                <Link className="cu" aria-current="step" to="/ticket"><i>۱</i>گزارش خرابی</Link>
                <Link className="" to="/repairs"><i>۲</i>تشخیص</Link>
                <Link className="" to="/device-swap"><i>۳</i>تعویض دستگاه</Link>
                <Link className="" to="/activate"><i>۴</i>تست و فعال‌سازی</Link>
              </nav>
              <div className="wr gp" style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="stk" style={{ flex: '999 1 560px' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>گفت‌وگو</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div style={{ maxWidth: '78%', alignSelf: 'flex-start', background: 'var(--canvas)', borderRadius: '14px', padding: '10px 14px' }}>
                          <span className="sb"><span className="k s">نگار شریفی</span><span className="m s">۰۹:۱۲</span></span>
                          <p>از دیروز ظهر ماشین روی نقشه در آزادی مانده، در حالی که الان خانه است.</p>
                        </div>
                        <div style={{ maxWidth: '78%', alignSelf: 'flex-end', background: 'var(--primary-soft)', borderRadius: '14px', padding: '10px 14px' }}>
                          <span className="sb"><span className="k s">سمیرا کاظمی</span><span className="m s">۰۹:۳۱</span></span>
                          <p>بررسی کردم. دستگاه برق دارد و پیام می‌فرستد، اما ماهواره پیدا نمی‌کند. لطفاً یک بار در فضای باز روشن کنید.</p>
                        </div>
                        <div style={{ maxWidth: '78%', alignSelf: 'flex-start', background: 'var(--canvas)', borderRadius: '14px', padding: '10px 14px' }}>
                          <span className="sb"><span className="k s">نگار شریفی</span><span className="m s">۰۹:۳۸</span></span>
                          <p>امتحان کردم، فرقی نکرد.</p>
                        </div>
                        <Messages ticket={ticket} />
                      </div>
                      <div style={{ marginTop: '16px' }}>
                        <label className="fd">
                          <span>پاسخ</span>
                          <textarea placeholder="پاسخ به مشتری" value={reply.text} onChange={(e) => reply.setText(e.target.value)} />
                        </label>
                        <div className="sb" style={{ marginTop: '10px' }}>
                          <button className="b" data-mock="upload">پیوست</button>
                          <button className="b bp" onClick={reply.send}>فرستادن</button>
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch">
                      <h2>تشخیص خودکار</h2>
                      <button className="b" style={{ height: '36px' }} data-mock="refresh">آزمون دوباره</button>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="t">
                        <thead><tr><th scope="col">آزمون</th><th scope="col">نتیجه</th><th scope="col">زمان</th></tr></thead>
                        <tbody>
                          <tr><th scope="row">ارتباط با سرور</th><td><span className="g v">سالم</span></td><td>۸ ثانیه پیش</td></tr>
                          <tr><th scope="row">برق اصلی</th><td><span className="g v">۱۲٫۶ ولت</span></td><td>۸ ثانیه پیش</td></tr>
                          <tr><th scope="row">سیم‌کارت و بسته</th><td><span className="g v">فعال</span></td><td>امروز</td></tr>
                          <tr><th scope="row">دریافت ماهواره</th><td><span className="g x">۰ ماهواره</span></td><td>از دیروز ۱۲:۴۰</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="stk" style={{ flex: '1 1 360px', maxWidth: '100%' }}>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>خودرو و دستگاه</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div style={{ marginBottom: '14px' }}><Plate serial="IR11-719b24" width={200} style={{ flex: 'none' }} /></div>
                      <dl className="kv">
                        <dt>خودرو</dt>
                        <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/vehicle">پژو پارس</Link></dd>
                        <dt>دستگاه</dt>
                        <dd><Link className="k" style={{ color: 'var(--ink)' }} to="/device">GT06N</Link></dd>
                        <dt>نصب</dt>
                        <dd>۱۲ تیر ۱۴۰۴، رضا مرادی</dd>
                        <dt>گارانتی</dt>
                        <dd><span className="g v">تا ۱۲ دی ۱۴۰۵</span></dd>
                        <dt>اشتراک</dt>
                        <dd><span className="g o">۶ روز مانده</span></dd>
                      </dl>
                    </div>
                  </section>
                  <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                    <div className="sb ch"><h2>اقدام</h2></div>
                    <div style={{ padding: '4px 20px 18px' }}>
                      <div className="stk">
                        <Link className="b" to="/commands">فرستادن فرمان راه‌اندازی مجدد</Link>
                        <Link className="b bp" to="/repairs">ارسال به تعمیر و تعویض</Link>
                        {!ticket.closed && (
                          <button className="b" onClick={() => act('edit', { kind: 'tickets', id: ticket.id, patch: { closed: true } })}>بستن تیکت</button>
                        )}
                        {ticket.closed && (
                          <p className="nt v">بسته شد. نظرسنجی برای مشتری رفت.</p>
                        )}
                      </div>
                    </div>
                  </section>
                </aside>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
