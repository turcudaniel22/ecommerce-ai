import { type FormEvent } from 'react'
import ValidatedEmailInput from '../components/ValidatedEmailInput'
import { useAuthFlow } from '../hooks/useAuthFlow'

type AuthPageProps = {
  hideSignup?: boolean
}

function AuthPage({ hideSignup = false }: AuthPageProps) {
  const auth = useAuthFlow()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (auth.mfaRequired) {
      auth.handleVerifyMfa(event)
      return
    }
    if (auth.authStep === 'email') {
      if (auth.authMode === 'login') {
        if (auth.loginMethod === 'password' && auth.authPassword) {
          auth.handleLogin(event)
        } else {
          auth.handleSendLoginOtp(event)
        }
      } else {
        auth.handleSendOtp(event)
      }
    } else {
      if (auth.authMode === 'login') {
        auth.handleLogin(event)
      } else {
        auth.handleSignup(event)
      }
    }
  }

  return (
    <section className="auth-view">
      <p className="eyebrow">Account</p>
      <h2>{auth.mfaRequired ? 'Multi-Factor Authentication' : auth.authMode === 'login' ? 'Sign in' : 'Create account'}</h2>
      
      {!hideSignup && !auth.mfaRequired && (
        <div className="auth-tabs">
          <button 
            className={`auth-tab-btn ${auth.authMode === 'login' ? 'active' : ''}`} 
            onClick={auth.selectLoginMode}
          >
            Sign In
          </button>
          <button 
            className={`auth-tab-btn ${auth.authMode === 'signup' ? 'active' : ''}`} 
            onClick={auth.selectSignupMode}
          >
            Create Account
          </button>
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit}>
        {auth.mfaRequired ? (
          <div className="form-row">
            <p style={{ fontSize: '12px', marginBottom: '1.5rem', textAlign: 'center', color: '#666' }}>
              Please enter the 6-digit code from your authenticator app to complete sign-in.
            </p>
            <label htmlFor="auth-mfa">Authenticator Code</label>
            <input
              id="auth-mfa"
              required
              type="text"
              placeholder="000000"
              value={auth.mfaCode}
              onChange={(e) => auth.setMfaCode(e.target.value)}
              autoFocus
            />
          </div>
        ) : (
          <div className="form-row">
            <ValidatedEmailInput
              label="Email Address"
              required
              value={auth.authEmail}
              onChange={auth.setAuthEmail}
              disabled={auth.authStep === 'otp'}
            />
          </div>
        )}

        {auth.authMode === 'login' && auth.authStep === 'email' && (
           <div className="form-row">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label>Password</label>
                <button 
                  type="button" 
                  className="underline-btn" 
                  style={{ fontSize: '10px' }}
                  onClick={() => auth.handleLoginMethodChange(auth.loginMethod === 'password' ? 'otp' : 'password')}
                >
                  {auth.loginMethod === 'password' ? 'Login with OTP' : 'Login with Password'}
                </button>
              </div>
              {auth.loginMethod === 'password' && (
                <input
                  id="auth-password"
                  required
                  type="password"
                  placeholder="Enter your password"
                  value={auth.authPassword}
                  onChange={(e) => auth.setAuthPassword(e.target.value)}
                />
              )}
           </div>
        )}

        {auth.authMode === 'signup' && auth.authStep === 'otp' && (
          <>
            <div className="form-row">
              <label htmlFor="auth-fullname">Full Name</label>
              <input
                id="auth-fullname"
                required
                type="text"
                placeholder="First and last name"
                value={auth.fullName}
                onChange={(e) => auth.setFullName(e.target.value)}
              />
            </div>
            <div className="form-row">
              <label htmlFor="auth-new-password">Choose Password</label>
              <input
                id="auth-new-password"
                required
                type="password"
                placeholder="Choose a secure password"
                value={auth.authPassword}
                onChange={(e) => auth.setAuthPassword(e.target.value)}
              />
            </div>
          </>
        )}

        {auth.authStep === 'otp' && (
          <div className="form-row">
            <label htmlFor="auth-otp">Security Code (OTP)</label>
            <input
              id="auth-otp"
              required
              type="text"
              placeholder="000000"
              value={auth.authOtp}
              onChange={(e) => auth.setAuthOtp(e.target.value)}
            />
          </div>
        )}

        <button className="solid" type="submit" style={{ width: '100%', marginTop: '1rem' }}>
          {auth.mfaRequired ? 'Verify & Sign In' : auth.authStep === 'email' ? 'Send Access Code' : auth.authMode === 'login' ? 'Enter Atelier' : 'Create Profile'}
        </button>
        
        {auth.mfaRequired ? (
          <button className="underline-btn" type="button" onClick={auth.handleCancelMfa} style={{ margin: '0 auto', fontSize: '10px' }}>
            Cancel
          </button>
        ) : auth.authStep === 'otp' && (
          <button className="underline-btn" type="button" onClick={() => auth.setAuthStep('email')} style={{ margin: '0 auto', fontSize: '10px' }}>
            Back to email
          </button>
        )}
      </form>
    </section>
  )
}

export default AuthPage
