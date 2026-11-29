import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function CountUp({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target, duration])

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

const stats = [
  { value: 1,    suffix: '',  label: 'School Partnered' },
  { value: 1000, suffix: '+', label: 'Students Trained' },
  { value: 200,  suffix: '+', label: 'Sessions Conducted' },
  { value: 100,  suffix: '%', label: 'Satisfaction Rate' },
]

const pillars = [
  {
    step: '01',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: 'Our Mission',
    description: 'To make practical AI education accessible across entire schools in India — not as an optional club, but as a foundational skill that empowers every student.',
    accent: 'from-[#14453D] to-[#2D6A4F]',
  },
  {
    step: '02',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
      </svg>
    ),
    title: 'Whole-School Curriculum',
    description: 'From playful visual AI for Class 1–5 to Python, computer vision, and AI ethics for senior students — tailored for ages 6–18 (Class 1 to Class 12) and faculty.',
    accent: 'from-[#B85D28] to-[#D97706]',
  },
  {
    step: '03',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Trust-First School MOU',
    description: 'We begin with a zero-cost introductory workshop on your campus so leadership and teachers see student engagement firsthand before signing a monthly MOU.',
    accent: 'from-[#141413] to-[#374151]',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="section-padding relative overflow-hidden" aria-label="About TAPASYA AI">
      {/* Decorative blobs */}
      <div className="blob blob-2 w-[500px] h-[500px] top-0 left-[-150px] opacity-40" />
      <div className="blob blob-1 w-[400px] h-[400px] bottom-0 right-[-100px] opacity-30" style={{ animationDelay: '-4s' }} />

      <div className="container-max relative z-10">
        {/* Heading */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-10 sm:mb-12"
        >
          <motion.p variants={itemVariants} className="section-label mb-3">
            Who We Are
          </motion.p>
          <motion.h2 variants={itemVariants} className="section-heading mb-4">
            Shaping India's{' '}
            <span className="water-gradient-text">AI-Ready Generation</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="text-[#575652] max-w-2xl mx-auto text-base sm:text-lg font-body leading-relaxed">
            TAPASYA AI was founded on a simple belief: that AI literacy should begin
            in school, not after college. We partner directly with school management
            to bring engaging, age-appropriate AI education to students aged 6–18 (Class 1 to Class 12).
          </motion.p>
        </motion.div>

        {/* Pillars */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-10 sm:mb-12"
        >
          {pillars.map((pillar) => (
            <motion.div
              key={pillar.title}
              variants={itemVariants}
              className="water-card rounded-2xl p-7 group flex flex-col"
            >
              <div className="flex items-center justify-between mb-6">
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${pillar.accent} rounded-xl flex items-center justify-center text-white group-hover:scale-105 transition-transform duration-300 shadow-md`}
                >
                  {pillar.icon}
                </div>
                <span className="font-heading font-bold text-xs tracking-widest text-[#8A8882] bg-[#F2F0EA] border border-[#E4E2DC] px-2.5 py-1 rounded-md">
                  {pillar.step}
                </span>
              </div>
              <h3 className="text-xl font-heading font-bold text-[#141413] mb-3">{pillar.title}</h3>
              <p className="text-[#575652] font-body leading-relaxed text-sm">{pillar.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Bar */}
        <div className="glossy-stats rounded-3xl p-7 sm:p-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:divide-x md:divide-[#E4E2DC]">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center md:px-4">
                <div className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-[#14453D] mb-1.5">
                  <CountUp target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-[#575652] font-body text-xs sm:text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
