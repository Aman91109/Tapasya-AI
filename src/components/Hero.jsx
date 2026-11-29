import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function NeuralCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let nodes = []
    const mouse = { x: null, y: null }
    const NODE_COUNT = 45

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      nodes = Array.from({ length: NODE_COUNT }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 2 + 1,
      }))
    }

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const onMouseLeave = () => {
      mouse.x = null
      mouse.y = null
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mouseleave', onMouseLeave)

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      nodes.forEach((n) => {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > canvas.width)  n.vx *= -1
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1

        if (mouse.x !== null && mouse.y !== null) {
          const mdx = mouse.x - n.x
          const mdy = mouse.y - n.y
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy)
          if (mdist < 160) {
            ctx.beginPath()
            ctx.moveTo(n.x, n.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.strokeStyle = `rgba(20, 69, 61, ${(1 - mdist / 160) * 0.15})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }

        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(20, 69, 61, 0.22)'
        ctx.fill()
      })

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.11
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.strokeStyle = `rgba(184, 93, 40, ${alpha})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }
      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="node-canvas" aria-hidden="true" />
}

const tracks = [
  {
    id: 'explorers',
    label: 'Grades 6–8',
    title: 'AI Foundations & Logic',
    schedule: '4 Sessions / Month · Activity-Led',
    outcome: 'Students demystify how everyday AI works through visual logic, interactive demos, and safe digital citizenship.',
    modules: ['What Makes Machines Smart', 'Pattern Recognition Games', 'Prompt Craft & Responsible AI'],
  },
  {
    id: 'builders',
    label: 'Grades 9–10',
    title: 'Python & Machine Learning',
    schedule: '4 Sessions / Month · Hands-On Labs',
    outcome: 'Learners write real Python scripts, train beginner ML classifiers, and connect AI concepts to CBSE/ICSE academics.',
    modules: ['Python Logic & Data Thinking', 'Training Mini ML Models', 'Computer Vision Basics'],
  },
  {
    id: 'innovators',
    label: 'Grades 11–12',
    title: 'Applied AI & Capstone Projects',
    schedule: '4 Sessions / Month · Project Portfolio',
    outcome: 'Senior students build portfolio-ready AI applications in NLP, vision, and ethics — preparing for university & tech careers.',
    modules: ['NLP & LLM Workflows', 'Applied Computer Vision', 'Live Capstone Demo Day'],
  },
  {
    id: 'faculty',
    label: 'Faculty',
    title: 'Teacher AI Orientation',
    schedule: 'Campus Workshop · Zero Cost',
    outcome: 'Empowers school teachers across subjects to integrate AI productivity tools and guide student curiosity responsibly.',
    modules: ['AI Classroom Assistants', 'Lesson Planning with AI', 'Academic Integrity & Safety'],
  },
]

const trustHighlights = [
  { metric: '6+ Schools', desc: 'Active MOU Partnerships' },
  { metric: '500+ Students', desc: 'Trained On-Campus' },
  { metric: 'Grades 6–12', desc: 'Whole-School Coverage' },
]

export default function Hero() {
  const [selectedTrack, setSelectedTrack] = useState(0)
  const current = tracks[selectedTrack]

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-2rem)] flex items-center overflow-hidden bg-transparent pt-28 pb-16 sm:pt-32 sm:pb-24"
      aria-label="Hero section"
    >
      {/* Subtle Neural Background */}
      <div className="absolute inset-0 opacity-80">
        <NeuralCanvas />
      </div>

      {/* Content */}
      <div className="relative z-10 container-max px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Executive Pitch */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 text-[#14453D] text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full mb-6 bg-[#EDF5F2] border border-[#C7DED5]">
              <span className="w-2 h-2 bg-[#B85D28] rounded-full" />
              Whole-School AI Education · NEP 2020 Aligned
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl xl:text-[3.75rem] font-heading font-bold text-[#141413] mb-5 leading-[1.1] tracking-tight">
              Bringing Practical AI Education to{' '}
              <span className="water-gradient-text">
                Every School Classroom
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-[#575652] mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-body">
              TAPASYA AI partners with forward-thinking schools to build campus-wide AI literacy
              — beginning with a free one-day introductory workshop and growing into a
              structured monthly program for Grades 6–12 and faculty.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start items-center mb-10">
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="btn-primary text-sm sm:text-base px-7 py-3.5 w-full sm:w-auto justify-center"
              >
                Book a Free School Workshop
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#programs"
                onClick={(e) => { e.preventDefault(); document.querySelector('#programs')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="btn-secondary text-sm sm:text-base px-7 py-3.5 w-full sm:w-auto justify-center"
              >
                Explore School Curriculum
              </a>
            </div>

            {/* Trust Strip */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#E4E2DC] max-w-xl mx-auto lg:mx-0">
              {trustHighlights.map((item) => (
                <div key={item.metric}>
                  <p className="font-heading font-bold text-lg sm:text-xl text-[#14453D]">{item.metric}</p>
                  <p className="font-body text-xs text-[#575652] mt-0.5">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Interactive Whole-School Curriculum Showcase Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="water-card rounded-3xl p-5 sm:p-6">
              {/* Top session preview banner */}
              <div className="relative rounded-2xl overflow-hidden mb-5 border border-[#E4E2DC]">
                <img
                  src="/gallery/session-5.jpg"
                  alt="TAPASYA AI instructor teaching students on campus"
                  className="w-full h-44 sm:h-48 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/85 via-[#141413]/20 to-transparent flex items-end justify-between p-4">
                  <div>
                    <span className="inline-block text-[10px] font-heading font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/90 text-[#14453D] mb-1.5">
                      Live Campus Model
                    </span>
                    <p className="text-white font-heading font-bold text-sm sm:text-base leading-tight">
                      Zero Lab Setup · Mentors Come to You
                    </p>
                  </div>
                </div>
              </div>

              {/* Interactive Grade Track Switcher */}
              <div className="mb-4">
                <p className="text-[11px] font-heading font-semibold uppercase tracking-wider text-[#575652] mb-2.5">
                  Whole-School Progression
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-1.5 bg-[#F2F0EA] p-1 rounded-xl border border-[#E4E2DC]">
                  {tracks.map((track, idx) => (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => setSelectedTrack(idx)}
                      className={`px-2.5 py-2 rounded-lg text-xs font-heading font-semibold transition-all ${
                        selectedTrack === idx
                          ? 'bg-[#14453D] text-white shadow-sm'
                          : 'text-[#575652] hover:text-[#141413] hover:bg-white/60'
                      }`}
                    >
                      {track.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Track Detail */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl bg-white/80 border border-[#E4E2DC] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="font-heading font-bold text-base text-[#141413]">{current.title}</h3>
                    <span className="text-[11px] font-body font-medium text-[#B85D28] bg-[#FDF3EC] border border-[#F2D5C0] px-2.5 py-0.5 rounded-full">
                      {current.schedule}
                    </span>
                  </div>
                  <p className="text-xs font-body text-[#575652] leading-relaxed mb-3">
                    {current.outcome}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {current.modules.map((mod) => (
                      <span
                        key={mod}
                        className="text-[11px] font-body font-medium text-[#14453D] bg-[#EDF5F2] border border-[#C7DED5] px-2.5 py-1 rounded-md"
                      >
                        {mod}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
