import type { FormEvent } from 'react'
import ValidatedEmailInput from '../../components/ValidatedEmailInput'

type AuthMode = 'login' | 'signup'
type AuthStep = 'email' | 'otp'
type AuthRole = 'ROLE_CUSTOMER' | 'ROLE_SELLER'

type AuthPageProps = {
  authMode: AuthMode
  authStep: AuthStep
  authEmail: string
  authOtp: string
  fullName: string
  signupPassword: string
  authRole: AuthRole
  onSelectLoginMode: () => void
  onSelectSignupMode: () => void
  onAuthEmailChange: (value: string) => void
  onAuthOtpChange: (value: string) => void
  onFullNameChange: (value: string) => void
  onSignupPasswordChange: (value: string) => void
  onAuthRoleChange: (role: AuthRole) => void
  onStepChange: (step: AuthStep) => void
  onSendOtp: (event: FormEvent<HTMLFormElement>) => void
  onLogin: (event: FormEvent<HTMLFormElement>) => void
  onSignup: (event: FormEvent<HTMLFormElement>) => void
}

function AuthPage({
  authMode,
  authStep,
  authEmail,
  authOtp,
  fullName,
  signupPassword,
  authRole,
  onSelectLoginMode,
  onSelectSignupMode,
  onAuthEmailChange,
  onAuthOtpChange,
  onFullNameChange,
  onSignupPasswordChange,
  onAuthRoleChange,
  onStepChange,
  onSendOtp,
  onLogin,
  onSignup
}: AuthPageProps) {
  const handleSubmit = authStep === 'email' ? onSendOtp : authMode === 'login' ? onLogin : onSignup

  return (
    <section className="auth-view">
      <p className="eyebrow">Account</p>
      <h2>{authMode === 'login' ? 'Sign in' : 'Create account'}</h2>
      <div className="form-tabs">
        <button className={`pill ${authMode === 'login' ? 'active' : ''}`} onClick={onSelectLoginMode}>
          Sign in
        </button>
        <button className={`pill ${authMode === 'signup' ? 'active' : ''}`} onClick={onSelectSignupMode}>
          Create account
        </button>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <ValidatedEmailInput
            label="Email"
            required
            value={authEmail}
            onChange={onAuthEmailChange}
            disabled={authStep === 'otp'}
          />
        </div>
        <div className="form-row">
          <label>
            Role
            <select
              value={authMode === 'signup' ? 'ROLE_CUSTOMER' : authRole}
              onChange={(e) => onAuthRoleChange(e.target.value as AuthRole)}
              disabled={authMode === 'signup'}
            >
              <option value="ROLE_CUSTOMER">Customer</option>
              <option value="ROLE_SELLER">Seller</option>
            </select>
          </label>
        </div>

        {authMode === 'signup' && authStep === 'otp' && (
          <div className="form-row">
            <label>
              Full Name
              <input
                required
                type="text"
                placeholder="John Doe"
                value={fullName}
                onChange={(e) => onFullNameChange(e.target.value)}
              />
            </label>
          </div>
        )}
        {authMode === 'signup' && authStep === 'otp' && (
          <div className="form-row">
            <label>
              Password
              <input
                required
                type="password"
                placeholder="Create a password"
                value={signupPassword}
                onChange={(e) => onSignupPasswordChange(e.target.value)}
              />
            </label>
          </div>
        )}

        {authStep === 'otp' && (
          <div className="form-row">
            <label>
              OTP
              <input
                required
                type="text"
                placeholder="Enter OTP"
                value={authOtp}
                onChange={(e) => onAuthOtpChange(e.target.value)}
              />
            </label>
          </div>
        )}

        <div className="cart-actions">
          {authStep === 'otp' && (
            <button className="ghost" type="button" onClick={() => onStepChange('email')}>
              Back
            </button>
          )}
          <button className="solid" type="submit">
            {authStep === 'email' ? 'Send OTP' : authMode === 'login' ? 'Sign In' : 'Sign Up'}
          </button>
        </div>
      </form>
    </section>
  )
}

export default AuthPage
