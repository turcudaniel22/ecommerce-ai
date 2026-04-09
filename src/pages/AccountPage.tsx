import type { FormEvent } from 'react'
import { useQuery } from '@tanstack/react-query'
import { QRCodeCanvas } from 'qrcode.react'
import type { MfaSetupStatus } from '../hooks/useMfaSetup'
import { api } from '../services/api'
import type { AccountPageConfig, OrderDTO } from '../types/backend'
import { StatusBadge } from '../features/admin/AdminDashboard'

type AccountPageProps = {
  userRole: string | null
  mfaCode: string
  mfaStatus: MfaSetupStatus
  mfaSecret: string | null
  mfaQrCode: string | null
  mfaMessage: string | null
  mfaError: string | null
  onMfaCodeChange: (value: string) => void
  onGenerateMfa: (event: FormEvent<HTMLFormElement>) => void
  onVerifyMfa: (event: FormEvent<HTMLFormElement>) => void
  onResetMfa: () => void
  onLogout: () => void
}

function AccountPage({
  userRole,
  mfaCode,
  mfaStatus,
  mfaSecret,
  mfaQrCode,
  mfaMessage,
  mfaError,
  onMfaCodeChange,
  onGenerateMfa,
  onVerifyMfa,
  onResetMfa,
  onLogout
}: AccountPageProps) {
  const { data: accountConfigData } = useQuery({
    queryKey: ['page', 'account'],
    queryFn: async () => (await api.get<AccountPageConfig>('/api/public/page/account')).data ?? {},
    staleTime: 60_000
  })

  const { data: ordersData } = useQuery({
    queryKey: ['user', 'orders'],
    queryFn: async () => (await api.get<OrderDTO[]>('/api/orders')).data ?? [],
    enabled: userRole === 'ROLE_CUSTOMER'
  })

  const accountConfig = (accountConfigData ?? {}) as AccountPageConfig
  const orders = (ordersData ?? []) as OrderDTO[]

  const isBusy = mfaStatus === 'loading' || mfaStatus === 'verifying'
  const canShowSetup = mfaStatus === 'ready' || mfaStatus === 'enabled' || mfaStatus === 'verifying'
  const showQrImage = !!mfaQrCode && (mfaQrCode.startsWith('data:image') || mfaQrCode.startsWith('http'))
  const showOtpUri = !!mfaQrCode && mfaQrCode.startsWith('otpauth://')

  return (
    <section className="auth-view account-view">
      <div className="section-head" style={{ marginBottom: '40px' }}>
        <div>
          <p className="eyebrow">Account</p>
          <h2>{accountConfig.title || 'Account security'}</h2>
          <p className="lede">
            {accountConfig.helpText || 'Protect your account with multi-factor authentication.'}
          </p>
        </div>
        <button className="ghost" onClick={onLogout}>
          Sign out
        </button>
      </div>
      {accountConfig.emptyStateText && (
        <div className="panel account-empty">{accountConfig.emptyStateText}</div>
      )}

      <div className="account-card">
        <div>
          <h3>MFA setup</h3>
          <p className="lede">Scan the QR code with your authenticator app and verify the code to enable MFA.</p>
          <span className="meta-chip">Using your signed-in account</span>
        </div>

        <form className="auth-form" onSubmit={onGenerateMfa}>
          <div className="cart-actions">
            <button className="solid" type="submit" disabled={isBusy || mfaStatus === 'enabled'}>
              {mfaStatus === 'loading' ? 'Generating...' : 'Generate QR code'}
            </button>
            {mfaStatus !== 'idle' && (
              <button className="ghost" type="button" onClick={onResetMfa} disabled={isBusy}>
                Start over
              </button>
            )}
          </div>
        </form>

        {mfaMessage && <div className="mfa-status success">{mfaMessage}</div>}
        {mfaError && <div className="mfa-status error">{mfaError}</div>}

        {canShowSetup && (
          <div className="mfa-setup-panel">
            {showQrImage && <img className="mfa-qr" src={mfaQrCode ?? ''} alt="MFA QR code" />}
            {showOtpUri && (
              <div className="panel">
                <QRCodeCanvas value={mfaQrCode} size={220} />
              </div>
            )}
            {!showQrImage && !showOtpUri && mfaQrCode && (
              <div className="panel">
                <QRCodeCanvas value={mfaQrCode} size={220} />
              </div>
            )}

            {mfaSecret && (
              <div className="mfa-secret">
                <span className="mini">Manual setup key</span>
                <code>{mfaSecret}</code>
              </div>
            )}

            {mfaStatus !== 'enabled' && (
              <form className="auth-form" onSubmit={onVerifyMfa}>
                <div className="form-row">
                  <label>Authentication code</label>
                  <input
                    required
                    type="text"
                    placeholder="000000"
                    value={mfaCode}
                    onChange={(e) => onMfaCodeChange(e.target.value)}
                    disabled={isBusy}
                  />
                </div>
                <div className="cart-actions">
                  <button className="solid" type="submit" disabled={isBusy || !mfaCode} style={{ width: '100%' }}>
                    {mfaStatus === 'verifying' ? 'Verifying...' : 'Enable MFA'}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>

      {userRole === 'ROLE_CUSTOMER' && (
        <div className="account-orders">
          <div className="section-head">
            <div>
              <p className="eyebrow">History</p>
              <h3>Order history</h3>
            </div>
          </div>
          {orders.length === 0 ? (
            <div className="panel account-empty">No orders found yet.</div>
          ) : (
            <div className="admin-table">
              <div className="admin-row admin-row-head">
                <span>Order ID</span>
                <span>Date</span>
                <span>Status</span>
                <span>Total</span>
              </div>
              {orders.map((order) => (
                <div className="admin-row" key={order.id}>
                  <span data-label="Order">{order.orderId}</span>
                  <span data-label="Date">{order.orderDate?.split('T')[0] || 'N/A'}</span>
                  <span data-label="Status">
                    <div style={{ transform: 'scale(0.85)', transformOrigin: 'left' }}>
                      <StatusBadge status={order.orderStatus || 'PENDING'} />
                    </div>
                  </span>
                  <span data-label="Total">${order.totalSellingPrice?.toFixed(2)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {accountConfig.faq && accountConfig.faq.length > 0 && (
        <div className="account-faq">
          <div className="section-head">
            <div>
              <p className="eyebrow">Support</p>
              <h3>Frequent questions</h3>
            </div>
          </div>
          <div className="account-faq-grid">
            {accountConfig.faq.map((item, index) => (
              <div className="account-faq-item panel" key={`faq-${index}`}>
                <h4>{item.q || 'Question'}</h4>
                <p className="mini">{item.a || 'Answer'}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

export default AccountPage
