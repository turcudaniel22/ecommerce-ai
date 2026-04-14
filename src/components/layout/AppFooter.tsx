import { useState } from 'react'
import { api } from '../../services/api'
import { getErrorMessage } from '../../utils/getErrorMessage'

type AppFooterProps = {
  onNav: (item: string) => void
  onAction: (message: string) => void
}

function AppFooter({ onNav, onAction }: AppFooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [isSubscribing, setIsSubscribing] = useState(false)

  const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isValidEmail(newsletterEmail)) {
      onAction('Enter a valid email address.')
      return
    }

    setIsSubscribing(true)
    try {
      await api.post('/api/newsletter/subscribe', { email: newsletterEmail })
      onAction('Welcome to the Atelier Circle.')
      setNewsletterEmail('')
    } catch (error: unknown) {
      onAction(getErrorMessage(error, 'Subscription failed. Please try again later.'))
    } finally {
      setIsSubscribing(false)
    }
  }

  return (
    <footer className="footer-luxury">
      <div className="footer-newsletter-section">
        <div className="newsletter-content">
          <h3>The Atelier Circle</h3>
          <p className="mini">Join our inner circle for exclusive previews and olfactory stories.</p>
          <form
            className="footer-form-minimal"
            onSubmit={handleSubscribe}
          >
            <input
              type="email"
              placeholder="Your email address"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              required
              disabled={isSubscribing}
            />
            <button type="submit" disabled={isSubscribing}>
              {isSubscribing ? '...' : 'Join'}
            </button>
          </form>
        </div>
      </div>

      <div className="footer-grid-luxury">
        <div className="footer-col">
          <p className="eyebrow">The Maison</p>
          <button onClick={() => onNav('Maison')}>The Atelier</button>
          <button onClick={() => onNav('Journal')}>Olfactory Journal</button>
          <button onClick={() => onNav('Guide')}>Artisanal Guide</button>
        </div>
        <div className="footer-col">
          <p className="eyebrow">Client Care</p>
          <button onClick={() => onNav('Support')}>Concierge Live</button>
          <button onClick={() => onNav('Shipping')}>Shipping & Delivery</button>
          <button onClick={() => onNav('Returns')}>Returns & Exchanges</button>
        </div>
        <div className="footer-col">
          <p className="eyebrow">Legal</p>
          <button onClick={() => onNav('Privacy')}>Privacy Policy</button>
          <button onClick={() => onNav('Terms')}>Terms of Service</button>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 ARTISCENTIA PARFUMS. ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  )
}

export default AppFooter
