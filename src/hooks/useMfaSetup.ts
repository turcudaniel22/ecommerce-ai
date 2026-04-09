import { useState } from 'react'
import type { FormEvent } from 'react'
import { api } from '../services/api'
import { useAppDispatch } from '../store/hooks'
import { setToast } from '../store/uiSlice'
import { getErrorMessage } from '../utils/getErrorMessage'

export type MfaSetupStatus = 'idle' | 'loading' | 'ready' | 'verifying' | 'enabled'
type MfaSetupData = {
  qrCode: string | null
  secret: string | null
  message: string | null
  error: string | null
}

export function useMfaSetup() {
  const dispatch = useAppDispatch()
  const [code, setCode] = useState('')
  const [status, setStatus] = useState<MfaSetupStatus>('idle')
  const [setup, setSetup] = useState<MfaSetupData>({
    qrCode: null,
    secret: null,
    message: null,
    error: null
  })

  const handleGenerate = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('loading')
    setSetup({ qrCode: null, secret: null, message: null, error: null })

    try {
      const response = await api.post('/api/auth/mfa-setup')
      const { qrCodeImage, secret, message, status: respStatus } = response.data
      
      const resolved = {
        qrCode: qrCodeImage || null,
        secret: secret || null,
        message: message || null,
        error: null
      }
      
      setSetup(resolved)
      
      if (respStatus === 'ENABLED') {
        setStatus('enabled')
      } else {
        setStatus('ready')
      }
      
      dispatch(setToast({ message: resolved.message || 'MFA setup ready' }))
    } catch (error: unknown) {
      setStatus('idle')
      const message = getErrorMessage(error, 'MFA setup failed')
      setSetup(prev => ({ ...prev, error: message }))
      dispatch(setToast({ message, type: 'error' }))
    }
  }

  const handleVerify = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!code) {
      dispatch(setToast({ message: 'Enter the MFA code', type: 'error' }))
      return
    }

    setStatus('verifying')
    try {
      const response = await api.post('/api/auth/mfa-verify', { mfaCode: code })
      const data = response.data as { status?: string; message?: string }
      
      if (data?.status === 'ENABLED') {
        setStatus('enabled')
        dispatch(setToast({ message: data?.message || 'MFA enabled successfully' }))
      } else {
        throw new Error(data?.message || 'Verification failed')
      }
    } catch (error: unknown) {
      setStatus('ready')
      const message = getErrorMessage(error, 'Verification failed')
      dispatch(setToast({ message, type: 'error' }))
    }
  }

  const resetSetup = () => {
    setStatus('idle')
    setCode('')
    setSetup({ qrCode: null, secret: null, message: null, error: null })
  }

  return {
    code,
    status,
    setup,
    setCode,
    handleGenerate,
    handleVerify,
    resetSetup
  }
}
