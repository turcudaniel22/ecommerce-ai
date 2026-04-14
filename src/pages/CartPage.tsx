import type { CartResponse } from '../types/backend'

type CartPageProps = {
  cart: CartResponse | null
  cartSubtotal: number
  shippingCost: number
  cartTotal: number
  onBackToShop: () => void
  onCheckout: () => void
  onQtyChange: (itemId: number, newQty: number) => void
  onRemove: (itemId: number) => void
}

function CartPage({ cart, cartSubtotal, shippingCost, cartTotal, onBackToShop, onCheckout, onQtyChange, onRemove }: CartPageProps) {
  return (
    <section className="cart-page-modern">
      <div className="cart-container-luxury">
        <header className="cart-header-main">
          <h1 className="title-luxury">Shopping Bag</h1>
          <p className="eyebrow-luxury">{cart?.totalItem || 0} {cart?.totalItem === 1 ? 'Item' : 'Items'} in your collection</p>
        </header>

        {!cart || cart.cartItems.length === 0 ? (
          <div className="cart-empty-luxury">
            <div className="empty-content">
              <p className="empty-message">Your fragrance collection is currently empty.</p>
              <button className="btn-luxury-outline" onClick={onBackToShop}>
                Discover the Collection
              </button>
            </div>
          </div>
        ) : (
          <div className="cart-grid-luxury">
            {/* LEFT: ITEMS LIST */}
            <div className="cart-items-column">
              <div className="table-header-luxury">
                <span className="col-product">Product</span>
                <span className="col-qty">Quantity</span>
                <span className="col-total">Total</span>
              </div>
              
              <div className="items-list-luxury">
                {cart.cartItems.map((item) => (
                  <div key={item.id} className="cart-item-luxury">
                    <div className="item-product-info">
                      <div className="item-image-wrapper">
                        <img src={item.productImage || ''} alt={item.productName} />
                      </div>
                      <div className="item-details">
                        <h3 className="item-name-luxury">{item.productName}</h3>
                        <p className="item-spec">{item.size}</p>
                        <button className="remove-btn-luxury" onClick={() => onRemove(item.id)}>
                          Remove
                        </button>
                      </div>
                    </div>
                    
                    <div className="item-quantity-control">
                      <div className="qty-luxury">
                        <button onClick={() => onQtyChange(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>—</button>
                        <span className="qty-val">{item.quantity}</span>
                        <button onClick={() => onQtyChange(item.id, item.quantity + 1)}>+</button>
                      </div>
                    </div>

                    <div className="item-price-total">
                      <span className="price-tag-luxury">€{item.sellingPrice.toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>

              <button className="btn-back-shop" onClick={onBackToShop}>
                ← Continue Shopping
              </button>
            </div>

            {/* RIGHT: SUMMARY SIDEBAR */}
            <aside className="cart-summary-sidebar">
              <div className="summary-sticky-card">
                <h2 className="summary-title-luxury">Order Summary</h2>
                
                <div className="summary-rows-luxury">
                  <div className="sum-row">
                    <span>Subtotal</span>
                    <span>€{cartSubtotal.toFixed(2)}</span>
                  </div>
                  <div className="sum-row">
                    <span>Shipping</span>
                    <span className="complimentary">{shippingCost === 0 ? 'Complimentary' : `€${shippingCost.toFixed(2)}`}</span>
                  </div>
                  
                  <div className="luxury-divider" />
                  
                  <div className="sum-row total-final">
                    <span className="total-label">Total</span>
                    <span className="total-price">€{cartTotal.toFixed(2)} EUR</span>
                  </div>
                </div>

                <div className="summary-actions-luxury">
                  <p className="disclaimer-luxury">Shipping & taxes calculated at checkout.</p>
                  <button className="btn-checkout-luxury" onClick={onCheckout}>
                    Proceed to Checkout
                  </button>
                  
                  <div className="checkout-security-badges">
                    <span className="sec-note">Secure SSL Encryption</span>
                    <div className="badge-icons">
                      <span>VISA</span>
                      <span>AMEX</span>
                      <span>MASTERCARD</span>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  )
}

export default CartPage
