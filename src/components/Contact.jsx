import { useEffect, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import './Contact.css'

const EMAILJS_SERVICE_ID  = 'service_obj4mec'
const EMAILJS_TEMPLATE_ID = 'template_1945nfw'
const EMAILJS_PUBLIC_KEY  = 'A3rMXUDWWEcEVD-bF'

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' }
const MAX_MSG = 500

const socials = [
  {
    label: 'Email',
    value: 'vineet.16257@gmail.com',
    href: 'mailto:vineet.16257@gmail.com',
    color: 'accent',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'vineet-chauhan',
    href: 'https://linkedin.com/in/vineet-chauhan-296a04184/',
    color: 'linkedin',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    value: 'vin8299',
    href: 'https://github.com/vin8299',
    color: 'github',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: 'Phone',
    value: '+91-8299102815',
    href: 'tel:+918299102815',
    color: 'green',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14v2.92z" />
      </svg>
    ),
  },
]

export default function Contact() {
  const sectionRef = useRef(null)
  const formRef    = useRef(null)

  const [form,    setForm]    = useState(INITIAL_FORM)
  const [touched, setTouched] = useState({})
  const [focused, setFocused] = useState('')
  const [status,  setStatus]  = useState('idle')

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.fade-in').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  const handleBlur   = e => setTouched(prev => ({ ...prev, [e.target.name]: true }))

  const errors = {
    name:    !form.name.trim()                        ? 'Name is required'           : '',
    email:   !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? 'Valid email required' : '',
    subject: !form.subject.trim()                     ? 'Subject is required'        : '',
    message: !form.message.trim()                     ? 'Message is required'        : '',
  }
  const isValid = Object.values(errors).every(e => !e)

  const handleSubmit = async e => {
    e.preventDefault()
    setTouched({ name: true, email: true, subject: true, message: true })
    if (!isValid) return
    setStatus('sending')
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY)
      setStatus('success')
      setForm(INITIAL_FORM)
      setTouched({})
      setTimeout(() => setStatus('idle'), 5000)
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  const progress = Math.round((Object.values(form).filter(v => v.trim()).length / 4) * 100)

  return (
    <section id="contact" className="section contact-section" ref={sectionRef}>
      <div className="container">
        <div className="fade-in">
          <p className="section-title"><span>05.</span> Get In Touch</p>
          <div className="section-divider" />
          <p className="contact-subtitle">
            Open to opportunities, collaborations, or just a conversation about Go &amp; distributed systems.
          </p>
        </div>

        {/* ── Form (top) ── */}
        <form ref={formRef} onSubmit={handleSubmit} className="contact-form fade-in" noValidate>

          {/* progress bar */}
          <div className="form-progress">
            <div className="form-progress-bar" style={{ width: `${progress}%` }} />
          </div>

          <div className="form-row">
            <div className={`form-group ${focused === 'name' ? 'is-focused' : ''} ${touched.name && errors.name ? 'is-error' : ''} ${form.name ? 'is-filled' : ''}`}>
              <label htmlFor="name">Your Name</label>
              <input
                id="name" name="name" type="text"
                placeholder="John Doe"
                value={form.name}
                onChange={handleChange}
                onFocus={() => setFocused('name')}
                onBlur={e => { setFocused(''); handleBlur(e) }}
                autoComplete="name"
              />
              {touched.name && errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className={`form-group ${focused === 'email' ? 'is-focused' : ''} ${touched.email && errors.email ? 'is-error' : ''} ${form.email ? 'is-filled' : ''}`}>
              <label htmlFor="email">Your Email</label>
              <input
                id="email" name="email" type="email"
                placeholder="john@example.com"
                value={form.email}
                onChange={handleChange}
                onFocus={() => setFocused('email')}
                onBlur={e => { setFocused(''); handleBlur(e) }}
                autoComplete="email"
              />
              {touched.email && errors.email && <span className="field-error">{errors.email}</span>}
            </div>
          </div>

          <div className={`form-group ${focused === 'subject' ? 'is-focused' : ''} ${touched.subject && errors.subject ? 'is-error' : ''} ${form.subject ? 'is-filled' : ''}`}>
            <label htmlFor="subject">Subject</label>
            <input
              id="subject" name="subject" type="text"
              placeholder="Opportunity / Project / Just saying hi"
              value={form.subject}
              onChange={handleChange}
              onFocus={() => setFocused('subject')}
              onBlur={e => { setFocused(''); handleBlur(e) }}
            />
            {touched.subject && errors.subject && <span className="field-error">{errors.subject}</span>}
          </div>

          <div className={`form-group ${focused === 'message' ? 'is-focused' : ''} ${touched.message && errors.message ? 'is-error' : ''} ${form.message ? 'is-filled' : ''}`}>
            <div className="label-row">
              <label htmlFor="message">Message</label>
              <span className={`char-count ${form.message.length > MAX_MSG * 0.9 ? 'warn' : ''}`}>
                {form.message.length}/{MAX_MSG}
              </span>
            </div>
            <textarea
              id="message" name="message" rows={5}
              placeholder="Tell me about your project or opportunity..."
              value={form.message}
              onChange={e => {
                if (e.target.value.length <= MAX_MSG) handleChange(e)
              }}
              onFocus={() => setFocused('message')}
              onBlur={e => { setFocused(''); handleBlur(e) }}
            />
            {touched.message && errors.message && <span className="field-error">{errors.message}</span>}
          </div>

          <div className="form-footer">
            <button type="submit" className={`submit-btn ${status}`} disabled={status === 'sending'}>
              {status === 'idle'    && <><SendIcon /> Send Message</>}
              {status === 'sending' && <><span className="spinner" /> Sending…</>}
              {status === 'success' && <>✓ Message Sent!</>}
              {status === 'error'   && <>✕ Failed — Try Again</>}
            </button>

            {status === 'success' && (
              <p className="form-feedback success">Thanks! I&apos;ll get back to you soon.</p>
            )}
            {status === 'error' && (
              <p className="form-feedback error">Something went wrong. Email me directly at vineet.16257@gmail.com</p>
            )}
          </div>
        </form>

        {/* ── Social links (below form) ── */}
        <div className="social-row fade-in">
          {socials.map(s => (
            <a key={s.label} href={s.href} target={s.href.startsWith('mailto') || s.href.startsWith('tel') ? '_self' : '_blank'} rel="noopener noreferrer" className={`social-card color-${s.color}`}>
              <span className="social-card-icon">{s.icon}</span>
              <div>
                <p className="social-card-label">{s.label}</p>
                <p className="social-card-value">{s.value}</p>
              </div>
              <span className="social-card-arrow">→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  )
}
