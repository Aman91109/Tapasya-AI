import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import sessions from '../data/sessions.json'

function Lightbox({ items, index, onClose, onPrev, onNext }) {
  const item = items[index]

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape')     onClose()
      if (e.key === 'ArrowLeft')  onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose, onPrev, onNext])

  const touchStart = useRef(null)
  const handleTouchStart = (e) => { touchStart.current = e.touches[0].clientX }
  const handleTouchEnd = (e) => {
    if (!touchStart.current) return
    const delta = touchStart.current - e.changedTouches[0].clientX
    if (Math.abs(delta) > 50) delta > 0 ? onNext() : onPrev()
    touchStart.current = null
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="lightbox-overlay"
        onClick={onClose}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        role="dialog"
        aria-modal="true"
        aria-label="Image lightbox"
      >
        {/* Close */}
        <button
          className="absolute top-4 right-4 z-10 w-11 h-11 flex items-center justify-center rounded-full text-white transition-all"
          style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}
          onClick={onClose}
          aria-label="Close lightbox"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Prev */}
        <button
          className="absolute left-4 z-10 w-11 h-11 flex items-center justify-center rounded-full text-white transition-all"
          style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}
          onClick={(e) => { e.stopPropagation(); onPrev() }}
          aria-label="Previous image"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Content */}
        <motion.div
          key={index}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="relative z-10 max-w-4xl w-full mx-4 flex flex-col items-center gap-4"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={item.image}
            alt={item.caption}
            className="w-full max-h-[65vh] object-cover rounded-2xl shadow-2xl"
          />
          <div className="text-center text-white max-w-2xl px-4">
            <p className="font-heading font-semibold text-lg mb-1">{item.schoolName}</p>
            <p className="text-white/55 text-sm font-body mb-2">
              {new Date(item.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            <p className="text-white/75 font-body text-sm leading-relaxed">{item.caption}</p>
          </div>
          <p className="text-white/35 text-xs font-body">{index + 1} / {items.length}</p>
        </motion.div>

        {/* Next */}
        <button
          className="absolute right-4 z-10 w-11 h-11 flex items-center justify-center rounded-full text-white transition-all"
          style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}
          onClick={(e) => { e.stopPropagation(); onNext() }}
          aria-label="Next image"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </motion.div>
    </AnimatePresence>
  )
}

export default function Gallery() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [filter, setFilter] = useState('all')

  const schools = ['all', ...Array.from(new Set(sessions.map((s) => s.schoolName)))]
  const sorted   = [...sessions].sort((a, b) => new Date(b.date) - new Date(a.date))
  const filtered = filter === 'all' ? sorted : sorted.filter((s) => s.schoolName === filter)

  const openLightbox = (idx) => setLightboxIndex(idx)
  const closeLightbox = () => setLightboxIndex(null)
  const prevLight = useCallback(() => setLightboxIndex((i) => (i === 0 ? filtered.length - 1 : i - 1)), [filtered.length])
  const nextLight = useCallback(() => setLightboxIndex((i) => (i === filtered.length - 1 ? 0 : i + 1)), [filtered.length])

  return (
    <section id="gallery" className="section-padding relative overflow-hidden" aria-label="Session Gallery">
      {/* Blobs */}
      <div className="blob blob-3 w-[450px] h-[450px] top-1/2 right-[-150px] opacity-30" style={{ animationDelay: '-2s' }} />

      <div className="container-max relative z-10">
        {/* Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-7 sm:mb-8"
        >
          <p className="section-label mb-3">Our Sessions</p>
          <h2 className="section-heading mb-4">
            AI Learning in{' '}
            <span className="water-gradient-text">Action</span>
          </h2>
          <p className="text-[#575652] max-w-xl mx-auto font-body text-sm sm:text-base">
            A glimpse into our workshops and monthly sessions across partner schools.
          </p>
        </motion.div>

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-2 justify-center mb-7 sm:mb-8">
          {schools.map((school) => (
            <button
              key={school}
              onClick={() => setFilter(school)}
              className={`px-4 py-2 rounded-full text-sm font-body font-medium transition-all duration-200 min-h-[36px] ${
                filter === school
                  ? 'text-white'
                  : 'text-[#575652] hover:text-[#141413]'
              }`}
              style={filter === school
                ? {
                    background: '#14453D',
                    border: '1px solid #0D302A',
                    boxShadow: '0 3px 0 #0A2520',
                  }
                : {
                    background: '#FFFFFF',
                    border: '1px solid #CECCC4',
                  }
              }
            >
              {school === 'all' ? 'All Schools' : school}
            </button>
          ))}
        </div>

        {/* Responsive Editorial Photo Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((session, idx) => (
              <motion.article
                key={session.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className={`group relative overflow-hidden rounded-2xl cursor-pointer water-card flex flex-col ${
                  filter === 'all' && idx === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
                onClick={() => openLightbox(idx)}
                tabIndex={0}
                role="button"
                aria-label={`View photo from ${session.schoolName}`}
                onKeyDown={(e) => e.key === 'Enter' && openLightbox(idx)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={session.image}
                    alt={session.caption}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                      filter === 'all' && idx === 0 ? 'h-64 sm:h-72' : 'h-56 sm:h-60'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                    <span className="text-white/90 text-xs font-body font-medium">
                      {new Date(session.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </span>
                    <span className="text-xs font-heading font-semibold bg-white/90 text-[#14453D] px-3 py-1 rounded-full">
                      View Photo
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between bg-white/55">
                  <p className="text-[#141413] font-body text-sm leading-relaxed mb-3">
                    {session.caption}
                  </p>
                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#E4E2DC]/80">
                    <p className="text-[#14453D] text-xs font-heading font-semibold">{session.schoolName}</p>
                    <span className="text-[#8A8882] text-xs font-body">
                      {new Date(session.date).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          items={filtered}
          index={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevLight}
          onNext={nextLight}
        />
      )}
    </section>
  )
}
