import { useState } from 'react'

type AppFooterProps = {
  onNav: (item: string) => void
  onAction: (message: string) => void
}

function AppFooter({ onNav, onAction }: AppFooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('')

  const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

  return (
    <footer className="footer-luxury">
      <div className="footer-newsletter-section">
        <div className="newsletter-content">
          <h3>The Atelier Circle</h3>
          <p className="mini">Join our inner circle for exclusive previews and olfactory stories.</p>
          <form
            className="footer-form-minimal"
            onSubmit={(e) => {
              e.preventDefault()
              if (!isValidEmail(newsletterEmail)) {
                onAction('Enter a valid email address.')
                return
              }
              onAction('Thank you for subscribing.')
              setNewsletterEmail('')
            }}
          >
            <input
              type="email"
              placeholder="Your email address"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              required
            />
            <button type="submit">Join</button>
          </form>
        </div>
      </div>

      <div className="footer-grid-luxury">
        <div className="footer-col">
          <p className="eyebrow">The Maison</p>
          <button onClick={() => onNav('Maison')}>Our Story</button>
          <button onClick={() => onNav('Journal')}>The Journal</button>
          <button onClick={() => onAction('Heritage')}>Heritage</button>
        </div>
        <div className="footer-col">
          <p className="eyebrow">Client Care</p>
          <button onClick={() => onNav('Concierge')}>Contact Concierge</button>
          <button onClick={() => onAction('Shipping')}>Shipping</button>
          <button onClick={() => onAction('Returns')}>Returns</button>
        </div>
        <div className="footer-col">
          <p className="eyebrow">Legal</p>
          <button onClick={() => onAction('Privacy')}>Privacy Policy</button>
          <button onClick={() => onAction('Terms')}>Terms of Service</button>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 SCENTIA PARFUMS. ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  )
}

export default AppFooter
