import type { ChangeEvent, FormEvent } from 'react'
import ValidatedEmailInput from '../components/ValidatedEmailInput'
import type { CartResponse } from '../types/backend'

type CheckoutAddress = {
  fullName: string
  email: string
  address: string
  city: string
  state: string
  zip: string
  phoneNumber: string
}

type CheckoutPageProps = {
  checkoutAddress: CheckoutAddress
  onCheckoutAddressChange: (next: CheckoutAddress) => void
  cartSubtotal: number
  shippingCost: number
  cartTotal: number
  cart: CartResponse | null
  onBackToCart: () => void
  onPlaceOrder: (event: FormEvent<HTMLFormElement>) => void
  onAction: (message: string) => void
  couponCode: string
  appliedDiscount: number | null
  isApplyingCoupon: boolean
  onCouponCodeChange: (v: string) => void
  onApplyCoupon: () => void
}

function CheckoutPage({
  checkoutAddress,
  onCheckoutAddressChange,
  cartSubtotal,
  shippingCost,
  cartTotal,
  cart,
  onBackToCart,
  onPlaceOrder,
  onAction,
  couponCode,
  appliedDiscount,
  isApplyingCoupon,
  onCouponCodeChange,
  onApplyCoupon
}: CheckoutPageProps) {
  const updateField = (field: keyof CheckoutAddress) => (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    onCheckoutAddressChange({ ...checkoutAddress, [field]: event.target.value })
  }

  return (
    <section className="checkout-view-luxury">
      <div className="checkout-container">
        
        {/* LEFT COLUMN: INFORMATION */}
        <div className="checkout-info-column">
          <header className="checkout-header">
            <p className="eyebrow-luxury">Checkout</p>
            <h1 className="title-luxury">Delivery Information</h1>
            <button className="back-link" onClick={onBackToCart}>
              ← Back to collection
            </button>
          </header>

          <form className="checkout-form-modern" id="checkout-form" onSubmit={onPlaceOrder}>
            <div className="form-section">
              <h3 className="section-subtitle">Recipient Details</h3>
              <div className="form-grid">
                <div className="form-group full">
                  <label>Full Name</label>
                  <input 
                    required 
                    type="text" 
                    placeholder="Enter your full name" 
                    value={checkoutAddress.fullName} 
                    onChange={updateField('fullName')} 
                  />
                </div>
                <div className="form-group full">
                  <ValidatedEmailInput
                    label="Email Address"
                    required
                    value={checkoutAddress.email}
                    onChange={(value) => onCheckoutAddressChange({ ...checkoutAddress, email: value })}
                  />
                </div>
                <div className="form-group full">
                  <label>Phone Number</label>
                  <input 
                    required 
                    type="tel" 
                    placeholder="+00 000 000 000" 
                    value={checkoutAddress.phoneNumber} 
                    onChange={updateField('phoneNumber')} 
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3 className="section-subtitle">Shipping Address</h3>
              <div className="form-grid">
                <div className="form-group full">
                  <label>Street Address</label>
                  <input 
                    required 
                    type="text" 
                    placeholder="Street, suite, building..." 
                    value={checkoutAddress.address} 
                    onChange={updateField('address')} 
                  />
                </div>
                <div className="form-group">
                  <label>State / Province</label>
                  <input 
                    required 
                    type="text" 
                    placeholder="State" 
                    value={checkoutAddress.state} 
                    onChange={updateField('state')} 
                  />
                </div>
                <div className="form-group">
                  <label>City</label>
                  <input 
                    required 
                    type="text" 
                    placeholder="City" 
                    value={checkoutAddress.city} 
                    onChange={updateField('city')} 
                  />
                </div>
                <div className="form-group">
                  <label>Postcode / ZIP</label>
                  <input 
                    required 
                    type="text" 
                    placeholder="Postcode" 
                    value={checkoutAddress.zip} 
                    onChange={updateField('zip')} 
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3 className="section-subtitle">Delivery Method</h3>
              <div className="shipping-options-luxury">
                <label className="shipping-radio">
                  <input type="radio" name="shipping" defaultChecked onChange={() => onAction('Standard Shipping selected')} />
                  <div className="shipping-details">
                    <span className="method-name">Standard Delivery</span>
                    <span className="method-time">3-5 Business Days</span>
                  </div>
                  <span className="method-price">Complimentary</span>
                </label>
                
                <label className="shipping-radio">
                  <input type="radio" name="shipping" onChange={() => onAction('Express Shipping selected')} />
                  <div className="shipping-details">
                    <span className="method-name">Express Atelier</span>
                    <span className="method-time">1-2 Business Days</span>
                  </div>
                  <span className="method-price">€15.00</span>
                </label>
              </div>
            </div>
          </form>
        </div>

        {/* RIGHT COLUMN: SUMMARY */}
        <aside className="checkout-summary-column">
          <div className="summary-sticky">
            <div className="summary-card-premium">
              <h3 className="summary-title-luxury">Your Selection</h3>
              
              <div className="summary-items-scroll">
                {cart?.cartItems.map((item) => (
                  <div key={item.id} className="summary-item-luxury">
                    <div className="item-visual">
                      <img src={item.productImage} alt={item.productName} />
                      <span className="qty-badge-minimal">{item.quantity}</span>
                    </div>
                    <div className="item-details-minimal">
                      <p className="item-name-bold">{item.productName}</p>
                      <p className="item-spec-mini">{item.size}</p>
                    </div>
                    <span className="item-price-minimal">€{item.sellingPrice.toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="promo-section-luxury">
                <input 
                  type="text" 
                  placeholder="Gift card or discount code" 
                  value={couponCode}
                  onChange={(e) => onCouponCodeChange(e.target.value)}
                  disabled={!!appliedDiscount || isApplyingCoupon}
                />
                <button 
                  type="button" 
                  onClick={onApplyCoupon}
                  disabled={!couponCode || !!appliedDiscount || isApplyingCoupon}
                >
                  {isApplyingCoupon ? '...' : 'Apply'}
                </button>
              </div>

              <div className="calculation-stack-luxury">
                <div className="calc-line">
                  <span>Subtotal</span>
                  <span>€{cartSubtotal.toFixed(2)}</span>
                </div>
                
                {appliedDiscount && (
                  <div className="calc-line discount-line">
                    <span>Discount</span>
                    <span className="discount-amount">- €{appliedDiscount.toFixed(2)}</span>
                  </div>
                )}

                <div className="calc-line">
                  <span>Shipping</span>
                  <span className="complimentary-text">{shippingCost === 0 ? 'Complimentary' : `€${shippingCost.toFixed(2)}`}</span>
                </div>
                
                <div className="luxury-divider-thin" />
                
                <div className="calc-line total-final-row">
                  <span className="total-label">Total</span>
                  <div className="total-price-stack">
                    <span className="currency-label">EUR</span>
                    <span className="final-amount">€{cartTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button className="btn-complete-purchase-luxury" form="checkout-form" type="submit">
                Complete Purchase
              </button>

              <div className="security-footer-luxury">
                <p>Protected by Industry-Standard Encryption</p>
                <div className="security-icons-row">
                  <span className="icon-pci">PCI Compliant</span>
                  <span className="icon-ssl">SSL Secure</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

      </div>
    </section>
  )
}

export default CheckoutPage
