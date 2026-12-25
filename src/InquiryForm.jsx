import { ArrowUpRight, Check, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

// Where submissions are sent. Leave empty until a form service (e.g. Formspree,
// Web3Forms or the studio's own API) is set up; the form then only confirms locally.
const INQUIRY_ENDPOINT = ''

const REQUIREMENTS = ['Architecture', 'Interior Design', 'Architecture + Interiors', 'Renovation', 'Consultation', 'Other']
const INDUSTRIES = ['Residential', 'Commercial', 'Hospitality', 'Retail', 'Workspace / Office', 'Institutional', 'Other']

const EMPTY = { name: '', email: '', phone: '', requirement: '', industry: '', message: '' }

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Please enter a valid email.'
  if (values.phone.replace(/\D/g, '').length < 7) errors.phone = 'Please enter a valid phone number.'
  if (!values.requirement) errors.requirement = 'Please choose a requirement.'
  if (!values.industry) errors.industry = 'Please choose an industry.'
  return errors
}

export default function InquiryForm({ open, onClose }) {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed
  const panelRef = useRef(null)
  const firstFieldRef = useRef(null)
  const returnFocusRef = useRef(null)

  // Lock page scroll, focus the first field, close on Escape, keep Tab inside the panel
  useEffect(() => {
    if (!open) return undefined
    returnFocusRef.current = document.activeElement
    document.documentElement.classList.add('modal-open')
    const focusTimer = setTimeout(() => firstFieldRef.current?.focus(), 380)
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab' || !panelRef.current) return
      const focusable = panelRef.current.querySelectorAll('button, input, select, textarea, a[href]')
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('modal-open')
      returnFocusRef.current?.focus?.()
    }
  }, [open, onClose])

  // Reset a finished form after the close animation
  useEffect(() => {
    if (open || status !== 'sent') return undefined
    const timer = setTimeout(() => { setValues(EMPTY); setErrors({}); setStatus('idle') }, 600)
    return () => clearTimeout(timer)
  }, [open, status])

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const submit = async (event) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      panelRef.current?.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus()
      return
    }
    if (!INQUIRY_ENDPOINT) { setStatus('sent'); return }
    setStatus('sending')
    try {
      const response = await fetch(INQUIRY_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      setStatus(response.ok ? 'sent' : 'failed')
    } catch {
      setStatus('failed')
    }
  }

  const field = (name, label, input) => (
    <label className={`inquiry-field${errors[name] ? ' has-error' : ''}`}>
      <span className="inquiry-label">{label}</span>
      {input}
      {errors[name] && <span className="inquiry-error" role="alert">{errors[name]}</span>}
    </label>
  )

  return (
    <div className={open ? 'inquiry is-open' : 'inquiry'} aria-hidden={!open} data-lenis-prevent>
      <div className="inquiry-backdrop" onClick={onClose} />
      <div ref={panelRef} className="inquiry-panel" role="dialog" aria-modal="true" aria-labelledby="inquiry-title">
        <button className="inquiry-close" type="button" onClick={onClose} aria-label="Close inquiry form" tabIndex={open ? 0 : -1}>
          <X size={20} strokeWidth={1.5} />
        </button>

        {status === 'sent' ? (
          <div className="inquiry-done">
            <span className="inquiry-done-icon"><Check size={26} strokeWidth={1.6} /></span>
            <h2 id="inquiry-title">Thank you, <em>{values.name.trim().split(' ')[0]}.</em></h2>
            <p>We've received your inquiry and will get back to you shortly.</p>
            <button className="pill-cta" type="button" onClick={onClose}>
              <span>Close</span><span className="pill-cta-icon"><ArrowUpRight size={18} strokeWidth={1.6} /></span>
            </button>
          </div>
        ) : (
          <form className="inquiry-form" onSubmit={submit} noValidate>
            <h2 id="inquiry-title">Start a <em>conversation.</em></h2>
            <p className="inquiry-intro">Tell us a little about your project and we'll be in touch.</p>
            <div className="inquiry-grid">
              <div className="inquiry-wide">{field('name', 'Name', <input ref={firstFieldRef} name="name" type="text" autoComplete="name" value={values.name} onChange={update('name')} />)}</div>
              {field('email', 'Email', <input name="email" type="email" autoComplete="email" value={values.email} onChange={update('email')} />)}
              {field('phone', 'Phone number', <input name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={update('phone')} />)}
              {field('requirement', 'Project requirement', (
                <select name="requirement" value={values.requirement} onChange={update('requirement')}>
                  <option value="" disabled>Select</option>
                  {REQUIREMENTS.map((option) => <option key={option}>{option}</option>)}
                </select>
              ))}
              {field('industry', 'Project industry', (
                <select name="industry" value={values.industry} onChange={update('industry')}>
                  <option value="" disabled>Select</option>
                  {INDUSTRIES.map((option) => <option key={option}>{option}</option>)}
                </select>
              ))}
              <div className="inquiry-wide">
                {field('message', 'Message', <textarea name="message" rows={4} value={values.message} onChange={update('message')} placeholder="Anything you'd like us to know (optional)" />)}
              </div>
            </div>
            {status === 'failed' && <p className="inquiry-error" role="alert">Something went wrong. Please try again.</p>}
            <button className="pill-cta inquiry-submit" type="submit" disabled={status === 'sending'}>
              <span>{status === 'sending' ? 'Sending…' : 'Send Inquiry'}</span>
              <span className="pill-cta-icon"><ArrowUpRight size={18} strokeWidth={1.6} /></span>
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
