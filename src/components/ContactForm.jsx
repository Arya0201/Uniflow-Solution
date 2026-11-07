import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_ADMIN_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_ADMIN_TEMPLATE_ID
const EMAILJS_AUTOREPLY_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const INITIAL_FIELDS = {
  name: '',
  email: '',
  phone: '',
  service: '',
  city: '',
  business: '',
  instagram: '',
  message: '',
}

function validate(fields) {
  const errors = {}

  if (!fields.name.trim() || fields.name.trim().length < 2)
    errors.name = 'Please enter your full name (at least 2 characters).'

  if (!fields.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()))
    errors.email = 'Please enter a valid email address.'

  if (!fields.phone.trim() || !/^[+]?[\d\s\-().]{7,15}$/.test(fields.phone.trim()))
    errors.phone = 'Please enter a valid phone number.'

  if (!fields.service)
    errors.service = 'Please select a service.'

  if (!fields.city)
    errors.city = 'Please select your city.'

  if (!fields.business.trim())
    errors.business = 'Please enter your business name.'

  if (fields.instagram.trim() && !/^https?:\/\/.+/.test(fields.instagram.trim()))
    errors.instagram = 'Please enter a valid URL (starting with https://).'

  if (!fields.message.trim() || fields.message.trim().length < 10)
    errors.message = 'Please enter a message (at least 10 characters).'

  return errors
}

function Field({ id, label, error, touched, children }) {
  return (
    <div className={`contact__field${touched && error ? ' contact__field--error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {touched && error && (
        <span className="contact__field-error" role="alert" aria-live="polite">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {error}
        </span>
      )}
    </div>
  )
}

export default function ContactForm() {
  const [fields, setFields]   = useState(INITIAL_FIELDS)
  const [errors, setErrors]   = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus]   = useState('idle') // idle | loading | success | error
  const [submitError, setSubmitError] = useState('')
  const formRef = useRef(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    const updated = { ...fields, [name]: value }
    setFields(updated)
    if (touched[name]) {
      const errs = validate(updated)
      setErrors((prev) => ({ ...prev, [name]: errs[name] }))
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    const errs = validate(fields)
    setErrors((prev) => ({ ...prev, [name]: errs[name] }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Mark all fields as touched
    const allTouched = Object.fromEntries(Object.keys(INITIAL_FIELDS).map((k) => [k, true]))
    setTouched(allTouched)

    const errs = validate(fields)
    setErrors(errs)

    if (Object.keys(errs).length > 0) {
      const firstErr = formRef.current?.querySelector('.contact__field--error')
      firstErr?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    if (!EMAILJS_SERVICE_ID || !EMAILJS_ADMIN_TEMPLATE_ID || !EMAILJS_AUTOREPLY_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      console.error('EmailJS is not configured. Set the service ID, both template IDs, and public key environment variables.')
      setSubmitError('The contact form is not configured. Please contact us directly.')
      setStatus('error')
      return
    }

    setSubmitError('')
    setStatus('loading')

    try {
      const templateParams = {
        name: fields.name,
        email: fields.email,
        phone: fields.phone,
        service: fields.service,
        city: fields.city,
        business: fields.business,
        instagram: fields.instagram || 'Not provided',
        message: fields.message,
      }

      await Promise.all([
        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_ADMIN_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY),
        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_AUTOREPLY_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY),
      ])

      setStatus('success')
      setFields(INITIAL_FIELDS)
      setTouched({})
      setErrors({})
    } catch (err) {
      console.error('EmailJS error:', err)
      setSubmitError('Could not send your message. Please try again or contact us directly.')
      setStatus('error')
    }
  }

  const commonProps = (name) => ({
    name,
    id: `contact-${name}`,
    value: fields[name],
    onChange: handleChange,
    onBlur: handleBlur,
  })

  if (status === 'success') {
    return (
      <div className="contact__success-state" role="alert">
        <div className="contact__success-icon" aria-hidden="true">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <h3>Message sent!</h3>
        <p>We received your enquiry and will get back to you within 24 hours.</p>
        <button type="button" className="btn-outline" onClick={() => setStatus('idle')}>
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form
      className="contact__form"
      noValidate
      onSubmit={handleSubmit}
      ref={formRef}
      id="contact-form"
    >
      <div className="contact__row">
        <Field id="contact-name" label="Full Name" error={errors.name} touched={touched.name}>
          <input {...commonProps('name')} type="text" placeholder="Your name" autoComplete="name" required />
        </Field>
        <Field id="contact-email" label="Email Address" error={errors.email} touched={touched.email}>
          <input {...commonProps('email')} type="email" placeholder="you@example.com" autoComplete="email" required />
        </Field>
      </div>

      <div className="contact__row">
        <Field id="contact-phone" label="Phone Number" error={errors.phone} touched={touched.phone}>
          <input {...commonProps('phone')} type="tel" placeholder="+91 XXXXX XXXXX" autoComplete="tel" required />
        </Field>
        <Field id="contact-service" label="Service Interested In" error={errors.service} touched={touched.service}>
          <select {...commonProps('service')} required>
            <option value="">Select a service</option>
            <option value="Social Media Management">Social Media Management</option>
            <option value="Website Design & Development">Website Design & Development</option>
            <option value="Custom Software Development">Custom Software Development</option>
            <option value="Graphic Design & Branding">Graphic Design & Branding</option>
            <option value="Professional Video Editing">Professional Video Editing</option>
            <option value="Meta Ads & Performance Marketing">Meta Ads & Performance Marketing</option>
          </select>
        </Field>
      </div>

      <div className="contact__row">
        <Field id="contact-city" label="City" error={errors.city} touched={touched.city}>
          <select {...commonProps('city')} required>
            <option value="">Select a city</option>
            <option value="Ahmedabad">Ahmedabad</option>
            <option value="Surat">Surat</option>
            <option value="Vadodara">Vadodara</option>
            <option value="Rajkot">Rajkot</option>
            <option value="Gandhinagar">Gandhinagar</option>
            <option value="Bhavnagar">Bhavnagar</option>
            <option value="Jamnagar">Jamnagar</option>
            <option value="Other">Other</option>
          </select>
        </Field>
        <Field id="contact-business" label="Business Name" error={errors.business} touched={touched.business}>
          <input {...commonProps('business')} type="text" placeholder="e.g. Uniflow Digital" required />
        </Field>
      </div>

      <Field id="contact-instagram" label="Business Instagram Page Link (optional)" error={errors.instagram} touched={touched.instagram}>
        <input {...commonProps('instagram')} type="url" placeholder="https://instagram.com/yourbusiness" />
      </Field>

      <Field id="contact-message" label="Your Message" error={errors.message} touched={touched.message}>
        <textarea {...commonProps('message')} rows="5" placeholder="Tell us about your project..." required />
      </Field>

      {status === 'error' && (
        <div className="contact__form-error" role="alert">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {submitError || 'Something went wrong. Please try again or contact us directly.'}
        </div>
      )}

      <button
        type="submit"
        className="btn-primary contact__submit"
        disabled={status === 'loading'}
        id="contact-submit"
      >
        {status === 'loading' ? (
          <>
            <span className="contact__spinner" aria-hidden="true" />
            <span>Sending…</span>
          </>
        ) : (
          <>
            <span>Send Message</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </>
        )}
      </button>
    </form>
  )
}
