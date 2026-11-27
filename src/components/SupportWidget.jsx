import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function SupportWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi there! I'm the Tapasya AI Assistant. How can I help you today? Ask me about our programs, workshops, or partner schools.",
      sender: 'bot',
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping]     = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  useEffect(() => { scrollToBottom() }, [messages, isTyping])

  const handleSend = (e) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const userMessage = { id: Date.now(), text: inputValue.trim(), sender: 'user' }
    setMessages((prev) => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    setTimeout(() => {
      const lowerInput = userMessage.text.toLowerCase()
      let botResponse = "Thanks for your question! Please use the WhatsApp button at the bottom right to contact our team for detailed queries."

      if (lowerInput.includes('workshop') || lowerInput.includes('free')) {
        botResponse = "We offer zero-cost introductory workshops for schools — a full day of AI education with no commitment. Book one via the Contact section!"
      } else if (lowerInput.includes('program') || lowerInput.includes('course') || lowerInput.includes('pricing')) {
        botResponse = "Our monthly AI program delivers 4 structured sessions/month for students aged 14–18. We partner via a formal MOU with school management."
      } else if (
        lowerInput.includes('contact') ||
        lowerInput.includes('phone') ||
        lowerInput.includes('whatsapp') ||
        lowerInput.includes('email') ||
        lowerInput.includes('instagram') ||
        lowerInput.includes('social')
      ) {
        botResponse = "You can reach us on WhatsApp (+91 95087 25672), email (tapasyaai01@gmail.com), Instagram (@tapasyaai.in), or use the Contact form on this page!"
      } else if (lowerInput.includes('partner') || lowerInput.includes('school')) {
        botResponse = "We partner with 6+ schools across India! Check the 'Our Partners' section to see all our school collaborations."
      }

      setMessages((prev) => [...prev, { id: Date.now() + 1, text: botResponse, sender: 'bot' }])
      setIsTyping(false)
    }, 1200)
  }

  return (
    <div className="fixed bottom-36 right-6 z-50 flex flex-col items-end gap-3 font-body">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="w-[320px] max-w-[calc(100vw-3rem)] h-[450px] max-h-[80vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden mb-2 origin-bottom-right bg-white border border-[#CECCC4]"
          >
            {/* Header */}
            <div
              className="text-white p-4 flex items-center justify-between flex-shrink-0 bg-[#14453D]"
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center bg-white/15 border border-white/20"
                >
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-sm text-white">Tapasya AI Support</h3>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-300 rounded-full" />
                    <p className="text-white/75 text-xs">Always online</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/75 hover:text-white transition-colors w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10"
                aria-label="Close chat"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div
              className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 bg-[#FAFAF7]"
            >
              {messages.map((msg) => (
                <div key={msg.id} className={`max-w-[82%] ${msg.sender === 'user' ? 'self-end' : 'self-start'}`}>
                  <div
                    className={`p-3 rounded-2xl text-sm leading-relaxed ${
                      msg.sender === 'user' ? 'text-white rounded-tr-none bg-[#14453D]' : 'text-[#141413] rounded-tl-none bg-white border border-[#E4E2DC]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="self-start max-w-[82%]">
                  <div
                    className="p-3 rounded-2xl rounded-tl-none flex items-center gap-1.5 h-10 bg-white border border-[#E4E2DC]"
                  >
                    <span className="w-1.5 h-1.5 bg-[#14453D] rounded-full animate-bounce" style={{ animationDelay: '-0.3s' }} />
                    <span className="w-1.5 h-1.5 bg-[#14453D] rounded-full animate-bounce" style={{ animationDelay: '-0.15s' }} />
                    <span className="w-1.5 h-1.5 bg-[#14453D] rounded-full animate-bounce" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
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
                placeholder="Type your question..."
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
      <div className="flex flex-col gap-3.5 items-end">
        {/* WhatsApp with Continuous Sonar Pulse & 3D Float */}
        <motion.a
          href="https://wa.me/919508725672"
          target="_blank"
          rel="noopener noreferrer"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.94 }}
          className="relative group w-14 h-14 rounded-full flex items-center justify-center shadow-xl"
          style={{
            background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
            boxShadow: '0 6px 22px rgba(37,211,102,0.45), inset 0 1px 1px rgba(255,255,255,0.35)',
          }}
          aria-label="Chat on WhatsApp"
        >
          {/* Continuous Expanding Sonar Ring */}
          <span
            className="absolute inset-0 rounded-full animate-ping pointer-events-none"
            style={{ background: 'rgba(37, 211, 102, 0.35)', animationDuration: '2.2s' }}
          />
          <span
            className="hidden sm:block absolute right-16 px-3 py-1.5 rounded-lg bg-[#141413] text-white text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 pointer-events-none shadow-lg"
          >
            WhatsApp Us
          </span>
          <svg className="w-7 h-7 text-white relative z-10" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </motion.a>

        {/* Chat Button with Live Pulse Ring & Online Dot */}
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          animate={isOpen ? { y: 0 } : { y: [0, -4, 0] }}
          transition={{ duration: 3.2, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="relative group w-14 h-14 rounded-full flex items-center justify-center shadow-xl z-50 bg-[#14453D] border border-[#0D302A]"
          style={{
            boxShadow: '0 6px 22px rgba(20,69,61,0.4), inset 0 1px 1px rgba(255,255,255,0.2)',
          }}
          aria-label={isOpen ? 'Close chat' : 'Open Tapasya AI chat'}
        >
          {!isOpen && (
            <>
              <span
                className="absolute inset-0 rounded-full animate-ping pointer-events-none"
                style={{ background: 'rgba(20, 69, 61, 0.3)', animationDuration: '2.8s' }}
              />
              <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#FAFAF7] animate-pulse z-20" />
            </>
          )}
          {isOpen ? (
            <svg className="w-6 h-6 text-white relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-7 h-7 text-white relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          )}
        </motion.button>
      </div>
    </div>
  )
}
