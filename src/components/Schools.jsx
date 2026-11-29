import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import schools from '../data/schools.json'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Schools() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="schools" className="section-padding relative overflow-hidden bg-white/20 border-y border-white/60" aria-label="Partner Schools">
      <div className="container-max relative z-10">
        {/* Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-label mb-3">Our Partners</p>
          <h2 className="section-heading mb-4">
            Trusted by Schools{' '}
            <span className="water-gradient-text">Across India</span>
          </h2>
          <p className="text-[#575652] max-w-xl mx-auto font-body text-sm sm:text-base mb-6">
            Forward-thinking schools that have partnered with us through a formal MOU,
            bringing AI education to their students.
          </p>
          {/* Counter badge */}
          <div
            className="inline-flex items-center gap-3 text-[#141413] rounded-full px-6 py-2.5 bg-white border border-[#CECCC4] shadow-sm"
          >
            <span
              className="w-8 h-8 rounded-full flex items-center justify-center font-heading font-bold text-sm text-white bg-[#14453D]"
            >
              {schools.length}
            </span>
            <span className="font-body text-sm font-medium text-[#141413]">Partnered Schools and Growing</span>
          </div>
        </motion.div>

        {/* School Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
        >
          {schools.map((school) => (
            <motion.article
              key={school.id}
              variants={itemVariants}
              className="water-card rounded-2xl p-6 flex flex-col items-center text-center group"
            >
              {/* Logo */}
              <div
                className="w-16 h-16 rounded-2xl overflow-hidden mb-4 transition-all duration-300 group-hover:scale-105 border border-[#E4E2DC] shadow-sm"
              >
                <img
                  src={school.schoolLogo}
                  alt={`${school.schoolName} logo`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Name */}
              <h3 className="font-heading font-bold text-[#141413] text-base mb-1 leading-tight">
                {school.schoolName}
              </h3>

              {/* Location */}
              <p className="text-[#575652] font-body text-xs mb-3 flex items-center gap-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                {school.location}
              </p>

              {/* MOU Badge */}
              <span
                className="inline-flex items-center gap-1.5 text-[#14453D] text-xs font-heading font-semibold px-3 py-1 rounded-full bg-[#EDF5F2] border border-[#C7DED5]"
              >
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                MOU Partner
              </span>

              {/* Date */}
              <p className="text-[#8A8882] text-xs font-body mt-2">
                Since {new Date(school.mouSignedDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'short' })}
              </p>
            </motion.article>
          ))}
        </motion.div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 bg-[#14453D] text-white shadow-xl"
        >
          <div>
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-white mb-2">
              Is your school ready to join?
            </h3>
            <p className="text-white/80 font-body text-sm">
              Join our growing network of schools shaping India's AI-ready generation.
            </p>
          </div>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="group/btn inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-white text-[#14453D] hover:bg-[#FDF3EC] hover:text-[#B85D28] font-heading font-semibold text-sm sm:text-base shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex-shrink-0"
          >
            <span>Partner With Us</span>
            <span className="w-7 h-7 rounded-xl bg-[#EDF5F2] group-hover/btn:bg-[#F2D5C0]/60 flex items-center justify-center transition-transform duration-200 group-hover/btn:translate-x-0.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
