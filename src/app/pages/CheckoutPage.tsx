import type { ChangeEvent, FormEvent } from 'react'
import ValidatedEmailInput from '../../components/ValidatedEmailInput'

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
  onBackToCart: () => void
  onPlaceOrder: (event: FormEvent<HTMLFormElement>) => void
  onAction: (message: string) => void
}

function CheckoutPage({
  checkoutAddress,
  onCheckoutAddressChange,
  cartSubtotal,
  shippingCost,
  cartTotal,
  onBackToCart,
  onPlaceOrder,
  onAction
}: CheckoutPageProps) {
  const updateField = (field: keyof CheckoutAddress) => (event: ChangeEvent<HTMLInputElement>) => {
    onCheckoutAddressChange({ ...checkoutAddress, [field]: event.target.value })
  }

  return (
    <section className="checkout-view">
      <div className="cart-head">
        <div>
          <p className="eyebrow">Checkout</p>
          <h2>Shipping & payment</h2>
          <p className="lede">Enter shipping details, apply discounts, and confirm payment.</p>
        </div>
        <button className="ghost" onClick={onBackToCart}>
          Back to cart
        </button>
      </div>
      <form className="checkout-form" onSubmit={onPlaceOrder}>
        <div className="form-row inline">
          <label>
            Full name
            <input required type="text" placeholder="Jane Doe" value={checkoutAddress.fullName} onChange={updateField('fullName')} />
          </label>
          <ValidatedEmailInput
            label="Email"
            required
            value={checkoutAddress.email}
            onChange={(value) => onCheckoutAddressChange({ ...checkoutAddress, email: value })}
          />
          <label>
            Phone
            <input
              required
              type="tel"
              placeholder="(555) 555-5555"
              value={checkoutAddress.phoneNumber}
              onChange={updateField('phoneNumber')}
            />
          </label>
        </div>
        <div className="form-row">
          <label>
            Address
            <input required type="text" placeholder="123 Grooming Ave" value={checkoutAddress.address} onChange={updateField('address')} />
          </label>
        </div>
        <div className="form-row inline">
          <label>
            City
            <input required type="text" placeholder="New York" value={checkoutAddress.city} onChange={updateField('city')} />
          </label>
          <label>
            State
            <input required type="text" placeholder="NY" value={checkoutAddress.state} onChange={updateField('state')} />
          </label>
          <label>
            Zip
            <input required type="text" placeholder="10001" value={checkoutAddress.zip} onChange={updateField('zip')} />
          </label>
        </div>
        <div className="form-row inline">
          <label>
            Shipping
            <select onChange={(e) => onAction(`Shipping: ${e.target.value}`)}>
              <option value="standard">Standard (3-5 days) - $8</option>
              <option value="express">Express (2 days) - $15</option>
              <option value="overnight">Overnight - $28</option>
            </select>
          </label>
          <label>
            Discount code
            <input
              type="text"
              placeholder="CARE10 or FREESHIP"
              onBlur={(e) => onAction(`Applying code ${e.target.value || '(none)'}`)}
            />
          </label>
        </div>
        <div className="checkout-summary">
          <div className="summary-row">
            <span>Items</span>
            <span>${cartSubtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shippingCost === 0 ? 'Free' : `$${shippingCost}`}</span>
          </div>
          <div className="summary-row total">
            <span>Order total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
        </div>
        <div className="cart-actions">
          <button className="ghost" type="button" onClick={onBackToCart}>
            Back to cart
          </button>
          <button className="solid" type="submit">
            Place order
          </button>
        </div>
      </form>
    </section>
  )
}

export default CheckoutPage
