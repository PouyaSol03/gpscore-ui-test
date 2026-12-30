import { useNavigate } from 'react-router-dom'
import Icon from './Icon.jsx'
import TopbarAccount from './TopbarAccount.jsx'

const PROJECTS = ['همه پروژه‌ها', 'راه‌داری شمال', 'پخش مرکزی', 'تاکسی شهری', 'خودروهای اداری']

/** On the map page the search and the project menu work on live vehicles; elsewhere Enter takes the search there. */
export default function TopbarLive({ query, onQuery, project, onProject }) {
  const navigate = useNavigate()
  const box = onQuery
    ? { 'aria-label': 'پیدا کردن ردیاب', value: query, onChange: (e) => onQuery(e.target.value) }
    : { 'aria-label': 'جست‌وجو در همه دستگاه‌ها', onKeyDown: (e) => e.key === 'Enter' && e.target.value.trim() && navigate(`/main?q=${encodeURIComponent(e.target.value.trim())}`) }
  return (
    <header className="tb">
      {onProject
        ? (
          <select className="b" aria-label="پروژه" value={project} onChange={(e) => onProject(e.target.value)} style={{ height: '40px', minWidth: '160px', font: 'inherit', fontWeight: 500, padding: '0 12px' }}>
            {PROJECTS.map((x) => <option key={x}>{x}</option>)}
          </select>
        )
        : (
          <button className="b" style={{ height: '40px', minWidth: '160px', justifyContent: 'space-between' }} data-mock="menu">
            همه پروژه‌ها
            <Icon name="down" size={16} />
          </button>
        )}
      <label className="gs">
        <Icon name="search" />
        <input {...box} placeholder="پلاک، نام دستگاه یا IMEI" />
      </label>
      <TopbarAccount />
    </header>
  )
}
