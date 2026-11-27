import { Link } from 'react-router-dom'
import BrandMark from './BrandMark'

const quickLinks = [
  { label: 'Home',        href: '#home' },
  { label: 'About Us',    href: '#about' },
  { label: 'Programs',    href: '#programs' },
  { label: 'Gallery',     href: '#gallery' },
  { label: 'Our Schools', href: '#schools' },
  { label: 'Contact',     href: '#contact' },
]

const programLinks = [
  { label: 'Free Workshop',         href: '#programs' },
  { label: 'Monthly AI Program',    href: '#programs' },
  { label: 'School Partnership',    href: '#contact' },
  { label: 'MOU Process',           href: '#contact' },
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
    label: 'Twitter / X',
    href: 'https://x.com',
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/919508725672',
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
]

const handleNavClick = (href) => {
  const target = document.querySelector(href)
  if (target) target.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="relative md:sticky md:bottom-0 z-0 overflow-hidden bg-[#F2F0EA] border-t border-[#E4E2DC] pb-40"
      aria-label="Site footer"
    >
      <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10">

        {/* CTA Strip */}
        <div
          className="mt-12 mb-12 rounded-3xl p-7 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 bg-white border border-[#E4E2DC] shadow-sm"
        >
          <div>
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#141413] mb-1">
              Ready to Bring AI to Your School?
            </h3>
            <p className="text-[#575652] text-sm font-body">
              Book a free workshop — zero cost, zero commitment.
            </p>
          </div>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}
            className="btn-primary flex-shrink-0 whitespace-nowrap"
          >
            Get Started Free
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        {/* Divider */}
        <div className="h-px w-full mb-12 bg-[#E4E2DC]" />

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); handleNavClick('#home') }}
              className="inline-flex items-center gap-3 mb-4 group"
              aria-label="Tapasya AI"
            >
              <span
                className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 animate-pulse"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.88) 0%, rgba(237,245,242,0.68) 100%)',
                  border: '1px solid rgba(255,255,255,0.95)',
                  boxShadow: 'inset 0 1.5px 0 rgba(255,255,255,1), 0 8px 20px rgba(20,69,61,0.16)',
                  backdropFilter: 'blur(16px)',
                  animationDuration: '3s',
                }}
              >
                <BrandMark className="w-8 h-8 text-[#14453D] transition-transform duration-300 group-hover:scale-110" />
              </span>
              <span className="flex items-center gap-1.5 font-heading font-bold text-[#141413] text-2xl tracking-tight">
                Tapasya
                <span
                  className="text-xs font-heading font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md text-[#14453D]"
                  style={{
                    background: 'linear-gradient(135deg, rgba(237,245,242,0.95), rgba(255,255,255,0.8))',
                    border: '1px solid rgba(20,69,61,0.22)',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.9), 0 2px 6px rgba(20,69,61,0.08)',
                  }}
                >
                  AI
                </span>
              </span>
            </a>
            <p className="text-[#575652] font-body text-sm leading-relaxed mb-5">
              Preparing students for an AI-powered future through credible, practical
              school education programs across India.
            </p>
            {/* Social links */}
            <div className="flex gap-2">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-[#575652] hover:text-white bg-white hover:bg-[#14453D] border border-[#CECCC4] transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#141413] font-heading font-semibold text-xs uppercase tracking-widest mb-5 opacity-70">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                    className="text-[#575652] hover:text-[#141413] font-body text-sm transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span
                      className="w-1 h-1 bg-[#14453D] rounded-full transition-all group-hover:w-2 opacity-60"
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-[#141413] font-heading font-semibold text-xs uppercase tracking-widest mb-5 opacity-70">
              Programs
            </h3>
            <ul className="flex flex-col gap-2.5">
              {programLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                    className="text-[#575652] hover:text-[#141413] font-body text-sm transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 bg-[#B85D28] rounded-full transition-all group-hover:w-2 opacity-60" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[#141413] font-heading font-semibold text-xs uppercase tracking-widest mb-5 opacity-70">
              Contact Us
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:tapasyaai01@gmail.com"
                className="text-[#575652] hover:text-[#141413] font-body text-sm transition-colors flex items-start gap-2.5 group break-all"
              >
                <svg className="w-4 h-4 mt-0.5 text-[#14453D] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                tapasyaai01@gmail.com
              </a>
              <a
                href="tel:+919508725672"
                className="text-[#575652] hover:text-[#141413] font-body text-sm transition-colors flex items-start gap-2.5"
              >
                <svg className="w-4 h-4 mt-0.5 text-[#14453D] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +91 95087 25672
              </a>
              <a
                href="https://wa.me/919508725672"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#575652] hover:text-[#141413] font-body text-sm transition-colors flex items-start gap-2.5"
              >
                <svg className="w-4 h-4 mt-0.5 text-emerald-600 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Us
              </a>
              <p className="text-[#575652] font-body text-sm flex items-start gap-2.5">
                <svg className="w-4 h-4 mt-0.5 text-[#B85D28] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
          className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#E4E2DC]"
        >
          <p className="text-[#8A8882] font-body text-xs text-center sm:text-left">
            © {year} Tapasya AI. All rights reserved. ·{' '}
            <Link to="/privacy" className="hover:text-[#141413] transition-colors">Privacy Policy</Link>
            {' '}·{' '}
            <Link to="/terms" className="hover:text-[#141413] transition-colors">Terms of Use</Link>
          </p>
          <div className="flex items-center gap-4">
            <p className="text-[#8A8882] font-body text-xs flex items-center gap-2">
              <span
                className="inline-block w-2 h-2 rounded-full bg-[#14453D]"
              />
              Empowering the Next Generation · Made in India 🇮🇳
            </p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="px-3 py-1.5 rounded-lg bg-white border border-[#CECCC4] text-[#141413] text-xs font-heading font-semibold hover:bg-[#14453D] hover:text-white hover:border-[#14453D] transition-all"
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
