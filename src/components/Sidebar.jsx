import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useRole } from '../lib/role.jsx'
import Icon from './Icon.jsx'
import exirLogo from '../assets/exir-logo.png'
import './Sidebar.css'

/** One menu per kind of account. Which one is shown depends on who is signed in (lib/role.jsx). */
const MENUS = {
  company: [
    { t: '', items: [
      { k: 'map', l: 'نقشه زنده', href: '/main', icon: 'map' },
      { k: 'dash', l: 'داشبورد', href: '/dashboard', icon: 'dashboard' },
      { k: 'alerts', l: 'هشدارها', href: '/alerts', icon: 'bell' },
      { k: 'events', l: 'رویدادها', href: '/events', icon: 'events' },
    ] },
    { t: 'ناوگان', items: [
      { k: 'vehicle', l: 'خودروها', href: '/vehicles', icon: 'truck' },
      { k: 'drivers', l: 'رانندگان', href: '/drivers', icon: 'driver' },
      { k: 'fence', l: 'محدوده و مسیر', href: '/geofences', icon: 'area' },
      { k: 'replay', l: 'بازپخش و گزارش', href: '/reports', icon: 'report' },
      { k: 'projects', l: 'پروژه‌ها', href: '/projects', icon: 'briefcase' },
      { k: 'groups', l: 'گروه‌ها', href: '/groups', icon: 'groups' },
    ] },
    { t: 'تجهیزات', items: [
      { k: 'devices', l: 'دستگاه‌ها', href: '/devices', icon: 'device' },
      { k: 'sims', l: 'سیم‌کارت و سنسور', href: '/sims', icon: 'sim' },
      { k: 'data', l: 'داده‌های دستگاه', href: '/device-data', icon: 'chart' },
      { k: 'commands', l: 'فرمان‌ها', href: '/commands', icon: 'command' },
      { k: 'stock', l: 'انبار', href: '/inventory', icon: 'warehouse' },
      { k: 'install', l: 'نصب و تعمیر', href: '/installs', icon: 'wrench' },
    ] },
    { t: 'فروش و مالی', items: [
      { k: 'crm', l: 'مشتریان و فروش', href: '/leads', icon: 'handshake' },
      { k: 'resellers', l: 'نمایندگان', href: '/resellers', icon: 'store' },
      { k: 'renew', l: 'اشتراک و تمدید', href: '/renewals', icon: 'renew' },
      { k: 'fin', l: 'مالی', href: '/invoices', icon: 'wallet' },
    ] },
    { t: 'سامانه', items: [
      { k: 'accounts', l: 'حساب‌ها', href: '/accounts', icon: 'users' },
      { k: 'health', l: 'سلامت ارتباط دستگاه‌ها', href: '/health', icon: 'pulse' },
      { k: 'logs', l: 'لاگ سرور', href: '/logs', icon: 'log' },
      { k: 'tickets', l: 'تیکت‌ها', href: '/tickets', icon: 'support' },
      { k: 'settings', l: 'تنظیمات', href: '/settings', icon: 'settings' },
    ] },
  ],
  reseller: [
    { t: '', items: [
      { k: 'home', l: 'پیشخوان', href: '/reseller', icon: 'dashboard' },
      { k: 'cust', l: 'مشتریان من', href: '/reseller-cust', icon: 'users' },
      { k: 'orders', l: 'سفارش‌ها', href: '/reseller-order', icon: 'cart' },
      { k: 'stock', l: 'موجودی من', href: '/rs-stock', icon: 'warehouse' },
      { k: 'renew', l: 'تمدیدها', href: '/reseller-cust?due=1', icon: 'renew' },
    ] },
    { t: 'مالی', items: [
      { k: 'comm', l: 'کمیسیون و تسویه', href: '/rs-settle', icon: 'commission' },
    ] },
    { t: '', items: [
      { k: 'tickets', l: 'پشتیبانی', href: '/rs-tickets', icon: 'support' },
      { k: 'settings', l: 'قرارداد و هدف', href: '/rs-profile', icon: 'settings' },
    ] },
  ],
  marketer: [
    { t: '', items: [
      { k: 'home', l: 'امروز', href: '/mk-home', icon: 'dashboard' },
      { k: 'leads', l: 'سرنخ‌های من', href: '/mk-leads', icon: 'userPlus' },
      { k: 'tasks', l: 'پیگیری‌ها', href: '/mk-tasks', icon: 'tasks' },
    ] },
    { t: 'مالی', items: [
      { k: 'comm', l: 'صورت‌حساب پورسانت', href: '/mk-statement', icon: 'commission' },
    ] },
    { t: '', items: [
      { k: 'me', l: 'پروفایل و قرارداد', href: '/mk-profile', icon: 'profile' },
    ] },
  ],
  org: [
    { t: '', items: [
      { k: 'home', l: 'ناوگان', href: '/org-home', icon: 'dashboard' },
      { k: 'map', l: 'نقشه زنده', href: '/main', icon: 'map' },
      { k: 'alerts', l: 'هشدارها', href: '/alerts', icon: 'bell' },
    ] },
    { t: 'خودرو و سفر', items: [
      { k: 'vehicle', l: 'خودروها', href: '/vehicles', icon: 'truck' },
      { k: 'drivers', l: 'رانندگان', href: '/drivers', icon: 'driver' },
      { k: 'replay', l: 'گزارش‌ها', href: '/reports', icon: 'report' },
      { k: 'fence', l: 'محدوده و مسیر', href: '/geofences', icon: 'area' },
    ] },
    { t: 'حساب سازمان', items: [
      { k: 'users', l: 'کاربران سازمان', href: '/org-users', icon: 'userGear' },
      { k: 'renew', l: 'اشتراک و فاکتور', href: '/org-billing', icon: 'renew' },
      { k: 'tickets', l: 'پشتیبانی', href: '/org-tickets', icon: 'support' },
    ] },
  ],
}

/** Where a page's section sits in the menus that name it differently or do not list it. */
const ALIAS = {
  company: {},
  org: { events: 'alerts', devices: 'vehicle', sims: 'vehicle', data: 'vehicle', commands: 'vehicle', install: 'vehicle', crm: 'renew', fin: 'renew' },
  reseller: { crm: 'cust', fin: 'comm' },
  marketer: { crm: 'leads', fin: 'comm' },
}

let scrolled = 0 // each page mounts its own menu; this keeps it where the user left it

export default function Sidebar({ active = 'map', panel = 'company', style }) {
  const { menu, home } = useRole()
  const list = useRef(null)
  const section = panel === 'company' && active === 'devices' ? 'sims' : active
  const current = home && location.pathname === home ? 'home' : ALIAS[menu][section] ?? section

  const edges = () => {
    const el = list.current
    scrolled = el.scrollTop
    el.classList.toggle('up', el.scrollTop > 2)
    el.classList.toggle('dn', el.scrollTop + el.clientHeight < el.scrollHeight - 2)
  }
  useLayoutEffect(() => {
    const el = list.current
    el.scrollTop = scrolled
    const box = el.getBoundingClientRect()
    const on = el.querySelector('[aria-current]')?.getBoundingClientRect()
    if (on && on.bottom > box.bottom - 32) el.scrollTop += on.bottom - box.bottom + 48
    else if (on && on.top < box.top + 32) el.scrollTop -= box.top - on.top + 48
    edges()
    const size = new ResizeObserver(edges)
    size.observe(el)
    return () => size.disconnect()
  }, [menu, current])

  return (
    <div style={style}>
      <nav className="n" dir="rtl" aria-label="منوی اصلی">
        <div className="h">
          <img src={exirLogo} alt="اکسیر ارتباط" style={{ height: '32px', width: 'auto', display: 'block' }} />
          <span dir="ltr" style={{ fontWeight: 600, color: 'var(--muted)' }}>GPS-CORE</span>
        </div>
        <div className="l" ref={list} onScroll={edges}>
          {MENUS[menu].map((g, n) => (
            <div key={n} className="q">
              {g.t && <div className="t">{g.t}</div>}
              {g.items.map((i) => (
                <Link key={i.k} className="a" to={(i.k === 'home' && home) || i.href} aria-current={i.k === current ? 'page' : undefined}>
                  <Icon name={i.icon} size={20} weight={i.k === current ? 'fill' : 'duotone'} />
                  <span style={{ flex: 1, minWidth: '0' }}>{i.l}</span>
                  {i.k === 'alerts' && <span className="d">۷</span>}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <Link className="a o" to="/login">
          <Icon name="signOut" size={20} />
          <span>خروج از حساب</span>
        </Link>
      </nav>
    </div>
  )
}
