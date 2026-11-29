import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import testimonials from '../data/testimonials.json'

function TestimonialCard({ item }) {
  return (
    <article
      className="water-card rounded-3xl p-6 sm:p-8 w-[290px] sm:w-[360px] md:w-[410px] flex-shrink-0 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <svg
            className="w-8 h-8 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 32 32"
            style={{ color: 'rgba(184,93,40,0.32)' }}
            aria-hidden="true"
          >
            <path d="M10 8C6 8 3 11 3 15v9h9v-9H7c0-2.2 1.8-4 3-4V8zm16 0c-4 0-7 3-7 7v9h9v-9h-5c0-2.2 1.8-4 3-4V8z" />
          </svg>
          <span className="text-[11px] font-heading font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EDF5F2] text-[#14453D] border border-[#C7DED5]">
            {item.role}
          </span>
        </div>

        <p className="text-[#141413] font-body text-sm sm:text-base leading-relaxed mb-6">
          "{item.quote}"
        </p>
      </div>

      <div className="flex items-center gap-3.5 pt-4 border-t border-[#E4E2DC]">
        <img
          src={item.avatar}
          alt={item.name}
          loading="lazy"
          className="w-11 h-11 rounded-full object-cover border-2 border-[#14453D]/25 flex-shrink-0"
        />
        <div className="min-w-0">
          <p className="font-heading font-bold text-[#141413] text-sm truncate">{item.name}</p>
          <p className="text-[#575652] text-xs font-body truncate">{item.school}</p>
        </div>
      </div>
    </article>
  )
}

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [paused, setPaused] = useState(false)

  return (
    <section id="testimonials" className="section-padding relative overflow-hidden" aria-label="Testimonials">
      <div className="container-max relative z-10 mb-7 sm:mb-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="section-label mb-3">What They Say</p>
          <h2 className="section-heading mb-4">
            Voices from{' '}
            <span className="water-gradient-text">Our Community</span>
          </h2>
          <p className="text-[#575652] max-w-xl mx-auto font-body text-sm sm:text-base">
            Hear directly from principals, coordinators, and students across our partner schools.
          </p>
        </motion.div>
      </div>

      {/* Left-to-right continuous carousel */}
      <div className="container-max relative z-10">
        <div className="testimonial-marquee-viewport py-3">
          <div
            className="testimonial-marquee-track"
            style={paused ? { animationPlayState: 'paused' } : undefined}
          >
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                className="flex gap-5 sm:gap-6 pr-5 sm:pr-6"
                aria-hidden={dupIdx === 1}
              >
                {testimonials.map((item) => (
                  <TestimonialCard key={`${dupIdx}-${item.id}`} item={item} />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Play / Pause & Hint */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-heading font-semibold bg-white border border-[#CECCC4] text-[#575652] hover:border-[#14453D] hover:text-[#141413] transition-colors"
            aria-pressed={paused}
          >
            {paused ? (
              <>
                <svg className="w-3.5 h-3.5 text-[#14453D]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
                Resume Feedback Scroll
              </>
            ) : (
              <>
                <svg className="w-3.5 h-3.5 text-[#14453D]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                Pause · Hover any card to read
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  )
}
