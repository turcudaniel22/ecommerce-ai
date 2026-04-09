import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { api } from '../services/api'

type SupportPageProps = {
  onNav?: (item: string) => void
  onAction?: (message: string) => void
}

function SupportPage({ onAction }: SupportPageProps) {
  const chatRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [chatMessage, setChatMessage] = useState('')
  const [chatLog, setChatLog] = useState([
    { id: 1, from: 'support', text: 'Welcome to Scentia concierge. How may we assist you?' }
  ])
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [ticketStatus, setTicketStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [ticketForm, setTicketForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleStartChat = () => {
    setIsChatOpen(true)
    requestAnimationFrame(() => inputRef.current?.focus())
  }

  const handleSendChat = () => {
    if (!chatMessage.trim()) return
    setChatLog(prev => [...prev, { id: Date.now(), from: 'user', text: chatMessage }])
    setChatMessage('')
    setTimeout(() => {
      setChatLog(prev => [...prev, { id: Date.now() + 1, from: 'support', text: 'A concierge will be with you shortly.' }])
    }, 600)
  }

  const handleTicketChange = (field: keyof typeof ticketForm) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setTicketForm(prev => ({ ...prev, [field]: e.target.value }))
  }

  const handleTicketSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setTicketStatus('submitting')
    try {
      await api.post('/api/support/ticket', ticketForm)
      setTicketStatus('success')
      setTicketForm({ name: '', email: '', subject: '', message: '' })
      onAction?.('Message sent successfully')
    } catch {
      setTicketStatus('error')
    }
  }

  return (
    <div className="concierge-container">
      {/* 1. HERO */}
      <section className="concierge-hero">
        <p className="eyebrow">Client Care</p>
        <h1>Concierge</h1>
        <p className="lede">Our atelier is dedicated to providing an exceptional experience. Reach out for personal guidance, order assistance, or any inquiries.</p>
      </section>

      {/* 2. CONTACT GRID */}
      <section className="concierge-contact-grid">
        <div className="contact-method">
          <p className="eyebrow">Direct Chat</p>
          <h2>Concierge Live</h2>
          <p className="mini">Available 9am - 6pm (GMT)</p>
          <button className="underline-btn" onClick={handleStartChat}>Start Conversation</button>
        </div>
        <div className="contact-method">
          <p className="eyebrow">Email Inquiries</p>
          <h2>concierge@scentia.com</h2>
          <p className="mini">Responses within 24 hours</p>
          <button className="underline-btn" onClick={() => window.location.href='mailto:concierge@scentia.com'}>Send Email</button>
        </div>
        <div className="contact-method">
          <p className="eyebrow">Phone Support</p>
          <h2>+1 (800) 555-0199</h2>
          <p className="mini">For urgent atelier matters</p>
          <button className="underline-btn" onClick={() => window.location.href='tel:+18005550199'}>Call Atelier</button>
        </div>
      </section>

      {/* 3. MESSAGE FORM */}
      <section className="concierge-form-section">
        <div className="form-intro">
          <p className="eyebrow">Message Us</p>
          <h2>Electronic Correspondence</h2>
        </div>
        
        <form className="concierge-form" onSubmit={handleTicketSubmit}>
          <div className="form-row">
            <label htmlFor="ticket-name">Full Name</label>
            <input 
              id="ticket-name"
              type="text" 
              required 
              value={ticketForm.name} 
              onChange={handleTicketChange('name')} 
              placeholder="Jane Doe" 
            />
          </div>
          <div className="form-row">
            <label htmlFor="ticket-email">Email Address</label>
            <input 
              id="ticket-email"
              type="email" 
              required 
              value={ticketForm.email} 
              onChange={handleTicketChange('email')} 
              placeholder="you@example.com" 
            />
          </div>
          <div className="form-row">
            <label htmlFor="ticket-subject">Subject</label>
            <input 
              id="ticket-subject"
              type="text" 
              required 
              value={ticketForm.subject} 
              onChange={handleTicketChange('subject')} 
              placeholder="How can we help?" 
            />
          </div>
          <div className="form-row">
            <label htmlFor="ticket-message">Message</label>
            <textarea 
              id="ticket-message"
              rows={5} 
              required 
              value={ticketForm.message} 
              onChange={handleTicketChange('message')} 
              placeholder="Type your message here..." 
            />
          </div>
          
          <button className="solid" type="submit" disabled={ticketStatus === 'submitting'}>
            {ticketStatus === 'submitting' ? 'Transmitting...' : 'Send Message'}
          </button>
          {ticketStatus === 'success' && <p className="form-status success">Thank you. Your message has been received.</p>}
        </form>
      </section>

      {/* 4. FAQ / QUICK LINKS */}
      <section className="concierge-faq">
        <div className="section-head-center">
          <p className="eyebrow">Information</p>
          <h2>Frequent Inquiries</h2>
        </div>
        <div className="faq-list">
          <div className="faq-item">
            <h3>Shipping & Delivery</h3>
            <p className="mini">Standard shipping is complimentary on all orders over €150. Dispatch normally occurs within 48 hours.</p>
          </div>
          <div className="faq-item">
            <h3>Returns & Exchanges</h3>
            <p className="mini">Unopened products may be returned within 14 days of delivery. Sample sets are final sale.</p>
          </div>
          <div className="faq-item">
            <h3>Personalization</h3>
            <p className="mini">We offer bespoke gifting services and complimentary signature wrapping for all atelier pieces.</p>
          </div>
        </div>
      </section>

      {/* CHAT WIDGET */}
      <div className="support-chat-widget">
        {isChatOpen ? (
          <div className="support-chat-panel">
            <div className="support-chat-head">
              <div>
                <h3>Concierge</h3>
                <p className="mini">Online</p>
              </div>
              <button className="support-chat-close" onClick={() => setIsChatOpen(false)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <div className="support-chat-body">
              {chatLog.map(m => (
                <div key={m.id} className={`support-bubble ${m.from === 'user' ? 'is-user' : ''}`}>{m.text}</div>
              ))}
            </div>
            <div className="support-chat-input">
              <input ref={inputRef} value={chatMessage} onChange={e => setChatMessage(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSendChat()} placeholder="Type here..." />
              <button className="solid" onClick={handleSendChat}>Send</button>
            </div>
          </div>
        ) : (
          <button className="solid support-chat-toggle" onClick={handleStartChat} aria-label="Open concierge chat">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}

export default SupportPage
