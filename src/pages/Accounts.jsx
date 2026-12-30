import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Sidebar from '../components/Sidebar.jsx'
import TopbarLive from '../components/TopbarLive.jsx'
import useFrameState from '../lib/useFrameState.js'
import { Sub } from '../components/cells.jsx'
import { digits } from '../mock/format.js'
import { removeWithUndo, useData } from '../mock/store.js'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/group-accounts.css?inline'

const initial = {
  tabs: { s: [4,0], a: [5,2] },
  toggles: { pw1: 0, dl1: 0, pw2: 0, dl2: 0, pw3: 0, dl3: 0, pw4: 0, dl4: 0 },
  blocks: { s: [1,1,2,3,3] },
}

export default function Accounts() {
  const v = useFrameState(initial)
  const { accounts } = useData()
  return (
    <>
      <PageStyle css={css} />
      <div className="r" dir="rtl" style={{ minHeight: '100vh' }}>
        <div className="shell" style={{ minHeight: '100vh' }}>
          <div className="sd" style={{ flex: 'none', width: '240px' }}><Sidebar active="accounts" panel="live" /></div>
          <div className="col">
            <TopbarLive />
            <main className="body">
              <header className="sb wr">
                <div><h1>حساب‌ها</h1><p className="m">{`${digits(5 + accounts.length)} حساب، سطح دسترسی و سقف هر کدام جداست`}</p></div>
                <div className="f wr">
                  <Link className="b bp" to="/new-account">
                    <Icon name="plus" />
                    حساب جدید
                  </Link>
                </div>
              </header>
              <div className="wr" style={{ display: 'flex', gap: '8px', alignItems: 'stretch' }}>
                <section className="c" style={{ flex: '2 1 620px', minWidth: '0', overflow: 'hidden' }}>
                  <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--line-soft)' }}>
                    <div className="sgm" role="group">
                      <button onClick={v.s_0} aria-pressed={v.s_a0}>{`همه ${digits(5 + accounts.length)}`}</button>
                      <button onClick={v.s_1} aria-pressed={v.s_a1}>مدیر ۲</button>
                      <button onClick={v.s_2} aria-pressed={v.s_a2}>نماینده ۱</button>
                      <button onClick={v.s_3} aria-pressed={v.s_a3}>کاربر ۲</button>
                    </div>
                  </div>
                  <button className="lr" style={{ display: v.s_b0, padding: '16px 20px' }} onClick={v.a_0} aria-pressed={v.a_a0}>
                    <span className="av">س</span>
                    <span style={{ flex: '1.3', minWidth: '0' }}>
                      <span className="k" style={{ display: 'block' }}>سمیرا کاظمی</span>
                      <span className="m s" dir="ltr" style={{ display: 'block', textAlign: 'right' }}>samira@example.com</span>
                    </span>
                    <span style={{ flex: '.7' }}>مدیر سیستم</span>
                    <span style={{ flex: '.8' }}><span className="m s" style={{ display: 'block' }}>دستگاه</span>نامحدود</span>
                    <span style={{ flex: '.8' }}><span className="m s" style={{ display: 'block' }}>انقضا</span>بدون انقضا</span>
                  </button>
                  <button className="lr" style={{ display: v.s_b1, padding: '16px 20px' }} onClick={v.a_1} aria-pressed={v.a_a1}>
                    <span className="av">ن</span>
                    <span style={{ flex: '1.3', minWidth: '0' }}>
                      <span className="k" style={{ display: 'block' }}>نازنین راد</span>
                      <span className="m s" dir="ltr" style={{ display: 'block', textAlign: 'right' }}>nazanin@example.com</span>
                    </span>
                    <span style={{ flex: '.7' }}>مدیر سیستم</span>
                    <span style={{ flex: '.8' }}><span className="m s" style={{ display: 'block' }}>دستگاه</span>نامحدود</span>
                    <span style={{ flex: '.8' }}><span className="m s" style={{ display: 'block' }}>انقضا</span>بدون انقضا</span>
                  </button>
                  <button className="lr" style={{ display: v.s_b2, padding: '16px 20px' }} onClick={v.a_2} aria-pressed={v.a_a2}>
                    <span className="av">پ</span>
                    <span style={{ flex: '1.3', minWidth: '0' }}>
                      <span className="k" style={{ display: 'block' }}>پیمان اسدی</span>
                      <span className="m s" dir="ltr" style={{ display: 'block', textAlign: 'right' }}>peyman@example.com</span>
                    </span>
                    <span style={{ flex: '.7' }}>نماینده</span>
                    <span style={{ flex: '.8' }}><span className="m s" style={{ display: 'block' }}>دستگاه</span>۱۸۸ از ۲۰۰</span>
                    <span style={{ flex: '.8' }}><span className="m s" style={{ display: 'block' }}>انقضا</span>۳۰ اسفند ۱۴۰۵</span>
                  </button>
                  <button className="lr" style={{ display: v.s_b3, padding: '16px 20px' }} onClick={v.a_3} aria-pressed={v.a_a3}>
                    <span className="av">س</span>
                    <span style={{ flex: '1.3', minWidth: '0' }}>
                      <span className="k" style={{ display: 'block' }}>سامانه ERP</span>
                      <span className="m s" dir="ltr" style={{ display: 'block', textAlign: 'right' }}>erp@example.com</span>
                    </span>
                    <span style={{ flex: '.7' }}>کاربر</span>
                    <span style={{ flex: '.8' }}><span className="m s" style={{ display: 'block' }}>دستگاه</span>نامحدود</span>
                    <span style={{ flex: '.8' }}><span className="m s" style={{ display: 'block' }}>انقضا</span>بدون انقضا</span>
                  </button>
                  <button className="lr" style={{ display: v.s_b4, padding: '16px 20px' }} onClick={v.a_4} aria-pressed={v.a_a4}>
                    <span className="av">ج</span>
                    <span style={{ flex: '1.3', minWidth: '0' }}>
                      <span className="k" style={{ display: 'block' }}>جواد نعمتی</span>
                      <span className="m s" dir="ltr" style={{ display: 'block', textAlign: 'right' }}>javad@example.com</span>
                    </span>
                    <span style={{ flex: '.7' }}>مشاهده‌گر</span>
                    <span style={{ flex: '.8' }}><span className="m s" style={{ display: 'block' }}>دستگاه</span>۴۸</span>
                    <span style={{ flex: '.8' }}><span className="m s" style={{ display: 'block' }}>انقضا</span>۱۵ بهمن ۱۴۰۵</span>
                  </button>
                  {accounts.filter((x) => v.s_w0 || (v.s_w2 && x.role === 'نماینده') || (v.s_w3 && x.role !== 'نماینده')).map((x) => (
                    <div className="lr" key={x.id} style={{ display: 'flex', padding: '16px 20px' }}>
                      <span className="av">{x.name[0]}</span>
                      <span style={{ flex: '1.3', minWidth: '0' }}><span className="k" style={{ display: 'block' }}>{x.name}</span><span className="m s" dir="ltr" style={{ display: 'block', textAlign: 'right' }}>{x.email}</span></span>
                      <span style={{ flex: '.7' }}>{x.role}</span>
                      <span style={{ flex: '.8' }}><Sub>دستگاه</Sub>{x.limit}</span>
                      <span style={{ flex: '.8' }}><Sub>انقضا</Sub>{x.expires}</span>
                      <button className="b" style={{ height: '32px', padding: '0 12px' }} onClick={() => removeWithUndo('accounts', x.id, x.name)}>حذف</button>
                    </div>
                  ))}
                </section>
                <section className="c" style={{ flex: '1 1 340px', minWidth: '0', overflow: 'hidden' }}>
                  {v.a_w0 && (
                    <div style={{ padding: '20px' }} className="stk">
                        <div className="f" style={{ gap: '12px' }}>
                          <span className="av" style={{ width: '48px', height: '48px', borderRadius: '24px', fontSize: '18px' }}>س</span>
                          <div>
                            <h2 style={{ fontSize: '18px' }}>سمیرا کاظمی</h2>
                            <p className="m s">مدیر سیستم، آخرین ورود امروز ۱۵:۳۰</p>
                          </div>
                        </div>
                        <div style={{ margin: '12px 0' }}>
                          <dl className="kv">
                            <dt>پروژه‌ها</dt>
                            <dd>همه پروژه‌ها</dd>
                            <dt>سقف دستگاه</dt>
                            <dd>نامحدود</dd>
                            <dt>ساخت زیرحساب</dt>
                            <dd>نامحدود</dd>
                            <dt>انقضا</dt>
                            <dd>بدون انقضا</dd>
                            <dt>وضعیت</dt>
                            <dd><span className="g v">فعال</span></dd>
                          </dl>
                        </div>
                        <p className="nt">این حساب خود شماست. ویرایش آن در پروفایل است.</p>
                        <Link className="b" to="/profile">پروفایل من</Link>
                      </div>
                  )}
                  {v.a_w1 && (
                    <><div style={{ padding: '20px' }} className="stk">
                        <div className="f" style={{ gap: '12px' }}>
                          <span className="av" style={{ width: '48px', height: '48px', borderRadius: '24px', fontSize: '18px' }}>ن</span>
                          <div>
                            <h2 style={{ fontSize: '18px' }}>نازنین راد</h2>
                            <p className="m s">مدیر سیستم، آخرین ورود امروز ۱۴:۰۲</p>
                          </div>
                        </div>
                        <div style={{ margin: '12px 0' }}>
                          <dl className="kv">
                            <dt>پروژه‌ها</dt>
                            <dd>همه پروژه‌ها</dd>
                            <dt>سقف دستگاه</dt>
                            <dd>نامحدود</dd>
                            <dt>ساخت زیرحساب</dt>
                            <dd>نامحدود</dd>
                            <dt>انقضا</dt>
                            <dd>بدون انقضا</dd>
                            <dt>وضعیت</dt>
                            <dd><span className="g v">فعال</span></dd>
                          </dl>
                        </div>
                        <div className="stk">
                          <Link className="b bp" to="/org-pick">ورود به این حساب</Link>
                          <div className="f">
                            <Link className="b" to="/devices" style={{ flex: 1 }}>دستگاه‌ها</Link>
                            <Link className="b" to="/new-account" style={{ flex: 1 }}>ویرایش</Link>
                          </div>
                        </div>
                      </div><div style={{ padding: '16px 20px', borderTop: '1px solid var(--line-soft)' }} className="stk">
                        {v.pw1_off && (
                          <button className="b" onClick={v.pw1_do} style={{ width: '100%' }}>تغییر رمز عبور</button>
                        )}
                        {v.pw1_on && (
                          <p className="nt v">پیوند تغییر رمز فرستاده شد</p>
                        )}
                        {v.dl1_off && (
                          <button className="b" style={{ width: '100%', color: 'var(--danger)' }} onClick={v.dl1_do}>غیرفعال کردن حساب</button>
                        )}
                        {v.dl1_on && (
                          <div className="nt x">
                              <p style={{ marginBottom: '10px' }}>ورود این حساب بسته می‌شود. داده و سابقه می‌ماند.</p>
                              <div className="f">
                                <button className="b" style={{ color: 'var(--danger)' }} data-mock="done">غیرفعال شود</button>
                                <button className="b" onClick={v.dl1_un}>انصراف</button>
                              </div>
                            </div>
                        )}
                      </div></>
                  )}
                  {v.a_w2 && (
                    <><div style={{ padding: '20px' }} className="stk">
                        <div className="f" style={{ gap: '12px' }}>
                          <span className="av" style={{ width: '48px', height: '48px', borderRadius: '24px', fontSize: '18px' }}>پ</span>
                          <div><h2 style={{ fontSize: '18px' }}>پیمان اسدی</h2><p className="m s">نماینده، آخرین ورود امروز ۱۱:۱۲</p></div>
                        </div>
                        <div style={{ margin: '12px 0' }}>
                          <dl className="kv">
                            <dt>پروژه‌ها</dt>
                            <dd>راه‌داری شمال، پخش مرکزی</dd>
                            <dt>سقف دستگاه</dt>
                            <dd>۱۸۸ از ۲۰۰</dd>
                            <dt>ساخت زیرحساب</dt>
                            <dd>۳ از ۵</dd>
                            <dt>انقضا</dt>
                            <dd>۳۰ اسفند ۱۴۰۵</dd>
                            <dt>وضعیت</dt>
                            <dd><span className="g v">فعال</span></dd>
                          </dl>
                        </div>
                        <div className="stk">
                          <Link className="b bp" to="/org-pick">ورود به این حساب</Link>
                          <div className="f">
                            <Link className="b" to="/devices" style={{ flex: 1 }}>دستگاه‌ها</Link>
                            <Link className="b" to="/new-account" style={{ flex: 1 }}>ویرایش</Link>
                          </div>
                        </div>
                      </div><div style={{ padding: '16px 20px', borderTop: '1px solid var(--line-soft)' }} className="stk">
                        {v.pw2_off && (
                          <button className="b" onClick={v.pw2_do} style={{ width: '100%' }}>تغییر رمز عبور</button>
                        )}
                        {v.pw2_on && (
                          <p className="nt v">پیوند تغییر رمز فرستاده شد</p>
                        )}
                        {v.dl2_off && (
                          <button className="b" style={{ width: '100%', color: 'var(--danger)' }} onClick={v.dl2_do}>غیرفعال کردن حساب</button>
                        )}
                        {v.dl2_on && (
                          <div className="nt x">
                              <p style={{ marginBottom: '10px' }}>ورود این حساب بسته می‌شود. داده و سابقه می‌ماند.</p>
                              <div className="f">
                                <button className="b" style={{ color: 'var(--danger)' }} data-mock="done">غیرفعال شود</button>
                                <button className="b" onClick={v.dl2_un}>انصراف</button>
                              </div>
                            </div>
                        )}
                      </div></>
                  )}
                  {v.a_w3 && (
                    <><div style={{ padding: '20px' }} className="stk">
                        <div className="f" style={{ gap: '12px' }}>
                          <span className="av" style={{ width: '48px', height: '48px', borderRadius: '24px', fontSize: '18px' }}>س</span>
                          <div><h2 style={{ fontSize: '18px' }}>سامانه ERP</h2><p className="m s">کاربر، آخرین ورود امروز ۱۵:۳۸</p></div>
                        </div>
                        <div style={{ margin: '12px 0' }}>
                          <dl className="kv">
                            <dt>پروژه‌ها</dt>
                            <dd>راه‌داری شمال</dd>
                            <dt>سقف دستگاه</dt>
                            <dd>نامحدود</dd>
                            <dt>ساخت زیرحساب</dt>
                            <dd>۰</dd>
                            <dt>انقضا</dt>
                            <dd>بدون انقضا</dd>
                            <dt>وضعیت</dt>
                            <dd><span className="g v">فعال</span></dd>
                          </dl>
                        </div>
                        <div className="stk">
                          <Link className="b bp" to="/org-pick">ورود به این حساب</Link>
                          <div className="f">
                            <Link className="b" to="/devices" style={{ flex: 1 }}>دستگاه‌ها</Link>
                            <Link className="b" to="/new-account" style={{ flex: 1 }}>ویرایش</Link>
                          </div>
                        </div>
                      </div><div style={{ padding: '16px 20px', borderTop: '1px solid var(--line-soft)' }} className="stk">
                        {v.pw3_off && (
                          <button className="b" onClick={v.pw3_do} style={{ width: '100%' }}>تغییر رمز عبور</button>
                        )}
                        {v.pw3_on && (
                          <p className="nt v">پیوند تغییر رمز فرستاده شد</p>
                        )}
                        {v.dl3_off && (
                          <button className="b" style={{ width: '100%', color: 'var(--danger)' }} onClick={v.dl3_do}>غیرفعال کردن حساب</button>
                        )}
                        {v.dl3_on && (
                          <div className="nt x">
                              <p style={{ marginBottom: '10px' }}>ورود این حساب بسته می‌شود. داده و سابقه می‌ماند.</p>
                              <div className="f">
                                <button className="b" style={{ color: 'var(--danger)' }} data-mock="done">غیرفعال شود</button>
                                <button className="b" onClick={v.dl3_un}>انصراف</button>
                              </div>
                            </div>
                        )}
                      </div></>
                  )}
                  {v.a_w4 && (
                    <><div style={{ padding: '20px' }} className="stk">
                        <div className="f" style={{ gap: '12px' }}>
                          <span className="av" style={{ width: '48px', height: '48px', borderRadius: '24px', fontSize: '18px' }}>ج</span>
                          <div><h2 style={{ fontSize: '18px' }}>جواد نعمتی</h2><p className="m s">مشاهده‌گر، آخرین ورود ۵ دی ۱۷:۲۰</p></div>
                        </div>
                        <div style={{ margin: '12px 0' }}>
                          <dl className="kv">
                            <dt>پروژه‌ها</dt>
                            <dd>پخش مرکزی</dd>
                            <dt>سقف دستگاه</dt>
                            <dd>۴۸</dd>
                            <dt>ساخت زیرحساب</dt>
                            <dd>۰</dd>
                            <dt>انقضا</dt>
                            <dd>۱۵ بهمن ۱۴۰۵</dd>
                            <dt>وضعیت</dt>
                            <dd><span className="g v">فعال</span></dd>
                          </dl>
                        </div>
                        <div className="stk">
                          <Link className="b bp" to="/org-pick">ورود به این حساب</Link>
                          <div className="f">
                            <Link className="b" to="/devices" style={{ flex: 1 }}>دستگاه‌ها</Link>
                            <Link className="b" to="/new-account" style={{ flex: 1 }}>ویرایش</Link>
                          </div>
                        </div>
                      </div><div style={{ padding: '16px 20px', borderTop: '1px solid var(--line-soft)' }} className="stk">
                        {v.pw4_off && (
                          <button className="b" onClick={v.pw4_do} style={{ width: '100%' }}>تغییر رمز عبور</button>
                        )}
                        {v.pw4_on && (
                          <p className="nt v">پیوند تغییر رمز فرستاده شد</p>
                        )}
                        {v.dl4_off && (
                          <button className="b" style={{ width: '100%', color: 'var(--danger)' }} onClick={v.dl4_do}>غیرفعال کردن حساب</button>
                        )}
                        {v.dl4_on && (
                          <div className="nt x">
                              <p style={{ marginBottom: '10px' }}>ورود این حساب بسته می‌شود. داده و سابقه می‌ماند.</p>
                              <div className="f">
                                <button className="b" style={{ color: 'var(--danger)' }} data-mock="done">غیرفعال شود</button>
                                <button className="b" onClick={v.dl4_un}>انصراف</button>
                              </div>
                            </div>
                        )}
                      </div></>
                  )}
                </section>
              </div>
              <section className="c" style={{ minWidth: '0', overflow: 'hidden' }}>
                <div className="sb ch">
                  <h2>آخرین تغییرها</h2>
                  <Link className="b" to="/audit" style={{ height: '36px' }}>همه در حسابرسی</Link>
                </div>
                <div style={{ padding: '4px 20px 18px' }}>
                  <div>
                    <div className="li">
                      <span className="x1">
                        <span>سقف دستگاه پیمان اسدی از ۱۵۰ به ۲۰۰ رسید</span>
                        <span className="m s" style={{ display: 'block' }}>سمیرا کاظمی</span>
                      </span>
                      ۳ دی ۱۰:۱۴
                    </div>
                    <div className="li">
                      <span className="x1">
                        <span>حساب جواد نعمتی ساخته شد</span>
                        <span className="m s" style={{ display: 'block' }}>پیمان اسدی</span>
                      </span>
                      ۱۵ آذر ۱۲:۳۰
                    </div>
                  </div>
                </div>
              </section>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
