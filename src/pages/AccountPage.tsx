import { useQuery } from '@tanstack/react-query'
import { QRCodeCanvas } from 'qrcode.react'
import { useMfaSetup } from '../hooks/useMfaSetup'
import { api } from '../services/api'
import type { AccountPageConfig, OrderDTO } from '../types/backend'
import { StatusBadge } from '../features/admin/AdminDashboard'

type AccountPageProps = {
  userRole: string | null
  onLogout: () => void
}

function AccountPage({
  userRole,
  onLogout
}: AccountPageProps) {
  const mfa = useMfaSetup()
  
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

  const isBusy = mfa.status === 'loading' || mfa.status === 'verifying'
  const canShowSetup = mfa.status === 'ready' || mfa.status === 'enabled' || mfa.status === 'verifying'
  const showQrImage = !!mfa.setup.qrCode && (mfa.setup.qrCode.startsWith('data:image') || mfa.setup.qrCode.startsWith('http'))
  const showOtpUri = !!mfa.setup.qrCode && mfa.setup.qrCode.startsWith('otpauth://')

  return (
    <article className="account-editorial-view">
      {/* Editorial Header */}
      <header className="account-header-premium">
        <div className="account-header-content">
          <p className="eyebrow">The Sanctuary</p>
          <h1 className="serif">{accountConfig.title || 'Account Atelier'}</h1>
          <p className="lede">
            {accountConfig.helpText || 'Manage your exclusive profile and secure your digital presence within our maison.'}
          </p>
          <button className="underline-btn" onClick={onLogout} style={{ marginTop: '20px' }}>
            Sign out of atelier
          </button>
        </div>
      </header>

      <div className="account-content-grid">
        {/* Security / MFA Section */}
        <section className="account-section-luxury">
          <div className="section-title-wrap">
            <h2 className="serif">Security & Authentication</h2>
            <div className="luxury-divider-mini" />
          </div>
          
          <div className="luxury-card-premium">
            <div className="card-header-minimal">
              <h3>Multi-Factor Authentication</h3>
              <p className="mini">Recommended for all patrons to ensure the highest level of privacy.</p>
            </div>

            <div className="mfa-actions-wrap">
              {mfa.status === 'idle' ? (
                <button className="solid" onClick={(e) => mfa.handleGenerate(e as any)} disabled={isBusy}>
                  Initialize MFA Setup
                </button>
              ) : (
                <div className="mfa-active-flow">
                  {canShowSetup && (
                    <div className="mfa-setup-visuals">
                      <div className="qr-container-luxury">
                        {showQrImage && <img className="mfa-qr" src={mfa.setup.qrCode ?? ''} alt="MFA QR code" />}
                        {(showOtpUri || (!showQrImage && mfa.setup.qrCode)) && (
                          <QRCodeCanvas value={mfa.setup.qrCode || ''} size={180} bgColor="#fff" fgColor="#000" />
                        )}
                      </div>
                      
                      {mfa.setup.secret && (
                        <div className="manual-key-luxury">
                          <span>Manual Key:</span>
                          <code>{mfa.setup.secret}</code>
                        </div>
                      )}
                    </div>
                  )}

                  {mfa.status !== 'enabled' && (
                    <form className="mfa-verify-form-luxury" onSubmit={mfa.handleVerify}>
                      <div className="form-row">
                        <label>Enter Authenticator Code</label>
                        <input
                          required
                          type="text"
                          placeholder="000 000"
                          value={mfa.code}
                          onChange={(e) => mfa.setCode(e.target.value)}
                          disabled={isBusy}
                        />
                      </div>
                      <button className="solid" type="submit" disabled={isBusy || !mfa.code}>
                        {mfa.status === 'verifying' ? 'Verifying...' : 'Enable Security'}
                      </button>
                    </form>
                  )}

                  {mfa.status === 'enabled' && (
                    <div className="mfa-success-status">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span>MFA is currently active on your account.</span>
                    </div>
                  )}

                  <button className="underline-btn" type="button" onClick={mfa.resetSetup} disabled={isBusy} style={{ marginTop: '20px', fontSize: '9px' }}>
                    Reset Setup
                  </button>
                </div>
              )}
            </div>
            
            {mfa.setup.message && <div className="mfa-status success">{mfa.setup.message}</div>}
            {mfa.setup.error && <div className="mfa-status error">{mfa.setup.error}</div>}
          </div>
        </section>

        {/* Order History Section */}
        {userRole === 'ROLE_CUSTOMER' && (
          <section className="account-section-luxury">
            <div className="section-title-wrap">
              <h2 className="serif">Acquisition History</h2>
              <div className="luxury-divider-mini" />
            </div>

            <div className="luxury-card-premium">
              {orders.length === 0 ? (
                <div className="empty-history-luxury">
                  <p className="serif">Your collection awaits its first addition.</p>
                  <a href="/collection" className="underline-btn">Explore Fragrances</a>
                </div>
              ) : (
                <div className="order-history-table-luxury">
                  <div className="table-header-luxury">
                    <span>Order</span>
                    <span>Date</span>
                    <span>Status</span>
                    <span className="align-right">Investment</span>
                  </div>
                  <div className="table-body-luxury">
                    {orders.map((order) => (
                      <div className="order-row-luxury" key={order.id}>
                        <span className="order-id">#{order.orderId}</span>
                        <span className="order-date">{order.orderDate?.split('T')[0]}</span>
                        <span className="order-status">
                          <StatusBadge status={order.orderStatus || 'PENDING'} />
                        </span>
                        <span className="order-total align-right">€{order.totalSellingPrice?.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}
      </div>

      {/* Support / FAQ Section */}
      {accountConfig.faq && accountConfig.faq.length > 0 && (
        <section className="account-faq-editorial">
          <h3 className="eyebrow centered">Concierge Assistance</h3>
          <div className="faq-grid-luxury">
            {accountConfig.faq.map((item, index) => (
              <div className="faq-item-luxury" key={`faq-${index}`}>
                <h4 className="serif">{item.q}</h4>
                <p className="mini">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  )
}

export default AccountPage
