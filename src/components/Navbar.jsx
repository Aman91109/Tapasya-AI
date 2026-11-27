import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import BrandMark from './BrandMark'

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
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
      const sections = navLinks.map((l) => l.href)
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.querySelector(sections[i])
        if (el && el.getBoundingClientRect().top <= 140) {
          setActive(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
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
          {/* Concept 1: Crystal Emblem + Precision AI Pill Lockup */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNavClick('#home') }}
            className="flex items-center gap-3 group"
            aria-label="Tapasya AI Home"
          >
            <motion.span
              animate={{
                scale: [1, 1.05, 1],
                boxShadow: [
                  'inset 0 1.5px 0 rgba(255,255,255,1), 0 6px 16px rgba(20,69,61,0.14)',
                  'inset 0 1.5px 0 rgba(255,255,255,1), 0 8px 24px rgba(20,69,61,0.28)',
                  'inset 0 1.5px 0 rgba(255,255,255,1), 0 6px 16px rgba(20,69,61,0.14)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ rotate: 8, scale: 1.1 }}
              className="relative overflow-hidden w-11 h-11 rounded-xl flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.88) 0%, rgba(237,245,242,0.68) 100%)',
                border: '1px solid rgba(255,255,255,0.95)',
                backdropFilter: 'blur(16px)',
              }}
            >
              <BrandMark className="w-7 h-7 text-[#14453D] transition-transform duration-300 group-hover:scale-110" />
            </motion.span>
            <span className="flex items-center gap-1.5 font-heading font-bold text-[#141413] text-xl tracking-tight">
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
              className="hidden sm:inline-flex btn-primary btn-partner-pulse text-sm py-2 px-5"
            >
              Partner With Us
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
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setMenuOpen(false)}
            />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-72 z-50 md:hidden flex flex-col p-6 pt-20 shadow-2xl"
              style={{
                background: 'rgba(250,250,247,0.98)',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
                borderLeft: '1px solid #E4E2DC',
              }}
              aria-label="Mobile navigation"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                    className="px-4 py-3 text-[#575652] hover:text-[#141413] font-body text-base font-medium rounded-xl hover:bg-[#F2F0EA] transition-all duration-200 min-h-[44px] flex items-center"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="mt-auto">
                <a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}
                  className="btn-primary w-full justify-center"
                >
                  Partner With Us
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
