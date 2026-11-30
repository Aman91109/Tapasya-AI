import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { getConsentStatus, saveConsentStatus, initGoogleAnalytics } from '../utils/cookies'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const status = getConsentStatus()
    if (status === 'all') {
      initGoogleAnalytics()
      return
    }
    if (!status) {
      const timer = setTimeout(() => setVisible(true), 900)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleAcceptAll = () => {
    saveConsentStatus('all')
    initGoogleAnalytics()
    setVisible(false)
  }

  const handleEssentialOnly = () => {
    saveConsentStatus('essential')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          aria-label="Cookie consent"
          className="fixed bottom-36 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-50 rounded-2xl p-5 liquid-glass shadow-2xl"
        >
          <div className="flex items-start gap-3 mb-3">
            <span className="w-8 h-8 rounded-xl bg-[#EDF5F2] border border-[#C7DED5] flex items-center justify-center text-[#14453D] flex-shrink-0">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </span>
            <div>
              <h3 className="font-heading font-bold text-[#141413] text-sm">
                Cookies &amp; Privacy
              </h3>
              <p className="text-[#575652] font-body text-xs leading-relaxed mt-1">
                We use essential cookies to save your inquiry draft and optional analytics cookies to understand school visits.{' '}
                <Link to="/privacy" className="text-[#14453D] font-semibold underline underline-offset-2 hover:text-[#0D302A]">
                  Privacy Policy
                </Link>
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={handleEssentialOnly}
              className="px-3.5 py-2 rounded-xl text-xs font-heading font-semibold text-[#575652] hover:text-[#141413] bg-white/70 border border-[#CECCC4] hover:bg-white transition-all"
            >
              Essential Only
            </button>
            <button
              type="button"
              onClick={handleAcceptAll}
              className="btn-primary text-xs py-2 px-4"
            >
              Accept All
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
