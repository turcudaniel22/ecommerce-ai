import type { FormEvent } from 'react'
import ValidatedEmailInput from '../components/ValidatedEmailInput'

type AuthMode = 'login' | 'signup'
type AuthStep = 'email' | 'otp'
type AuthRole = 'ROLE_CUSTOMER' | 'ROLE_SELLER' | 'ROLE_ADMIN'
type LoginMethod = 'password' | 'otp'

type AuthPageProps = {
  authMode: AuthMode
  authStep: AuthStep
  authEmail: string
  authOtp: string
  fullName: string
  authPassword: string // Unified password field
  authRole: AuthRole
  loginMethod: LoginMethod
  onSelectLoginMode: () => void
  onSelectSignupMode: () => void
  onAuthEmailChange: (value: string) => void
  onAuthOtpChange: (value: string) => void
  onFullNameChange: (value: string) => void
  onAuthPasswordChange: (value: string) => void // Unified handler
  onAuthRoleChange: (role: AuthRole) => void
  onStepChange: (step: AuthStep) => void
  onSendOtp: (event: FormEvent<HTMLFormElement>) => void
  onSendLoginOtp: (event: FormEvent<HTMLFormElement>) => void
  onLogin: (event: FormEvent<HTMLFormElement>) => void
  onSignup: (event: FormEvent<HTMLFormElement>) => void
  onLoginMethodChange: (method: LoginMethod) => void
}

function AuthPage({
  authMode,
  authStep,
  authEmail,
  authOtp,
  fullName,
  authPassword,
  authRole,
  loginMethod,
  onSelectLoginMode,
  onSelectSignupMode,
  onAuthEmailChange,
  onAuthOtpChange,
  onFullNameChange,
  onAuthPasswordChange,
  onAuthRoleChange,
  onStepChange,
  onSendOtp,
  onSendLoginOtp,
  onLogin,
  onSignup,
  onLoginMethodChange
}: AuthPageProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (authStep === 'email') {
      if (authMode === 'login') {
        if (loginMethod === 'password' && authPassword) {
          onLogin(event);
        } else {
          onSendLoginOtp(event);
        }
      } else {
        onSendOtp(event);
      }
    } else {
      authMode === 'login' ? onLogin(event) : onSignup(event);
    }
  }

  return (
    <section className="auth-view">
      <p className="eyebrow">Account</p>
      <h2>{authMode === 'login' ? 'Sign in' : 'Create account'}</h2>
      
      <div className="auth-tabs">
        <button 
          className={`auth-tab-btn ${authMode === 'login' ? 'active' : ''}`} 
          onClick={onSelectLoginMode}
        >
          Sign In
        </button>
        <button 
          className={`auth-tab-btn ${authMode === 'signup' ? 'active' : ''}`} 
          onClick={onSelectSignupMode}
        >
          Create Account
        </button>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <ValidatedEmailInput
            label="Email Address"
            required
            value={authEmail}
            onChange={onAuthEmailChange}
            disabled={authStep === 'otp'}
          />
        </div>

        {authMode === 'login' && authStep === 'email' && (
           <div className="form-row">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label>Password</label>
                <button 
                  type="button" 
                  className="underline-btn" 
                  style={{ fontSize: '10px' }}
                  onClick={() => onLoginMethodChange(loginMethod === 'password' ? 'otp' : 'password')}
                >
                  {loginMethod === 'password' ? 'Login with OTP' : 'Login with Password'}
                </button>
              </div>
              {loginMethod === 'password' && (
                <input
                  required
                  type="password"
                  placeholder="Enter your password"
                  value={authPassword}
                  onChange={(e) => onAuthPasswordChange(e.target.value)}
                />
              )}
           </div>
        )}

        {authMode === 'signup' && authStep === 'otp' && (
          <>
            <div className="form-row">
              <label>Full Name</label>
              <input
                required
                type="text"
                placeholder="First and last name"
                value={fullName}
                onChange={(e) => onFullNameChange(e.target.value)}
              />
            </div>
            <div className="form-row">
              <label>Choose Password</label>
              <input
                required
                type="password"
                placeholder="Choose a secure password"
                value={authPassword}
                onChange={(e) => onAuthPasswordChange(e.target.value)}
              />
            </div>
          </>
        )}

        {authStep === 'otp' && (
          <div className="form-row">
            <label>Security Code (OTP)</label>
            <input
              required
              type="text"
              placeholder="000000"
              value={authOtp}
              onChange={(e) => onAuthOtpChange(e.target.value)}
            />
          </div>
        )}

        <button className="solid" type="submit" style={{ width: '100%', marginTop: '1rem' }}>
          {authStep === 'email' ? 'Send Access Code' : authMode === 'login' ? 'Enter Atelier' : 'Create Profile'}
        </button>
        
        {authStep === 'otp' && (
          <button className="underline-btn" type="button" onClick={() => onStepChange('email')} style={{ margin: '0 auto', fontSize: '10px' }}>
            Back to email
          </button>
        )}
      </form>
    </section>
  )
}

export default AuthPage
