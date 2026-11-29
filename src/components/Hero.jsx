import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function NeuralCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId = null
    let isVisible = true
    let nodes = []
    const mouse = { x: null, y: null }
    const NODE_COUNT = 34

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
      if (!isVisible) return
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const onMouseLeave = () => {
      mouse.x = null
      mouse.y = null
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mouseleave', onMouseLeave)

    const draw = () => {
      if (!isVisible) {
        animId = null
        return
      }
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

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
        if (isVisible && animId === null) draw()
      },
      { threshold: 0.05 }
    )
    observer.observe(canvas)

    draw()
    return () => {
      observer.disconnect()
      if (animId !== null) cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="node-canvas" aria-hidden="true" />
}

const tracks = [
  {
    id: 'spark',
    label: 'Class 1–5',
    title: 'AI Spark (Ages 6–10)',
    schedule: '4 Sessions / Month · Activity-Led',
    outcome: 'Young learners discover AI through storytelling, visual pattern games, voice & drawing demos, and safe tech habits.',
    modules: ['Pattern & Sorting Games', 'How Computers See & Hear', 'Creative AI Storytelling'],
  },
  {
    id: 'explorers',
    label: 'Class 6–8',
    title: 'AI Explorers (Ages 11–13)',
    schedule: '4 Sessions / Month · Visual Labs',
    outcome: 'Students demystify how everyday AI works through visual ML models, prompt craft, and digital citizenship.',
    modules: ['How AI Learns Patterns', 'Visual Classifier Mini-App', 'Prompt Craft & Safety'],
  },
  {
    id: 'builders',
    label: 'Class 9–12',
    title: 'Python & Applied AI (Ages 14–18)',
    schedule: '4 Sessions / Month · Project Portfolio',
    outcome: 'Senior students write Python scripts, train ML & computer vision models, and ship capstone AI projects.',
    modules: ['Python & ML Models', 'Computer Vision & NLP', 'Live Capstone Demo Day'],
  },
  {
    id: 'faculty',
    label: 'Faculty',
    title: 'Teacher AI Orientation',
    schedule: 'Campus Workshop · Zero Cost',
    outcome: 'Empowers school teachers across Class 1–12 to integrate AI productivity tools and guide students responsibly.',
    modules: ['AI Classroom Assistants', 'Lesson Planning with AI', 'Academic Integrity & Safety'],
  },
]

const trustHighlights = [
  { metric: '1 School', desc: 'Active MOU Partnership' },
  { metric: '1,000+ Students', desc: '200+ Sessions Conducted' },
  { metric: 'Class 1–12', desc: 'Ages 6–18 · 100% Satisfaction' },
]

export default function Hero() {
  const [selectedTrack, setSelectedTrack] = useState(0)
  const current = tracks[selectedTrack]

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-transparent pt-24 pb-10 sm:pt-28 sm:pb-12 md:pt-28 md:pb-14 lg:pt-32 lg:pb-16"
      aria-label="Hero section"
    >
      {/* Subtle Neural Background */}
      <div className="absolute inset-0 opacity-80">
        <NeuralCanvas />
      </div>

      {/* Content */}
      <div className="relative z-10 container-max px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Executive Pitch */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="md:col-span-7 text-center md:text-left"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 text-[#14453D] text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full mb-5 bg-[#EDF5F2] border border-[#C7DED5]">
              <span className="w-2 h-2 bg-[#B85D28] rounded-full" />
              TAPASYA AI · Whole-School AI Education (NEP 2020)
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-[2.65rem] lg:text-5xl xl:text-[3.65rem] font-heading font-bold text-[#141413] mb-4 leading-[1.12] tracking-tight">
              Bringing Practical AI Education to{' '}
              <span className="water-gradient-text">
                Every School Classroom
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-sm sm:text-base lg:text-lg text-[#575652] mb-6 sm:mb-7 max-w-2xl mx-auto md:mx-0 leading-relaxed font-body">
              TAPASYA AI partners with forward-thinking schools to build campus-wide AI literacy
              — beginning with a free one-day introductory workshop and growing into a
              structured monthly program for Class 1 to Class 12 (ages 6+) and faculty.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start items-center mb-7 sm:mb-8">
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="btn-primary text-sm sm:text-base px-6 py-3 sm:px-7 sm:py-3.5 w-full sm:w-auto justify-center"
              >
                Book a Free School Workshop
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#programs"
                onClick={(e) => { e.preventDefault(); document.querySelector('#programs')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="btn-secondary text-sm sm:text-base px-6 py-3 sm:px-7 sm:py-3.5 w-full sm:w-auto justify-center"
              >
                Explore School Curriculum
              </a>
            </div>

            {/* Trust Strip */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-5 border-t border-[#E4E2DC] max-w-xl mx-auto md:mx-0">
              {trustHighlights.map((item) => (
                <div key={item.metric}>
                  <p className="font-heading font-bold text-base sm:text-lg lg:text-xl text-[#14453D]">{item.metric}</p>
                  <p className="font-body text-[11px] sm:text-xs text-[#575652] mt-0.5">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Interactive Whole-School Curriculum Showcase Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="md:col-span-5"
          >
            <div className="water-card rounded-3xl p-5 sm:p-6">
              {/* Top session preview banner */}
              <div className="relative rounded-2xl overflow-hidden mb-5 border border-[#E4E2DC]">
                <img
                  src="/gallery/session-5.jpg"
                  alt="TAPASYA AI instructor teaching students on campus"
                  fetchPriority="high"
                  decoding="async"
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
