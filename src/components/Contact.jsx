import { useState, useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { loadFormDraft, saveFormDraft, clearFormDraft, trackEvent } from '../utils/cookies'

const CONTACT_EMAIL = 'tapasyaai01@gmail.com'
// const CONTACT_EMAIL = 'raushankumar.rashu@gmail.com'
const INSTAGRAM_URL = 'https://www.instagram.com/tapasyaai.in/'
const INITIAL_FORM = { name: '', school: '', email: '', phone: '', message: '' }

const contactInfo = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: 'Email',
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: 'Phone',
    value: '+91 95087 25672',
    href: 'tel:+919508725672',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: 'Location',
    value: 'Patna, Bihar, India',
    href: null,
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
    label: 'WhatsApp',
    value: '+91 95087 25672',
    href: 'https://wa.me/919508725672',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
    label: 'Instagram',
    value: '@tapasyaai.in',
    href: INSTAGRAM_URL,
  },
]

export default function Contact() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState(() => loadFormDraft() || INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading]     = useState(false)
  const [error, setError]         = useState('')

  useEffect(() => {
    if (!submitted) {
      saveFormDraft(form)
    }
  }, [form, submitted])

  const handleChange = (e) => {
    if (error) setError('')
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `New Partnership Inquiry: ${form.school.trim() || 'School'} (${form.name.trim() || 'Contact'})`
    )
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nSchool: ${form.school.trim()}\nEmail: ${form.email.trim()}\nPhone: ${form.phone.trim() || 'Not provided'}\n\nMessage:\n${form.message.trim() || 'No message provided'}`
    )
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (loading) return

    const name = form.name.trim()
    const school = form.school.trim()
    const email = form.email.trim()
    const phone = form.phone.trim()
    const message = form.message.trim()

    if (!name || !school || !email || !phone) {
      setError('Please fill in your name, school name, email address, and phone number.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit phone number.')
      return
    }

    const submittedSnapshot = { name, school, email, phone, message }
    setError('')
    setLoading(true)
    // Optimistically show confirmation right away while FormSubmit processes in the background.
    setForm(INITIAL_FORM)
    setSubmitted(true)

    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), 12000)

    try {
      const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || `https://formsubmit.co/ajax/${CONTACT_EMAIL}`
      const res = await fetch(endpoint, {
        method: 'POST',
        keepalive: true,
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          school,
          email,
          phone,
          message: message || 'No message provided',
          _subject: `New Partnership Inquiry: ${school} (${name})`,
          _replyto: email,
          _captcha: 'false',
          _template: 'table',
          _honey: '',
        }),
      })
      const raw = await res.text()
      let data = {}
      try {
        data = raw ? JSON.parse(raw) : {}
      } catch {
        data = {}
      }

      if (!res.ok || data.success === 'false' || data.success === false) {
        const serverMsg = typeof data.message === 'string' ? data.message : ''
        if (serverMsg.toLowerCase().includes('activation')) {
          throw new Error(`Form email activation is pending for ${CONTACT_EMAIL}. Please check your inbox for FormSubmit's activation link, or send directly via email below.`)
        }
        throw new Error(serverMsg || 'Failed to send inquiry')
      }
      clearFormDraft()
      trackEvent('contact_form_submitted', { school_name: school })
    } catch (err) {
      setForm(submittedSnapshot)
      setSubmitted(false)
      setError(
        err instanceof Error && err.message && err.message !== 'Failed to fetch' && err.message !== 'Failed to send inquiry' && err.name !== 'AbortError'
          ? err.message
          : `Could not send your message right now. Please email ${CONTACT_EMAIL} or contact us on WhatsApp.`
      )
    } finally {
      window.clearTimeout(timeoutId)
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="section-padding relative overflow-hidden" aria-label="Contact">
      {/* Blobs */}
      <div className="blob blob-1 w-[500px] h-[500px] top-[-80px] right-[-120px] opacity-40" />
      <div className="blob blob-2 w-[400px] h-[400px] bottom-[-80px] left-[-100px] opacity-30" style={{ animationDelay: '-4s' }} />

      <div className="container-max relative z-10" ref={ref}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-10"
        >
          <p className="section-label mb-3">Get In Touch</p>
          <h2 className="section-heading mb-4">
            Bring AI Education{' '}
            <span className="water-gradient-text">to Your School</span>
          </h2>
          <p className="text-[#575652] max-w-xl mx-auto font-body text-sm sm:text-base">
            Reach out to schedule a free introductory workshop or to learn more about
            our monthly AI skills program. We respond within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-2 flex flex-col gap-5"
          >
            {/* Contact Details Card */}
            <div className="water-card rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
              <h3 className="text-[#141413] font-heading font-bold text-lg mb-1">Contact Details</h3>
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#EDF5F2] border border-[#C7DED5] text-[#14453D]"
                  >
                    {info.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[#8A8882] text-xs font-body mb-0.5">{info.label}</p>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-[#141413] font-body text-sm font-medium hover:text-[#14453D] transition-colors break-all inline-block"
                        target={info.href.startsWith('http') ? '_blank' : undefined}
                        rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-[#141413] font-body text-sm font-medium break-words">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* What happens next card */}
            <div className="water-card rounded-2xl p-5 sm:p-6">
              <p className="text-[#14453D] font-heading font-bold text-sm mb-3">
                What happens after you reach out?
              </p>
              <ul className="flex flex-col gap-2 text-[#575652] font-body text-xs sm:text-sm leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-[#B85D28] font-bold">1.</span>
                  We schedule a 20-minute call with your Principal or Coordinator.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#B85D28] font-bold">2.</span>
                  We confirm a free 1-day campus AI workshop date for your students.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#B85D28] font-bold">3.</span>
                  Only if your faculty loves it do we plan a monthly school MOU.
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-3"
          >
            {submitted ? (
              <div className="water-card rounded-2xl p-6 sm:p-10 flex flex-col items-center justify-center text-center h-full min-h-[320px] sm:min-h-[400px]">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-4 bg-[#EDF5F2] border border-[#C7DED5]"
                >
                  <svg className="w-8 h-8 text-[#14453D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-[#141413] font-heading font-bold text-xl mb-2">Message Received!</h3>
                <p className="text-[#575652] font-body text-sm max-w-md mb-6">
                  Thank you for reaching out. Your inquiry has been sent to {CONTACT_EMAIL}, and our team will get back to you within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn-secondary text-sm"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="water-card rounded-2xl p-5 sm:p-6 md:p-8 flex flex-col gap-4 sm:gap-5"
                aria-label="Partnership inquiry form"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label htmlFor="name" className="block text-[#575652] text-xs font-body font-semibold mb-1.5">Your Name *</label>
                    <input
                      id="name" name="name" type="text" required autoComplete="name"
                      value={form.name} onChange={handleChange}
                      placeholder="Principal / Coordinator name"
                      className="water-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="school" className="block text-[#575652] text-xs font-body font-semibold mb-1.5">School Name *</label>
                    <input
                      id="school" name="school" type="text" required autoComplete="organization"
                      value={form.school} onChange={handleChange}
                      placeholder="Name of your school"
                      className="water-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-[#575652] text-xs font-body font-semibold mb-1.5">Email Address *</label>
                    <input
                      id="email" name="email" type="email" required autoComplete="email"
                      value={form.email} onChange={handleChange}
                      placeholder="your@school.edu"
                      className="water-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-[#575652] text-xs font-body font-semibold mb-1.5">Phone Number *</label>
                    <input
                      id="phone" name="phone" type="tel" required inputMode="tel" autoComplete="tel"
                      value={form.phone} onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      className="water-input"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-[#575652] text-xs font-body font-semibold mb-1.5">Message</label>
                  <textarea
                    id="message" name="message" rows={4}
                    value={form.message} onChange={handleChange}
                    placeholder="Tell us about your school — classes (Class 1–12), student count, goals..."
                    className="water-input resize-none"
                  />
                </div>
                {error && (
                  <div
                    role="alert"
                    className="rounded-xl p-3 text-xs font-body text-rose-700 bg-rose-50 border border-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <span>{error}</span>
                    <a
                      href={buildMailtoHref()}
                      className="text-[#14453D] hover:text-[#0D302A] underline underline-offset-2 font-semibold whitespace-nowrap flex-shrink-0"
                    >
                      Open Email App
                    </a>
                  </div>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center py-4 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 010 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Partnership Inquiry
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
