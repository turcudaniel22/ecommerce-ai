import { useCallback, useState, type Dispatch, type SetStateAction } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { useAppDispatch } from '../store/hooks'
import { setToast } from '../store/uiSlice'
import { getErrorMessage } from '../utils/getErrorMessage'

type AuthMode = 'login' | 'signup'
type AuthStep = 'email' | 'otp'
type AuthRole = 'ROLE_CUSTOMER' | 'ROLE_SELLER' | 'ROLE_ADMIN'
type LoginMethod = 'password' | 'otp'
type SellerSignupState = {
  sellerName: string
  email: string
  password: string
  mobile: string
  gstin: string
  businessName: string
  businessEmail: string
  businessMobile: string
  businessAddress: string
  logoUrl: string
  bannerUrl: string
  bankAccountNumber: string
  bankHolderName: string
  bankIfscCode: string
  pickupAddress: string
  pickupCity: string
  pickupState: string
  pickupPincode: string
  pickupMobile: string
}

type UseAuthFlowResult = {
  isAuthenticated: boolean
  userRole: string | null
  isAdmin: boolean
  authEmail: string
  authMode: AuthMode
  authStep: AuthStep
  authOtp: string
  loginMethod: LoginMethod
  loginStep: AuthStep
  loginOtp: string
  mfaRequired: boolean
  mfaCode: string
  fullName: string
  authPassword: string
  authRole: AuthRole
  sellerSignup: SellerSignupState
  isResetting: boolean
  resetStep: AuthStep
  resetOtp: string
  resetPassword: string
  setAuthEmail: (value: string) => void
  setAuthPassword: (value: string) => void
  setAuthOtp: (value: string) => void
  setLoginOtp: (value: string) => void
  setLoginStep: (value: AuthStep) => void
  setMfaCode: (value: string) => void
  setResetPassword: (value: string) => void
  setResetOtp: (value: string) => void
  setFullName: (value: string) => void
  setAuthRole: (value: AuthRole) => void
  setAuthStep: (value: AuthStep) => void
  setResetStep: (value: AuthStep) => void
  setSellerSignup: Dispatch<SetStateAction<SellerSignupState>>
  selectLoginMode: () => void
  selectAdminLoginMode: () => void
  selectSellerLoginMode: () => void
  selectSignupMode: () => void
  handleLoginMethodChange: (method: LoginMethod) => void
  handleAuthRoleChange: (role: AuthRole) => void
  handleSendLoginOtp: (event: FormEvent<HTMLFormElement>) => void
  handleSendOtp: (event: FormEvent<HTMLFormElement>) => void
  handleLogin: (event: FormEvent<HTMLFormElement>) => void
  handleVerifyMfa: (event: FormEvent<HTMLFormElement>) => void
  handleCancelMfa: () => void
  handleSignup: (event: FormEvent<HTMLFormElement>) => void
  handleSellerSignup: (event: FormEvent<HTMLFormElement>) => void
  handleSendResetOtp: (event: FormEvent<HTMLFormElement>) => void
  handleResetPassword: (event: FormEvent<HTMLFormElement>) => void
  handleStartReset: () => void
  handleCancelReset: () => void
  handleLogout: () => void
}

export function useAuthFlow(): UseAuthFlowResult {
  const { isAuthenticated, login, logout, userRole } = useAuth()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const [authEmail, setAuthEmail] = useState('')
  const [authMode, setAuthMode] = useState<AuthMode>('login')
  const [authStep, setAuthStep] = useState<AuthStep>('email')
  const [authOtp, setAuthOtp] = useState('') 
  const [loginMethod, setLoginMethod] = useState<LoginMethod>('password')
  const [loginStep, setLoginStep] = useState<AuthStep>('email')
  const [loginOtp, setLoginOtp] = useState('')
  const [mfaRequired, setMfaRequired] = useState(false)
  const [mfaCode, setMfaCode] = useState('')
  const [fullName, setFullName] = useState('')
  const [authPassword, setAuthPassword] = useState('')
  const [authRole, setAuthRole] = useState<AuthRole>('ROLE_CUSTOMER')
  const [sellerSignup, setSellerSignup] = useState<SellerSignupState>({
    sellerName: '',
    email: '',
    password: '',
    mobile: '',
    gstin: '',
    businessName: '',
    businessEmail: '',
    businessMobile: '',
    businessAddress: '',
    logoUrl: '',
    bannerUrl: '',
    bankAccountNumber: '',
    bankHolderName: '',
    bankIfscCode: '',
    pickupAddress: '',
    pickupCity: '',
    pickupState: '',
    pickupPincode: '',
    pickupMobile: ''
  })
  const [isResetting, setIsResetting] = useState(false)
  const [resetStep, setResetStep] = useState<AuthStep>('email')
  const [resetOtp, setResetOtp] = useState('')
  const [resetPassword, setResetPassword] = useState('')

  const isAdmin = userRole?.includes('ADMIN') ?? false
  const resolveLandingPage = (roleValue: string | null | undefined): string => {
    if (!roleValue) return '/'
    if (roleValue.includes('ADMIN')) return '/admin'
    if (roleValue.includes('SELLER')) return '/seller'
    return '/'
  }

  const discoverRole = async (email: string): Promise<AuthRole> => {
    try {
      const checkSeller = await api.post('/api/auth/check-user', { email, role: 'ROLE_SELLER' });
      if (checkSeller.data.exists) return 'ROLE_SELLER';
      
      const checkAdmin = await api.post('/api/auth/check-user', { email, role: 'ROLE_ADMIN' });
      if (checkAdmin.data.exists) return 'ROLE_ADMIN';
      
      return 'ROLE_CUSTOMER';
    } catch (e) {
      return 'ROLE_CUSTOMER';
    }
  }

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    if (event) event.preventDefault()
    try {
      const discoveredRole = await discoverRole(authEmail);
      const isSellerLogin = discoveredRole === 'ROLE_SELLER'
      const endpoint = isSellerLogin ? '/api/seller/login' : '/api/auth/signin'
      const finalOtp = loginMethod === 'otp' ? authOtp : undefined;

      const payload = isSellerLogin
        ? {
            email: authEmail,
            password: loginMethod === 'password' ? authPassword : undefined,
            otp: finalOtp
          }
        : {
            email: authEmail,
            password: loginMethod === 'password' ? authPassword : undefined,
            otp: finalOtp,
            role: discoveredRole
          }

      const response = await api.post(endpoint, payload)

      const { jwt, token, message, role, mfaRequired: mfaFlag } = response.data
      if (mfaFlag) {
        setMfaRequired(true)
        setMfaCode('')
        dispatch(setToast({ message: 'Enter your MFA code to continue' }))
        return
      }
      const resolvedToken = jwt ?? token
      if (!resolvedToken) {
        throw new Error('Missing token in response')
      }
      const finalRole = discoveredRole === 'ROLE_SELLER' ? 'ROLE_SELLER' : role ?? discoveredRole
      login(resolvedToken, finalRole)
      dispatch(setToast({ message: message || 'Login successful' }))
      navigate(resolveLandingPage(finalRole))
    } catch (error: unknown) {
      const errorMsg = getErrorMessage(error, 'Login failed');
      dispatch(setToast({ 
        message: errorMsg.includes('401') ? 'Invalid email or security code' : errorMsg, 
        type: 'error' 
      }))
    }
  }

  const handleVerifyMfa = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!authEmail) {
      dispatch(setToast({ message: 'Enter your email first', type: 'error' }))
      return
    }
    try {
      const response = await api.post('/api/auth/mfa-verify-login', {
        email: authEmail,
        mfaCode
      })
      const { jwt, token, message, role } = response.data
      const resolvedToken = jwt ?? token
      if (!resolvedToken) {
        throw new Error('Missing token in response')
      }
      setMfaRequired(false)
      setMfaCode('')
      const finalRole = role ?? authRole
      login(resolvedToken, finalRole)
      dispatch(setToast({ message: message || 'Login successful' }))
      navigate(resolveLandingPage(finalRole))
    } catch (error: unknown) {
      dispatch(setToast({ message: getErrorMessage(error, 'MFA verification failed'), type: 'error' }))
    }
  }

  const handleSendLoginOtp = async (event: FormEvent<HTMLFormElement>) => {
    if (event) event.preventDefault()
    if (!authEmail) {
      dispatch(setToast({ message: 'Enter your email to receive an OTP', type: 'error' }))
      return
    }
    try {
      const targetRole = await discoverRole(authEmail);
      const response = await api.post('/api/auth/send/login-signup-otp', {
        email: authEmail,
        role: targetRole
      })
      setLoginMethod('otp')
      setAuthStep('otp')
      const otp = response.data.otp
      dispatch(setToast({ message: `OTP sent to ${authEmail}${otp ? ` (Fallback: ${otp})` : ''}` }))
    } catch (error: unknown) {
      dispatch(setToast({ message: getErrorMessage(error, 'Failed to send OTP'), type: 'error' }))
    }
  }

  const handleSendOtp = async (event: FormEvent<HTMLFormElement>) => {
    if (event) event.preventDefault()
    try {
      const response = await api.post('/api/auth/send/login-signup-otp', {
        email: authEmail,
        role: authRole === 'ROLE_ADMIN' ? 'ROLE_CUSTOMER' : authRole
      })
      setLoginMethod('otp')
      setAuthStep('otp')
      const otp = response.data.otp
      dispatch(setToast({ message: `OTP sent to ${authEmail}${otp ? ` (Fallback: ${otp})` : ''}` }))
    } catch (error: unknown) {
      dispatch(setToast({ message: getErrorMessage(error, 'Failed to send OTP'), type: 'error' }))
    }
  }

  const handleSignup = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      const response = await api.post('/api/auth/signup', {
        email: authEmail,
        fullName: fullName,
        password: authPassword,
        otp: authOtp 
      })

      const { jwt, token, message, role } = response.data
      const resolvedToken = jwt ?? token
      if (!resolvedToken) {
        throw new Error('Missing token in response')
      }
      const finalRole = role ?? authRole
      login(resolvedToken, finalRole)
      dispatch(setToast({ message: message || 'Signup successful' }))
      navigate(resolveLandingPage(finalRole))
    } catch (error: unknown) {
      const errorMsg = getErrorMessage(error, 'Signup failed')
      const displayMsg = errorMsg.toLowerCase().includes('already exists') ? 'User already exists' : errorMsg
      dispatch(setToast({ message: displayMsg, type: 'error' }))
    }
  }

  const handleSellerSignup = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      const payload = {
        sellerName: sellerSignup.sellerName,
        email: sellerSignup.email,
        password: sellerSignup.password,
        mobile: sellerSignup.mobile,
        gstin: sellerSignup.gstin,
        businessDetails: {
          businessName: sellerSignup.businessName,
          email: sellerSignup.businessEmail,
          mobile: sellerSignup.businessMobile,
          address: sellerSignup.businessAddress,
          logoUrl: sellerSignup.logoUrl,
          bannerUrl: sellerSignup.bannerUrl
        },
        bankDetails: {
          accountNumber: sellerSignup.bankAccountNumber,
          holderName: sellerSignup.bankHolderName,
          ifscCode: sellerSignup.bankIfscCode
        },
        pickupAddress: {
          address: sellerSignup.pickupAddress,
          city: sellerSignup.pickupCity,
          state: sellerSignup.pickupState,
          pincode: sellerSignup.pickupPincode,
          mobile: sellerSignup.pickupMobile
        }
      }

      await api.post('/api/seller/create', payload)
      dispatch(setToast({ message: 'Seller account created. Please log in.' }))
      setAuthMode('login')
      setAuthRole('ROLE_SELLER')
    } catch (error: unknown) {
      dispatch(setToast({ message: getErrorMessage(error, 'Seller signup failed'), type: 'error' }))
    }
  }

  const handleSendResetOtp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!authEmail) {
      dispatch(setToast({ message: 'Enter your email to reset your password', type: 'error' }))
      return
    }
    try {
      const response = await api.post('/api/auth/forgot-password', {
        email: authEmail,
        role: authRole
      })
      setResetStep('otp')
      const otp = response.data.otp
      dispatch(setToast({ message: `OTP sent to ${authEmail}${otp ? ` (Fallback: ${otp})` : ''}` }))
    } catch (error: unknown) {
      dispatch(setToast({ message: getErrorMessage(error, 'Failed to send reset OTP'), type: 'error' }))
    }
  }

  const handleResetPassword = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      const response = await api.post('/api/auth/reset-password', {
        email: authEmail,
        otp: resetOtp,
        newPassword: resetPassword,
        role: authRole
      })
      const data = response.data as { status?: boolean; message?: string }
      if (data?.status !== true) {
        throw new Error(data?.message || 'Password reset failed')
      }
      dispatch(setToast({ message: data.message || 'Password reset successfully' }))
      setIsResetting(false)
      setResetStep('email')
      setResetOtp('')
      setResetPassword('')
      setAuthMode('login')
    } catch (error: unknown) {
      dispatch(setToast({ message: getErrorMessage(error, 'Failed to reset password'), type: 'error' }))
    }
  }

  const handleStartReset = () => {
    setIsResetting(true)
    setMfaRequired(false)
    setMfaCode('')
    setResetStep('email')
    setResetOtp('')
    setResetPassword('')
  }

  const handleCancelReset = () => {
    setIsResetting(false)
    setResetStep('email')
    setResetOtp('')
    setResetPassword('')
    setAuthMode('login')
  }

  const handleLoginMethodChange = (method: LoginMethod) => {
    setLoginMethod(method)
    setLoginStep('email')
    setAuthStep('email')
    setAuthOtp('')
    setMfaRequired(false)
    setMfaCode('')
  }

  const handleAuthRoleChange = (role: AuthRole) => {
    setAuthRole(role)
    setAuthStep('email')
    setAuthOtp('')
    setMfaRequired(false)
    setMfaCode('')
    if (role === 'ROLE_ADMIN') {
      setLoginMethod('password')
      setLoginStep('email')
      setLoginOtp('')
    }
  }

  const selectLoginMode = () => {
    setAuthMode('login')
    setAuthStep('email')
    setAuthRole('ROLE_CUSTOMER')
    setLoginMethod('password')
    setLoginStep('email')
    setAuthOtp('')
    setMfaRequired(false)
    setMfaCode('')
    setIsResetting(false)
  }

  const selectSellerLoginMode = useCallback(() => {
    setAuthMode('login')
    setAuthStep('email')
    setAuthRole('ROLE_SELLER')
    setLoginMethod('password')
    setLoginStep('email')
    setAuthOtp('')
    setMfaRequired(false)
    setMfaCode('')
    setIsResetting(false)
  }, [])

  const selectAdminLoginMode = useCallback(() => {
    setAuthMode('login')
    setAuthStep('email')
    setAuthRole('ROLE_ADMIN')
    setLoginMethod('password')
    setLoginStep('email')
    setAuthOtp('')
    setMfaRequired(false)
    setMfaCode('')
    setIsResetting(false)
  }, [])

  const selectSignupMode = () => {
    setAuthMode('signup')
    setAuthStep('email')
    setAuthRole('ROLE_CUSTOMER')
    setLoginMethod('password')
    setLoginStep('email')
    setAuthOtp('')
    setMfaRequired(false)
    setMfaCode('')
    setIsResetting(false)
  }

  const handleCancelMfa = () => {
    setMfaRequired(false)
    setMfaCode('')
  }

  const handleLogout = () => {
    logout()
    dispatch(setToast({ message: 'Logged out' }))
    navigate('/')
  }

  return {
    isAuthenticated,
    userRole,
    isAdmin,
    authEmail,
    authMode,
    authStep,
    authOtp,
    loginMethod,
    loginStep,
    loginOtp,
    mfaRequired,
    mfaCode,
    fullName,
    authPassword,
    authRole,
    sellerSignup,
    isResetting,
    resetStep,
    resetOtp,
    resetPassword,
    setAuthEmail,
    setAuthPassword,
    setAuthOtp,
    setLoginOtp,
    setLoginStep,
    setMfaCode,
    setResetPassword,
    setResetOtp,
    setFullName,
    setAuthRole,
    setAuthStep,
    setResetStep,
    setSellerSignup,
    selectLoginMode,
    selectAdminLoginMode,
    selectSellerLoginMode,
    selectSignupMode,
    handleLoginMethodChange,
    handleAuthRoleChange,
    handleSendLoginOtp,
    handleSendOtp,
    handleLogin,
    handleVerifyMfa,
    handleCancelMfa,
    handleSignup,
    handleSellerSignup,
    handleSendResetOtp,
    handleResetPassword,
    handleStartReset,
    handleCancelReset,
    handleLogout
  }
}
