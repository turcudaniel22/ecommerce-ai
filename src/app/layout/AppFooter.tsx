import { useState } from 'react'
import ValidatedEmailInput from '../../components/ValidatedEmailInput'

type AppFooterProps = {
  onNav: (item: string) => void
  onAction: (message: string) => void
}

function AppFooter({ onNav, onAction }: AppFooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('')

  const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h4>About</h4>
          <ul>
            <li>
              <button onClick={() => onNav('Shop')}>House of Royale</button>
            </li>
            <li>
              <button onClick={() => onAction('Discover boutiques')}>Discover our boutiques</button>
            </li>
            <li>
              <button onClick={() => onAction('Learn about sourcing')}>Craft & sourcing</button>
            </li>
          </ul>
        </div>
        <div>
          <h4>Customer care</h4>
          <ul>
            <li>
              <button onClick={() => onAction('Shipping info')}>Shipping & delivery</button>
            </li>
            <li>
              <button onClick={() => onAction('Returns policy')}>Returns & refunds</button>
            </li>
            <li>
              <button onClick={() => onAction('FAQ')}>FAQ</button>
            </li>
            <li>
              <button onClick={() => onAction('Track order')}>Track your order</button>
            </li>
          </ul>
        </div>
        <div>
          <h4>Support</h4>
          <ul>
            <li>
              <button onClick={() => onAction('Contact support')}>Contact us</button>
            </li>
            <li>
              <button onClick={() => onNav('Auth')}>Create an account</button>
            </li>
            <li>
              <button onClick={() => onAction('Loyalty programme')}>Loyalty programme</button>
            </li>
          </ul>
        </div>
        <div>
          <h4>Stay in touch</h4>
          <p className="mini">Join the Royale inner circle to receive 10% off your first order.</p>
          <form
            className="footer-form"
            onSubmit={(e) => {
              e.preventDefault()
              if (!isValidEmail(newsletterEmail)) {
                onAction('Enter a valid email address.')
                return
              }
              onAction('Subscribed (stub) — connect newsletter backend.')
            }}
          >
            <ValidatedEmailInput
              label="Email address"
              hideLabel
              required
              placeholder="enter your email address"
              value={newsletterEmail}
              onChange={setNewsletterEmail}
              containerStyle={{ display: 'contents' }}
            />
            <button className="solid" type="submit">
              Subscribe
            </button>
          </form>
        </div>
      </div>
      <div className="footer-meta">
        <span>© 2025 Royale Parfums Holdings Ltd</span>
        <div className="footer-links">
          <button onClick={() => onAction('Terms & Conditions')}>Terms & Conditions</button>
          <button onClick={() => onAction('Privacy Policy')}>Privacy Policy</button>
          <button onClick={() => onAction('Cookie Policy')}>Cookie Policy</button>
        </div>
      </div>
    </footer>
  )
}

export default AppFooter
