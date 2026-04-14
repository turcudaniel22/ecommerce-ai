import React, { useState } from 'react'
import type { Product } from '../../features/products/productsApi'
import type { CartResponse } from '../../types/backend'

type ProductNavigationTarget = Pick<Product, 'id'>

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
  cart: CartResponse | null
  onQtyChange: (itemId: number, newQty: number) => void
  onRemove: (itemId: number) => void
  onCheckout: () => void
  onViewProduct: (product: ProductNavigationTarget) => void
  couponCode: string
  onCouponCodeChange: (code: string) => void
  onApplyCoupon: () => void
  isApplyingCoupon: boolean
  appliedDiscount: number | null
}

const CartDrawer: React.FC<CartDrawerProps> = ({ 
  isOpen, 
  onClose, 
  cart, 
  onQtyChange, 
  onRemove, 
  onCheckout,
  onViewProduct,
  couponCode,
  onCouponCodeChange,
  onApplyCoupon,
  isApplyingCoupon,
  appliedDiscount
}) => {
  const [showNote, setShowNote] = useState(false)
  const [showDiscount, setShowDiscount] = useState(false)

  const handleApplyClick = (e: React.MouseEvent) => {
    e.preventDefault()
    onApplyCoupon()
  }

  return (
    <>
      <div 
        className={`cart-drawer-backdrop ${isOpen ? 'active' : ''}`} 
        onClick={onClose}
      />
      
      <aside className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="cart-drawer-header">
          <h3 className="drawer-title-luxury">Shopping Cart</h3>
          <button className="drawer-close-minimal" onClick={onClose} aria-label="Close cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="cart-promo-banner-luxury">
          <p>Congrats! You are eligible for <span>Complimentary Shipping</span></p>
        </div>

        <div className="cart-drawer-content-luxury">
          {!cart || cart.cartItems.length === 0 ? (
            <div className="drawer-empty-state">
              <p className="serif">Your collection is empty.</p>
              <button className="underline-btn" onClick={onClose}>Continue Exploring</button>
            </div>
          ) : (
            <div className="drawer-items-list">
              {cart.cartItems.map((item) => (
                <div key={item.id} className="luxury-cart-item">
                  <div className="item-img-area" onClick={() => item.productId && onViewProduct({ id: item.productId })}>
                    <img src={item.productImage || ''} alt={item.productName} />
                  </div>
                  
                  <div className="item-info-area">
                    <div className="item-header-row">
                      <h4 className="item-name" onClick={() => item.productId && onViewProduct({ id: item.productId })}>
                        {item.productName}
                      </h4>
                      <span className="item-price-tag">€{item.sellingPrice.toFixed(2)}</span>
                    </div>
                    
                    <p className="item-variant-label">{item.size}</p>
                    
                    <div className="item-footer-row">
                      <div className="qty-luxury">
                        <button onClick={() => onQtyChange(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>-</button>
                        <span className="qty-num">{item.quantity}</span>
                        <button onClick={() => onQtyChange(item.id, item.quantity + 1)}>+</button>
                      </div>
                      <button className="item-remove-minimal" onClick={() => onRemove(item.id)}>Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart && cart.totalItem > 0 && (
          <div className="cart-drawer-footer-premium">
            <div className="drawer-interactions">
              <button className={`interaction-toggle ${showNote ? 'active' : ''}`} onClick={() => setShowNote(!showNote)}>
                Add order note {showNote ? '-' : '+'}
              </button>
              {showNote && (
                <div className="interaction-panel">
                  <textarea placeholder="Special instructions for the atelier..." rows={3}></textarea>
                  <button className="panel-save-btn" onClick={() => setShowNote(false)}>Save Note</button>
                </div>
              )}

              <button className={`interaction-toggle ${showDiscount ? 'active' : ''}`} onClick={() => setShowDiscount(!showDiscount)}>
                Add discount code {showDiscount ? '-' : '+'}
              </button>
              {showDiscount && (
                <div className="interaction-panel">
                  <div className="input-with-btn">
                    <input 
                      type="text" 
                      placeholder="Enter code" 
                      value={couponCode}
                      onChange={(e) => onCouponCodeChange(e.target.value)}
                    />
                    <button 
                      className="panel-apply-btn" 
                      onClick={handleApplyClick}
                      disabled={isApplyingCoupon}
                    >
                      {isApplyingCoupon ? '...' : 'Apply'}
                    </button>
                  </div>
                  {appliedDiscount !== null && appliedDiscount > 0 && (
                    <p className="discount-success">Discount applied: €{appliedDiscount.toFixed(2)}</p>
                  )}
                </div>
              )}
            </div>

            <div className="premium-summary">
              {appliedDiscount !== null && appliedDiscount > 0 && (
                <div className="summary-line discount">
                  <span>Discount</span>
                  <span>-€{appliedDiscount.toFixed(2)} EUR</span>
                </div>
              )}
              <div className="summary-line">
                <span>Subtotal</span>
                <span className="summary-price">
                  €{(cart.totalSellingPrice - (appliedDiscount || 0)).toFixed(2)} EUR
                </span>
              </div>
              <p className="summary-disclaimer">Shipping & taxes calculated at checkout.</p>
            </div>
            
            <button className="solid w-full checkout-btn-premium" onClick={onCheckout}>
              Secure Checkout ({cart.totalItem} {cart.totalItem === 1 ? 'Item' : 'Items'})
            </button>
          </div>
        )}
      </aside>
    </>
  )
}

export default CartDrawer
