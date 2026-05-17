import { useState, useEffect, useRef } from 'react'

const REPLIES = [
  "Thanks for reaching out! How can we help you today?",
  "We typically ship within 24 hours — let us know your order # for details.",
  "All our gear is 100% authentic and covered by manufacturer warranty.",
  "Need a recommendation? Tell us your budget and main use (gaming, work, streaming).",
  "Our support team is online from 9am to 9pm. We'll get back ASAP!",
]

export default function LiveChat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState(() => {
    const raw = localStorage.getItem('gf_chat')
    return raw ? JSON.parse(raw) : [{ from: 'bot', text: 'Hi 👋 Welcome to Techno Hub! Ask us anything.' }]
  })
  const [text, setText] = useState('')
  const endRef = useRef(null)

  useEffect(() => { localStorage.setItem('gf_chat', JSON.stringify(messages)) }, [messages])
  useEffect(() => { if (open) endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, open])

  const send = (e) => {
    e.preventDefault()
    const t = text.trim()
    if (!t) return
    setMessages(m => [...m, { from: 'me', text: t }])
    setText('')
    setTimeout(() => {
      const reply = REPLIES[Math.floor(Math.random() * REPLIES.length)]
      setMessages(m => [...m, { from: 'bot', text: reply }])
    }, 700)
  }

  return (
    <>
      <button
        onClick={() => setOpen(o => !o)}
        aria-label="Open live chat"
        className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-brand text-white shadow-lg hover:bg-brand-dark flex items-center justify-center text-2xl transition"
      >
        {open ? '×' : '💬'}
      </button>

      {open && (
        <div className="fixed bottom-24 right-5 z-50 w-80 max-w-[90vw] card overflow-hidden flex flex-col" style={{ height: 420 }}>
          <div className="bg-brand text-white px-4 py-3">
            <div className="font-bold">Techno Hub Support</div>
            <div className="text-xs opacity-80">We usually reply in a few minutes</div>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-slate-50 dark:bg-slate-950">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[75%] px-3 py-2 rounded-2xl text-sm ${m.from === 'me' ? 'bg-brand text-white rounded-br-sm' : 'bg-white dark:bg-slate-800 rounded-bl-sm'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>
          <form onSubmit={send} className="flex border-t border-slate-200 dark:border-slate-800">
            <input
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Type a message…"
              className="flex-1 px-3 py-2 bg-transparent outline-none text-sm"
            />
            <button className="px-4 bg-brand text-white text-sm font-semibold">Send</button>
          </form>
        </div>
      )}
    </>
  )
}
