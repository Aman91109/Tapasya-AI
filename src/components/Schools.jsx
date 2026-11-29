import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import schools from '../data/schools.json'

const schoolBenefits = [
  {
    title: 'Zero Lab Setup Required',
    desc: 'Works smoothly in standard classrooms or existing computer labs — our mentors bring all interactive demos.',
    accent: 'text-[#14453D] bg-[#EDF5F2] border-[#C7DED5]',
  },
  {
    title: 'NEP 2020 & Class 1–12 Ready',
    desc: 'Age-appropriate learning starting from 6 years old, aligned cleanly with CBSE, ICSE, and state timetables.',
    accent: 'text-[#B85D28] bg-[#FDF3EC] border-[#F2D5C0]',
  },
  {
    title: 'Progress Reports & Demo Days',
    desc: 'Principals receive structured milestone reports and students showcase live AI projects to faculty and parents.',
    accent: 'text-[#14453D] bg-[#EDF5F2] border-[#C7DED5]',
  },
  {
    title: 'Ethical & Safe AI First',
    desc: 'Every module teaches responsible AI habits, critical thinking, and digital safety alongside hands-on building.',
    accent: 'text-[#B85D28] bg-[#FDF3EC] border-[#F2D5C0]',
  },
]

const principalFaqs = [
  {
    q: 'Is the 1-day introductory AI workshop really free?',
    a: 'Yes. We deliver a full-day on-campus AI immersion workshop at zero cost and zero obligation so your leadership and teachers can see student engagement firsthand.',
  },
  {
    q: 'Which classes and ages can join TAPASYA AI?',
    a: 'Our curriculum covers students from Class 1 to Class 12 (starting from 6 years old), divided into progressive age-matched tracks plus a teacher orientation track.',
  },
  {
    q: 'Do we need high-end computers or a new AI lab?',
    a: 'No. Primary classes learn through visual activities and live mentor demos, while middle and senior classes run smoothly on standard school PCs or shared classroom setups.',
  },
  {
    q: 'How does the monthly school MOU partnership work?',
    a: 'After the free workshop, we align on 4 monthly sessions per grade level, sign a transparent school MOU, and share regular attendance and project progress with your faculty.',
  },
]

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
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <section id="schools" className="section-padding relative overflow-hidden bg-white/20 border-y border-white/60" aria-label="Partner Schools">
      <div className="container-max relative z-10">
        {/* Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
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
            <span className="font-body text-sm font-medium text-[#141413]">
              {schools.length === 1 ? 'Partnered Institution and Growing' : 'Partnered Schools and Growing'}
            </span>
          </div>
        </motion.div>

        {/* School Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className={
            schools.length === 1
              ? 'max-w-md mx-auto'
              : 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'
          }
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

        {/* Campus Partnership Readiness & Principal FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-10 sm:mt-12 water-card rounded-3xl p-6 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: What Every Partner School Receives */}
            <div className="lg:col-span-6">
              <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#14453D] mb-2">
                School Readiness Guarantee
              </p>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#141413] mb-3">
                Why School Leaders Trust TAPASYA AI
              </h3>
              <p className="text-[#575652] font-body text-sm leading-relaxed mb-6">
                Designed around real school timetables — simple for principals to launch, inspiring for students from Class 1 to Class 12.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {schoolBenefits.map((item, idx) => (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-white/85 border border-[#E4E2DC] p-4 shadow-sm"
                  >
                    <span className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-heading font-bold border mb-2.5 ${item.accent}`}>
                      0{idx + 1}
                    </span>
                    <h4 className="font-heading font-bold text-sm text-[#141413] mb-1">
                      {item.title}
                    </h4>
                    <p className="font-body text-xs text-[#575652] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Interactive Principal FAQ */}
            <div className="lg:col-span-6">
              <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#B85D28] mb-2">
                Quick Answers
              </p>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#141413] mb-5">
                Questions Principals Ask Us
              </h3>
              <div className="flex flex-col gap-3">
                {principalFaqs.map((faq, idx) => {
                  const isOpen = openFaq === idx
                  return (
                    <div
                      key={faq.q}
                      className={`rounded-2xl border transition-all duration-200 ${
                        isOpen
                          ? 'bg-white border-[#14453D]/35 shadow-sm'
                          : 'bg-white/70 border-[#E4E2DC] hover:border-[#CECCC4]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3"
                        aria-expanded={isOpen}
                      >
                        <span className="font-heading font-semibold text-sm text-[#141413]">
                          {faq.q}
                        </span>
                        <span
                          className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform duration-200 ${
                            isOpen
                              ? 'bg-[#14453D] text-white rotate-180'
                              : 'bg-[#F2F0EA] text-[#575652]'
                          }`}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <p className="px-4 pb-4 text-xs sm:text-sm font-body text-[#575652] leading-relaxed">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
