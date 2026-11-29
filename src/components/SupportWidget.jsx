import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from './Logo'

const INSTAGRAM_URL = 'https://www.instagram.com/tapasyaai.in?utm_source=qr&bqrl=aTdubjR0bWt1ZWU='
const WHATSAPP_URL = 'https://wa.me/919508725672'
const WHATSAPP_CHANNEL_URL = 'https://whatsapp.com/channel/0029Vb7VEom6mYPErMHmmV2y'
const EMAIL = 'tapasyaai01@gmail.com'
const PHONE = '+91 95087 25672'

const quickPrompts = [
  'Free Workshop',
  'Class 1–12 & Ages',
  'Syllabus & Topics',
  'Lab Setup Needed?',
  'MOU & Pricing',
  'Contact & Links',
]

const KNOWLEDGE_BASE = [
  {
    keywords: ['hi', 'hello', 'hey', 'namaste', 'good morning', 'good afternoon', 'good evening'],
    exactOnly: true,
    reply:
      'Namaste! Welcome to TAPASYA AI. Ask me anything about our free 1-day school AI workshop, Class 1–12 curriculum (ages 6+), MOU process, or direct contact links.',
    actions: [
      { label: 'Explore Programs', href: '#programs' },
      { label: 'Book Free Workshop', href: '#contact' },
    ],
  },
  {
    keywords: ['workshop', 'free', 'demo', 'trial', 'introductory', 'one day', '1-day'],
    reply:
      'Our Free 1-Day Campus AI Workshop brings experienced instructors directly to your school at zero cost and zero commitment — covering live AI demos, fundamentals, and Q&A for students and faculty.',
    actions: [
      { label: 'Book Free Workshop', href: '#contact' },
      { label: 'Chat on WhatsApp', href: WHATSAPP_URL, external: true },
    ],
  },
  {
    keywords: ['class', 'age', 'grade', '6', '1 to 12', '1-12', 'kid', 'child', 'primary', 'senior', 'student', 'eligibility'],
    reply:
      'TAPASYA AI teaches students starting from 6 years old across Class 1 to Class 12 (ages 6–18): Class 1–5 (AI Spark), Class 6–8 (AI Explorers), Class 9–10 (AI Builders), Class 11–12 (AI Innovators), plus Teacher Orientation.',
    actions: [
      { label: 'View Class-Wise Syllabus', href: '#programs' },
      { label: 'See Hero Tracks', href: '#home' },
    ],
  },
  {
    keywords: ['syllabus', 'curriculum', 'topic', 'teach', 'learn', 'python', 'machine learning', 'ml', 'vision', 'nlp', 'project', 'ethics'],
    reply:
      'Our syllabus scales by age: visual pattern games & AI storytelling (Class 1–5), visual ML & digital safety (Class 6–8), Python & Computer Vision (Class 9–10), and NLP, LLMs & Capstone Projects (Class 11–12).',
    actions: [
      { label: 'Explore Curriculum', href: '#programs' },
      { label: 'Request Syllabus', href: '#contact' },
    ],
  },
  {
    keywords: ['lab', 'computer', 'laptop', 'hardware', 'setup', 'infrastructure', 'equipment', 'internet'],
    reply:
      'Zero extra lab setup is needed! Class 1–5 uses interactive classroom activities & live demos, while senior classes run smoothly on standard existing school computers.',
    actions: [
      { label: 'School Readiness Details', href: '#schools' },
      { label: 'Schedule a Call', href: '#contact' },
    ],
  },
  {
    keywords: ['mou', 'pricing', 'price', 'fee', 'cost', 'paid', 'charge', 'program', 'monthly', 'course', 'partnership', 'partner', 'join', 'collaborat'],
    reply:
      'We start with a free 1-day campus workshop first. Only when your school leadership is satisfied do we sign a formal MOU for our Monthly AI Program (4 structured sessions/month tailored to your school).',
    actions: [
      { label: 'Compare Programs', href: '#programs' },
      { label: 'Request Fee & MOU Info', href: '#contact' },
      { label: 'WhatsApp Team', href: WHATSAPP_URL, external: true },
    ],
  },
  {
    keywords: ['teacher', 'faculty', 'staff', 'principal', 'management', 'coordinator'],
    reply:
      'We offer a dedicated Teacher AI Orientation & co-teaching guide so faculty can use AI tools for lesson planning, academic integrity, and classroom support alongside our mentors.',
    actions: [
      { label: 'View Faculty Track', href: '#programs' },
      { label: 'Principal FAQ', href: '#schools' },
    ],
  },
  {
    keywords: ['gallery', 'photo', 'image', 'session', 'impact', 'stat', 'proof', 'review', 'testimonial', 'feedback', 'school'],
    reply:
      'We have trained 1,000+ students across 200+ hands-on AI sessions with a 100% satisfaction rate. Browse real classroom photos and community feedback directly on the page!',
    actions: [
      { label: 'View Session Gallery', href: '#gallery' },
      { label: 'Read Community Feedback', href: '#testimonials' },
      { label: 'See Partner Schools', href: '#schools' },
    ],
  },
  {
    keywords: ['where', 'location', 'city', 'patna', 'bihar', 'india', 'address', 'visit'],
    reply:
      'TAPASYA AI is based in Patna, Bihar and partners with schools across India for on-campus workshops and monthly AI programs.',
    actions: [
      { label: 'Book Campus Visit', href: '#contact' },
      { label: 'Chat on WhatsApp', href: WHATSAPP_URL, external: true },
    ],
  },
  {
    keywords: ['channel', 'whatsapp channel', 'update', 'community'],
    reply:
      'Join our official TAPASYA AI WhatsApp Channel for workshop highlights, student AI projects, and school announcements!',
    actions: [
      { label: 'Open WhatsApp Channel', href: WHATSAPP_CHANNEL_URL, external: true },
      { label: 'WhatsApp Direct', href: WHATSAPP_URL, external: true },
    ],
  },
  {
    keywords: ['contact', 'phone', 'call', 'number', 'whatsapp', 'email', 'mail', 'gmail', 'instagram', 'insta', 'social', 'link', 'reach'],
    reply: `Reach TAPASYA AI directly anytime:\n• Phone / WhatsApp: ${PHONE}\n• Email: ${EMAIL}\n• Instagram: @tapasyaai.in`,
    actions: [
      { label: 'WhatsApp Direct', href: WHATSAPP_URL, external: true },
      { label: 'Send Email', href: `mailto:${EMAIL}`, external: true },
      { label: 'Instagram', href: INSTAGRAM_URL, external: true },
      { label: 'Contact Form', href: '#contact' },
    ],
  },
  {
    keywords: ['privacy', 'policy', 'terms', 'data', 'safe', 'security'],
    reply:
      'Student privacy and safe AI usage are core to TAPASYA AI. You can review our full Privacy Policy and Terms of Use directly below.',
    actions: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Use', href: '/terms' },
    ],
  },
]

function getSmartReply(input) {
  const normalized = input.toLowerCase().trim()
  const words = normalized.split(/\s+/)

  for (const entry of KNOWLEDGE_BASE) {
    if (entry.exactOnly) {
      if (entry.keywords.some((kw) => normalized === kw || words[0] === kw)) {
        return { text: entry.reply, actions: entry.actions }
      }
      continue
    }
    if (entry.keywords.some((kw) => normalized.includes(kw))) {
      return { text: entry.reply, actions: entry.actions }
    }
  }

  return {
    text: "Great question! I can help with our Free 1-Day Workshop, Class 1–12 AI curriculum (ages 6+), MOU pricing, or direct team contact. Use any quick link below to jump straight there:",
    actions: [
      { label: 'Explore Programs', href: '#programs' },
      { label: 'Book Free Workshop', href: '#contact' },
      { label: 'WhatsApp Us', href: WHATSAPP_URL, external: true },
      { label: 'Email Us', href: `mailto:${EMAIL}`, external: true },
    ],
  }
}

const INITIAL_MESSAGES = [
  {
    id: 1,
    text: "Hi! I'm the TAPASYA AI Assistant. Ask any question about Class 1–12 AI programs (ages 6+), free school workshops, or tap a quick topic below for instant answers & direct links.",
    sender: 'bot',
    actions: [
      { label: 'Programs & Syllabus', href: '#programs' },
      { label: 'Book Free Workshop', href: '#contact' },
    ],
  },
]

export default function SupportWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  useEffect(() => { scrollToBottom() }, [messages, isTyping])

  const sendMessage = (text) => {
    const trimmed = text.trim()
    if (!trimmed || isTyping) return

    const userMessage = { id: Date.now(), text: trimmed, sender: 'user' }
    setMessages((prev) => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    setTimeout(() => {
      const response = getSmartReply(trimmed)
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, text: response.text, actions: response.actions, sender: 'bot' },
      ])
      setIsTyping(false)
    }, 350)
  }

  const handleSend = (e) => {
    e.preventDefault()
    sendMessage(inputValue)
  }

  const handleActionClick = (action) => {
    if (action.href.startsWith('#')) {
      const target = document.querySelector(action.href)
      if (target) target.scrollIntoView({ behavior: 'smooth' })
      if (window.innerWidth < 640) setIsOpen(false)
    }
  }

  return (
    <div className="fixed bottom-28 sm:bottom-36 right-4 sm:right-5 z-50 flex flex-col items-end gap-3 font-body">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="w-[340px] sm:w-[360px] max-w-[calc(100vw-2.5rem)] h-[490px] max-h-[75vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden mb-2 origin-bottom-right bg-white border border-[#CECCC4]"
          >
            {/* Header */}
            <div className="text-white px-4 py-3.5 flex items-center justify-between flex-shrink-0 bg-[#14453D]">
              <div className="flex items-center gap-2.5">
                <motion.div
                  animate={{ y: [0, -2, 0], rotate: [0, 4, -4, 0] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-9 h-9 rounded-full flex items-center justify-center bg-white/10 border border-emerald-300/30 p-1.5"
                >
                  <Logo variant="light" className="w-full h-full" />
                </motion.div>
                <div>
                  <h3 className="font-heading font-semibold text-sm text-white">TAPASYA AI Assistant</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-emerald-300 rounded-full" />
                    <p className="text-white/80 text-[11px]">Instant answers &amp; direct links</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setMessages(INITIAL_MESSAGES)}
                  className="text-white/75 hover:text-white transition-colors w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10"
                  aria-label="Reset chat"
                  title="Reset chat"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="text-white/75 hover:text-white transition-colors w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10"
                  aria-label="Close chat"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 bg-[#FAFAF7]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2 max-w-[92%] ${
                    msg.sender === 'user' ? 'self-end justify-end' : 'self-start'
                  }`}
                >
                  {msg.sender === 'bot' && (
                    <div className="w-7 h-7 rounded-full bg-[#EDF5F2] border border-[#C7DED5] flex items-center justify-center flex-shrink-0 p-1 shadow-sm">
                      <Logo className="w-full h-full" />
                    </div>
                  )}
                  <div
                    className={`p-3 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                      msg.sender === 'user'
                        ? 'text-white rounded-br-none bg-[#14453D]'
                        : 'text-[#141413] rounded-bl-none bg-white border border-[#E4E2DC] shadow-sm'
                    }`}
                  >
                    {msg.text}
                    {msg.actions && msg.actions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2.5 pt-2.5 border-t border-[#E4E2DC]/80">
                        {msg.actions.map((action) =>
                          action.external ? (
                            <a
                              key={action.label}
                              href={action.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-heading font-semibold bg-[#EDF5F2] text-[#14453D] border border-[#C7DED5] hover:bg-[#14453D] hover:text-white transition-colors"
                            >
                              {action.label} ↗
                            </a>
                          ) : action.href.startsWith('#') ? (
                            <a
                              key={action.label}
                              href={action.href}
                              onClick={(e) => {
                                e.preventDefault()
                                handleActionClick(action)
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-heading font-semibold bg-[#FDF3EC] text-[#B85D28] border border-[#F2D5C0] hover:bg-[#B85D28] hover:text-white transition-colors"
                            >
                              {action.label} →
                            </a>
                          ) : (
                            <a
                              key={action.label}
                              href={action.href}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-heading font-semibold bg-[#EDF5F2] text-[#14453D] border border-[#C7DED5] hover:bg-[#14453D] hover:text-white transition-colors"
                            >
                              {action.label} →
                            </a>
                          )
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="self-start flex items-end gap-2 max-w-[85%]">
                  <motion.div
                    animate={{ rotate: [0, 8, -8, 0] }}
                    transition={{ duration: 0.9, repeat: Infinity }}
                    className="w-7 h-7 rounded-full bg-[#EDF5F2] border border-[#C7DED5] flex items-center justify-center flex-shrink-0 p-1 shadow-sm"
                  >
                    <Logo className="w-full h-full" />
                  </motion.div>
                  <div className="p-3 rounded-2xl rounded-bl-none flex items-center gap-1.5 h-10 bg-white border border-[#E4E2DC]">
                    <span className="w-1.5 h-1.5 bg-[#14453D] rounded-full animate-bounce" style={{ animationDelay: '-0.3s' }} />
                    <span className="w-1.5 h-1.5 bg-[#14453D] rounded-full animate-bounce" style={{ animationDelay: '-0.15s' }} />
                    <span className="w-1.5 h-1.5 bg-[#14453D] rounded-full animate-bounce" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Question Chips */}
            <div className="px-3 py-2 flex gap-1.5 overflow-x-auto border-t border-[#E4E2DC] bg-[#F7F6F1] flex-shrink-0">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  disabled={isTyping}
                  className="px-2.5 py-1 rounded-full text-[11px] font-heading font-semibold whitespace-nowrap bg-white text-[#14453D] border border-[#CECCC4] hover:border-[#14453D] hover:bg-[#EDF5F2] transition-colors flex-shrink-0"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSend}
              className="p-3 flex gap-2 flex-shrink-0 border-t border-[#E4E2DC] bg-white"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about workshops, classes, MOU..."
                className="flex-1 rounded-xl px-3 py-2 text-sm text-[#141413] bg-[#FAFAF7] border border-[#CECCC4] focus:border-[#14453D] outline-none transition-all"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all disabled:opacity-40 disabled:cursor-not-allowed bg-[#14453D] text-white"
                aria-label="Send message"
              >
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Buttons */}
      <div className="flex flex-col gap-3 items-end">
        {/* WhatsApp */}
        <motion.a
          href="https://wa.me/919508725672"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          className="relative group w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shadow-lg transition-shadow"
          style={{
            background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
            boxShadow: '0 6px 20px rgba(18,140,126,0.32), inset 0 1px 1px rgba(255,255,255,0.3)',
          }}
          aria-label="Chat on WhatsApp"
        >
          <span
            className="hidden sm:block absolute right-14 px-3 py-1.5 rounded-lg bg-[#141413] text-white text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 pointer-events-none shadow-lg"
          >
            WhatsApp Us
          </span>
          <svg className="w-6 h-6 text-white relative z-10" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </motion.a>

        {/* Chat Button with Animated TAPASYA AI Logo */}
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          animate={isOpen ? { y: 0 } : { y: [0, -4, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.09 }}
          whileTap={{ scale: 0.94 }}
          className="relative group w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shadow-xl z-50 border border-[#1E5F54]"
          style={{
            background: 'linear-gradient(145deg, #1A574D 0%, #0D302A 100%)',
            boxShadow: '0 10px 26px rgba(20,69,61,0.38), inset 0 1px 1px rgba(255,255,255,0.22)',
          }}
          aria-label={isOpen ? 'Close chat' : 'Open TAPASYA AI chat'}
        >
          {!isOpen && (
            <>
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-1 rounded-full border border-dashed border-emerald-400/70 pointer-events-none"
                aria-hidden="true"
              />
              <span className="hidden sm:block absolute right-16 px-3 py-1.5 rounded-lg bg-[#141413] text-white text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 pointer-events-none shadow-lg">
                Ask TAPASYA AI
              </span>
              <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#FAFAF7] z-20" />
            </>
          )}
          {isOpen ? (
            <svg className="w-6 h-6 text-white relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <motion.div
              animate={{
                rotate: [0, 6, -6, 0],
                scale: [1, 1.07, 1],
              }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              className="w-7 h-7 sm:w-8 sm:h-8 relative z-10 flex items-center justify-center"
            >
              <Logo variant="light" className="w-full h-full drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]" />
            </motion.div>
          )}
        </motion.button>
      </div>
    </div>
  )
}
