import type { CartResponse } from '../../types/backend'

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
    <section className="cart-view">
      <div className="cart-head">
        <div>
          <p className="eyebrow">Your cart</p>
          <h2>Ready to checkout</h2>
          <p className="lede">Review items, adjust quantities, or jump back to shop.</p>
        </div>
        <div className="cart-actions">
          <button className="ghost" onClick={onBackToShop}>
            Back to shop
          </button>
          <button className="solid" onClick={onCheckout}>
            Checkout
          </button>
        </div>
      </div>
      {!cart || cart.cartItems.length === 0 ? (
        <div className="cart-empty">
          <p>Your cart is empty.</p>
          <button className="solid" onClick={onBackToShop}>
            Go to shop
          </button>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cart.cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.productImage || 'https://via.placeholder.com/100'} alt={item.productName} />
                <div className="cart-item-info">
                  <p className="eyebrow">{item.size}</p>
                  <h4>{item.productName}</h4>
                  <p className="mini">Unit Price: ${item.sellingPrice / item.quantity}</p>
                </div>
                <div className="cart-qty">
                  <button onClick={() => onQtyChange(item.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => onQtyChange(item.id, item.quantity + 1)}>+</button>
                </div>
                <div className="cart-price">
                  <span>${item.sellingPrice}</span>
                  <small>MRP ${item.mrpPrice}</small>
                </div>
                <button className="ghost" onClick={() => onRemove(item.id)}>
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <div>
              <p className="eyebrow">Totals</p>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shippingCost === 0 ? 'Free' : `$${shippingCost}`}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <h3>${cartTotal.toFixed(2)}</h3>
              </div>
              <p className="mini">Shipping calculated based on order value.</p>
            </div>
            <div className="cart-summary-actions">
              <button className="solid" onClick={onCheckout}>
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  )
}

export default CartPage
