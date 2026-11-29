import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Our Schools', href: '#schools' },
  { label: 'Contact', href: '#contact' },
]

const programLinks = [
  { label: 'Free 1-Day Workshop', href: '#programs' },
  { label: 'Class 1–5 · AI Spark (Ages 6+)', href: '#programs' },
  { label: 'Class 6–8 · AI Explorers', href: '#programs' },
  { label: 'Class 9–12 · Builders & Innovators', href: '#programs' },
  { label: 'School MOU Process', href: '#contact' },
]

const aiLearningTopics = [
  'Neural Networks',
  'Python & Logic',
  'Computer Vision',
  'Prompt Engineering',
  'Generative AI Projects',
  'Machine Learning',
  'NLP & Chatbots',
  'Responsible AI Ethics',
]

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/tapasyaai.in?utm_source=qr&bqrl=aTdubjR0bWt1ZWU=',
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com',
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp Channel',
    href: 'https://whatsapp.com/channel/0029Vb7VEom6mYPErMHmmV2y',
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
]

function FooterAINeuralCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId = null
    let isVisible = false
    let nodes = []
    const NODE_COUNT = 28

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      nodes = Array.from({ length: NODE_COUNT }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 2 + 1.2,
        warm: Math.random() > 0.72,
      }))
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    const draw = () => {
      if (!isVisible) {
        animId = null
        return
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j]
          const dx = n.x - m.x
          const dy = n.y - m.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 150) {
            const alpha = (1 - dist / 150) * 0.22
            ctx.beginPath()
            ctx.moveTo(n.x, n.y)
            ctx.lineTo(m.x, m.y)
            ctx.strokeStyle = n.warm || m.warm
              ? `rgba(245, 158, 11, ${alpha * 0.85})`
              : `rgba(110, 231, 183, ${alpha})`
            ctx.lineWidth = 0.9
            ctx.stroke()
          }
        }

        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fillStyle = n.warm ? 'rgba(251, 191, 36, 0.55)' : 'rgba(110, 231, 183, 0.55)'
        ctx.fill()
      }

      animId = requestAnimationFrame(draw)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
        if (isVisible && animId === null) draw()
      },
      { threshold: 0.05 }
    )
    observer.observe(canvas)

    return () => {
      observer.disconnect()
      if (animId !== null) cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-80" aria-hidden="true" />
}

const handleNavClick = (href) => {
  const target = document.querySelector(href)
  if (target) target.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="relative z-10 overflow-hidden text-white pb-28 sm:pb-36 border-t border-[#1F4E45]"
      style={{
        background: 'linear-gradient(160deg, #071916 0%, #0D2D27 52%, #071714 100%)',
      }}
      aria-label="Site footer"
    >
      {/* Animated AI Grid + Neural Network Pattern Layer */}
      <div className="footer-ai-grid absolute inset-0 pointer-events-none opacity-75" aria-hidden="true" />
      <FooterAINeuralCanvas />
      <div
        className="absolute -top-24 -right-24 w-80 h-80 rounded-full pointer-events-none blur-3xl opacity-25"
        style={{ background: 'radial-gradient(circle, #34D399 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-24 -left-24 w-72 h-72 rounded-full pointer-events-none blur-3xl opacity-20"
        style={{ background: 'radial-gradient(circle, #F59E0B 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      {/* Animated AI Skills Ribbon for Students */}
      <div
        className="relative z-10 border-b border-white/10 bg-black/20 backdrop-blur-sm overflow-hidden py-3"
        aria-hidden="true"
      >
        <div className="footer-ai-ribbon">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-3 pr-3">
              {aiLearningTopics.map((topic, idx) => (
                <span
                  key={`${dup}-${topic}`}
                  className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-heading font-semibold whitespace-nowrap bg-white/5 border border-emerald-400/20 text-emerald-100"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span className="text-emerald-300/80 font-mono text-[10px]">0{idx + 1}</span>
                  {topic}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10 pt-12 sm:pt-14">
        {/* Structured 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          {/* Brand & Mission */}
          <div className="sm:col-span-2 lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); handleNavClick('#home') }}
              className="inline-flex items-center gap-3 mb-4 group"
              aria-label="TAPASYA AI"
            >
              <Logo
                variant="light"
                className="w-10 h-10 transition-transform duration-300 group-hover:scale-105 flex-shrink-0"
              />
              <span className="font-heading font-bold text-white text-xl tracking-wide whitespace-nowrap">
                TAPASYA <span className="text-emerald-300">AI</span>
              </span>
            </a>
            <p className="text-white/70 font-body text-sm leading-relaxed mb-5 max-w-sm">
              Empowering enthusiastic school students across India to explore, build, and
              lead with practical AI skills — campus by campus.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-body text-emerald-200 mb-5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Class 1–12 · Ages 6+ · Hands-On AI Labs
            </div>
            {/* Social links */}
            <div className="flex gap-2.5">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-white/75 hover:text-[#071916] bg-white/10 hover:bg-emerald-300 border border-white/15 hover:border-emerald-300 transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h3 className="text-emerald-300 font-heading font-semibold text-xs uppercase tracking-widest mb-5">
              Explore
            </h3>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                    className="text-white/70 hover:text-white font-body text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-emerald-400/70 rounded-full transition-all group-hover:w-2.5 group-hover:bg-emerald-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* School Tracks */}
          <div className="lg:col-span-3">
            <h3 className="text-emerald-300 font-heading font-semibold text-xs uppercase tracking-widest mb-5">
              Learning Tracks
            </h3>
            <ul className="flex flex-col gap-2.5">
              {programLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                    className="text-white/70 hover:text-white font-body text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-amber-400/80 rounded-full transition-all group-hover:w-2.5 group-hover:bg-amber-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-emerald-300 font-heading font-semibold text-xs uppercase tracking-widest mb-5">
              Connect With Us
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:tapasyaai01@gmail.com"
                className="text-white/75 hover:text-white font-body text-sm transition-colors flex items-start gap-2.5 break-all"
              >
                <svg className="w-4 h-4 mt-0.5 text-emerald-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                tapasyaai01@gmail.com
              </a>
              <a
                href="tel:+919508725672"
                className="text-white/75 hover:text-white font-body text-sm transition-colors flex items-start gap-2.5"
              >
                <svg className="w-4 h-4 mt-0.5 text-emerald-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +91 95087 25672
              </a>
              <a
                href="https://wa.me/919508725672"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/75 hover:text-white font-body text-sm transition-colors flex items-start gap-2.5"
              >
                <svg className="w-4 h-4 mt-0.5 text-emerald-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Direct
              </a>
              <a
                href="https://whatsapp.com/channel/0029Vb7VEom6mYPErMHmmV2y"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/75 hover:text-white font-body text-sm transition-colors flex items-start gap-2.5"
              >
                <svg className="w-4 h-4 mt-0.5 text-amber-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                WhatsApp Channel
              </a>
              <p className="text-white/65 font-body text-sm flex items-start gap-2.5">
                <svg className="w-4 h-4 mt-0.5 text-amber-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Patna, Bihar, India
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10"
        >
          <p className="text-white/60 font-body text-xs text-center sm:text-left">
            © {year} TAPASYA AI. All rights reserved. ·{' '}
            <Link to="/privacy" className="hover:text-white transition-colors underline-offset-4 hover:underline">Privacy Policy</Link>
            {' '}·{' '}
            <Link to="/terms" className="hover:text-white transition-colors underline-offset-4 hover:underline">Terms of Use</Link>
          </p>
          <div className="flex items-center gap-4">
            <p className="text-white/60 font-body text-xs flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400" />
              Empowering India's AI-Ready Students 🇮🇳
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="px-3.5 py-1.5 rounded-lg bg-white/10 border border-white/20 text-white text-xs font-heading font-semibold hover:bg-emerald-300 hover:text-[#071916] hover:border-emerald-300 transition-all"
              aria-label="Back to top"
            >
              ↑ Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
