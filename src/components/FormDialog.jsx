import { useEffect, useRef, useState } from 'react'

/**
 * Small form for things the artboard has a button for but no page.
 * fields: [{ name, label, value, options: [[value, label]] | undefined, ltr }]
 * onSubmit(values) may throw; the message is shown and the dialog stays open.
 */
export default function FormDialog({ title, fields, submit, onSubmit, onClose }) {
  const ref = useRef(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  useEffect(() => { ref.current.showModal() }, [])

  const leave = () => {
    ref.current?.classList.add('leaving')
    setTimeout(onClose, 150)
  }

  const send = async (e) => {
    e.preventDefault()
    const values = Object.fromEntries(new FormData(e.currentTarget))
    setBusy(true)
    setError('')
    try {
      await onSubmit(values)
      leave()
    } catch (problem) {
      setError(problem.message)
      setBusy(false)
    }
  }

  return (
    <dialog ref={ref} className="form-dialog" onClose={onClose} onCancel={(e) => { e.preventDefault(); leave() }} aria-label={title}>
      <h2>{title}</h2>
      <form onSubmit={send}>
        {fields.map((f) => (
          <label className="fd" key={f.name}>
            <span>{f.label}</span>
            {f.options
              ? <select name={f.name} defaultValue={f.value}>{f.options.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
              : <input name={f.name} defaultValue={f.value} dir={f.ltr ? 'ltr' : undefined} />}
          </label>
        ))}
        {error && <p role="alert">{error}</p>}
        <div className="f">
          <button className="b bp" disabled={busy}>{submit}</button>
          <button className="b" type="button" onClick={leave}>انصراف</button>
        </div>
      </form>
    </dialog>
  )
}
