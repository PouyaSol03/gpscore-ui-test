import { Link } from 'react-router-dom'
import { useRole } from '../lib/role.jsx'
import Icon from './Icon.jsx'

/** The end of every top bar: notices, dark mode and the signed-in person. */
export default function TopbarAccount() {
  const { name, at } = useRole()
  return (
    <div className="f" style={{ gap: '4px', marginInlineStart: 'auto' }}>
      <Link to="/notices" className="b" style={{ height: '40px', borderColor: 'transparent', padding: '0 12px' }} aria-label="۷ رویداد رسیدگی‌نشده">
        <Icon name="bell" />
        <span className="k s" style={{ color: 'var(--danger)' }}>۷</span>
      </Link>
      <button className="b" style={{ height: '40px', width: '40px', padding: '0', borderColor: 'transparent' }} aria-label="حالت تاریک" data-mock="theme">
        <Icon name="moon" />
      </button>
      <span style={{ width: '1px', height: '24px', background: 'var(--line)', margin: '0 8px' }} />
      <Link to="/profile" className="b" style={{ height: '44px', borderColor: 'transparent', padding: '0 8px', gap: '10px' }} aria-label={`حساب ${name}`}>
        <span style={{ width: '32px', height: '32px', borderRadius: '16px', background: 'var(--primary-soft)', color: 'var(--primary-strong)', display: 'grid', placeItems: 'center', fontWeight: 600 }}>
          {name[0]}
        </span>
        <span style={{ textAlign: 'start', lineHeight: '1.4' }}>
          <span style={{ display: 'block' }}>{name}</span>
          <span className="m s" style={{ display: 'block', fontWeight: 400 }}>{at}</span>
        </span>
        <Icon name="down" size={16} />
      </Link>
    </div>
  )
}
