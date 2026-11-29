import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from './Logo'

const navLinks = [
  { label: 'Home',      href: '#home' },
  { label: 'About',     href: '#about' },
  { label: 'Programs',  href: '#programs' },
  { label: 'Gallery',   href: '#gallery' },
  { label: 'Schools',   href: '#schools' },
  { label: 'Contact',   href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const [active, setActive]       = useState('#home')

  useEffect(() => {
    let ticking = false
    const sections = navLinks.map((l) => l.href)

    const updateNav = () => {
      ticking = false
      const isScrolled = window.scrollY > 20
      setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev))

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.querySelector(sections[i])
        if (el && el.getBoundingClientRect().top <= 140) {
          const nextHref = sections[i]
          setActive((prev) => (prev !== nextHref ? nextHref : prev))
          break
        }
      }
    }

    const handleScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(updateNav)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleNavClick = (href) => {
    setMenuOpen(false)
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none px-0 sm:px-4">
        <motion.div
          animate={{
            maxWidth: scrolled ? '920px' : '100%',
            marginTop: scrolled ? '12px' : '0px',
            borderRadius: scrolled ? '16px' : '0px',
            height: scrolled ? '56px' : '64px',
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          className={`pointer-events-auto w-full flex items-center justify-between px-4 sm:px-6 transition-colors duration-300 ${
            scrolled
              ? 'glass-nav border border-[#CECCC4] shadow-[0_14px_36px_rgba(20,20,19,0.12)]'
              : 'bg-[#FAFAF7]/80 backdrop-blur-md border-b border-[#E4E2DC]/60'
          }`}
        >
          {/* Brand Lockup */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNavClick('#home') }}
            className="flex items-center gap-2.5 group"
            aria-label="TAPASYA AI Home"
          >
            <Logo className="w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-300 group-hover:scale-105 flex-shrink-0" />
            <span className="font-heading font-bold text-[#141413] text-lg sm:text-xl tracking-wide whitespace-nowrap">
              TAPASYA <span className="text-[#14453D]">AI</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive = active === link.href
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                  className={`px-4 py-2 font-body text-sm font-medium rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'text-[#14453D] bg-[#EDF5F2] font-semibold'
                      : 'text-[#575652] hover:text-[#141413] hover:bg-[#F2F0EA]'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}
              className="hidden sm:inline-flex btn-primary text-sm py-2 px-5"
            >
              Book Free Workshop
            </a>
            <button
              className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-[#F2F0EA] transition-colors min-h-[44px] min-w-[44px] items-center justify-center"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <span className={`block w-5 h-0.5 bg-[#141413] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-[#141413] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-[#141413] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </motion.div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/55 backdrop-blur-sm z-[55] md:hidden"
              onClick={() => setMenuOpen(false)}
            />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-72 max-w-[85vw] z-[60] md:hidden flex flex-col p-5 shadow-2xl"
              style={{
                background: 'rgba(250,250,247,0.98)',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
                borderLeft: '1px solid #E4E2DC',
              }}
              aria-label="Mobile navigation"
            >
              {/* Drawer Top Bar with Back Arrow */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E4E2DC]">
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-[#14453D] bg-[#EDF5F2] border border-[#C7DED5] hover:bg-[#14453D] hover:text-white transition-colors font-heading font-semibold text-sm min-h-[44px]"
                  aria-label="Go back and close menu"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Back
                </button>
                <span className="font-heading font-bold text-xs uppercase tracking-widest text-[#8A8882]">
                  Menu
                </span>
              </div>

              <div className="flex flex-col gap-1.5 overflow-y-auto">
                {navLinks.map((link) => {
                  const isActive = active === link.href
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                      className={`px-4 py-3 font-body text-base font-medium rounded-xl transition-all duration-200 min-h-[44px] flex items-center ${
                        isActive
                          ? 'text-[#14453D] bg-[#EDF5F2] font-semibold'
                          : 'text-[#575652] hover:text-[#141413] hover:bg-[#F2F0EA]'
                      }`}
                    >
                      {link.label}
                    </a>
                  )
                })}
              </div>
              <div className="mt-auto pt-4 border-t border-[#E4E2DC]">
                <a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}
                  className="btn-primary w-full justify-center"
                >
                  Book Free Workshop
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
