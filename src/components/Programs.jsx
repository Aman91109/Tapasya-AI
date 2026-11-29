import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const roadmapSteps = [
  {
    step: '01',
    title: 'Free 1-Day Campus Workshop',
    desc: 'Our instructors visit your campus for a full-day live AI immersion — zero fees, zero hardware setup required.',
  },
  {
    step: '02',
    title: 'School-Wide Curriculum Alignment',
    desc: 'We align with your principal and faculty on class tracks (Class 1 to Class 12, ages 6+), timetable slots, and a formal MOU.',
  },
  {
    step: '03',
    title: 'Monthly Labs & Student Showcase',
    desc: 'Four guided sessions each month culminate in real student AI projects, progress reports, and campus demo days.',
  },
]

const gradeTracks = [
  {
    id: 'spark',
    grade: 'Class 1–5',
    tag: 'AI Spark · Ages 6–10',
    focus: 'Curiosity, Storytelling & Visual AI Play',
    topics: ['Pattern & Sorting Games', 'How Computers See & Hear', 'Creative AI Storytelling', 'Safe & Smart Tech Habits'],
    project: 'Create an interactive story & visual sorting activity guided by classroom mentors.',
  },
  {
    id: 'foundation',
    grade: 'Class 6–8',
    tag: 'AI Explorers · Ages 11–13',
    focus: 'Visual ML, Logic & Responsible Use',
    topics: ['How AI Learns from Examples', 'Logic & Algorithmic Thinking', 'Prompt Craft & Study Helpers', 'Digital Safety & Deepfake Awareness'],
    project: 'Build an interactive image-sorting mini app without complex syntax.',
  },
  {
    id: 'builder',
    grade: 'Class 9–10',
    tag: 'AI Builders · Ages 14–15',
    focus: 'Python, Data Literacy & Applied ML',
    topics: ['Python Foundations for AI', 'Supervised Learning & Classification', 'Computer Vision Experiments', 'Math & Science AI Connections'],
    project: 'Train and test a custom Python + Vision classifier on school-relevant datasets.',
  },
  {
    id: 'innovator',
    grade: 'Class 11–12',
    tag: 'AI Innovators · Ages 16–18',
    focus: 'NLP, Real-World Systems & Portfolios',
    topics: ['Natural Language Processing & LLMs', 'Model Evaluation & Bias Auditing', 'Real-World Problem Solving', 'Career & University AI Readiness'],
    project: 'Ship a complete capstone AI prototype presented to school leadership & parents.',
  },
  {
    id: 'faculty',
    grade: 'Teachers & Staff',
    tag: 'Faculty Track',
    focus: 'Classroom Enablement & Academic Integrity',
    topics: ['AI-Assisted Lesson Design', 'Personalized Doubt Resolution', 'Evaluating AI-Era Student Work', 'Co-Teaching Guide for IT Faculty'],
    project: 'Equip every department with practical workflows that save hours weekly.',
  },
]

const programs = [
  {
    badge: 'FREE',
    title: 'Free Introductory Workshop',
    subtitle: 'One Day · On-Site · Zero Cost',
    description: 'We visit your school and deliver a complete, one-day AI immersion experience. No financial commitment, no technical prerequisites — just an inspiring day that sparks school-wide curiosity.',
    features: [
      'Full-day session at your school campus',
      'Covers fundamentals of AI, ML & real-world use cases',
      'Interactive demos — students experience AI live',
      'Dedicated Q&A with experienced AI educators',
      'Zero cost, zero obligation',
      'Ideal for Class 1 to Class 12 (ages 6+) & faculty overview',
    ],
    cta: 'Book Your Free Workshop',
    ctaHref: '#contact',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    iconGrad: 'from-[#14453D] to-[#2D6A4F]',
    badgeStyle: 'bg-[#EDF5F2] text-[#14453D] border border-[#C7DED5]',
    accentColor: 'text-[#14453D]',
    highlight: false,
  },
  {
    badge: 'MOST POPULAR',
    title: 'Monthly AI Skills Program',
    subtitle: '4 Sessions/Month · Class 1–12 MOU · Paid',
    description: 'Our flagship ongoing program for schools ready to embed structured, practical AI education from Class 1 to Class 12 (ages 6+) without disrupting core schedules.',
    features: [
      '4 structured sessions per month across Class 1–12',
      'Age-appropriate progression starting from 6 years old',
      'Progressive track: Spark → Explorers → Python & Vision → NLP',
      'Students build & present real AI capstone projects',
      'Formal MOU with transparent school reporting',
      'Optional teacher orientation & parent showcase',
    ],
    cta: 'Partner With Us',
    ctaHref: '#contact',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    iconGrad: 'from-[#B85D28] to-[#D97706]',
    badgeStyle: 'bg-[#FDF3EC] text-[#B85D28] border border-[#F2D5C0]',
    accentColor: 'text-[#B85D28]',
    highlight: true,
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Programs() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [activeGrade, setActiveGrade] = useState(0)
  const currentGrade = gradeTracks[activeGrade]

  return (
    <section id="programs" className="section-padding relative overflow-hidden bg-white/35 border-y border-[#E4E2DC]" aria-label="Our Programs">
      <div className="container-max relative z-10">
        {/* Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-10"
        >
          <p className="section-label mb-3">Our Programs</p>
          <h2 className="section-heading mb-4">
            Built for{' '}
            <span className="water-gradient-text">Entire Schools</span>
          </h2>
          <p className="text-[#575652] max-w-2xl mx-auto font-body text-sm sm:text-base">
            From a zero-risk introductory day to a grade-wise monthly curriculum, our model earns your faculty's trust first.
          </p>
        </motion.div>

        {/* 3-Step School Onboarding Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto mb-8 sm:mb-10">
          {roadmapSteps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-white/85 border border-[#E4E2DC] p-5 shadow-sm flex items-start gap-4"
            >
              <span className="w-9 h-9 rounded-xl bg-[#EDF5F2] border border-[#C7DED5] text-[#14453D] font-heading font-bold text-xs flex items-center justify-center flex-shrink-0">
                {item.step}
              </span>
              <div>
                <h3 className="font-heading font-bold text-sm text-[#141413] mb-1">{item.title}</h3>
                <p className="font-body text-xs text-[#575652] leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Program Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto mb-10 sm:mb-12"
        >
          {programs.map((program) => (
            <motion.div
              key={program.title}
              variants={itemVariants}
              className={`relative water-card rounded-3xl p-7 sm:p-8 flex flex-col ${program.highlight ? 'ring-2 ring-[#14453D]/25' : ''}`}
            >
              {/* Icon + Badge */}
              <div className="flex items-start justify-between mb-6 relative z-10">
                <div
                  className={`w-14 h-14 bg-gradient-to-br ${program.iconGrad} rounded-2xl flex items-center justify-center text-white shadow-md`}
                >
                  {program.icon}
                </div>
                <span className={`text-xs font-heading font-bold px-3 py-1.5 rounded-full tracking-wide ${program.badgeStyle}`}>
                  {program.badge}
                </span>
              </div>

              {/* Title */}
              <div className="relative z-10 flex flex-col flex-1">
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#141413] mb-1">{program.title}</h3>
                <p className={`text-sm font-body font-medium mb-4 ${program.accentColor}`}>{program.subtitle}</p>
                <p className="text-[#575652] font-body text-sm leading-relaxed mb-6">{program.description}</p>

                {/* Features */}
                <ul className="flex flex-col gap-2.5 mb-8 flex-1">
                  {program.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-[#141413]/85 font-body">
                      <svg
                        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${program.accentColor}`}
                        fill="currentColor" viewBox="0 0 20 20"
                      >
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href={program.ctaHref}
                  onClick={(e) => { e.preventDefault(); document.querySelector(program.ctaHref)?.scrollIntoView({ behavior: 'smooth' }) }}
                  className={`group/cta relative overflow-hidden w-full rounded-2xl px-6 py-3.5 font-heading font-semibold text-sm sm:text-base flex items-center justify-between transition-all duration-300 ${
                    program.highlight
                      ? 'text-white shadow-[0_12px_28px_rgba(20,69,61,0.26)] hover:shadow-[0_16px_34px_rgba(20,69,61,0.34)] hover:-translate-y-0.5'
                      : 'text-[#14453D] bg-[#EDF5F2] hover:bg-[#14453D] hover:text-white border border-[#C7DED5] hover:border-[#14453D] shadow-sm hover:shadow-[0_12px_26px_rgba(20,69,61,0.2)] hover:-translate-y-0.5'
                  }`}
                  style={
                    program.highlight
                      ? {
                          background: 'linear-gradient(135deg, #14453D 0%, #1E5F54 55%, #B85D28 125%)',
                          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.24), 0 12px 28px rgba(20,69,61,0.26)',
                        }
                      : undefined
                  }
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        program.highlight ? 'bg-amber-300' : 'bg-[#14453D] group-hover/cta:bg-emerald-300'
                      } transition-colors`}
                    />
                    {program.cta}
                  </span>
                  <span
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-xl transition-all duration-300 group-hover/cta:translate-x-1 ${
                      program.highlight
                        ? 'bg-white/15 text-white'
                        : 'bg-white text-[#14453D] group-hover/cta:bg-white/15 group-hover/cta:text-white'
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Grade-Wise Whole-School Curriculum Matrix */}
        <div className="max-w-5xl mx-auto water-card rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-5 border-b border-[#E4E2DC]">
            <div>
              <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#14453D] mb-1">
                Campus-Wide Syllabus
              </p>
              <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#141413]">
                Grade-Wise AI Learning Path
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {gradeTracks.map((track, i) => (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setActiveGrade(i)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-heading font-semibold transition-all ${
                    activeGrade === i
                      ? 'bg-[#14453D] text-white shadow-sm'
                      : 'bg-white text-[#575652] border border-[#CECCC4] hover:border-[#14453D] hover:text-[#141413]'
                  }`}
                >
                  {track.grade}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="text-xs font-heading font-bold px-2.5 py-1 rounded-full bg-[#FDF3EC] text-[#B85D28] border border-[#F2D5C0]">
                  {currentGrade.tag}
                </span>
                <span className="text-xs font-body text-[#575652] font-medium">
                  {currentGrade.focus}
                </span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4">
                {currentGrade.topics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-center gap-2 text-sm font-body text-[#141413] bg-white/80 border border-[#E4E2DC] rounded-xl px-3.5 py-2.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#14453D] flex-shrink-0" />
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-5 rounded-2xl bg-[#14453D] text-white p-5 sm:p-6">
              <p className="text-[11px] font-heading font-semibold uppercase tracking-widest text-white/70 mb-2">
                Student Outcome
              </p>
              <p className="font-body text-sm leading-relaxed text-white/95 mb-4">
                {currentGrade.project}
              </p>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="inline-flex items-center gap-1.5 text-xs font-heading font-semibold text-white hover:underline underline-offset-4"
              >
                Request syllabus PDF for {currentGrade.grade} →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
