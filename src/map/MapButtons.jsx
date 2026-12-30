import Icon from '../components/Icon.jsx'

export default function MapButtons({ corner, onIn, onOut, onAll }) {
  const list = [
    ['بزرگ‌نمایی', 'plus', onIn],
    ['کوچک‌نمایی', 'minus', onOut],
    ['نمایش همه', 'expand', onAll],
  ]
  return (
    <div style={{ position: 'absolute', bottom: '16px', [corner]: '16px', display: 'flex', flexDirection: 'column', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', overflow: 'hidden' }}>
      {list.map(([title, icon, run]) => (
        <button key={title} type="button" className="lm-button" aria-label={title} title={title} onClick={run}><Icon name={icon} /></button>
      ))}
    </div>
  )
}
