import { useState, useRef, useEffect } from 'react'
import { MessageCircle, Send, X, Bot, User, Minimize2 } from 'lucide-react'
import { chatbotResponses } from '../../data/mockData.js'

const INITIAL = [{ id: 1, from: 'bot', text: chatbotResponses.default, time: now() }]

function now() {
  return new Date().toLocaleTimeString('en-PH', { hour: '2-digit', minute: '2-digit' })
}

function getBotReply(input) {
  const msg = input.toLowerCase()
  if (msg.includes('help') || msg.includes('what can'))         return chatbotResponses.help
  if (msg.includes('enroll') || msg.includes('how to'))         return chatbotResponses.enrollment
  if (msg.includes('student'))                                  return chatbotResponses.students
  if (msg.includes('course') || msg.includes('subject'))       return chatbotResponses.courses
  if (msg.includes('report') || msg.includes('analytic'))      return chatbotResponses.reports
  if (msg.includes('hi') || msg.includes('hello'))             return 'Hello! 👋 How can I assist you today?'
  if (msg.includes('thank'))                                   return "You're welcome! Anything else I can help you with?"
  return "I'm not sure about that. Try asking about students, courses, enrollment, or reports — or type **help** to see what I can do!"
}

export default function ChatbotWidget() {
  const [open, setOpen]       = useState(false)
  const [messages, setMessages] = useState(INITIAL)
  const [input, setInput]     = useState('')
  const [typing, setTyping]   = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const send = async () => {
    const text = input.trim()
    if (!text) return
    setInput('')
    setMessages(m => [...m, { id: Date.now(), from: 'user', text, time: now() }])
    setTyping(true)
    await new Promise(r => setTimeout(r, 900 + Math.random() * 600))
    setTyping(false)
    setMessages(m => [...m, { id: Date.now() + 1, from: 'bot', text: getBotReply(text), time: now() }])
  }

  const handleKey = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }

  return (
    <>
      {/* Floating button */}
      {!open && (
        <button onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95">
          <MessageCircle size={24} />
        </button>
      )}

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-6 right-6 z-50 w-80 h-[480px] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200 bg-white"
          style={{ animation: 'fadeUp .3s ease' }}>
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3.5 bg-primary-600">
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
              <Bot size={16} className="text-white" />
            </div>
            <div className="flex-1">
              <p className="text-white text-sm font-semibold">EduBot</p>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                <p className="text-primary-200 text-xs">Online</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/60 hover:text-white transition-colors p-1">
              <X size={16} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
            {messages.map(msg => (
              <div key={msg.id} className={`flex gap-2 ${msg.from === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-6 h-6 rounded-lg flex-shrink-0 flex items-center justify-center ${msg.from === 'bot' ? 'bg-primary-100' : 'bg-slate-200'}`}>
                  {msg.from === 'bot'
                    ? <Bot size={12} className="text-primary-600" />
                    : <User size={12} className="text-slate-500" />}
                </div>
                <div className={`max-w-[75%] ${msg.from === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                  <div className={`rounded-2xl px-3 py-2 text-xs leading-relaxed whitespace-pre-wrap ${
                    msg.from === 'bot'
                      ? 'bg-white border border-slate-200 text-slate-700 rounded-tl-sm'
                      : 'bg-primary-600 text-white rounded-tr-sm'
                  }`}>
                    {msg.text.replace(/\*\*(.*?)\*\*/g, '$1')}
                  </div>
                  <span className="text-slate-400 text-xs px-1">{msg.time}</span>
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex gap-2">
                <div className="w-6 h-6 rounded-lg bg-primary-100 flex-shrink-0 flex items-center justify-center">
                  <Bot size={12} className="text-primary-600" />
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-sm px-3 py-2.5 flex gap-1 items-center">
                  {[0,1,2].map(i => <span key={i} className="typing-dot w-1.5 h-1.5 bg-slate-400 rounded-full block" style={{ animationDelay: `${i * 0.2}s` }} />)}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick replies */}
          <div className="px-3 py-2 border-t border-slate-100 flex gap-1.5 overflow-x-auto">
            {['help', 'students', 'courses', 'enrollment'].map(q => (
              <button key={q} onClick={() => { setInput(q); }}
                className="flex-shrink-0 text-xs px-2.5 py-1 rounded-full border border-primary-200 text-primary-600 hover:bg-primary-50 transition-colors capitalize">
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="flex items-center gap-2 px-3 py-3 border-t border-slate-100">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Type a message..."
              className="flex-1 text-xs bg-slate-100 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-300 transition-all"
            />
            <button onClick={send} disabled={!input.trim() || typing}
              className="w-8 h-8 rounded-xl bg-primary-600 disabled:opacity-40 text-white flex items-center justify-center hover:bg-primary-700 transition-all active:scale-95">
              <Send size={13} />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
