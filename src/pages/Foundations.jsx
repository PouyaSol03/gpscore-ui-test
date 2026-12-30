import Plate from '../components/Plate.jsx'
import exirLogo from '../assets/exir-logo.png'
import exirDrivers from '../assets/exirdrivers.svg'
import PageStyle from '../lib/PageStyle.jsx'
import css from '../styles/foundations.css?inline'

export default function Foundations() {
  return (
    <>
      <PageStyle css={css} />
      <div className="r " dir="rtl" style={{ minHeight: '100vh' }}>
        <main style={{ maxWidth: '1440px', padding: '48px 56px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <header className="sb wr" style={{ gap: '32px' }}>
            <div>
              <h1 style={{ fontSize: '32px' }}>پایه‌های طراحی</h1>
              <p className="m" style={{ fontSize: '16px' }}>
                پلاک شناسه خودرو در همه صفحه‌هاست، رنگ آبی فقط برای انتخاب و حرکت
              </p>
            </div>
            <div className="c f" style={{ gap: '24px', padding: '12px 12px 12px 24px', paddingInline: '24px 12px' }}>
              <img src={exirLogo} alt="اکسیر ارتباط" style={{ height: '64px', width: 'auto' }} />
              <span style={{ width: '1px', height: '48px', background: '#D3D8E6' }} />
              <img src={exirDrivers} alt="ExirDrivers" style={{ height: '80px', width: 'auto' }} />
            </div>
          </header>
          <section className="c" style={{ padding: '28px 32px 32px' }}>
            <h2 style={{ fontSize: '18px' }}>پلاک</h2>
            <p className="m" style={{ marginBottom: '16px' }}>
              الگوها از تنظیمات خوانده می‌شوند، جست‌وجو با رقم فارسی و انگلیسی و بدون فاصله کار می‌کند
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(240px,100%),1fr))', gap: '24px 32px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ height: '64px', display: 'flex', alignItems: 'center' }}>
                  <Plate serial="IR11-719b24" width={230} style={{ flex: 'none' }} />
                </div>
                <div><div className="k">سواری شخصی</div><div className="m s">زمینه سفید</div></div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ height: '64px', display: 'flex', alignItems: 'center' }}>
                  <Plate serial="IR22-406T71" width={230} style={{ flex: 'none' }} />
                </div>
                <div><div className="k">تاکسی</div><div className="m s">زمینه زرد، حرف ت</div></div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ height: '64px', display: 'flex', alignItems: 'center' }}>
                  <Plate serial="IR77-345A12" width={230} style={{ flex: 'none' }} />
                </div>
                <div><div className="k">عمومی و باری</div><div className="m s">زمینه زرد، حرف ع</div></div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ height: '64px', display: 'flex', alignItems: 'center' }}>
                  <Plate serial="IR10-283f14" width={230} style={{ flex: 'none' }} />
                </div>
                <div><div className="k">دولتی</div><div className="m s">زمینه قرمز، حرف الف</div></div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ height: '64px', display: 'flex', alignItems: 'center' }}>
                  <span className="pl" role="img" aria-label="پلاک موتورسیکلت ۱۲۷ ۸۴۶۳۵" style={{ fontSize: '19px', height: '3.2em' }}>
                    <span className="z" />
                    <span className="q" style={{ flexDirection: 'column', justifyContent: 'center', gap: '.25em' }}>
                      <span>۱۲۷</span>
                      <span>۸۴۶۳۵</span>
                    </span>
                  </span>
                </div>
                <div><div className="k">موتورسیکلت</div><div className="m s">دو ردیف، سه و پنج رقم</div></div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ height: '64px', display: 'flex', alignItems: 'center' }}>
                  <span className="pl" role="img" aria-label="پلاک منطقه آزاد کیش ۵۲۷۱۴" style={{ fontSize: '30px' }}>
                    <span className="q">۵۲۷۱۴</span>
                    <span className="w" style={{ fontSize: '.6em' }}>کیش</span>
                  </span>
                </div>
                <div><div className="k">منطقه آزاد</div><div className="m s">رقم‌ها و نام منطقه</div></div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ height: '64px', display: 'flex', alignItems: 'center' }}>
                  <Plate serial="IR17-141G31-0512" width={230} style={{ flex: 'none' }} />
                </div>
                <div><div className="k">موقت</div><div className="m s">حرف گ، تاریخ پایان زیر کد شهر</div></div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ height: '64px', display: 'flex', alignItems: 'center' }}>
                  <Plate serial="" width={230} style={{ flex: 'none' }} />
                </div>
                <div><div className="k">بدون پلاک یا نامشخص</div><div className="m s">شناسایی با شماره شاسی</div></div>
              </div>
            </div>
          </section>
          <div className="wr" style={{ display: 'flex', gap: '24px', alignItems: 'stretch' }}>
            <section className="c" style={{ flex: '1 1 400px', padding: '28px 32px' }}>
              <h2 style={{ fontSize: '18px', marginBottom: '16px' }}>وضعیت، با رنگ و شکل</h2>
              <div style={{ display: 'grid', gap: '16px' }}>
                <div className="f" style={{ gap: '16px', alignItems: 'center' }}>
                  <span style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#ECEFF5', display: 'grid', placeItems: 'center', flex: 'none' }}>
                    <svg viewBox="0 0 16 16" width="24" height="24" aria-hidden="true" style={{ flex: 'none' }}>
                      <path d="M8 1 14 14 8 11 2 14z" fill="#2A6EE0" />
                    </svg>
                  </span>
                  <div><div className="k">در حرکت</div><div className="m s">پیکان در جهت حرکت می‌چرخد</div></div>
                </div>
                <div className="f" style={{ gap: '16px', alignItems: 'center' }}>
                  <span style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#ECEFF5', display: 'grid', placeItems: 'center', flex: 'none' }}>
                    <svg viewBox="0 0 16 16" width="24" height="24" aria-hidden="true" style={{ flex: 'none' }}>
                      <rect x="3" y="3" width="10" height="10" rx="2" fill="#1B2240" />
                    </svg>
                  </span>
                  <div><div className="k">توقف</div><div className="m s">روشن یا خاموش بودن موتور در متن می‌آید</div></div>
                </div>
                <div className="f" style={{ gap: '16px', alignItems: 'center' }}>
                  <span style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#ECEFF5', display: 'grid', placeItems: 'center', flex: 'none' }}>
                    <svg viewBox="0 0 16 16" width="24" height="24" aria-hidden="true" style={{ flex: 'none' }}>
                      <circle cx="8" cy="8" r="5" fill="#FFF" stroke="#B26B00" strokeWidth="3" />
                    </svg>
                  </span>
                  <div>
                    <div className="k">داده قدیمی</div>
                    <div className="m s">آخرین پیام بیش از ۱۰ دقیقه پیش، زنده نشان داده نمی‌شود</div>
                  </div>
                </div>
                <div className="f" style={{ gap: '16px', alignItems: 'center' }}>
                  <span style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#ECEFF5', display: 'grid', placeItems: 'center', flex: 'none' }}>
                    <svg viewBox="0 0 16 16" width="24" height="24" aria-hidden="true" style={{ flex: 'none' }}>
                      <path d="M3.500 3.500l9 9M12.500 3.500l-9 9" stroke="#D23F37" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  </span>
                  <div><div className="k">بدون ارتباط</div><div className="m s">بیش از ۲۴ ساعت بدون پیام</div></div>
                </div>
              </div>
            </section>
            <section className="c" style={{ flex: '2 1 560px', padding: '28px 32px' }}>
              <h2 style={{ fontSize: '18px', marginBottom: '16px' }}>رنگ</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(116px,100%),1fr))', gap: '20px 16px' }}>
                <div>
                  <div style={{ height: '72px', borderRadius: '10px', background: '#2A6EE0', boxShadow: 'inset 0 0 0 1px rgba(27,34,64,.1)' }} />
                  <div style={{ marginTop: '8px' }}>آبی کنش</div>
                  <div className="m s">دکمه، انتخاب</div>
                  <div className="id m">#2A6EE0</div>
                </div>
                <div>
                  <div style={{ height: '72px', borderRadius: '10px', background: '#3381F6', boxShadow: 'inset 0 0 0 1px rgba(27,34,64,.1)' }} />
                  <div style={{ marginTop: '8px' }}>آبی لوگو</div>
                  <div className="m s">فقط لوگو</div>
                  <div className="id m">#3381F6</div>
                </div>
                <div>
                  <div style={{ height: '72px', borderRadius: '10px', background: '#1B2240', boxShadow: 'inset 0 0 0 1px rgba(27,34,64,.1)' }} />
                  <div style={{ marginTop: '8px' }}>سرمه‌ای</div>
                  <div className="m s">متن، نمودار</div>
                  <div className="id m">#1B2240</div>
                </div>
                <div>
                  <div style={{ height: '72px', borderRadius: '10px', background: '#5F6789', boxShadow: 'inset 0 0 0 1px rgba(27,34,64,.1)' }} />
                  <div style={{ marginTop: '8px' }}>متن دوم</div>
                  <div className="m s">توضیح، آیکون</div>
                  <div className="id m">#5F6789</div>
                </div>
                <div>
                  <div style={{ height: '72px', borderRadius: '10px', background: '#F4F5F9', boxShadow: 'inset 0 0 0 1px rgba(27,34,64,.1)' }} />
                  <div style={{ marginTop: '8px' }}>زمینه</div>
                  <div className="m s">صفحه</div>
                  <div className="id m">#F4F5F9</div>
                </div>
                <div>
                  <div style={{ height: '72px', borderRadius: '10px', background: '#B02E27', boxShadow: 'inset 0 0 0 1px rgba(27,34,64,.1)' }} />
                  <div style={{ marginTop: '8px' }}>بحرانی</div>
                  <div className="m s">رسیدگی فوری</div>
                  <div className="id m">#B02E27</div>
                </div>
                <div>
                  <div style={{ height: '72px', borderRadius: '10px', background: '#855000', boxShadow: 'inset 0 0 0 1px rgba(27,34,64,.1)' }} />
                  <div style={{ marginTop: '8px' }}>هشدار</div>
                  <div className="m s">نزدیک به پایان</div>
                  <div className="id m">#855000</div>
                </div>
                <div>
                  <div style={{ height: '72px', borderRadius: '10px', background: '#0D6B4A', boxShadow: 'inset 0 0 0 1px rgba(27,34,64,.1)' }} />
                  <div style={{ marginTop: '8px' }}>انجام‌شده</div>
                  <div className="m s">تحویل، سالم</div>
                  <div className="id m">#0D6B4A</div>
                </div>
                <div>
                  <div style={{ height: '72px', borderRadius: '10px', background: '#FFCA0B', boxShadow: 'inset 0 0 0 1px rgba(27,34,64,.1)' }} />
                  <div style={{ marginTop: '8px' }}>زرد پلاک</div>
                  <div className="m s">فقط پلاک</div>
                  <div className="id m">#FFCA0B</div>
                </div>
                <div>
                  <div style={{ height: '72px', borderRadius: '10px', background: '#E1E4EE', boxShadow: 'inset 0 0 0 1px rgba(27,34,64,.1)' }} />
                  <div style={{ marginTop: '8px' }}>خط</div>
                  <div className="m s">مرز کارت و ردیف</div>
                  <div className="id m">#E1E4EE</div>
                </div>
              </div>
            </section>
          </div>
          <div className="wr" style={{ display: 'flex', gap: '24px', alignItems: 'stretch' }}>
            <section className="c" style={{ flex: '3 1 520px', padding: '28px 32px' }}>
              <h2 style={{ fontSize: '18px', marginBottom: '12px' }}>تایپوگرافی، وزیرمتن</h2>
              <div className="sb" style={{ padding: '12px 0', borderTop: '1px solid #ECEEF5' }}>
                <span style={{ fontSize: '32px', fontWeight: 600, lineHeight: '1.4' }}>۳٬۷۴۸ خودروی آنلاین</span>
                <span className="m s" style={{ whiteSpace: 'nowrap' }}>عدد اصلی، ۲۸ تا ۴۰</span>
              </div>
              <div className="sb" style={{ padding: '12px 0', borderTop: '1px solid #ECEEF5' }}>
                <span style={{ fontSize: '22px', fontWeight: 600, lineHeight: '1.4' }}>مرکز هشدار</span>
                <span className="m s" style={{ whiteSpace: 'nowrap' }}>عنوان صفحه، ۲۲</span>
              </div>
              <div className="sb" style={{ padding: '12px 0', borderTop: '1px solid #ECEEF5' }}>
                <span style={{ fontSize: '16px', fontWeight: 600, lineHeight: '1.4' }}>تمدیدهای پیش رو</span>
                <span className="m s" style={{ whiteSpace: 'nowrap' }}>عنوان کارت، ۱۶</span>
              </div>
              <div className="sb" style={{ padding: '12px 0', borderTop: '1px solid #ECEEF5' }}>
                <span style={{ fontSize: '14px', fontWeight: 400, lineHeight: '1.4' }}>همت غرب، پیش از ستاری</span>
                <span className="m s" style={{ whiteSpace: 'nowrap' }}>متن پنل، ۱۴ و موبایل ۱۵</span>
              </div>
              <div className="sb" style={{ padding: '12px 0', borderTop: '1px solid #ECEEF5' }}>
                <span style={{ fontSize: '13px', fontWeight: 400, lineHeight: '1.4' }}>۸ ثانیه پیش</span>
                <span className="m s" style={{ whiteSpace: 'nowrap' }}>توضیح، ۱۳</span>
              </div>
            </section>
            <section className="c" style={{ flex: '2 1 400px', padding: '28px 32px' }}>
              <h2 style={{ fontSize: '18px', marginBottom: '12px' }}>رقم، تاریخ و پول</h2>
              <div className="sb" style={{ padding: '12px 0', borderTop: '1px solid #ECEEF5' }}>
                <span style={{ fontSize: '14px', fontWeight: 400, lineHeight: '1.4' }}>۶ دی ۱۴۰۵، ۱۴:۳۲</span>
                <span className="m s" style={{ whiteSpace: 'nowrap' }}>شمسی، ذخیره UTC</span>
              </div>
              <div className="sb" style={{ padding: '12px 0', borderTop: '1px solid #ECEEF5' }}>
                <span style={{ fontSize: '14px', fontWeight: 400, lineHeight: '1.4' }}>۴۸۰٬۰۰۰ تومان</span>
                <span className="m s" style={{ whiteSpace: 'nowrap' }}>واحد همیشه نوشته می‌شود</span>
              </div>
              <div className="sb" style={{ padding: '12px 0', borderTop: '1px solid #ECEEF5' }}>
                <span style={{ fontSize: '14px', fontWeight: 400, lineHeight: '1.4' }}><bdi dir="ltr">−۷۲٬۰۰۰</bdi>{" تومان"}</span>
                <span className="m s" style={{ whiteSpace: 'nowrap' }}>علامت سمت چپ رقم</span>
              </div>
              <div className="sb" style={{ padding: '12px 0', borderTop: '1px solid #ECEEF5' }}>
                <span style={{ fontSize: '14px', fontWeight: 400, lineHeight: '1.4' }}>
                  <span className="id">352093081431502</span>
                </span>
                <span className="m s" style={{ whiteSpace: 'nowrap' }}>IMEI لاتین، مثل برچسب دستگاه</span>
              </div>
              <div className="sb" style={{ padding: '12px 0', borderTop: '1px solid #ECEEF5' }}>
                <span style={{ fontSize: '14px', fontWeight: 400, lineHeight: '1.4' }}><bdi dir="ltr">۰۹۱۲ ۳۴۵ ۴۰۸۱</bdi></span>
                <span className="m s" style={{ whiteSpace: 'nowrap' }}>{"موبایل، ذخیره با "}<bdi dir="ltr">+98</bdi></span>
              </div>
            </section>
          </div>
        </main>
      </div>
    </>
  )
}
